import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { BudgetRow, ComputedWorkbook, WorkbookData, YesNo } from '../engine/types';
import { formatCurrency, uid } from '../engine/format';
import { ActionButton, InlineBar, SectionHeader, SheetCard, StatusPill } from '../components/ui';

export function BudgetBaselineView({
  workbook,
  computed,
  onUpdateBudget,
}: {
  workbook: WorkbookData;
  computed: ComputedWorkbook;
  onUpdateBudget: (next: BudgetRow[]) => void;
}) {
  const [wbsFilter, setWbsFilter] = useState<string>('ALL');
  const [onlyErrors, setOnlyErrors] = useState<boolean>(false);

  const currency = workbook.control.projectCurrency;
  const rows = computed.budgetRows.filter((r) => {
    const matchWbs = wbsFilter === 'ALL' || r.wbsId === wbsFilter;
    const hasErr = r.errDupBudget + r.errWbs + r.errCbs + r.errUnmappedPair > 0;
    return matchWbs && (!onlyErrors || hasErr);
  });

  const activeBac = computed.budgetRows
    .filter((r) => r.isActiveBl === 1)
    .reduce((s, r) => s + r.plannedValue, 0);
  const eligiblePv = computed.budgetRows
    .filter((r) => r.isPvEligible === 1)
    .reduce((s, r) => s + r.plannedValue, 0);
  const errorCount = computed.budgetRows.filter(
    (r) => r.errDupBudget + r.errWbs + r.errCbs + r.errUnmappedPair > 0
  ).length;
  const maxPv = Math.max(1, ...rows.map((r) => r.plannedValue));

  const patchRow = (id: string, patch: Partial<BudgetRow>) => {
    onUpdateBudget(workbook.budget.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  return (
    <div className="tw-view-enter space-y-6">
      <SectionHeader
        sheetCode="03_BUDGET_BASELINE · Time-Phased BAC & PV Baseline"
        title="Budget Baseline (tbl_Budget)"
        subtitle="Project × WBS × CBS × Period approved budget schedule. Full-period sum equals BAC; periods on or before Reporting Date feed PV."
        actions={
          <ActionButton
            variant="primary"
            onClick={() =>
              onUpdateBudget([
                ...workbook.budget,
                {
                  id: uid('bud'),
                  projectId: workbook.control.projectId,
                  wbsId: workbook.wbs.find((w) => w.isLeafNode === 'Yes')?.wbsId ?? 'WBS-100',
                  cbsId: workbook.cbs[0]?.cbsId ?? 'CBS-01',
                  baselineVersion: workbook.control.baselineVersion,
                  plannedPeriod: workbook.control.reportingDate || '2026-06-30',
                  budgetAmount: 0,
                  plannedValue: 0,
                  approvedFlag: 'Yes',
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Budget Period Row
          </ActionButton>
        }
      />

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SheetCard className="p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Active Baseline BAC ({workbook.control.baselineVersion})
          </div>
          <div className="kpi-value text-[26px] mt-1">{formatCurrency(activeBac, currency)}</div>
        </SheetCard>
        <SheetCard className="p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            PV Eligible (≤ {workbook.control.reportingDate})
          </div>
          <div className="kpi-value text-[26px] mt-1" style={{ color: 'var(--accent)' }}>
            {formatCurrency(eligiblePv, currency)}
          </div>
        </SheetCard>
        <SheetCard className="p-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
              Validation Exceptions
            </div>
            <div className="kpi-value text-[26px] mt-1" style={{ color: errorCount > 0 ? 'var(--danger)' : 'var(--brand)' }}>
              {errorCount}
            </div>
          </div>
          <StatusPill label={errorCount > 0 ? 'EXCEPTION' : 'OK'} />
        </SheetCard>
      </div>

      {/* Filter Bar + Editable Grid */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="budget-wbs-filter" className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
              Filter WBS:
            </label>
            <select
              id="budget-wbs-filter"
              value={wbsFilter}
              onChange={(e) => setWbsFilter(e.target.value)}
              className="tw-input"
            >
              <option value="ALL">All WBS ({computed.budgetRows.length} rows)</option>
              {workbook.wbs
                .filter((w) => w.isLeafNode === 'Yes')
                .map((w) => (
                  <option key={w.wbsId} value={w.wbsId}>
                    {w.wbsId} — {w.wbsName}
                  </option>
                ))}
            </select>

            <label className="inline-flex items-center gap-1.5 text-[12px] ml-2 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyErrors}
                onChange={(e) => setOnlyErrors(e.target.checked)}
              />
              Show validation errors only
            </label>
          </div>
          <span className="text-[12px]" style={{ color: 'var(--muted)' }}>
            Showing {rows.length} of {computed.budgetRows.length} rows
          </span>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>Project ID</th>
                <th>WBS ID</th>
                <th>CBS ID</th>
                <th>Baseline Ver</th>
                <th>Planned Period</th>
                <th className="num">Budget Amount</th>
                <th className="num">Planned Value (PV)</th>
                <th>Approved</th>
                <th>Active BL</th>
                <th>PV Eligible</th>
                <th>Validation</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={12} className="text-center py-8" style={{ color: 'var(--muted)' }}>
                    No budget rows match the active filter.
                  </td>
                </tr>
              ) : (
                rows.map((row) => {
                  const errFlags: string[] = [];
                  if (row.errDupBudget) errFlags.push('Dup Key');
                  if (row.errWbs) errFlags.push('Bad WBS');
                  if (row.errCbs) errFlags.push('Bad CBS');
                  if (row.errUnmappedPair) errFlags.push('Unmapped');
                  return (
                    <tr key={row.id}>
                      <td>
                        <input
                          aria-label={`Budget Project ID row ${row.id}`}
                          value={row.projectId}
                          onChange={(e) => patchRow(row.id, { projectId: e.target.value })}
                          className="tw-input-cell w-28"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Budget WBS ID row ${row.id}`}
                          value={row.wbsId}
                          onChange={(e) => patchRow(row.id, { wbsId: e.target.value })}
                          className="tw-input-cell w-24"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Budget CBS ID row ${row.id}`}
                          value={row.cbsId}
                          onChange={(e) => patchRow(row.id, { cbsId: e.target.value })}
                          className="tw-input-cell w-20"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Baseline Version row ${row.id}`}
                          value={row.baselineVersion}
                          onChange={(e) => patchRow(row.id, { baselineVersion: e.target.value })}
                          className="tw-input-cell w-20"
                        />
                      </td>
                      <td>
                        <input
                          aria-label={`Planned Period row ${row.id}`}
                          type="date"
                          value={row.plannedPeriod}
                          onChange={(e) => patchRow(row.id, { plannedPeriod: e.target.value })}
                          className="tw-input-cell w-32"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Budget Amount row ${row.id}`}
                          type="number"
                          step={5000}
                          value={row.budgetAmount}
                          onChange={(e) => patchRow(row.id, { budgetAmount: Number(e.target.value) || 0 })}
                          className="tw-input-cell w-28 text-right"
                        />
                      </td>
                      <td className="num">
                        <input
                          aria-label={`Planned Value row ${row.id}`}
                          type="number"
                          step={5000}
                          value={row.plannedValue}
                          onChange={(e) => patchRow(row.id, { plannedValue: Number(e.target.value) || 0 })}
                          className="tw-input-cell w-28 text-right"
                        />
                        <div className="mt-1 flex justify-end">
                          <InlineBar value={row.plannedValue} max={maxPv} widthClass="w-16" />
                        </div>
                      </td>
                      <td>
                        <select
                          aria-label={`Approved Flag row ${row.id}`}
                          value={row.approvedFlag}
                          onChange={(e) => patchRow(row.id, { approvedFlag: e.target.value as YesNo })}
                          className="tw-input-cell w-18"
                        >
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </td>
                      <td>
                        <StatusPill label={row.isActiveBl ? 'Yes' : 'No'} tone={row.isActiveBl ? 'ok' : 'neutral'} />
                      </td>
                      <td>
                        <StatusPill label={row.isPvEligible ? 'Yes' : 'No'} tone={row.isPvEligible ? 'ok' : 'neutral'} />
                      </td>
                      <td>
                        <StatusPill label={errFlags.length > 0 ? `ALERT: ${errFlags.join(', ')}` : 'OK'} />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => onUpdateBudget(workbook.budget.filter((b) => b.id !== row.id))}
                          aria-label={`Delete budget row ${row.wbsId} ${row.plannedPeriod}`}
                          className="p-1.5 rounded cursor-pointer hover:opacity-70"
                          style={{ color: 'var(--muted)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </SheetCard>
    </div>
  );
}
