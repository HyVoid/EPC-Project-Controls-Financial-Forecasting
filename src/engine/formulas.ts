import {
  CashflowPeriodRow,
  ComputedActualRow,
  ComputedBudgetRow,
  ComputedCommitmentRow,
  ComputedMapRow,
  ComputedProgressRow,
  ComputedScheduleRow,
  ComputedWBSRow,
  ComputedWorkbook,
  EVMCBSRow,
  EVMMatrixRow,
  EVMWBSRow,
  ForecastCBSRow,
  ForecastMatrixRow,
  ForecastWBSRow,
  GateStatus,
  SCurvePoint,
  ValidationCheckRow,
  WorkbookData,
} from './types';

function toDateMs(dateStr: string): number {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) return NaN;
  const [y, m, d] = dateStr.trim().split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function computeWorkbook(data: WorkbookData): ComputedWorkbook {
  const { control } = data;
  const reportingDateMs = toDateMs(control.reportingDate);

  // Master lookup sets
  const wbsIdSet = new Set(data.wbs.map((w) => w.wbsId).filter(Boolean));
  const cbsIdSet = new Set(data.cbs.map((c) => c.cbsId).filter(Boolean));
  const wbsNameById = new Map(data.wbs.map((w) => [w.wbsId, w.wbsName]));
  const cbsNameById = new Map(data.cbs.map((c) => [c.cbsId, c.cbsName]));

  // 1. Compute tbl_WBS_CBS_Map
  const mapKeyCounts = new Map<string, number>();
  const activeAllocByWbs = new Map<string, number>();
  for (const row of data.wbsCbsMap) {
    const key = `${row.wbsId}|${row.cbsId}`;
    mapKeyCounts.set(key, (mapKeyCounts.get(key) ?? 0) + 1);
    if (row.activeFlag === 'Yes') {
      activeAllocByWbs.set(row.wbsId, (activeAllocByWbs.get(row.wbsId) ?? 0) + (Number(row.budgetAllocation) || 0));
    }
  }

  let activeMapSeq = 0;
  const activeMapKeySet = new Set<string>();
  const allMapKeySet = new Set<string>();
  const mapRows: ComputedMapRow[] = data.wbsCbsMap.map((row) => {
    const mapKey = `${row.wbsId}|${row.cbsId}`;
    allMapKeySet.add(mapKey);
    const isActive = row.activeFlag === 'Yes';
    if (isActive) {
      activeMapSeq += 1;
      activeMapKeySet.add(mapKey);
    }
    const wbsTotalAlloc = activeAllocByWbs.get(row.wbsId) ?? 0;
    const allocationPct = isActive && wbsTotalAlloc > 0 ? (Number(row.budgetAllocation) || 0) / wbsTotalAlloc : 0;
    const errDupPair = (mapKeyCounts.get(mapKey) ?? 0) > 1 ? 1 : 0;
    const errMasterLink = !wbsIdSet.has(row.wbsId) || !cbsIdSet.has(row.cbsId) ? 1 : 0;
    return {
      ...row,
      allocationPct,
      mapKey,
      errDupPair,
      errMasterLink,
      activeSeq: isActive ? activeMapSeq : 0,
    };
  });

  // 2. Compute tbl_Budget
  const budgetKeyCounts = new Map<string, number>();
  const budgetKeys = data.budget.map((row) => {
    const compactPeriod = (row.plannedPeriod || '').replace(/-/g, '');
    const key = `${row.projectId}|${row.wbsId}|${row.cbsId}|${row.baselineVersion}|${compactPeriod}`;
    budgetKeyCounts.set(key, (budgetKeyCounts.get(key) ?? 0) + 1);
    return key;
  });

  const budgetRows: ComputedBudgetRow[] = data.budget.map((row, idx) => {
    const budgetKey = budgetKeys[idx];
    const isActiveBl =
      row.projectId === control.projectId &&
      row.baselineVersion === control.baselineVersion &&
      row.approvedFlag === 'Yes'
        ? 1
        : 0;
    const periodMs = toDateMs(row.plannedPeriod);
    const isPvEligible =
      isActiveBl === 1 && !Number.isNaN(periodMs) && !Number.isNaN(reportingDateMs) && periodMs <= reportingDateMs
        ? 1
        : 0;
    const errDupBudget = (budgetKeyCounts.get(budgetKey) ?? 0) > 1 ? 1 : 0;
    const errWbs = !wbsIdSet.has(row.wbsId) ? 1 : 0;
    const errCbs = !cbsIdSet.has(row.cbsId) ? 1 : 0;
    const errUnmappedPair = !allMapKeySet.has(`${row.wbsId}|${row.cbsId}`) ? 1 : 0;
    return {
      ...row,
      isActiveBl,
      isPvEligible,
      budgetKey,
      errDupBudget,
      errWbs,
      errCbs,
      errUnmappedPair,
    };
  });

  // 3. Compute tbl_WBS
  const activeBudgetByWbs = new Map<string, number>();
  for (const b of budgetRows) {
    if (b.isActiveBl === 1) {
      activeBudgetByWbs.set(b.wbsId, (activeBudgetByWbs.get(b.wbsId) ?? 0) + (Number(b.plannedValue) || 0));
    }
  }
  const mapAllocPctSumByWbs = new Map<string, number>();
  for (const m of mapRows) {
    if (m.activeFlag === 'Yes') {
      mapAllocPctSumByWbs.set(m.wbsId, (mapAllocPctSumByWbs.get(m.wbsId) ?? 0) + m.allocationPct);
    }
  }

  let leafSeq = 0;
  const wbsRows: ComputedWBSRow[] = data.wbs.map((row) => {
    const isLeaf = row.isLeafNode === 'Yes';
    if (isLeaf) leafSeq += 1;
    const bac = isLeaf ? activeBudgetByWbs.get(row.wbsId) ?? 0 : 0;
    const mapAllocSum = mapAllocPctSumByWbs.get(row.wbsId) ?? 0;
    const errAllocPct = isLeaf && bac > 0 && Math.abs(mapAllocSum - 1) > 0.0001 ? 1 : 0;
    return {
      ...row,
      bac,
      mapAllocSum,
      errAllocPct,
      leafSeq: isLeaf ? leafSeq : 0,
    };
  });

  const totalWbsBac = wbsRows.reduce((s, r) => s + r.bac, 0);

  // 4. Compute tbl_Actuals
  const txnCounts = new Map<string, number>();
  for (const a of data.actuals) {
    txnCounts.set(a.transactionId, (txnCounts.get(a.transactionId) ?? 0) + 1);
  }

  const actualRows: ComputedActualRow[] = data.actuals.map((row) => {
    const mapKey = `${row.wbsId}|${row.cbsId}`;
    const txnMs = toDateMs(row.transactionDate);
    const amountVal = row.amount === null || Number.isNaN(Number(row.amount)) ? null : Number(row.amount);
    const withinDate = !Number.isNaN(txnMs) && !Number.isNaN(reportingDateMs) && txnMs <= reportingDateMs;
    const typeIncluded =
      row.costType === 'Actual' || (row.costType === 'Accrual' && control.includeAccruals === 'Yes');
    const evmAcAmount = withinDate && typeIncluded && amountVal !== null ? amountVal : 0;
    const errWbs = !wbsIdSet.has(row.wbsId) ? 1 : 0;
    const errCbs = !cbsIdSet.has(row.cbsId) ? 1 : 0;
    const errDupTxn = (txnCounts.get(row.transactionId) ?? 0) > 1 ? 1 : 0;
    const errUnmappedPair = !allMapKeySet.has(mapKey) ? 1 : 0;
    const errAmountOrCurr = amountVal === null || row.currency !== control.projectCurrency ? 1 : 0;
    const rowExceptionFlag =
      errWbs + errCbs + errDupTxn + errUnmappedPair + errAmountOrCurr > 0 ? 'EXCEPTION' : 'OK';
    return {
      ...row,
      mapKey,
      evmAcAmount,
      errWbs,
      errCbs,
      errDupTxn,
      errUnmappedPair,
      errAmountOrCurr,
      rowExceptionFlag,
    };
  });

  const actualExceptionRows = actualRows.filter((r) => r.rowExceptionFlag === 'EXCEPTION');
  const actualExceptionCount = actualExceptionRows.length;
  const actualExceptionAmount = actualExceptionRows.reduce((s, r) => s + (Number(r.amount) || 0), 0);

  // 5. Compute tbl_Commitments
  const commitmentRows: ComputedCommitmentRow[] = data.commitments.map((row) => {
    const mapKey = `${row.wbsId}|${row.cbsId}`;
    const revised = Number(row.revisedCommitment) || 0;
    const incurred = Number(row.actualIncurred) || 0;
    const hasExplicitOut =
      row.outstandingCommitment !== null &&
      row.outstandingCommitment !== undefined &&
      !Number.isNaN(Number(row.outstandingCommitment));

    const effectiveOutstanding =
      row.status === 'Closed' || row.status === 'Cancelled'
        ? 0
        : hasExplicitOut
          ? Math.max(0, Number(row.outstandingCommitment))
          : Math.max(0, revised - incurred);

    const errWbs = !wbsIdSet.has(row.wbsId) ? 1 : 0;
    const errCbs = !cbsIdSet.has(row.cbsId) ? 1 : 0;
    const errCurrMismatch = row.currency !== control.projectCurrency ? 1 : 0;
    const errScopeMismatch = !allMapKeySet.has(mapKey) ? 1 : 0;
    const eligibleCommCoverage = errCurrMismatch === 0 && errScopeMismatch === 0 ? effectiveOutstanding : 0;

    const closedWithBalance =
      (row.status === 'Closed' || row.status === 'Cancelled') &&
      hasExplicitOut &&
      Number(row.outstandingCommitment) > 0.01;
    const openFormulaMismatch =
      row.status === 'Open' && Math.abs(effectiveOutstanding - (revised - incurred)) > 1;
    const warnBalanceStatus = closedWithBalance || openFormulaMismatch ? 1 : 0;

    return {
      ...row,
      mapKey,
      effectiveOutstanding,
      errWbs,
      errCbs,
      errCurrMismatch,
      errScopeMismatch,
      eligibleCommCoverage,
      warnBalanceStatus,
    };
  });

  // 6. Compute tbl_Progress & tbl_Schedule
  const progressWbsCounts = new Map<string, number>();
  for (const p of data.progress) {
    progressWbsCounts.set(p.wbsId, (progressWbsCounts.get(p.wbsId) ?? 0) + 1);
  }
  const wbsBacMap = new Map(wbsRows.map((w) => [w.wbsId, w.bac]));

  const progressRows: ComputedProgressRow[] = data.progress.map((row) => {
    const wbsBac = wbsBacMap.get(row.wbsId) ?? 0;
    const bacWeight = totalWbsBac > 0 ? wbsBac / totalWbsBac : 0;
    const effectiveWeight = row.progressWeight !== null ? row.progressWeight : bacWeight;
    const errWbs = !wbsIdSet.has(row.wbsId) ? 1 : 0;
    const errDupWbs = (progressWbsCounts.get(row.wbsId) ?? 0) > 1 ? 1 : 0;
    const errBounds =
      row.actualProgress < 0 || row.actualProgress > 1 || row.plannedProgress < 0 || row.plannedProgress > 1 ? 1 : 0;
    const warnWeightDiff = row.progressWeight !== null && Math.abs(row.progressWeight - bacWeight) > 0.005 ? 1 : 0;
    return {
      ...row,
      bacWeight,
      effectiveWeight,
      errWbs,
      errDupWbs,
      errBounds,
      warnWeightDiff,
    };
  });
  const totalProgressWeight = progressRows.reduce((s, r) => s + r.effectiveWeight, 0);

  const scheduleRows: ComputedScheduleRow[] = data.schedule.map((row) => {
    const bFinish = toDateMs(row.baselineFinish);
    const fFinish = toDateMs(row.forecastFinish);
    const scheduleSlipDays =
      !Number.isNaN(bFinish) && !Number.isNaN(fFinish) ? Math.round((fFinish - bFinish) / 86400000) : 0;
    const errWbs = !wbsIdSet.has(row.wbsId) ? 1 : 0;
    return {
      ...row,
      scheduleSlipDays,
      errWbs,
    };
  });

  // 7. Compute 07_EVM_ENGINE
  // Layer 1: tbl_EVM_WBS (all leaf WBS nodes)
  const leafWbsNodes = wbsRows.filter((w) => w.isLeafNode === 'Yes');

  const evmWbs: EVMWBSRow[] = leafWbsNodes.map((wbs) => {
    const bac = budgetRows
      .filter((b) => b.wbsId === wbs.wbsId && b.isActiveBl === 1)
      .reduce((s, b) => s + (Number(b.plannedValue) || 0), 0);
    const pv = budgetRows
      .filter((b) => b.wbsId === wbs.wbsId && b.isPvEligible === 1)
      .reduce((s, b) => s + (Number(b.plannedValue) || 0), 0);
    const actualPct = progressRows
      .filter((p) => p.wbsId === wbs.wbsId)
      .reduce((s, p) => s + (Number(p.actualProgress) || 0), 0);
    const ev = bac * actualPct;

    const acActual = actualRows
      .filter((a) => a.wbsId === wbs.wbsId && a.costType === 'Actual')
      .reduce((s, a) => s + a.evmAcAmount, 0);
    const acAccrual = actualRows
      .filter((a) => a.wbsId === wbs.wbsId && a.costType === 'Accrual')
      .reduce((s, a) => s + a.evmAcAmount, 0);
    const ac = acActual + acAccrual;

    const cv = ev - ac;
    const sv = ev - pv;
    const cpi = ac === 0 ? (ev > 0 ? 9.99 : 1) : ev / ac;
    const spi = pv === 0 ? (ev > 0 ? 9.99 : 1) : ev / pv;
    const tcpiBac = bac - ac <= 0 ? null : (bac - ev) / (bac - ac);

    const cpiAlert = ac === 0 ? 'Not Started' : cpi < control.cpiThreshold ? 'ALERT' : 'OK';
    const spiAlert = pv === 0 ? 'Not Started' : spi < control.spiThreshold ? 'ALERT' : 'OK';

    return {
      wbsId: wbs.wbsId,
      wbsName: wbs.wbsName,
      bac,
      pv,
      actualPct,
      ev,
      acActual,
      acAccrual,
      ac,
      cv,
      sv,
      cpi,
      spi,
      tcpiBac,
      cpiAlert,
      spiAlert,
    };
  });

  const evByWbs = new Map(evmWbs.map((r) => [r.wbsId, r.ev]));
  const progressCbsMap = new Map(data.progressCbs.map((p) => [`${p.wbsId}|${p.cbsId}`, p.actualProgress]));

  // Layer 2: tbl_EVM_Matrix (active WBS x CBS pairs)
  const activeMapRows = mapRows.filter((m) => m.activeFlag === 'Yes');
  const evmMatrix: EVMMatrixRow[] = activeMapRows.map((m) => {
    const bac = budgetRows
      .filter((b) => b.wbsId === m.wbsId && b.cbsId === m.cbsId && b.isActiveBl === 1)
      .reduce((s, b) => s + (Number(b.plannedValue) || 0), 0);
    const pv = budgetRows
      .filter((b) => b.wbsId === m.wbsId && b.cbsId === m.cbsId && b.isPvEligible === 1)
      .reduce((s, b) => s + (Number(b.plannedValue) || 0), 0);

    const wbsEv = evByWbs.get(m.wbsId) ?? 0;
    const evDerived =
      control.cbsEvMode === 'Allocated (Default)'
        ? wbsEv * m.allocationPct
        : bac * (progressCbsMap.get(m.mapKey) ?? 0);
    const evBasisTag =
      control.cbsEvMode === 'Allocated (Default)' ? 'Derived (Budget Alloc)' : 'Independent CBS';

    const ac = actualRows
      .filter((a) => a.wbsId === m.wbsId && a.cbsId === m.cbsId)
      .reduce((s, a) => s + a.evmAcAmount, 0);

    const eligibleOpenComm = commitmentRows
      .filter((c) => c.wbsId === m.wbsId && c.cbsId === m.cbsId)
      .reduce((s, c) => s + c.eligibleCommCoverage, 0);
    const totalEffectiveComm = commitmentRows
      .filter((c) => c.wbsId === m.wbsId && c.cbsId === m.cbsId)
      .reduce((s, c) => s + c.effectiveOutstanding, 0);
    const pendingVerifyComm = Math.max(0, totalEffectiveComm - eligibleOpenComm);
    const cvDerived = evDerived - ac;

    return {
      wbsId: m.wbsId,
      wbsName: wbsNameById.get(m.wbsId) ?? m.wbsId,
      cbsId: m.cbsId,
      cbsName: cbsNameById.get(m.cbsId) ?? m.cbsId,
      mapKey: m.mapKey,
      bac,
      pv,
      allocationPct: m.allocationPct,
      evDerived,
      evBasisTag,
      ac,
      eligibleOpenComm,
      pendingVerifyComm,
      cvDerived,
    };
  });

  // Layer 3: tbl_EVM_CBS
  const evmCbs: EVMCBSRow[] = data.cbs
    .filter((c) => c.activeFlag === 'Yes')
    .map((c) => {
      const matching = evmMatrix.filter((m) => m.cbsId === c.cbsId);
      const bac = matching.reduce((s, m) => s + m.bac, 0);
      const pv = matching.reduce((s, m) => s + m.pv, 0);
      const evDerived = matching.reduce((s, m) => s + m.evDerived, 0);
      const ac = matching.reduce((s, m) => s + m.ac, 0);
      const eligibleOpenComm = matching.reduce((s, m) => s + m.eligibleOpenComm, 0);
      const pendingVerifyComm = matching.reduce((s, m) => s + m.pendingVerifyComm, 0);
      const cvDerived = evDerived - ac;
      const cbsCpi = ac === 0 ? 1 : evDerived / ac;
      return {
        cbsId: c.cbsId,
        cbsName: c.cbsName,
        bac,
        pv,
        evDerived,
        ac,
        eligibleOpenComm,
        pendingVerifyComm,
        cvDerived,
        cbsCpi,
      };
    });

  // Project-level EVM totals (strictly weighted SUM(EV)/SUM(AC) and SUM(EV)/SUM(PV))
  const projBac = evmWbs.reduce((s, r) => s + r.bac, 0);
  const projPv = evmWbs.reduce((s, r) => s + r.pv, 0);
  const projEv = evmWbs.reduce((s, r) => s + r.ev, 0);
  const projAcActual = evmWbs.reduce((s, r) => s + r.acActual, 0);
  const projAcAccrual = evmWbs.reduce((s, r) => s + r.acAccrual, 0);
  const projAc = evmWbs.reduce((s, r) => s + r.ac, 0);
  const projCv = projEv - projAc;
  const projSv = projEv - projPv;
  const projCpi = projAc > 0 ? projEv / projAc : 0;
  const projSpi = projPv > 0 ? projEv / projPv : 0;
  const projTcpiBac = projBac - projAc <= 0 ? null : (projBac - projEv) / (projBac - projAc);
  const overallActualPct = projBac > 0 ? projEv / projBac : 0;
  const overallPlannedPct = projBac > 0 ? projPv / projBac : 0;
  const totalEligibleOpenComm = evmMatrix.reduce((s, r) => s + r.eligibleOpenComm, 0);
  const totalPendingVerifyComm = evmMatrix.reduce((s, r) => s + r.pendingVerifyComm, 0);

  // 3-layer EVM Reconciliation Bar
  const matrixBacSum = evmMatrix.reduce((s, r) => s + r.bac, 0);
  const cbsBacSum = evmCbs.reduce((s, r) => s + r.bac, 0);
  const matrixAcSum = evmMatrix.reduce((s, r) => s + r.ac, 0);
  const cbsAcSum = evmCbs.reduce((s, r) => s + r.ac, 0);
  const matrixEvSum = evmMatrix.reduce((s, r) => s + r.evDerived, 0);

  const diffBac = Math.abs(projBac - matrixBacSum) + Math.abs(projBac - cbsBacSum);
  const diffAc = Math.abs(projAc - matrixAcSum) + Math.abs(projAc - cbsAcSum);
  const diffEv = control.cbsEvMode === 'Allocated (Default)' ? Math.abs(projEv - matrixEvSum) : 0;
  const evmReconTotal = diffBac + diffAc + diffEv;

  // 8. Compute 08_FORECAST_ENGINE
  // Stage A: tbl_Forecast_WBS
  const forecastWbs: ForecastWBSRow[] = evmWbs.map((e) => {
    const eacBudget = e.ac + Math.max(0, e.bac - e.ev);
    const eacCpi =
      e.ev === 0 ? Math.max(e.bac, e.ac) : e.cpi <= 0 ? eacBudget : e.ac + Math.max(0, e.bac - e.ev) / e.cpi;
    const eacCpiSpi =
      e.ev === 0 || e.cpi * e.spi <= 0
        ? eacCpi
        : e.ac + Math.max(0, e.bac - e.ev) / (e.cpi * e.spi);

    const eacSelected =
      control.eacMethod === 'CPI'
        ? eacCpi
        : control.eacMethod === 'CPI*SPI'
          ? eacCpiSpi
          : eacBudget;

    const etcWbs = Math.max(0, eacSelected - e.ac);
    const costVarianceVac = e.bac - eacSelected;
    const eligibleOpenComm = evmMatrix
      .filter((m) => m.wbsId === e.wbsId)
      .reduce((s, m) => s + m.eligibleOpenComm, 0);
    const commCoverageAlert =
      eligibleOpenComm > etcWbs + 0.01 ? 'REVIEW: Open Comm > ETC' : 'OK';

    return {
      wbsId: e.wbsId,
      wbsName: e.wbsName,
      bac: e.bac,
      ev: e.ev,
      ac: e.ac,
      cpi: e.cpi,
      spi: e.spi,
      eacBudget,
      eacCpi,
      eacCpiSpi,
      eacSelected,
      etcWbs,
      costVarianceVac,
      eligibleOpenComm,
      commCoverageAlert,
    };
  });

  // Stage B: tbl_Forecast_Matrix (Effective Remaining Base Allocation)
  const wbsEtcMap = new Map(forecastWbs.map((f) => [f.wbsId, f.etcWbs]));
  const preliminaryMatrix = evmMatrix.map((m) => {
    const remBudget = Math.max(0, m.bac - m.ac);
    const allocBase = Math.max(remBudget, m.eligibleOpenComm);
    return { ...m, remBudget, allocBase };
  });

  const wbsBaseSumMap = new Map<string, number>();
  for (const pm of preliminaryMatrix) {
    wbsBaseSumMap.set(pm.wbsId, (wbsBaseSumMap.get(pm.wbsId) ?? 0) + pm.allocBase);
  }

  const forecastMatrix: ForecastMatrixRow[] = preliminaryMatrix.map((pm) => {
    const wbsBaseSum = wbsBaseSumMap.get(pm.wbsId) ?? 0;
    const wbsEtcTotal = wbsEtcMap.get(pm.wbsId) ?? 0;
    const etcAllocated =
      wbsBaseSum > 0 ? wbsEtcTotal * (pm.allocBase / wbsBaseSum) : wbsEtcTotal * pm.allocationPct;
    const eacMatrix = pm.ac + etcAllocated;
    const uncommittedEtc = Math.max(0, etcAllocated - pm.eligibleOpenComm);
    const vacMatrix = pm.bac - eacMatrix;
    const commCheckStatus =
      pm.pendingVerifyComm > 0.01
        ? 'PENDING VERIFY (Scope/FX)'
        : pm.eligibleOpenComm > etcAllocated + 0.01
          ? 'FLAG: Comm > ETC'
          : 'OK';

    return {
      wbsId: pm.wbsId,
      wbsName: pm.wbsName,
      cbsId: pm.cbsId,
      cbsName: pm.cbsName,
      mapKey: pm.mapKey,
      bac: pm.bac,
      ac: pm.ac,
      eligibleOpenComm: pm.eligibleOpenComm,
      pendingVerifyComm: pm.pendingVerifyComm,
      remBudget: pm.remBudget,
      allocBase: pm.allocBase,
      wbsBaseSum,
      wbsEtcTotal,
      etcAllocated,
      eacMatrix,
      uncommittedEtc,
      vacMatrix,
      commCheckStatus,
    };
  });

  // Stage C: tbl_Forecast_CBS
  const forecastCbs: ForecastCBSRow[] = data.cbs
    .filter((c) => c.activeFlag === 'Yes')
    .map((c) => {
      const rows = forecastMatrix.filter((m) => m.cbsId === c.cbsId);
      const bac = rows.reduce((s, r) => s + r.bac, 0);
      const ac = rows.reduce((s, r) => s + r.ac, 0);
      const eligibleOpenComm = rows.reduce((s, r) => s + r.eligibleOpenComm, 0);
      const pendingVerifyComm = rows.reduce((s, r) => s + r.pendingVerifyComm, 0);
      const uncommittedEtc = rows.reduce((s, r) => s + r.uncommittedEtc, 0);
      const etcAllocated = rows.reduce((s, r) => s + r.etcAllocated, 0);
      const eacMatrix = rows.reduce((s, r) => s + r.eacMatrix, 0);
      const vac = bac - eacMatrix;
      return {
        cbsId: c.cbsId,
        cbsName: c.cbsName,
        bac,
        ac,
        eligibleOpenComm,
        pendingVerifyComm,
        uncommittedEtc,
        etcAllocated,
        eacMatrix,
        vac,
      };
    });

  const projectEac = forecastWbs.reduce((s, r) => s + r.eacSelected, 0);
  const projectEtc = forecastWbs.reduce((s, r) => s + r.etcWbs, 0);
  const matrixEacSum = forecastMatrix.reduce((s, r) => s + r.eacMatrix, 0);
  const cbsEacSum = forecastCbs.reduce((s, r) => s + r.eacMatrix, 0);
  const matrixEtcSum = forecastMatrix.reduce((s, r) => s + r.etcAllocated, 0);

  const forecastReconciliation = {
    diffEacWbsMatrix: Math.abs(projectEac - matrixEacSum),
    diffEacWbsCbs: Math.abs(projectEac - cbsEacSum),
    diffEtcWbsMatrix: Math.abs(projectEtc - matrixEtcSum),
    totalDiff:
      Math.abs(projectEac - matrixEacSum) +
      Math.abs(projectEac - cbsEacSum) +
      Math.abs(projectEtc - matrixEtcSum),
  };

  // Profit Forecast Block
  const approvedVariations = data.variations
    .filter((v) => v.status === 'Approved')
    .reduce((s, v) => s + (Number(v.amount) || 0), 0);
  const pendingVariations = data.variations
    .filter((v) => v.status === 'Pending')
    .reduce((s, v) => s + (Number(v.amount) || 0), 0);
  const forecastRevenue = (Number(control.contractValue) || 0) + approvedVariations;
  const projectVac = projBac - projectEac;
  const forecastProfit = forecastRevenue - projectEac;
  const forecastMargin = forecastRevenue > 0 ? forecastProfit / forecastRevenue : 0;

  const eacBudgetTotal = forecastWbs.reduce((s, r) => s + r.eacBudget, 0);
  const eacCpiTotal = forecastWbs.reduce((s, r) => s + r.eacCpi, 0);
  const eacCpiSpiTotal = forecastWbs.reduce((s, r) => s + r.eacCpiSpi, 0);

  // P1 Cashflow Module
  const cfValidRows = data.cashflowAssumptions.filter((c) => Boolean(c.forecastPeriod));
  const cfStatus: 'NO PAYMENT PLAN PROVIDED' | 'ACTIVE' =
    cfValidRows.length === 0 ? 'NO PAYMENT PLAN PROVIDED' : 'ACTIVE';
  const cfPeriodSet = Array.from(new Set(cfValidRows.map((c) => c.forecastPeriod))).sort();
  let runningCf = 0;
  const cfPeriods: CashflowPeriodRow[] = cfPeriodSet.map((period) => {
    const inflows = cfValidRows
      .filter((c) => c.forecastPeriod === period)
      .reduce((s, c) => s + (Number(c.expectedReceipt) || 0), 0);
    const outflows = cfValidRows
      .filter((c) => c.forecastPeriod === period)
      .reduce((s, c) => s + (Number(c.expectedPayment) || 0), 0);
    const netCashFlow = inflows - outflows;
    runningCf += netCashFlow;
    return { period, inflows, outflows, netCashFlow, cumulativeCf: runningCf };
  });
  const totalInflows = cfPeriods.reduce((s, r) => s + r.inflows, 0);
  const totalOutflows = cfPeriods.reduce((s, r) => s + r.outflows, 0);

  // P1 Risks, Contingency, FX
  const risksComputed = data.risks.map((r) => ({
    ...r,
    emv: (Number(r.probability) || 0) * (Number(r.costImpact) || 0),
  }));
  const totalRiskEmv = risksComputed.reduce((s, r) => s + r.emv, 0);

  const contingencyComputed = data.contingency.map((c) => ({
    ...c,
    remaining: (Number(c.original) || 0) - (Number(c.used) || 0),
  }));
  const totalContingencyRemaining = contingencyComputed.reduce((s, c) => s + c.remaining, 0);

  const fxComputed = data.fx.map((f) => ({
    ...f,
    fxImpact: ((Number(f.currentRate) || 0) - (Number(f.baselineRate) || 0)) * (Number(f.exposure) || 0),
  }));
  const totalFxImpact = fxComputed.reduce((s, f) => s + f.fxImpact, 0);

  // Helper Chart Tables
  const activeBudgetPeriods = Array.from(
    new Set(budgetRows.filter((b) => b.isActiveBl === 1 && b.plannedPeriod).map((b) => b.plannedPeriod))
  ).sort();

  let runningPv = 0;
  let lastReportingIdx = -1;
  activeBudgetPeriods.forEach((p, idx) => {
    const pMs = toDateMs(p);
    if (!Number.isNaN(pMs) && !Number.isNaN(reportingDateMs) && pMs <= reportingDateMs) {
      lastReportingIdx = idx;
    }
  });

  const sCurve: SCurvePoint[] = activeBudgetPeriods.map((period, idx) => {
    const periodPv = budgetRows
      .filter((b) => b.isActiveBl === 1 && b.plannedPeriod === period)
      .reduce((s, b) => s + (Number(b.plannedValue) || 0), 0);
    runningPv += periodPv;

    const pMs = toDateMs(period);
    const isUpToReporting = !Number.isNaN(pMs) && !Number.isNaN(reportingDateMs) && pMs <= reportingDateMs;
    const cumAc = isUpToReporting
      ? actualRows
          .filter((a) => {
            const tMs = toDateMs(a.transactionDate);
            return !Number.isNaN(tMs) && tMs <= pMs;
          })
          .reduce((s, a) => s + a.evmAcAmount, 0)
      : null;

    const currentEvPoint = idx === lastReportingIdx ? projEv : null;
    const finalEacPoint = idx === activeBudgetPeriods.length - 1 ? projectEac : null;

    return {
      period,
      cumPv: round2(runningPv),
      cumAc: cumAc !== null ? round2(cumAc) : null,
      currentEvPoint: currentEvPoint !== null ? round2(currentEvPoint) : null,
      finalEacPoint: finalEacPoint !== null ? round2(finalEacPoint) : null,
    };
  });

  const cbsStack = forecastCbs.map((c) => ({
    cbsId: c.cbsId,
    cbsName: c.cbsName,
    ac: c.ac,
    eligibleOpenComm: c.eligibleOpenComm,
    uncommittedEtc: c.uncommittedEtc,
    bac: c.bac,
    eac: c.eacMatrix,
  }));

  // 9. Compute 01_CONTROL_PANEL — 11 Mandatory Validation Checks (CHK-01 .. CHK-11)
  const chk01Errors = budgetRows.filter((b) => b.projectId !== control.projectId).length;
  const chk02Errors =
    budgetRows.reduce((s, r) => s + r.errWbs, 0) +
    actualRows.reduce((s, r) => s + r.errWbs, 0) +
    commitmentRows.reduce((s, r) => s + r.errWbs, 0) +
    progressRows.reduce((s, r) => s + r.errWbs, 0) +
    scheduleRows.reduce((s, r) => s + r.errWbs, 0);
  const chk03Errors =
    budgetRows.reduce((s, r) => s + r.errCbs, 0) +
    actualRows.reduce((s, r) => s + r.errCbs, 0) +
    commitmentRows.reduce((s, r) => s + r.errCbs, 0);
  const chk04Errors =
    actualRows.reduce((s, r) => s + r.errDupTxn, 0) +
    budgetRows.reduce((s, r) => s + r.errDupBudget, 0) +
    progressRows.reduce((s, r) => s + r.errDupWbs, 0);

  const activeMapBudgetSum = mapRows
    .filter((m) => m.activeFlag === 'Yes')
    .reduce((s, m) => s + (Number(m.budgetAllocation) || 0), 0);
  const activeBudgetPvSum = budgetRows
    .filter((b) => b.isActiveBl === 1)
    .reduce((s, b) => s + (Number(b.plannedValue) || 0), 0);

  // Pair-level budget vs map allocation check
  let pairReconMismatch = 0;
  for (const m of activeMapRows) {
    const pairBudget = budgetRows
      .filter((b) => b.isActiveBl === 1 && b.wbsId === m.wbsId && b.cbsId === m.cbsId)
      .reduce((s, b) => s + (Number(b.plannedValue) || 0), 0);
    if (Math.abs(pairBudget - (Number(m.budgetAllocation) || 0)) > 0.01) {
      pairReconMismatch += 1;
    }
  }

  const chk05Errors =
    Math.abs(totalWbsBac - activeMapBudgetSum) > 0.01 ||
    Math.abs(totalWbsBac - activeBudgetPvSum) > 0.01 ||
    evmReconTotal > 0.01 ||
    pairReconMismatch > 0
      ? Math.max(1, pairReconMismatch)
      : 0;

  const progressCbsBoundsErrors =
    control.cbsEvMode === 'Independent CBS'
      ? data.progressCbs.filter((p) => p.actualProgress < 0 || p.actualProgress > 1).length
      : 0;
  const chk06Errors =
    progressRows.reduce((s, r) => s + r.errBounds, 0) + progressCbsBoundsErrors;

  const baselineStartTimes = scheduleRows
    .map((s) => toDateMs(s.baselineStart))
    .filter((t) => !Number.isNaN(t));
  const minBaselineStart = baselineStartTimes.length > 0 ? Math.min(...baselineStartTimes) : NaN;
  const reportingBlank = Number.isNaN(reportingDateMs);
  const reportingBeforeStart = !reportingBlank && !Number.isNaN(minBaselineStart) && reportingDateMs < minBaselineStart;
  const chk07Errors = reportingBlank || reportingBeforeStart ? 1 : 0;
  const chk07EffectiveSeverity = reportingBlank ? 'BLOCKED' : control.chk07Severity;

  const chk08Errors = actualRows.reduce((s, r) => s + r.errAmountOrCurr, 0);
  const chk09Errors = commitmentRows.reduce(
    (s, r) => s + r.warnBalanceStatus + r.errCurrMismatch + r.errScopeMismatch,
    0
  );
  const unbudgetedCostCount = evmWbs.filter((e) => e.ac > 0 && e.bac === 0).length;
  const chk10Errors = projBac <= 0 || unbudgetedCostCount > 0 ? Math.max(1, unbudgetedCostCount) : 0;

  const chk11Errors =
    wbsRows.reduce((s, r) => s + r.errAllocPct, 0) +
    mapRows.reduce((s, r) => s + r.errDupPair + r.errMasterLink, 0) +
    actualRows.reduce((s, r) => s + r.errUnmappedPair, 0) +
    budgetRows.reduce((s, r) => s + r.errUnmappedPair, 0);

  const validations: ValidationCheckRow[] = [
    {
      checkId: 'CHK-01',
      name: 'Project ID Consistency',
      description: 'All active budget baseline records match Control Panel Project ID.',
      severity: 'BLOCKED',
      errorCount: chk01Errors,
      status: chk01Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'budget',
    },
    {
      checkId: 'CHK-02',
      name: 'WBS ID Master Existence',
      description: 'Every WBS ID across Budget, Actuals, Commitments, Progress, and Schedule exists in WBS master.',
      severity: 'BLOCKED',
      errorCount: chk02Errors,
      status: chk02Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'structure',
    },
    {
      checkId: 'CHK-03',
      name: 'CBS ID Master Existence',
      description: 'Every CBS ID across Budget, Actuals, and Commitments exists in CBS master.',
      severity: 'BLOCKED',
      errorCount: chk03Errors,
      status: chk03Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'structure',
    },
    {
      checkId: 'CHK-04',
      name: 'Unique Transaction & Key Integrity',
      description: 'No duplicate Transaction IDs in Actuals, duplicate period keys in Budget, or duplicate WBS rows in Progress.',
      severity: 'BLOCKED',
      errorCount: chk04Errors,
      status: chk04Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'actuals',
    },
    {
      checkId: 'CHK-05',
      name: 'WBS / CBS Budget Reconciliation',
      description: 'Leaf WBS BAC strictly reconciles with WBS x CBS Map allocations, active Budget baseline, and EVM rollups.',
      severity: 'BLOCKED',
      errorCount: chk05Errors,
      status: chk05Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'budget',
    },
    {
      checkId: 'CHK-06',
      name: 'Physical Progress Bounds (0%–100%)',
      description: 'All planned and actual physical progress percentages stay strictly within 0% to 100%.',
      severity: 'BLOCKED',
      errorCount: chk06Errors,
      status: chk06Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'progress',
    },
    {
      checkId: 'CHK-07',
      name: 'Reporting Date vs. Baseline Start',
      description: 'Reporting Date is populated and not earlier than the earliest schedule Baseline Start date.',
      severity: chk07EffectiveSeverity,
      errorCount: chk07Errors,
      status: chk07Errors > 0 ? chk07EffectiveSeverity : 'PASS',
      targetSheet: 'control',
    },
    {
      checkId: 'CHK-08',
      name: 'Actual Cost Amount & Currency Integrity',
      description: 'All actual cost transactions have numeric amounts and match the Project Currency.',
      severity: 'BLOCKED',
      errorCount: chk08Errors,
      status: chk08Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'actuals',
    },
    {
      checkId: 'CHK-09',
      name: 'Commitment Balance, Status & Scope Consistency',
      description: 'Flags Closed/Cancelled POs with remaining balance, Open PO balance mismatches, or cross-currency/unmapped POs.',
      severity: 'WARNING',
      errorCount: chk09Errors,
      status: chk09Errors > 0 ? 'WARNING' : 'PASS',
      targetSheet: 'commitments',
    },
    {
      checkId: 'CHK-10',
      name: 'EVM Readiness & Unbudgeted Cost Gate',
      description: 'Total Project BAC > 0 and no actual cost is booked to a zero-budget WBS control package.',
      severity: 'BLOCKED',
      errorCount: chk10Errors,
      status: chk10Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'evm',
    },
    {
      checkId: 'CHK-11',
      name: 'WBS–CBS Mapping Completeness',
      description: 'Active WBS–CBS allocations sum to 100% per budgeted leaf WBS with zero duplicate or unmapped pairs.',
      severity: 'BLOCKED',
      errorCount: chk11Errors,
      status: chk11Errors > 0 ? 'BLOCKED' : 'PASS',
      targetSheet: 'structure',
    },
  ];

  const blockedCount = validations.filter((v) => v.status === 'BLOCKED').length;
  const warningCount = validations.filter((v) => v.status === 'WARNING').length;
  const modelStatus: GateStatus = blockedCount > 0 ? 'BLOCKED' : warningCount > 0 ? 'WARNING' : 'PASS';

  const validationStatusText =
    blockedCount > 0
      ? `FAILED (${blockedCount} BLOCKED)`
      : warningCount > 0
        ? `PASSED WITH WARNINGS (${warningCount})`
        : 'ALL CHECKS PASSED';

  const evmReadyText =
    projBac > 0 && projPv > 0 && projEv >= 0 && blockedCount === 0
      ? 'YES - FULL EVM READY'
      : 'NO - INCOMPLETE';

  const effectiveConfidence =
    modelStatus === 'BLOCKED'
      ? 'INVALID (BLOCKED)'
      : modelStatus === 'WARNING'
        ? `CAUTION - ${control.forecastConfidence}`
        : control.forecastConfidence;

  return {
    wbsRows,
    mapRows,
    budgetRows,
    actualRows,
    commitmentRows,
    progressRows,
    scheduleRows,
    actualExceptionCount,
    actualExceptionAmount,
    totalProgressWeight,
    evmWbs,
    evmMatrix,
    evmCbs,
    evmTotals: {
      bac: projBac,
      pv: projPv,
      ev: projEv,
      acActual: projAcActual,
      acAccrual: projAcAccrual,
      ac: projAc,
      cv: projCv,
      sv: projSv,
      cpi: projCpi,
      spi: projSpi,
      tcpiBac: projTcpiBac,
      overallActualPct,
      overallPlannedPct,
      eligibleOpenComm: totalEligibleOpenComm,
      pendingVerifyComm: totalPendingVerifyComm,
    },
    evmReconciliation: {
      diffBac,
      diffAc,
      diffEv,
      totalDiff: evmReconTotal,
    },
    forecastWbs,
    forecastMatrix,
    forecastCbs,
    forecastReconciliation,
    profitSummary: {
      originalContractValue: Number(control.contractValue) || 0,
      approvedVariations,
      pendingVariations,
      forecastRevenue,
      projectEac,
      projectEtc,
      projectVac,
      forecastProfit,
      forecastMargin,
      eacBudgetTotal,
      eacCpiTotal,
      eacCpiSpiTotal,
    },
    cashflow: {
      status: cfStatus,
      periods: cfPeriods,
      totalInflows,
      totalOutflows,
      endingCash: runningCf,
    },
    risksComputed,
    totalRiskEmv,
    contingencyComputed,
    totalContingencyRemaining,
    fxComputed,
    totalFxImpact,
    sCurve,
    cbsStack,
    validations,
    gate: {
      blockedCount,
      warningCount,
      validationStatusText,
      evmReadyText,
      modelStatus,
      effectiveConfidence,
    },
  };
}
