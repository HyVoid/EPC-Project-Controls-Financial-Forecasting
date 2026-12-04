import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  CashflowAssumptionRow,
  ComputedWorkbook,
  ContingencyRow,
  EACMethod,
  FxRow,
  RiskRow,
  VariationRow,
  VariationStatus,
  WorkbookData,
} from '../engine/types';
import { formatCurrency, formatNumber, formatPercent, uid } from '../engine/format';
import { ActionButton, InlineBar, InsightBlock, SectionHeader, SheetCard, StatusPill } from '../components/ui';
import { ExcelToolkitCallout } from '../components/ExcelCta';

type P1Tab = 'cashflow' | 'variations' | 'risks' | 'contingency' | 'fx';

export function ForecastEngineView({
  workbook,
  computed,
  onChangeEacMethod,
  onUpdateCashflow,
  onUpdateVariations,
  onUpdateRisks,
  onUpdateContingency,
  onUpdateFx,
}: {
  workbook: WorkbookData;
  computed: ComputedWorkbook;
  onChangeEacMethod: (method: EACMethod) => void;
  onUpdateCashflow: (next: CashflowAssumptionRow[]) => void;
  onUpdateVariations: (next: VariationRow[]) => void;
  onUpdateRisks: (next: RiskRow[]) => void;
  onUpdateContingency: (next: ContingencyRow[]) => void;
  onUpdateFx: (next: FxRow[]) => void;
}) {
  const [p1Tab, setP1Tab] = useState<P1Tab>('cashflow');
  const currency = workbook.control.projectCurrency;
  const { profitSummary, forecastReconciliation } = computed;
  const reconPass = forecastReconciliation.totalDiff < 0.01;
  const maxWbsEac = Math.max(1, ...computed.forecastWbs.map((r) => Math.max(r.bac, r.eacSelected)));

  return (
    <div className="tw-view-enter space-y-6">
      <SectionHeader
        sheetCode="08_FORECAST_ENGINE · Three-Model EAC/ETC, Profit & P1 Extensions"
        title="Financial Forecasting & Profit Engine"
        subtitle="Parallel Budget-based, CPI, and CPI×SPI EAC models, Effective Remaining Base ETC allocation to WBS × CBS, Profit Forecast, and P1 Cashflow/Risk modules."
        actions={
          <div className="flex items-center gap-1.5" role="group" aria-label="Quick EAC Model Switch">
            {(['Budget-based', 'CPI', 'CPI*SPI'] as EACMethod[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onChangeEacMethod(m)}
                className="px-3 py-1.5 rounded-lg text-[12px] font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: workbook.control.eacMethod === m ? 'var(--accent)' : 'var(--surface)',
                  color: workbook.control.eacMethod === m ? 'var(--surface)' : 'var(--brand)',
                  border: '1px solid var(--brand-20)',
                }}
              >
                {m}
              </button>
            ))}
          </div>
        }
      />

      {/* Profit Forecast + 3-Model Sensitivity Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <SheetCard className="p-5 lg:col-span-7">
          <h2 className="font-display text-[20px] font-semibold mb-3" style={{ color: 'var(--brand)' }}>
            Profit Forecast Summary (P0 Core)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
                Forecast Revenue
              </div>
              <div className="kpi-value text-[22px] mt-1">{formatCurrency(profitSummary.forecastRevenue, currency)}</div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>
                Contract + Approved Var
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
                Project EAC ({workbook.control.eacMethod})
              </div>
              <div className="kpi-value text-[22px] mt-1" style={{ color: 'var(--accent)' }}>
                {formatCurrency(profitSummary.projectEac, currency)}
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>
                ETC: {formatCurrency(profitSummary.projectEtc, currency)}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
                Forecast Profit
              </div>
              <div className="kpi-value text-[22px] mt-1">{formatCurrency(profitSummary.forecastProfit, currency)}</div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>
                VAC: {formatCurrency(profitSummary.projectVac, currency)}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
                Forecast Margin
              </div>
              <div className="kpi-value text-[22px] mt-1" style={{ color: 'var(--accent)' }}>
                {formatPercent(profitSummary.forecastMargin)}
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>
                Pending Memo: {formatCurrency(profitSummary.pendingVariations, currency)}
              </div>
            </div>
          </div>
        </SheetCard>

        <SheetCard className="p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              3-Model EAC Sensitivity
            </h2>
            <StatusPill label={reconPass ? 'Reconciled (0.00)' : 'Drift'} tone={reconPass ? 'ok' : 'danger'} />
          </div>
          <div className="space-y-2.5 text-[13px]">
            {[
              { key: 'Budget-based' as EACMethod, label: 'Budget-based (AC + BAC − EV)', val: profitSummary.eacBudgetTotal },
              { key: 'CPI' as EACMethod, label: 'CPI Model (AC + Rem / CPI)', val: profitSummary.eacCpiTotal },
              { key: 'CPI*SPI' as EACMethod, label: 'CPI × SPI Composite Model', val: profitSummary.eacCpiSpiTotal },
            ].map((item) => {
              const active = workbook.control.eacMethod === item.key;
              const margin =
                profitSummary.forecastRevenue > 0
                  ? (profitSummary.forecastRevenue - item.val) / profitSummary.forecastRevenue
                  : 0;
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between px-3 py-2 rounded-lg"
                  style={{
                    backgroundColor: active ? 'var(--accent-8)' : 'var(--brand-4)',
                    border: active ? '1px solid var(--accent-35)' : '1px solid transparent',
                  }}
                >
                  <span className={active ? 'font-semibold' : ''}>{item.label}</span>
                  <span className="tabular-nums font-semibold">
                    {formatCurrency(item.val, currency)}{' '}
                    <span className="font-normal text-[12px]" style={{ color: 'var(--muted)' }}>
                      ({formatPercent(margin)})
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </SheetCard>
      </div>

      {/* Position 2: Calm horizontal callout right below Profit Forecast & 3-Model Sensitivity */}
      <ExcelToolkitCallout />

      {/* Stage A: tbl_Forecast_WBS */}
      <SheetCard className="p-5">
        <h2 className="font-display text-[20px] font-semibold mb-1" style={{ color: 'var(--brand)' }}>
          Stage A: WBS Three-Model EAC &amp; ETC (tbl_Forecast_WBS)
        </h2>
        <p className="text-[12px] mb-3" style={{ color: 'var(--muted)' }}>
          Triggers REVIEW when Eligible Open Commitments exceed model-predicted ETC (warning that CPI/SPI formulas may underestimate committed cost).
        </p>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS</th>
                <th className="num">BAC</th>
                <th className="num">AC</th>
                <th className="num">EAC Budget</th>
                <th className="num">EAC CPI</th>
                <th className="num">EAC CPI×SPI</th>
                <th className="num">EAC Selected</th>
                <th className="num">ETC (WBS)</th>
                <th className="num">VAC</th>
                <th className="num">Open Comm</th>
                <th>Coverage Check</th>
              </tr>
            </thead>
            <tbody>
              <tr className="tw-total-row">
                <td>Project Total</td>
                <td className="num">{formatCurrency(computed.evmTotals.bac, currency)}</td>
                <td className="num">{formatCurrency(computed.evmTotals.ac, currency)}</td>
                <td className="num">{formatCurrency(profitSummary.eacBudgetTotal, currency)}</td>
                <td className="num">{formatCurrency(profitSummary.eacCpiTotal, currency)}</td>
                <td className="num">{formatCurrency(profitSummary.eacCpiSpiTotal, currency)}</td>
                <td className="num" style={{ color: 'var(--accent)' }}>{formatCurrency(profitSummary.projectEac, currency)}</td>
                <td className="num">{formatCurrency(profitSummary.projectEtc, currency)}</td>
                <td className="num">{formatCurrency(profitSummary.projectVac, currency)}</td>
                <td className="num">{formatCurrency(computed.evmTotals.eligibleOpenComm, currency)}</td>
                <td>—</td>
              </tr>
              {computed.forecastWbs.map((row) => (
                <tr key={row.wbsId}>
                  <td>
                    <div className="font-semibold">{row.wbsId}</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                      {row.wbsName}
                    </div>
                  </td>
                  <td className="num">{formatCurrency(row.bac, currency)}</td>
                  <td className="num">{formatCurrency(row.ac, currency)}</td>
                  <td className="num">{formatCurrency(row.eacBudget, currency)}</td>
                  <td className="num">{formatCurrency(row.eacCpi, currency)}</td>
                  <td className="num">{formatCurrency(row.eacCpiSpi, currency)}</td>
                  <td className="num font-semibold">
                    <div>{formatCurrency(row.eacSelected, currency)}</div>
                    <div className="mt-1 flex justify-end">
                      <InlineBar value={row.eacSelected} max={maxWbsEac} widthClass="w-16" />
                    </div>
                  </td>
                  <td className="num">{formatCurrency(row.etcWbs, currency)}</td>
                  <td className="num">{formatCurrency(row.costVarianceVac, currency)}</td>
                  <td className="num">{formatCurrency(row.eligibleOpenComm, currency)}</td>
                  <td>
                    <StatusPill label={row.commCoverageAlert} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SheetCard>

      {/* Stage B: tbl_Forecast_Matrix */}
      <SheetCard className="p-5">
        <h2 className="font-display text-[20px] font-semibold mb-1" style={{ color: 'var(--brand)' }}>
          Stage B: Effective Remaining Base Allocation (tbl_Forecast_Matrix)
        </h2>
        <p className="text-[12px] mb-3" style={{ color: 'var(--muted)' }}>
          Alloc_Base = max(max(0, BAC − AC), Eligible Open Comm), guaranteeing non-zero ETC for over-budget CBS lines with open POs while preserving Σ ETC_Matrix ≡ ETC_WBS.
        </p>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS × CBS</th>
                <th className="num">BAC</th>
                <th className="num">AC</th>
                <th className="num">Rem Budget</th>
                <th className="num">Open Comm</th>
                <th className="num">Alloc Base</th>
                <th className="num">ETC Allocated</th>
                <th className="num">Uncomm. ETC</th>
                <th className="num">EAC Matrix</th>
                <th>Comm Check</th>
              </tr>
            </thead>
            <tbody>
              {computed.forecastMatrix.map((row) => (
                <tr key={row.mapKey}>
                  <td className="whitespace-nowrap">
                    <span className="font-semibold">{row.wbsId}</span> · {row.cbsId}{' '}
                    <span style={{ color: 'var(--muted)' }}>({row.cbsName})</span>
                  </td>
                  <td className="num">{formatCurrency(row.bac, currency)}</td>
                  <td className="num">{formatCurrency(row.ac, currency)}</td>
                  <td className="num">{formatCurrency(row.remBudget, currency)}</td>
                  <td className="num">{formatCurrency(row.eligibleOpenComm, currency)}</td>
                  <td className="num">{formatCurrency(row.allocBase, currency)}</td>
                  <td className="num font-medium">{formatCurrency(row.etcAllocated, currency)}</td>
                  <td className="num">{formatCurrency(row.uncommittedEtc, currency)}</td>
                  <td className="num font-semibold">{formatCurrency(row.eacMatrix, currency)}</td>
                  <td>
                    <StatusPill label={row.commCheckStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SheetCard>

      {/* Stage C: tbl_Forecast_CBS */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
            Stage C: CBS Forecast Summary (tbl_Forecast_CBS)
          </h2>
          <span className="text-[12px] tabular-nums" style={{ color: 'var(--muted)' }}>
            WBS vs Matrix Drift: {formatNumber(forecastReconciliation.diffEacWbsMatrix, 2)} · WBS vs CBS Drift:{' '}
            {formatNumber(forecastReconciliation.diffEacWbsCbs, 2)}
          </span>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>CBS ID</th>
                <th>Category</th>
                <th className="num">BAC</th>
                <th className="num">AC</th>
                <th className="num">Eligible Open Comm</th>
                <th className="num">Uncommitted ETC</th>
                <th className="num">Total ETC</th>
                <th className="num">Forecast EAC</th>
                <th className="num">VAC</th>
              </tr>
            </thead>
            <tbody>
              {computed.forecastCbs.map((row) => (
                <tr key={row.cbsId}>
                  <td className="font-semibold">{row.cbsId}</td>
                  <td>{row.cbsName}</td>
                  <td className="num">{formatCurrency(row.bac, currency)}</td>
                  <td className="num">{formatCurrency(row.ac, currency)}</td>
                  <td className="num">{formatCurrency(row.eligibleOpenComm, currency)}</td>
                  <td className="num">{formatCurrency(row.uncommittedEtc, currency)}</td>
                  <td className="num">{formatCurrency(row.etcAllocated, currency)}</td>
                  <td className="num font-semibold" style={{ color: 'var(--accent)' }}>
                    {formatCurrency(row.eacMatrix, currency)}
                  </td>
                  <td className="num">{formatCurrency(row.vac, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SheetCard>

      {/* P1 Extensions: Cashflow, Variations, Risks, Contingency, FX */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              Phase 1 Extensions: Cashflow, Variations, Risks, Contingency &amp; FX
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Editable P1 financial and risk input zones isolated from P0 EVM integrity. Approved Variations feed Forecast Revenue automatically.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="P1 Extension Modules">
            {(
              [
                ['cashflow', 'Cashflow Forecast'],
                ['variations', `Variations (${workbook.variations.length})`],
                ['risks', `Risks (${formatCurrency(computed.totalRiskEmv, currency)})`],
                ['contingency', 'Contingency'],
                ['fx', 'FX Exposure'],
              ] as Array<[P1Tab, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={p1Tab === id}
                type="button"
                onClick={() => setP1Tab(id)}
                className="px-3 py-1.5 rounded-lg text-[12px] font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: p1Tab === id ? 'var(--brand)' : 'var(--brand-6)',
                  color: p1Tab === id ? 'var(--surface)' : 'var(--brand)',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Cashflow Tab */}
        {p1Tab === 'cashflow' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[12px]" style={{ color: 'var(--muted)' }}>
                  Payment Plan Status:
                </span>
                <StatusPill
                  label={computed.cashflow.status}
                  tone={computed.cashflow.status === 'ACTIVE' ? 'ok' : 'warn'}
                />
              </div>
              <ActionButton
                variant="secondary"
                onClick={() =>
                  onUpdateCashflow([
                    ...workbook.cashflowAssumptions,
                    {
                      id: uid('cf'),
                      wbsId: 'WBS-400',
                      cbsId: 'CBS-02',
                      forecastPeriod: '2026-06-30',
                      expectedPayment: 200000,
                      expectedReceipt: 0,
                      paymentBasis: 'Milestone Payment',
                      sourceReference: 'NEW-CF',
                    },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add Payment Row
              </ActionButton>
            </div>

            {computed.cashflow.status === 'NO PAYMENT PLAN PROVIDED' ? (
              <InsightBlock title="NO PAYMENT PLAN PROVIDED">
                Cashflow projections are intentionally suppressed until explicit Expected Payment and Expected Receipt schedules are entered below. The engine never fabricates cashflow from EAC.
              </InsightBlock>
            ) : (
              <div className="overflow-x-auto tw-scroll">
                <table className="tw-table">
                  <thead>
                    <tr>
                      <th>Forecast Period</th>
                      <th className="num">Inflows (Receipts)</th>
                      <th className="num">Outflows (Payments)</th>
                      <th className="num">Net Cash Flow</th>
                      <th className="num">Cumulative CF</th>
                    </tr>
                  </thead>
                  <tbody>
                    {computed.cashflow.periods.map((p) => (
                      <tr key={p.period}>
                        <td className="font-medium">{p.period}</td>
                        <td className="num">{formatCurrency(p.inflows, currency)}</td>
                        <td className="num">{formatCurrency(p.outflows, currency)}</td>
                        <td className="num font-medium">{formatCurrency(p.netCashFlow, currency)}</td>
                        <td className="num font-semibold" style={{ color: 'var(--accent)' }}>
                          {formatCurrency(p.cumulativeCf, currency)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="overflow-x-auto tw-scroll">
              <table className="tw-table">
                <thead>
                  <tr>
                    <th>WBS</th>
                    <th>CBS</th>
                    <th>Forecast Period</th>
                    <th className="num">Expected Payment</th>
                    <th className="num">Expected Receipt</th>
                    <th>Payment Basis</th>
                    <th>Reference</th>
                    <th aria-label="Remove row" />
                  </tr>
                </thead>
                <tbody>
                  {workbook.cashflowAssumptions.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <input
                          aria-label={`Cashflow WBS ${row.id}`}
                          value={row.wbsId}
                          onChange={(e) =>
                            onUpdateCashflow(
                              workbook.cashflowAssumptions.map((r) => (r.id === row.id ? { ...r, wbsId: e.target.value } : r))
                            )
                          }
                          className="tw-input-cell w-22"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Cashflow CBS ${row.id}`}
                          value={row.cbsId}
                          onChange={(e) =>
                            onUpdateCashflow(
                              workbook.cashflowAssumptions.map((r) => (r.id === row.id ? { ...r, cbsId: e.target.value } : r))
                            )
                          }
                          className="tw-input-cell w-20"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Cashflow Period ${row.id}`}
                          type="date"
                          value={row.forecastPeriod}
                          onChange={(e) =>
                            onUpdateCashflow(
                              workbook.cashflowAssumptions.map((r) =>
                                r.id === row.id ? { ...r, forecastPeriod: e.target.value } : r
                              )
                            )
                          }
                          className="tw-input-cell w-32"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Expected Payment ${row.id}`}
                          type="number"
                          step={10000}
                          value={row.expectedPayment}
                          onChange={(e) =>
                            onUpdateCashflow(
                              workbook.cashflowAssumptions.map((r) =>
                                r.id === row.id ? { ...r, expectedPayment: Number(e.target.value) || 0 } : r
                              )
                            )
                          }
                          className="tw-input-cell w-28 text-right"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Expected Receipt ${row.id}`}
                          type="number"
                          step={10000}
                          value={row.expectedReceipt}
                          onChange={(e) =>
                            onUpdateCashflow(
                              workbook.cashflowAssumptions.map((r) =>
                                r.id === row.id ? { ...r, expectedReceipt: Number(e.target.value) || 0 } : r
                              )
                            )
                          }
                          className="tw-input-cell w-28 text-right"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Payment Basis ${row.id}`}
                          value={row.paymentBasis}
                          onChange={(e) =>
                            onUpdateCashflow(
                              workbook.cashflowAssumptions.map((r) =>
                                r.id === row.id ? { ...r, paymentBasis: e.target.value } : r
                              )
                            )
                          }
                          className="tw-input-cell min-w-[150px]"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Source Reference ${row.id}`}
                          value={row.sourceReference}
                          onChange={(e) =>
                            onUpdateCashflow(
                              workbook.cashflowAssumptions.map((r) =>
                                r.id === row.id ? { ...r, sourceReference: e.target.value } : r
                              )
                            )
                          }
                          className="tw-input-cell w-28"
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCashflow(workbook.cashflowAssumptions.filter((r) => r.id !== row.id))
                          }
                          aria-label={`Delete cashflow row ${row.sourceReference}`}
                          className="p-1.5 rounded cursor-pointer hover:opacity-70"
                          style={{ color: 'var(--muted)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Variations Tab */}
        {p1Tab === 'variations' && (
          <div className="space-y-3">
            <div className="flex justify-end">
              <ActionButton
                variant="secondary"
                onClick={() =>
                  onUpdateVariations([
                    ...workbook.variations,
                    {
                      id: uid('var'),
                      varId: `VO-00${workbook.variations.length + 1}`,
                      description: 'Scope Change Order',
                      wbsId: 'WBS-300',
                      cbsId: 'CBS-01',
                      amount: 0,
                      status: 'Pending',
                    },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add Variation
              </ActionButton>
            </div>
            <div className="overflow-x-auto tw-scroll">
              <table className="tw-table">
                <thead>
                  <tr>
                    <th>Var ID</th>
                    <th>Description</th>
                    <th>WBS</th>
                    <th>CBS</th>
                    <th className="num">Amount</th>
                    <th>Status</th>
                    <th aria-label="Remove row" />
                  </tr>
                </thead>
                <tbody>
                  {workbook.variations.map((v) => (
                    <tr key={v.id}>
                      <td>
                        <input
                          aria-label={`Variation ID ${v.varId}`}
                          value={v.varId}
                          onChange={(e) =>
                            onUpdateVariations(workbook.variations.map((r) => (r.id === v.id ? { ...r, varId: e.target.value } : r)))
                          }
                          className="tw-input-cell w-24"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Variation description ${v.varId}`}
                          value={v.description}
                          onChange={(e) =>
                            onUpdateVariations(workbook.variations.map((r) => (r.id === v.id ? { ...r, description: e.target.value } : r)))
                          }
                          className="tw-input-cell min-w-[220px]"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Variation WBS ${v.varId}`}
                          value={v.wbsId}
                          onChange={(e) =>
                            onUpdateVariations(workbook.variations.map((r) => (r.id === v.id ? { ...r, wbsId: e.target.value } : r)))
                          }
                          className="tw-input-cell w-22"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Variation CBS ${v.varId}`}
                          value={v.cbsId}
                          onChange={(e) =>
                            onUpdateVariations(workbook.variations.map((r) => (r.id === v.id ? { ...r, cbsId: e.target.value } : r)))
                          }
                          className="tw-input-cell w-20"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Variation Amount ${v.varId}`}
                          type="number"
                          step={10000}
                          value={v.amount}
                          onChange={(e) =>
                            onUpdateVariations(
                              workbook.variations.map((r) => (r.id === v.id ? { ...r, amount: Number(e.target.value) || 0 } : r))
                            )
                          }
                          className="tw-input-cell w-28 text-right"
                        />
                      </td>
                      <td>
                        <select
                          aria-label={`Variation Status ${v.varId}`}
                          value={v.status}
                          onChange={(e) =>
                            onUpdateVariations(
                              workbook.variations.map((r) => (r.id === v.id ? { ...r, status: e.target.value as VariationStatus } : r))
                            )
                          }
                          className="tw-input-cell w-28"
                        >
                          <option value="Approved">Approved</option>
                          <option value="Pending">Pending</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => onUpdateVariations(workbook.variations.filter((r) => r.id !== v.id))}
                          aria-label={`Delete variation ${v.varId}`}
                          className="p-1.5 rounded cursor-pointer hover:opacity-70"
                          style={{ color: 'var(--muted)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Risks Tab */}
        {p1Tab === 'risks' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px]">
                Total Expected Monetary Value (EMV):{' '}
                <strong style={{ color: 'var(--accent)' }}>{formatCurrency(computed.totalRiskEmv, currency)}</strong>
              </span>
              <ActionButton
                variant="secondary"
                onClick={() =>
                  onUpdateRisks([
                    ...workbook.risks,
                    {
                      id: uid('rsk'),
                      riskId: `RSK-0${workbook.risks.length + 1}`,
                      category: 'New Project Risk',
                      probability: 0.25,
                      costImpact: 100000,
                    },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add Risk
              </ActionButton>
            </div>
            <div className="overflow-x-auto tw-scroll">
              <table className="tw-table">
                <thead>
                  <tr>
                    <th>Risk ID</th>
                    <th>Risk Category</th>
                    <th className="num">Probability (%)</th>
                    <th className="num">Cost Impact</th>
                    <th className="num">EMV (Prob × Impact)</th>
                    <th aria-label="Remove row" />
                  </tr>
                </thead>
                <tbody>
                  {computed.risksComputed.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <input
                          aria-label={`Risk ID ${r.riskId}`}
                          value={r.riskId}
                          onChange={(e) =>
                            onUpdateRisks(workbook.risks.map((x) => (x.id === r.id ? { ...x, riskId: e.target.value } : x)))
                          }
                          className="tw-input-cell w-24"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Risk Category ${r.riskId}`}
                          value={r.category}
                          onChange={(e) =>
                            onUpdateRisks(workbook.risks.map((x) => (x.id === r.id ? { ...x, category: e.target.value } : x)))
                          }
                          className="tw-input-cell min-w-[220px]"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Risk Probability % ${r.riskId}`}
                          type="number"
                          step={5}
                          value={Number((r.probability * 100).toFixed(1))}
                          onChange={(e) =>
                            onUpdateRisks(
                              workbook.risks.map((x) =>
                                x.id === r.id ? { ...x, probability: (Number(e.target.value) || 0) / 100 } : x
                              )
                            )
                          }
                          className="tw-input-cell w-22 text-right"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Risk Cost Impact ${r.riskId}`}
                          type="number"
                          step={10000}
                          value={r.costImpact}
                          onChange={(e) =>
                            onUpdateRisks(
                              workbook.risks.map((x) =>
                                x.id === r.id ? { ...x, costImpact: Number(e.target.value) || 0 } : x
                              )
                            )
                          }
                          className="tw-input-cell w-28 text-right"
                        />
                      </td>
                      <td className="num font-semibold">{formatCurrency(r.emv, currency)}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => onUpdateRisks(workbook.risks.filter((x) => x.id !== r.id))}
                          aria-label={`Delete risk ${r.riskId}`}
                          className="p-1.5 rounded cursor-pointer hover:opacity-70"
                          style={{ color: 'var(--muted)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Contingency Tab */}
        {p1Tab === 'contingency' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px]">
                Remaining Contingency Balance:{' '}
                <strong style={{ color: 'var(--accent)' }}>{formatCurrency(computed.totalContingencyRemaining, currency)}</strong>
              </span>
              <ActionButton
                variant="secondary"
                onClick={() =>
                  onUpdateContingency([
                    ...workbook.contingency,
                    { id: uid('ctg'), category: 'Reserve Bucket', original: 100000, used: 0 },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add Reserve
              </ActionButton>
            </div>
            <div className="overflow-x-auto tw-scroll">
              <table className="tw-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th className="num">Original</th>
                    <th className="num">Used</th>
                    <th className="num">Remaining</th>
                    <th aria-label="Remove row" />
                  </tr>
                </thead>
                <tbody>
                  {computed.contingencyComputed.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <input
                          aria-label={`Contingency Category ${c.category}`}
                          value={c.category}
                          onChange={(e) =>
                            onUpdateContingency(
                              workbook.contingency.map((x) => (x.id === c.id ? { ...x, category: e.target.value } : x))
                            )
                          }
                          className="tw-input-cell min-w-[220px]"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Contingency Original ${c.category}`}
                          type="number"
                          step={10000}
                          value={c.original}
                          onChange={(e) =>
                            onUpdateContingency(
                              workbook.contingency.map((x) =>
                                x.id === c.id ? { ...x, original: Number(e.target.value) || 0 } : x
                              )
                            )
                          }
                          className="tw-input-cell w-28 text-right"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Contingency Used ${c.category}`}
                          type="number"
                          step={5000}
                          value={c.used}
                          onChange={(e) =>
                            onUpdateContingency(
                              workbook.contingency.map((x) =>
                                x.id === c.id ? { ...x, used: Number(e.target.value) || 0 } : x
                              )
                            )
                          }
                          className="tw-input-cell w-28 text-right"
                        />
                      </td>
                      <td className="num font-semibold">{formatCurrency(c.remaining, currency)}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => onUpdateContingency(workbook.contingency.filter((x) => x.id !== c.id))}
                          aria-label={`Delete contingency ${c.category}`}
                          className="p-1.5 rounded cursor-pointer hover:opacity-70"
                          style={{ color: 'var(--muted)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FX Tab */}
        {p1Tab === 'fx' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px]">
                Total FX Sensitivity Impact:{' '}
                <strong style={{ color: 'var(--accent)' }}>{formatCurrency(computed.totalFxImpact, currency)}</strong>
              </span>
              <ActionButton
                variant="secondary"
                onClick={() =>
                  onUpdateFx([
                    ...workbook.fx,
                    { id: uid('fx'), currency: 'GBP', baselineRate: 1.25, currentRate: 1.27, exposure: 100000 },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add FX Exposure
              </ActionButton>
            </div>
            <div className="overflow-x-auto tw-scroll">
              <table className="tw-table">
                <thead>
                  <tr>
                    <th>Currency</th>
                    <th className="num">Baseline Rate</th>
                    <th className="num">Current Rate</th>
                    <th className="num">Exposure</th>
                    <th className="num">FX Impact</th>
                    <th aria-label="Remove row" />
                  </tr>
                </thead>
                <tbody>
                  {computed.fxComputed.map((f) => (
                    <tr key={f.id}>
                      <td>
                        <input
                          aria-label={`FX Currency ${f.currency}`}
                          value={f.currency}
                          onChange={(e) =>
                            onUpdateFx(
                              workbook.fx.map((x) => (x.id === f.id ? { ...x, currency: e.target.value.toUpperCase() } : x))
                            )
                          }
                          className="tw-input-cell w-20"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Baseline Rate ${f.currency}`}
                          type="number"
                          step={0.005}
                          value={f.baselineRate}
                          onChange={(e) =>
                            onUpdateFx(
                              workbook.fx.map((x) => (x.id === f.id ? { ...x, baselineRate: Number(e.target.value) || 0 } : x))
                            )
                          }
                          className="tw-input-cell w-24 text-right"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Current Rate ${f.currency}`}
                          type="number"
                          step={0.005}
                          value={f.currentRate}
                          onChange={(e) =>
                            onUpdateFx(
                              workbook.fx.map((x) => (x.id === f.id ? { ...x, currentRate: Number(e.target.value) || 0 } : x))
                            )
                          }
                          className="tw-input-cell w-24 text-right"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`FX Exposure ${f.currency}`}
                          type="number"
                          step={10000}
                          value={f.exposure}
                          onChange={(e) =>
                            onUpdateFx(
                              workbook.fx.map((x) => (x.id === f.id ? { ...x, exposure: Number(e.target.value) || 0 } : x))
                            )
                          }
                          className="tw-input-cell w-28 text-right"
                        />
                      </td>
                      <td className="num font-semibold">{formatCurrency(f.fxImpact, currency)}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => onUpdateFx(workbook.fx.filter((x) => x.id !== f.id))}
                          aria-label={`Delete FX row ${f.currency}`}
                          className="p-1.5 rounded cursor-pointer hover:opacity-70"
                          style={{ color: 'var(--muted)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </SheetCard>
    </div>
  );
}
