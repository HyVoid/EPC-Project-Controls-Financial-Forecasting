import React, { useState } from 'react';
import { ArrowRight, ShieldAlert, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ComputedWorkbook, EACMethod, SheetId, WorkbookData } from '../engine/types';
import { formatCurrency, formatNumber, formatPercent } from '../engine/format';
import { ActionButton, InlineBar, InsightBlock, SectionHeader, SheetCard, StatusPill } from '../components/ui';
import { CBSStackChart, SCurveChart, WBSQuadrantBubbleChart } from '../components/Charts';
import { ExcelToolkitCallout } from '../components/ExcelCta';

export function ExecutiveDashboardView({
  workbook,
  computed,
  onNavigate,
  onChangeEacMethod,
}: {
  workbook: WorkbookData;
  computed: ComputedWorkbook;
  onNavigate: (sheet: SheetId) => void;
  onChangeEacMethod: (method: EACMethod) => void;
}) {
  const [selectedWbs, setSelectedWbs] = useState<string>('ALL');
  const [selectedCbs, setSelectedCbs] = useState<string>('ALL');
  const [focusedPairKey, setFocusedPairKey] = useState<string | null>(null);

  const { control } = workbook;
  const { gate, evmTotals, profitSummary } = computed;
  const isBlocked = gate.modelStatus === 'BLOCKED';
  const isWarning = gate.modelStatus === 'WARNING';
  const currency = control.projectCurrency;

  const filteredMatrix = computed.forecastMatrix.filter((row) => {
    const matchWbs = selectedWbs === 'ALL' || row.wbsId === selectedWbs;
    const matchCbs = selectedCbs === 'ALL' || row.cbsId === selectedCbs;
    return matchWbs && matchCbs;
  });

  const filteredTotals = filteredMatrix.reduce(
    (acc, r) => ({
      bac: acc.bac + r.bac,
      ac: acc.ac + r.ac,
      eligibleOpenComm: acc.eligibleOpenComm + r.eligibleOpenComm,
      uncommittedEtc: acc.uncommittedEtc + r.uncommittedEtc,
      eacMatrix: acc.eacMatrix + r.eacMatrix,
      vacMatrix: acc.vacMatrix + r.vacMatrix,
    }),
    { bac: 0, ac: 0, eligibleOpenComm: 0, uncommittedEtc: 0, eacMatrix: 0, vacMatrix: 0 }
  );

  const maxMatrixEac = Math.max(1, ...filteredMatrix.map((r) => Math.max(r.bac, r.eacMatrix)));
  const totalUncommittedEtc = computed.forecastMatrix.reduce((s, r) => s + r.uncommittedEtc, 0);

  const alertWbsRows = computed.evmWbs.filter((r) => r.cpiAlert === 'ALERT' || r.spiAlert === 'ALERT');
  const commAlertRows = computed.forecastMatrix.filter((r) => r.commCheckStatus !== 'OK');
  const failingChecks = computed.validations.filter((v) => v.status !== 'PASS');

  const focusedPair = focusedPairKey
    ? computed.forecastMatrix.find((r) => r.mapKey === focusedPairKey) ?? null
    : null;

  return (
    <div className="tw-view-enter space-y-6">
      {/* Governance Banner */}
      <SectionHeader
        sheetCode="09_EXECUTIVE_DASHBOARD · Management Decision View"
        title={control.projectName || 'Unnamed EPC Project'}
        subtitle={`${control.projectId} · ${control.contractType} · Reporting Date: ${control.reportingDate || 'Not Set'} · Active Model: ${control.eacMethod} · EV Basis: ${control.cbsEvMode}`}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-0.5 rounded-lg" style={{ backgroundColor: 'var(--brand-6)' }} role="group" aria-label="Switch EAC Model">
              {(['Budget-based', 'CPI', 'CPI*SPI'] as EACMethod[]).map((method) => {
                const active = control.eacMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => onChangeEacMethod(method)}
                    className="px-2.5 py-1 rounded-md text-[11.5px] font-medium whitespace-nowrap cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--surface)' : 'transparent',
                      color: active ? 'var(--accent)' : 'var(--brand-65)',
                      boxShadow: active ? 'var(--shadow-card)' : 'none',
                    }}
                  >
                    {method === 'CPI*SPI' ? 'CPI × SPI' : method}
                  </button>
                );
              })}
            </div>
            <div className="text-right text-[12px]">
              <div style={{ color: 'var(--muted)' }}>Forecast Confidence</div>
              <div className="font-semibold" style={{ color: 'var(--brand)' }} data-testid="dashboard-confidence">
                {gate.effectiveConfidence}
              </div>
            </div>
            <StatusPill label={gate.modelStatus} />
            <ActionButton variant="secondary" onClick={() => onNavigate('control')}>
              Control Panel
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </ActionButton>
          </div>
        }
      />

      {/* Gate Enforcement Banner */}
      {isBlocked && (
        <div
          className="rounded-xl px-5 py-4 flex flex-wrap items-center justify-between gap-4"
          style={{ backgroundColor: 'var(--danger-12)', color: 'var(--danger-text)' }}
          role="alert"
          data-testid="blocked-gate-banner"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <div className="font-semibold text-[14px]">
                BLOCKED — Official EAC, ETC, Forecast Profit &amp; Margin are masked
              </div>
              <div className="text-[13px] mt-0.5">
                {gate.blockedCount} fatal validation check(s) failed in 01_CONTROL_PANEL. Resolve blocking data errors to release official executive forecasts.
              </div>
            </div>
          </div>
          <ActionButton variant="danger" onClick={() => onNavigate('control')}>
            Inspect Blocking Checks
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </ActionButton>
        </div>
      )}

      {isWarning && (
        <div
          className="rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4"
          style={{ backgroundColor: 'var(--warn-14)', color: 'var(--warn-text)' }}
          role="status"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <div className="font-semibold text-[13px]">
                WARNING — {gate.warningCount} non-fatal validation warning(s) detected
              </div>
              <div className="text-[12px] mt-0.5">
                Forecast values are released with caution. Pending currency/scope commitments are excluded from automatic ETC offset until verified.
              </div>
            </div>
          </div>
          <ActionButton variant="secondary" onClick={() => onNavigate('control')}>
            Review Warnings
          </ActionButton>
        </div>
      )}

      {/* Row 1: 6 Core KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Card 1: Contract & Forecast Revenue */}
        <SheetCard interactive className="p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Contract &amp; Forecast Revenue
          </div>
          <div className="kpi-value text-[30px] mt-2" style={{ color: 'var(--brand)' }}>
            {formatCurrency(profitSummary.forecastRevenue, currency)}
          </div>
          <div className="mt-3 pt-3 border-t flex items-center justify-between text-[12px]" style={{ borderColor: 'var(--brand-10)', color: 'var(--muted)' }}>
            <span>Original: {formatCurrency(profitSummary.originalContractValue, currency)}</span>
            <span className="tabular-nums">Approved Var: {formatCurrency(profitSummary.approvedVariations, currency)}</span>
          </div>
        </SheetCard>

        {/* Card 2: BAC vs EAC */}
        <SheetCard interactive className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
              BAC vs. Project EAC ({control.eacMethod})
            </span>
            {isBlocked && <StatusPill label="BLOCKED" />}
          </div>
          <div
            className="kpi-value text-[30px] mt-2"
            style={{ color: isBlocked ? 'var(--danger)' : 'var(--accent)' }}
            data-testid="kpi-project-eac"
          >
            {isBlocked ? 'BLOCKED' : formatCurrency(profitSummary.projectEac, currency)}
          </div>
          <div className="mt-3 pt-3 border-t flex items-center justify-between text-[12px]" style={{ borderColor: 'var(--brand-10)', color: 'var(--muted)' }}>
            <span>BAC: {formatCurrency(evmTotals.bac, currency)}</span>
            <span className="tabular-nums font-medium" style={{ color: 'var(--brand)' }}>
              {isBlocked
                ? 'Check 01 Control Panel'
                : `VAC: ${formatCurrency(profitSummary.projectVac, currency)} (${formatPercent(
                    evmTotals.bac > 0 ? profitSummary.projectVac / evmTotals.bac : 0
                  )})`}
            </span>
          </div>
        </SheetCard>

        {/* Card 3: Cost Breakdown */}
        <SheetCard interactive className="p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Cost Breakdown (AC / Open Comm / ETC)
          </div>
          <div className="kpi-value text-[30px] mt-2" style={{ color: 'var(--brand)' }}>
            {formatCurrency(evmTotals.ac, currency)}
          </div>
          <div className="mt-2">
            <InlineBar value={evmTotals.ac} max={Math.max(evmTotals.bac, profitSummary.projectEac)} widthClass="w-full" />
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px]" style={{ color: 'var(--muted)' }}>
            <span>Open Comm: {formatCurrency(evmTotals.eligibleOpenComm, currency)}</span>
            <span>Uncommitted: {isBlocked ? 'BLOCKED' : formatCurrency(totalUncommittedEtc, currency)}</span>
          </div>
        </SheetCard>

        {/* Card 4: Project CPI & SPI */}
        <SheetCard interactive className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
              Project CPI &amp; SPI (Weighted)
            </span>
            <StatusPill
              label={
                evmTotals.cpi < control.cpiThreshold || evmTotals.spi < control.spiThreshold ? 'ALERT' : 'OK'
              }
            />
          </div>
          <div className="mt-2 flex items-baseline gap-6">
            <div>
              <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                CPI (≥ {formatNumber(control.cpiThreshold, 2)})
              </div>
              <div className="kpi-value text-[30px]" style={{ color: 'var(--brand)' }} data-testid="kpi-project-cpi">
                {formatNumber(evmTotals.cpi, 2)}
              </div>
            </div>
            <div>
              <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                SPI (≥ {formatNumber(control.spiThreshold, 2)})
              </div>
              <div className="kpi-value text-[30px]" style={{ color: 'var(--brand)' }} data-testid="kpi-project-spi">
                {formatNumber(evmTotals.spi, 2)}
              </div>
            </div>
          </div>
          <div className="mt-2.5 pt-2.5 border-t flex items-center justify-between text-[12px]" style={{ borderColor: 'var(--brand-10)', color: 'var(--muted)' }}>
            <span>CV: {formatCurrency(evmTotals.cv, currency)}</span>
            <span>SV: {formatCurrency(evmTotals.sv, currency)}</span>
          </div>
        </SheetCard>

        {/* Card 5: Forecast Profit & Margin % */}
        <SheetCard interactive className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
              Forecast Profit &amp; Margin
            </span>
            {isBlocked && <StatusPill label="BLOCKED" />}
          </div>
          <div
            className="kpi-value text-[30px] mt-2"
            style={{ color: isBlocked ? 'var(--danger)' : 'var(--accent)' }}
            data-testid="kpi-forecast-profit"
          >
            {isBlocked ? 'BLOCKED' : formatCurrency(profitSummary.forecastProfit, currency)}
          </div>
          <div className="mt-3 pt-3 border-t flex items-center justify-between text-[12px]" style={{ borderColor: 'var(--brand-10)', color: 'var(--muted)' }}>
            <span data-testid="kpi-forecast-margin">
              Margin: <strong style={{ color: 'var(--brand)' }}>{isBlocked ? 'BLOCKED' : formatPercent(profitSummary.forecastMargin)}</strong>
            </span>
            <span>Pending Var Memo: {formatCurrency(profitSummary.pendingVariations, currency)}</span>
          </div>
        </SheetCard>

        {/* Card 6: Overall Physical Progress */}
        <SheetCard interactive className="p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Overall Physical Progress
          </div>
          <div className="kpi-value text-[30px] mt-2" style={{ color: 'var(--brand)' }}>
            {formatPercent(evmTotals.overallActualPct)}
          </div>
          <div className="mt-2">
            <InlineBar value={evmTotals.overallActualPct} max={1} widthClass="w-full" />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[12px]" style={{ color: 'var(--muted)' }}>
            <span>Planned (PV / BAC): {formatPercent(evmTotals.overallPlannedPct)}</span>
            <span>EV: {formatCurrency(evmTotals.ev, currency)}</span>
          </div>
        </SheetCard>
      </div>

      {/* Position 2: Calm horizontal callout right after core forecast results */}
      <ExcelToolkitCallout />

      {/* Row 2: Two Charts (CBS Stack + WBS Quadrant Bubble) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <SheetCard className="p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
                CBS Cost Structure &amp; Forecast
              </h2>
              <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
                Actual Cost, Eligible Open Commitments, and Uncommitted ETC compared against Approved BAC
              </p>
            </div>
            <ActionButton variant="ghost" onClick={() => onNavigate('forecast')}>
              Forecast Sheet
            </ActionButton>
          </div>
          <CBSStackChart data={computed.cbsStack} currency={currency} blocked={isBlocked} />
        </SheetCard>

        <SheetCard className="p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
                WBS Performance Quadrant (CPI vs. SPI)
              </h2>
              <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
                Bubble area proportional to BAC; thresholds bound to Control Panel parameters
              </p>
            </div>
            <ActionButton variant="ghost" onClick={() => onNavigate('evm')}>
              EVM Engine
            </ActionButton>
          </div>
          <WBSQuadrantBubbleChart
            rows={computed.evmWbs}
            cpiThreshold={control.cpiThreshold}
            spiThreshold={control.spiThreshold}
            currency={currency}
            selectedWbs={selectedWbs}
            onSelectWbs={setSelectedWbs}
          />
        </SheetCard>
      </div>

      {/* Row 3: S-Curve + WBS x CBS Interactive Pivot Drill-Down */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <SheetCard className="p-5 lg:col-span-5">
          <div className="mb-3">
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              Baseline PV Curve &amp; Spend Trajectory
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Time-phased PV curve, transaction-rebuilt cumulative AC through {control.reportingDate}, current EV, and final EAC
            </p>
          </div>
          <SCurveChart points={computed.sCurve} currency={currency} blocked={isBlocked} />
        </SheetCard>

        <SheetCard className="p-5 lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
                WBS × CBS Interactive Drill-Down
              </h2>
              <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
                Filter by WBS or CBS slicer; click any status cell to inspect commitment coverage
              </p>
            </div>
            {(selectedWbs !== 'ALL' || selectedCbs !== 'ALL') && (
              <ActionButton
                variant="ghost"
                onClick={() => {
                  setSelectedWbs('ALL');
                  setSelectedCbs('ALL');
                }}
              >
                Clear Filters
              </ActionButton>
            )}
          </div>

          {/* Interactive Slicers */}
          <div className="space-y-2 mb-3">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="WBS Slicer">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] mr-1" style={{ color: 'var(--muted)' }}>
                WBS:
              </span>
              <button
                type="button"
                onClick={() => setSelectedWbs('ALL')}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: selectedWbs === 'ALL' ? 'var(--brand)' : 'var(--brand-6)',
                  color: selectedWbs === 'ALL' ? 'var(--surface)' : 'var(--brand)',
                }}
              >
                All WBS
              </button>
              {computed.evmWbs.map((w) => (
                <button
                  key={w.wbsId}
                  type="button"
                  onClick={() => setSelectedWbs(w.wbsId)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors"
                  style={{
                    backgroundColor: selectedWbs === w.wbsId ? 'var(--accent)' : 'var(--brand-6)',
                    color: selectedWbs === w.wbsId ? 'var(--surface)' : 'var(--brand)',
                  }}
                >
                  {w.wbsId}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="CBS Slicer">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] mr-1" style={{ color: 'var(--muted)' }}>
                CBS:
              </span>
              <button
                type="button"
                onClick={() => setSelectedCbs('ALL')}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: selectedCbs === 'ALL' ? 'var(--brand)' : 'var(--brand-6)',
                  color: selectedCbs === 'ALL' ? 'var(--surface)' : 'var(--brand)',
                }}
              >
                All CBS
              </button>
              {computed.evmCbs.map((c) => (
                <button
                  key={c.cbsId}
                  type="button"
                  onClick={() => setSelectedCbs(c.cbsId)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors"
                  style={{
                    backgroundColor: selectedCbs === c.cbsId ? 'var(--accent)' : 'var(--brand-6)',
                    color: selectedCbs === c.cbsId ? 'var(--surface)' : 'var(--brand)',
                  }}
                >
                  {c.cbsId}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto tw-scroll">
            <table className="tw-table">
              <thead>
                <tr>
                  <th>WBS × CBS</th>
                  <th className="num">BAC</th>
                  <th className="num">AC</th>
                  <th className="num">Open Comm</th>
                  <th className="num">Uncomm. ETC</th>
                  <th className="num">EAC</th>
                  <th className="num">VAC</th>
                  <th>Check</th>
                </tr>
              </thead>
              <tbody>
                <tr className="tw-total-row">
                  <td>Filtered Subtotal ({filteredMatrix.length})</td>
                  <td className="num">{formatCurrency(filteredTotals.bac, currency)}</td>
                  <td className="num">{formatCurrency(filteredTotals.ac, currency)}</td>
                  <td className="num">{formatCurrency(filteredTotals.eligibleOpenComm, currency)}</td>
                  <td className="num">{isBlocked ? 'BLOCKED' : formatCurrency(filteredTotals.uncommittedEtc, currency)}</td>
                  <td className="num">{isBlocked ? 'BLOCKED' : formatCurrency(filteredTotals.eacMatrix, currency)}</td>
                  <td className="num">{isBlocked ? 'BLOCKED' : formatCurrency(filteredTotals.vacMatrix, currency)}</td>
                  <td>—</td>
                </tr>
                {filteredMatrix.map((row) => (
                  <tr key={row.mapKey}>
                    <td>
                      <div className="font-medium">{row.wbsId} · {row.cbsId}</div>
                      <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                        {row.cbsName}
                      </div>
                    </td>
                    <td className="num">{formatCurrency(row.bac, currency)}</td>
                    <td className="num">{formatCurrency(row.ac, currency)}</td>
                    <td className="num">{formatCurrency(row.eligibleOpenComm, currency)}</td>
                    <td className="num">{isBlocked ? 'BLOCKED' : formatCurrency(row.uncommittedEtc, currency)}</td>
                    <td className="num">
                      <div>{isBlocked ? 'BLOCKED' : formatCurrency(row.eacMatrix, currency)}</div>
                      {!isBlocked && (
                        <div className="mt-1 flex justify-end">
                          <InlineBar value={row.eacMatrix} max={maxMatrixEac} widthClass="w-16" />
                        </div>
                      )}
                    </td>
                    <td className="num">{isBlocked ? 'BLOCKED' : formatCurrency(row.vacMatrix, currency)}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => setFocusedPairKey(focusedPairKey === row.mapKey ? null : row.mapKey)}
                        className="tw-matrix-cell p-0.5"
                        aria-label={`Inspect ${row.wbsId} ${row.cbsId} status ${row.commCheckStatus}`}
                      >
                        <StatusPill label={row.commCheckStatus} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {focusedPair && (
            <div className="mt-3">
              <InsightBlock title={`Matrix Cell Detail: ${focusedPair.wbsId} (${focusedPair.wbsName}) × ${focusedPair.cbsId} (${focusedPair.cbsName})`}>
                Remaining Budget: {formatCurrency(focusedPair.remBudget, currency)} · Effective Allocation Base:{' '}
                {formatCurrency(focusedPair.allocBase, currency)} · Allocated ETC:{' '}
                {formatCurrency(focusedPair.etcAllocated, currency)} · Pending Verify Comm (Scope/FX):{' '}
                {formatCurrency(focusedPair.pendingVerifyComm, currency)}.
              </InsightBlock>
            </div>
          )}
        </SheetCard>
      </div>

      {/* Row 4: Exception & Risk Watchlist */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              Management Exception Watchlist
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Automated alerts across WBS performance thresholds, commitment coverage, and control gate checks
            </p>
          </div>
          <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--muted)' }}>
            <span>Reconciliation Drift:</span>
            <strong className="tabular-nums" style={{ color: 'var(--brand)' }}>
              {formatNumber(computed.evmReconciliation.totalDiff + computed.forecastReconciliation.totalDiff, 2)}
            </strong>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 1. Performance Alerts */}
          <div className="rounded-lg p-4" style={{ backgroundColor: 'var(--brand-4)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] mb-2" style={{ color: 'var(--brand)' }}>
              1. WBS Performance Threshold Alerts ({alertWbsRows.length})
            </div>
            {alertWbsRows.length === 0 ? (
              <div className="text-[12px] flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
                <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--ok)' }} aria-hidden="true" />
                All active WBS packages meet CPI &amp; SPI thresholds.
              </div>
            ) : (
              <ul className="space-y-2 text-[12px]">
                {alertWbsRows.map((w) => (
                  <li key={w.wbsId} className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold">{w.wbsId}</span>{' '}
                      <span style={{ color: 'var(--muted)' }}>
                        CPI {formatNumber(w.cpi, 2)} · SPI {formatNumber(w.spi, 2)}
                      </span>
                    </div>
                    <StatusPill label="ALERT" />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 2. Commitment Coverage / Scope Alerts */}
          <div className="rounded-lg p-4" style={{ backgroundColor: 'var(--brand-4)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] mb-2" style={{ color: 'var(--brand)' }}>
              2. Commitment Coverage &amp; Scope Flags ({commAlertRows.length})
            </div>
            {commAlertRows.length === 0 ? (
              <div className="text-[12px] flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
                <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--ok)' }} aria-hidden="true" />
                All open commitments are covered within ETC and verified.
              </div>
            ) : (
              <ul className="space-y-2 text-[12px]">
                {commAlertRows.map((c) => (
                  <li key={c.mapKey} className="flex items-center justify-between gap-2">
                    <span className="font-medium">
                      {c.wbsId} × {c.cbsId}
                    </span>
                    <StatusPill label={c.commCheckStatus} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 3. Control Panel Validation Checks */}
          <div className="rounded-lg p-4" style={{ backgroundColor: 'var(--brand-4)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] mb-2" style={{ color: 'var(--brand)' }}>
              3. Active Validation Gate Findings ({failingChecks.length})
            </div>
            {failingChecks.length === 0 ? (
              <div className="text-[12px] flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
                <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--ok)' }} aria-hidden="true" />
                All 11 mandatory data integrity checks passed.
              </div>
            ) : (
              <ul className="space-y-2 text-[12px]">
                {failingChecks.map((chk) => (
                  <li key={chk.checkId} className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(chk.targetSheet)}
                      className="text-left underline cursor-pointer"
                      style={{ color: 'var(--accent)' }}
                    >
                      {chk.checkId}: {chk.name} ({chk.errorCount})
                    </button>
                    <StatusPill label={chk.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </SheetCard>
    </div>
  );
}
