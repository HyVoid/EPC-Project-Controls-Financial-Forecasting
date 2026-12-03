import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CommitmentRow, CommitmentStatus, ComputedWorkbook, WorkbookData } from '../engine/types';
import { formatCurrency, uid } from '../engine/format';
import { ActionButton, InlineBar, InsightBlock, SectionHeader, SheetCard, StatusPill } from '../components/ui';

export function CommitmentsView({
  workbook,
  computed,
  onUpdateCommitments,
}: {
  workbook: WorkbookData;
  computed: ComputedWorkbook;
  onUpdateCommitments: (next: CommitmentRow[]) => void;
}) {
  const currency = workbook.control.projectCurrency;

  const totalEffective = computed.commitmentRows.reduce((s, r) => s + r.effectiveOutstanding, 0);
  const totalEligible = computed.commitmentRows.reduce((s, r) => s + r.eligibleCommCoverage, 0);
  const totalPendingVerify = Math.max(0, totalEffective - totalEligible);
  const warnCount = computed.commitmentRows.reduce(
    (s, r) => s + r.warnBalanceStatus + r.errCurrMismatch + r.errScopeMismatch,
    0
  );
  const maxOut = Math.max(1, ...computed.commitmentRows.map((r) => r.effectiveOutstanding));

  const patchRow = (id: string, patch: Partial<CommitmentRow>) => {
    onUpdateCommitments(workbook.commitments.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  return (
    <div className="tw-view-enter space-y-6">
      <SectionHeader
        sheetCode="05_COMMITMENTS · Purchase Orders & Subcontract Commitments"
        title="Commitments & Open PO Register (tbl_Commitments)"
        subtitle="Track revised commitments, incurred amounts, and remaining balances. Only currency-matched and scope-mapped POs qualify for automatic ETC coverage."
        actions={
          <ActionButton
            variant="primary"
            onClick={() =>
              onUpdateCommitments([
                ...workbook.commitments,
                {
                  id: uid('com'),
                  commitmentId: `PO-${6000 + workbook.commitments.length + 1}`,
                  vendor: 'New Subcontractor',
                  wbsId: workbook.wbs.find((w) => w.isLeafNode === 'Yes')?.wbsId ?? 'WBS-100',
                  cbsId: workbook.cbs[0]?.cbsId ?? 'CBS-01',
                  currency: workbook.control.projectCurrency,
                  originalCommitment: 100000,
                  revisedCommitment: 100000,
                  actualIncurred: 0,
                  outstandingCommitment: 100000,
                  forecastPeriod: '2026-06-30',
                  status: 'Open',
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Commitment
          </ActionButton>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <SheetCard className="p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Total Effective Outstanding
          </div>
          <div className="kpi-value text-[24px] mt-1">{formatCurrency(totalEffective, currency)}</div>
        </SheetCard>
        <SheetCard className="p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Eligible Coverage (Auto ETC Offset)
          </div>
          <div className="kpi-value text-[24px] mt-1" style={{ color: 'var(--accent)' }}>
            {formatCurrency(totalEligible, currency)}
          </div>
        </SheetCard>
        <SheetCard className="p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
            Pending Verify (Scope / FX)
          </div>
          <div
            className="kpi-value text-[24px] mt-1"
            style={{ color: totalPendingVerify > 0 ? 'var(--warn-text)' : 'var(--brand)' }}
          >
            {formatCurrency(totalPendingVerify, currency)}
          </div>
        </SheetCard>
        <SheetCard className="p-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
              CHK-09 Findings
            </div>
            <div className="kpi-value text-[24px] mt-1">{warnCount}</div>
          </div>
          <StatusPill label={warnCount > 0 ? 'WARNING' : 'OK'} />
        </SheetCard>
      </div>

      <InsightBlock title="Anti-Double-Counting & Scope/FX Guard">
        Open Commitments never enter EVM Actual Cost (AC) and are never stacked onto EAC. Any commitment whose currency differs from Project Currency ({currency}) or whose WBS × CBS pair is unmapped is held in Pending Verify and excluded from automatic Uncommitted ETC deduction. Leave Outstanding blank to auto-calculate Revised minus Incurred.
      </InsightBlock>

      <SheetCard className="p-5">
        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>PO / Contract</th>
                <th>Vendor</th>
                <th>WBS</th>
                <th>CBS</th>
                <th>Curr</th>
                <th className="num">Original</th>
                <th className="num">Revised</th>
                <th className="num">Incurred</th>
                <th className="num">Outstanding (Opt)</th>
                <th>Forecast Period</th>
                <th>Status</th>
                <th className="num">Effective Out.</th>
                <th className="num">Eligible Offset</th>
                <th>Validation</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {computed.commitmentRows.map((row) => {
                const flags: string[] = [];
                if (row.errCurrMismatch) flags.push('FX Mismatch');
                if (row.errScopeMismatch) flags.push('Unmapped');
                if (row.warnBalanceStatus) flags.push('Balance Warn');
                if (row.errWbs) flags.push('Bad WBS');
                if (row.errCbs) flags.push('Bad CBS');

                return (
                  <tr key={row.id}>
                    <td>
                      <input
                        aria-label={`Commitment ID ${row.commitmentId}`}
                        value={row.commitmentId}
                        onChange={(e) => patchRow(row.id, { commitmentId: e.target.value })}
                        className="tw-input-cell w-24"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Vendor for ${row.commitmentId}`}
                        value={row.vendor}
                        onChange={(e) => patchRow(row.id, { vendor: e.target.value })}
                        className="tw-input-cell min-w-[160px]"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Commitment WBS ${row.commitmentId}`}
                        value={row.wbsId}
                        onChange={(e) => patchRow(row.id, { wbsId: e.target.value })}
                        className="tw-input-cell w-22"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Commitment CBS ${row.commitmentId}`}
                        value={row.cbsId}
                        onChange={(e) => patchRow(row.id, { cbsId: e.target.value })}
                        className="tw-input-cell w-20"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Commitment Currency ${row.commitmentId}`}
                        value={row.currency}
                        onChange={(e) => patchRow(row.id, { currency: e.target.value.toUpperCase() })}
                        className="tw-input-cell w-16"
                      />
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Original Commitment ${row.commitmentId}`}
                        type="number"
                        step={5000}
                        value={row.originalCommitment}
                        onChange={(e) => patchRow(row.id, { originalCommitment: Number(e.target.value) || 0 })}
                        className="tw-input-cell w-26 text-right"
                      />
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Revised Commitment ${row.commitmentId}`}
                        type="number"
                        step={5000}
                        value={row.revisedCommitment}
                        onChange={(e) => patchRow(row.id, { revisedCommitment: Number(e.target.value) || 0 })}
                        className="tw-input-cell w-26 text-right"
                      />
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Actual Incurred ${row.commitmentId}`}
                        type="number"
                        step={5000}
                        value={row.actualIncurred}
                        onChange={(e) => patchRow(row.id, { actualIncurred: Number(e.target.value) || 0 })}
                        className="tw-input-cell w-26 text-right"
                      />
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Outstanding Commitment ${row.commitmentId}`}
                        type="number"
                        step={5000}
                        placeholder="Auto"
                        value={row.outstandingCommitment === null ? '' : row.outstandingCommitment}
                        onChange={(e) =>
                          patchRow(row.id, {
                            outstandingCommitment: e.target.value === '' ? null : Number(e.target.value),
                          })
                        }
                        className="tw-input-cell w-26 text-right"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Forecast Period ${row.commitmentId}`}
                        type="date"
                        value={row.forecastPeriod}
                        onChange={(e) => patchRow(row.id, { forecastPeriod: e.target.value })}
                        className="tw-input-cell w-30"
                      />
                    </td>
                    <td>
                      <select
                        aria-label={`Status ${row.commitmentId}`}
                        value={row.status}
                        onChange={(e) => patchRow(row.id, { status: e.target.value as CommitmentStatus })}
                        className="tw-input-cell w-36"
                      >
                        <option value="Open">Open</option>
                        <option value="Partially Received">Partially Received</option>
                        <option value="Closed">Closed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="num">
                      <div>{formatCurrency(row.effectiveOutstanding, currency)}</div>
                      <div className="mt-1 flex justify-end">
                        <InlineBar value={row.effectiveOutstanding} max={maxOut} widthClass="w-16" />
                      </div>
                    </td>
                    <td className="num font-semibold">{formatCurrency(row.eligibleCommCoverage, currency)}</td>
                    <td>
                      <StatusPill
                        label={flags.length > 0 ? `WARN: ${flags.join(', ')}` : 'OK'}
                        tone={flags.length > 0 ? 'warn' : 'ok'}
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => onUpdateCommitments(workbook.commitments.filter((c) => c.id !== row.id))}
                        aria-label={`Delete commitment ${row.commitmentId}`}
                        className="p-1.5 rounded cursor-pointer hover:opacity-70"
                        style={{ color: 'var(--muted)' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SheetCard>
    </div>
  );
}
