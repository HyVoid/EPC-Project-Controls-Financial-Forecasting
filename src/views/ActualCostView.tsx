import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ActualCostRow, ComputedWorkbook, CostType, WorkbookData } from '../engine/types';
import { formatCurrency, uid } from '../engine/format';
import { ActionButton, InlineBar, SectionHeader, SheetCard, StatusPill } from '../components/ui';

export function ActualCostView({
  workbook,
  computed,
  onUpdateActuals,
}: {
  workbook: WorkbookData;
  computed: ComputedWorkbook;
  onUpdateActuals: (next: ActualCostRow[]) => void;
}) {
  const [onlyExceptions, setOnlyExceptions] = useState(false);
  const currency = workbook.control.projectCurrency;

  const rows = computed.actualRows.filter((r) => (!onlyExceptions ? true : r.rowExceptionFlag === 'EXCEPTION'));
  const maxAmt = Math.max(1, ...computed.actualRows.map((r) => Math.abs(r.evmAcAmount)));

  const patchRow = (id: string, patch: Partial<ActualCostRow>) => {
    onUpdateActuals(workbook.actuals.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  return (
    <div className="tw-view-enter space-y-6">
      <SectionHeader
        sheetCode="04_ACTUAL_COST · Cumulative Actuals & Accruals"
        title="Actual Cost & Accrual Ledger (tbl_Actuals)"
        subtitle="Cumulative overwrite ledger of posted Actuals and period-end net Accruals. Unmapped WBS/CBS pairs, duplicates, or wrong currencies are flagged immediately."
        actions={
          <ActionButton
            variant="primary"
            onClick={() =>
              onUpdateActuals([
                ...workbook.actuals,
                {
                  id: uid('act'),
                  transactionId: `TXN-2026-${String(workbook.actuals.length + 1).padStart(3, '0')}`,
                  wbsId: workbook.wbs.find((w) => w.isLeafNode === 'Yes')?.wbsId ?? 'WBS-100',
                  cbsId: workbook.cbs[0]?.cbsId ?? 'CBS-01',
                  transactionDate: workbook.control.reportingDate || '2026-03-31',
                  postingPeriod: workbook.control.reportingDate || '2026-03-31',
                  costType: 'Actual',
                  amount: 0,
                  currency: workbook.control.projectCurrency,
                  sourceReference: 'NEW-ENTRY',
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Transaction
          </ActionButton>
        }
      />

      {/* Exception Capture Top Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <SheetCard className="p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            EVM Eligible Actuals
          </div>
          <div className="kpi-value text-[24px] mt-1">{formatCurrency(computed.evmTotals.acActual, currency)}</div>
        </SheetCard>
        <SheetCard className="p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Included Accruals ({workbook.control.includeAccruals})
          </div>
          <div className="kpi-value text-[24px] mt-1">{formatCurrency(computed.evmTotals.acAccrual, currency)}</div>
        </SheetCard>
        <SheetCard className="p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Total EVM AC
          </div>
          <div className="kpi-value text-[24px] mt-1" style={{ color: 'var(--accent)' }}>
            {formatCurrency(computed.evmTotals.ac, currency)}
          </div>
        </SheetCard>
        <SheetCard className="p-4 flex items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
              Exception Rows / Amount
            </div>
            <div
              className="kpi-value text-[22px] mt-1"
              style={{ color: computed.actualExceptionCount > 0 ? 'var(--danger)' : 'var(--brand)' }}
            >
              {computed.actualExceptionCount} · {formatCurrency(computed.actualExceptionAmount, currency)}
            </div>
          </div>
          <StatusPill label={computed.actualExceptionCount > 0 ? 'EXCEPTION' : 'OK'} />
        </SheetCard>
      </div>

      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <label className="inline-flex items-center gap-2 text-[12px] font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={onlyExceptions}
              onChange={(e) => setOnlyExceptions(e.target.checked)}
            />
            Filter EXCEPTION rows only ({computed.actualExceptionCount})
          </label>
          <span className="text-[12px]" style={{ color: 'var(--muted)' }}>
            Transactions dated ≤ {workbook.control.reportingDate} enter EVM AC
          </span>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>Txn ID</th>
                <th>WBS ID</th>
                <th>CBS ID</th>
                <th>Txn Date</th>
                <th>Posting Period</th>
                <th>Cost Type</th>
                <th className="num">Amount</th>
                <th>Curr</th>
                <th>Source Ref</th>
                <th className="num">EVM AC Amount</th>
                <th>Row Flag</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={12} className="text-center py-8" style={{ color: 'var(--muted)' }}>
                    No actual cost transactions match the active filter.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <input
                        aria-label={`Transaction ID ${row.transactionId}`}
                        value={row.transactionId}
                        onChange={(e) => patchRow(row.id, { transactionId: e.target.value })}
                        className="tw-input-cell w-32"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Actual WBS ID ${row.transactionId}`}
                        value={row.wbsId}
                        onChange={(e) => patchRow(row.id, { wbsId: e.target.value })}
                        className="tw-input-cell w-24"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Actual CBS ID ${row.transactionId}`}
                        value={row.cbsId}
                        onChange={(e) => patchRow(row.id, { cbsId: e.target.value })}
                        className="tw-input-cell w-20"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Transaction Date ${row.transactionId}`}
                        type="date"
                        value={row.transactionDate}
                        onChange={(e) => patchRow(row.id, { transactionDate: e.target.value })}
                        className="tw-input-cell w-32"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Posting Period ${row.transactionId}`}
                        type="date"
                        value={row.postingPeriod}
                        onChange={(e) => patchRow(row.id, { postingPeriod: e.target.value })}
                        className="tw-input-cell w-32"
                      />
                    </td>
                    <td>
                      <select
                        aria-label={`Cost Type ${row.transactionId}`}
                        value={row.costType}
                        onChange={(e) => patchRow(row.id, { costType: e.target.value as CostType })}
                        className="tw-input-cell w-24"
                      >
                        <option value="Actual">Actual</option>
                        <option value="Accrual">Accrual</option>
                      </select>
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Amount ${row.transactionId}`}
                        type="number"
                        step={5000}
                        value={row.amount === null ? '' : row.amount}
                        onChange={(e) =>
                          patchRow(row.id, {
                            amount: e.target.value === '' ? null : Number(e.target.value),
                          })
                        }
                        className="tw-input-cell w-28 text-right"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Currency ${row.transactionId}`}
                        value={row.currency}
                        onChange={(e) => patchRow(row.id, { currency: e.target.value.toUpperCase() })}
                        className="tw-input-cell w-16"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Source Reference ${row.transactionId}`}
                        value={row.sourceReference}
                        onChange={(e) => patchRow(row.id, { sourceReference: e.target.value })}
                        className="tw-input-cell w-32"
                      />
                    </td>
                    <td className="num">
                      <div>{formatCurrency(row.evmAcAmount, currency)}</div>
                      <div className="mt-1 flex justify-end">
                        <InlineBar value={Math.max(0, row.evmAcAmount)} max={maxAmt} widthClass="w-16" />
                      </div>
                    </td>
                    <td>
                      <StatusPill label={row.rowExceptionFlag} />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => onUpdateActuals(workbook.actuals.filter((a) => a.id !== row.id))}
                        aria-label={`Delete transaction ${row.transactionId}`}
                        className="p-1.5 rounded cursor-pointer hover:opacity-70"
                        style={{ color: 'var(--muted)' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </SheetCard>
    </div>
  );
}
