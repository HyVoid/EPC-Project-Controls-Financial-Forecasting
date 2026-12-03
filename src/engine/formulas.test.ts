import test from 'node:test';
import assert from 'node:assert/strict';
import { createSeedWorkbookData } from './seedData';
import { computeWorkbook } from './formulas';
import { parseCsvForTable, buildCsvTemplate } from './csv';
import { validateWorkbookData, createBackupJson } from './storage';

test('Seed dataset starts clean with PASS gate and zero 3-layer reconciliation drift (TC-02)', () => {
  const seed = createSeedWorkbookData();
  const res = computeWorkbook(seed);

  assert.equal(res.gate.modelStatus, 'PASS');
  assert.equal(res.gate.blockedCount, 0);
  assert.equal(res.gate.warningCount, 0);
  assert.equal(res.evmTotals.bac, 8500000);
  assert.ok(res.evmReconciliation.totalDiff < 0.0001, `EVM recon diff ${res.evmReconciliation.totalDiff}`);
  assert.ok(res.forecastReconciliation.totalDiff < 0.0001, `Forecast recon diff ${res.forecastReconciliation.totalDiff}`);

  // Verify 3-layer sums strictly match
  const wbsEac = res.forecastWbs.reduce((s, r) => s + r.eacSelected, 0);
  const matEac = res.forecastMatrix.reduce((s, r) => s + r.eacMatrix, 0);
  const cbsEac = res.forecastCbs.reduce((s, r) => s + r.eacMatrix, 0);
  assert.ok(Math.abs(wbsEac - matEac) < 0.01);
  assert.ok(Math.abs(wbsEac - cbsEac) < 0.01);
});

test('TC-01: Cumulative overwrite CSV replacement has zero duplicate transactions', () => {
  const seed = createSeedWorkbookData();
  const csv = [
    'Transaction_ID,WBS_ID,CBS_ID,Transaction_Date,Posting_Period,Cost_Type,Amount,Currency,Source_Reference',
    'TXN-P2-001,WBS-100,CBS-03,2026-01-25,2026-01-31,Actual,245000,USD,INV-1',
    'TXN-P2-002,WBS-100,CBS-03,2026-03-31,2026-03-31,Actual,360000,USD,INV-2',
  ].join('\n');

  const parsed = parseCsvForTable('actuals', csv, 'replace', seed);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.rowCount, 2);

  const next = { ...seed, ...parsed.patch };
  const res = computeWorkbook(next);
  const chk04 = res.validations.find((v) => v.checkId === 'CHK-04')!;
  assert.equal(chk04.errorCount, 0);
  assert.equal(res.actualRows.length, 2);
});

test('TC-03: Zero double-counting of AC, Accruals, and Open Commitments + FX PO pending verify', () => {
  const seed = createSeedWorkbookData();
  const withAccruals = computeWorkbook(seed);
  const withoutAccruals = computeWorkbook({
    ...seed,
    control: { ...seed.control, includeAccruals: 'No' },
  });

  // Accrual total in seed is 110k + 55k + 40k = 205k
  assert.equal(withAccruals.evmTotals.acAccrual, 205000);
  assert.equal(withoutAccruals.evmTotals.acAccrual, 0);
  assert.equal(withAccruals.evmTotals.ac - withoutAccruals.evmTotals.ac, 205000);

  // Inject a cross-currency EUR commitment on WBS-100 / CBS-03
  const withFxPo = computeWorkbook({
    ...seed,
    commitments: [
      ...seed.commitments,
      {
        id: 'fx-po',
        commitmentId: 'PO-FX-99',
        vendor: 'Euro Vendor',
        wbsId: 'WBS-100',
        cbsId: 'CBS-03',
        currency: 'EUR',
        originalCommitment: 50000,
        revisedCommitment: 50000,
        actualIncurred: 0,
        outstandingCommitment: 50000,
        forecastPeriod: '2026-05-31',
        status: 'Open',
      },
    ],
  });

  // Cross-currency PO must NOT enter AC or Eligible_Open_Comm, must trigger WARNING & PENDING VERIFY
  assert.equal(withFxPo.evmTotals.ac, withAccruals.evmTotals.ac);
  assert.equal(withFxPo.evmTotals.eligibleOpenComm, withAccruals.evmTotals.eligibleOpenComm);
  assert.equal(withFxPo.evmTotals.pendingVerifyComm, 50000);
  const pair = withFxPo.forecastMatrix.find((m) => m.wbsId === 'WBS-100' && m.cbsId === 'CBS-03')!;
  assert.equal(pair.commCheckStatus, 'PENDING VERIFY (Scope/FX)');
  assert.equal(withFxPo.gate.modelStatus, 'WARNING');
});

test('TC-04: WBS Native EVM project CPI/SPI are strictly weighted (never arithmetic mean)', () => {
  const seed = createSeedWorkbookData();
  const res = computeWorkbook(seed);

  const sumEv = res.evmWbs.reduce((s, r) => s + r.ev, 0);
  const sumAc = res.evmWbs.reduce((s, r) => s + r.ac, 0);
  const sumPv = res.evmWbs.reduce((s, r) => s + r.pv, 0);
  const meanCpi = res.evmWbs.reduce((s, r) => s + r.cpi, 0) / res.evmWbs.length;

  assert.ok(Math.abs(res.evmTotals.cpi - sumEv / sumAc) < 1e-9);
  assert.ok(Math.abs(res.evmTotals.spi - sumEv / sumPv) < 1e-9);
  assert.notEqual(Number(res.evmTotals.cpi.toFixed(4)), Number(meanCpi.toFixed(4)));
});

test('TC-05: Three EAC models switch dynamically and stay mathematically exact', () => {
  const seed = createSeedWorkbookData();
  const resCpi = computeWorkbook({ ...seed, control: { ...seed.control, eacMethod: 'CPI' } });
  const resCpiSpi = computeWorkbook({ ...seed, control: { ...seed.control, eacMethod: 'CPI*SPI' } });
  const resBudget = computeWorkbook({ ...seed, control: { ...seed.control, eacMethod: 'Budget-based' } });

  assert.ok(Math.abs(resCpi.profitSummary.projectEac - resCpi.profitSummary.eacCpiTotal) < 0.01);
  assert.ok(Math.abs(resCpiSpi.profitSummary.projectEac - resCpiSpi.profitSummary.eacCpiSpiTotal) < 0.01);
  assert.ok(Math.abs(resBudget.profitSummary.projectEac - resBudget.profitSummary.eacBudgetTotal) < 0.01);

  // Because WBS-300 has SPI < 1 and CPI < 1, CPI*SPI EAC > CPI EAC > Budget-based EAC
  assert.ok(resCpiSpi.profitSummary.projectEac > resCpi.profitSummary.projectEac);
  assert.ok(resCpi.profitSummary.projectEac > resBudget.profitSummary.projectEac);
});

test('TC-06: Effective Remaining Base keeps ETC > 0 when CBS is over budget but has Open PO, while keeping WBS sum exact', () => {
  const seed = createSeedWorkbookData();
  // Push WBS-300 / CBS-02 AC above its BAC (450,000) to 500,000 while still having 280,000 open commitment
  const modified = {
    ...seed,
    actuals: [
      ...seed.actuals,
      {
        id: 'over-1',
        transactionId: 'TXN-OVER-1',
        wbsId: 'WBS-300',
        cbsId: 'CBS-02',
        transactionDate: '2026-03-30',
        postingPeriod: '2026-03-31',
        costType: 'Actual' as const,
        amount: 350000,
        currency: 'USD',
        sourceReference: 'INV-OVER',
      },
    ],
  };

  const res = computeWorkbook(modified);
  const row = res.forecastMatrix.find((m) => m.wbsId === 'WBS-300' && m.cbsId === 'CBS-02')!;
  assert.equal(row.remBudget, 0);
  assert.equal(row.allocBase, 280000);
  assert.ok(row.etcAllocated > 0, 'Over-budget CBS with open PO must still receive ETC allocation');

  const wbs300Etc = res.forecastWbs.find((w) => w.wbsId === 'WBS-300')!.etcWbs;
  const wbs300MatrixEtcSum = res.forecastMatrix
    .filter((m) => m.wbsId === 'WBS-300')
    .reduce((s, m) => s + m.etcAllocated, 0);
  assert.ok(Math.abs(wbs300Etc - wbs300MatrixEtcSum) < 0.01);
});

test('TC-07: Dirty data triggers exact CHK codes and forces BLOCKED gate', () => {
  const seed = createSeedWorkbookData();

  // 1) Progress > 100% -> CHK-06 BLOCKED
  const badProgress = computeWorkbook({
    ...seed,
    progress: seed.progress.map((p, idx) => (idx === 0 ? { ...p, actualProgress: 1.2 } : p)),
  });
  assert.equal(badProgress.gate.modelStatus, 'BLOCKED');
  assert.equal(badProgress.validations.find((v) => v.checkId === 'CHK-06')!.status, 'BLOCKED');

  // 2) Duplicate Transaction_ID -> CHK-04 BLOCKED
  const dupTxn = computeWorkbook({
    ...seed,
    actuals: [...seed.actuals, { ...seed.actuals[0], id: 'dup-1' }],
  });
  assert.equal(dupTxn.gate.modelStatus, 'BLOCKED');
  assert.equal(dupTxn.validations.find((v) => v.checkId === 'CHK-04')!.status, 'BLOCKED');

  // 3) Invalid WBS_ID -> CHK-02 BLOCKED
  const badWbs = computeWorkbook({
    ...seed,
    actuals: [...seed.actuals, { ...seed.actuals[0], id: 'bad-wbs', transactionId: 'TXN-BAD-WBS', wbsId: 'WBS-999' }],
  });
  assert.equal(badWbs.gate.modelStatus, 'BLOCKED');
  assert.equal(badWbs.validations.find((v) => v.checkId === 'CHK-02')!.status, 'BLOCKED');
});

test('TC-08: Profit & Margin calculation matches Contract Value + Approved Variations - EAC', () => {
  const seed = createSeedWorkbookData();
  const res = computeWorkbook(seed);
  const expectedRevenue = seed.control.contractValue + res.profitSummary.approvedVariations;
  assert.equal(res.profitSummary.forecastRevenue, expectedRevenue);
  assert.ok(Math.abs(res.profitSummary.forecastProfit - (expectedRevenue - res.profitSummary.projectEac)) < 0.01);
  assert.ok(Math.abs(res.profitSummary.forecastMargin - res.profitSummary.forecastProfit / expectedRevenue) < 1e-9);
  assert.ok(Math.abs(res.profitSummary.projectVac - (res.evmTotals.bac - res.profitSummary.projectEac)) < 0.01);
});

test('TC-09: Reporting Date shift recalculates PV and S-Curve cumulatives across entire chain', () => {
  const seed = createSeedWorkbookData();
  const mar = computeWorkbook({ ...seed, control: { ...seed.control, reportingDate: '2026-03-31' } });
  const jun = computeWorkbook({ ...seed, control: { ...seed.control, reportingDate: '2026-06-30' } });

  assert.ok(jun.evmTotals.pv > mar.evmTotals.pv);
  assert.equal(jun.evmTotals.pv, 8500000);
  // In March, last 3 S-Curve points have cumAc === null; in June, all 6 points have cumAc !== null
  assert.equal(mar.sCurve.filter((p) => p.cumAc !== null).length, 3);
  assert.equal(jun.sCurve.filter((p) => p.cumAc !== null).length, 6);
});

test('Backup export/import round-trip & CSV template parsing work cleanly', () => {
  const seed = createSeedWorkbookData();
  const { filename, content } = createBackupJson(seed);
  assert.match(filename, /^epc-project-controls-toolkit-backup-\d{4}-\d{2}-\d{2}\.json$/);
  const validated = validateWorkbookData(JSON.parse(content));
  assert.equal(validated.ok, true);
  assert.equal(validated.data?.control.projectId, seed.control.projectId);

  const template = buildCsvTemplate('actuals');
  const parsed = parseCsvForTable('actuals', template, 'append', seed);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.rowCount, 1);
});
