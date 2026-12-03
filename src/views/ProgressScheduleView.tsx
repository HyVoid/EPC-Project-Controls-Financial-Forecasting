import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ComputedWorkbook, ProgressCBSRow, ProgressRow, ScheduleRow, WorkbookData } from '../engine/types';
import { formatPercent, uid } from '../engine/format';
import { ActionButton, InlineBar, InsightBlock, SectionHeader, SheetCard, StatusPill } from '../components/ui';

export function ProgressScheduleView({
  workbook,
  computed,
  onUpdateProgress,
  onUpdateSchedule,
  onUpdateProgressCbs,
}: {
  workbook: WorkbookData;
  computed: ComputedWorkbook;
  onUpdateProgress: (next: ProgressRow[]) => void;
  onUpdateSchedule: (next: ScheduleRow[]) => void;
  onUpdateProgressCbs: (next: ProgressCBSRow[]) => void;
}) {
  const patchProgress = (id: string, patch: Partial<ProgressRow>) => {
    onUpdateProgress(workbook.progress.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const patchSchedule = (id: string, patch: Partial<ScheduleRow>) => {
    onUpdateSchedule(workbook.schedule.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const patchProgressCbs = (id: string, patch: Partial<ProgressCBSRow>) => {
    onUpdateProgressCbs(workbook.progressCbs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  return (
    <div className="tw-view-enter space-y-6">
      <SectionHeader
        sheetCode="06_PROGRESS_SCHEDULE · Physical Completion & Schedule Slip"
        title="Physical Progress & Schedule Baseline"
        subtitle="Record independent physical completion percentages (0%–100%) per leaf WBS package and track baseline vs. forecast finish dates."
      />

      {/* 1. tbl_Progress */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              WBS Physical Progress (tbl_Progress)
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Total Effective Weight:{' '}
              <strong style={{ color: 'var(--brand)' }}>{formatPercent(computed.totalProgressWeight)}</strong> · Physical progress values outside 0%–100% trigger CHK-06 BLOCKED.
            </p>
          </div>
          <ActionButton
            variant="secondary"
            onClick={() =>
              onUpdateProgress([
                ...workbook.progress,
                {
                  id: uid('prg'),
                  wbsId: workbook.wbs.find((w) => w.isLeafNode === 'Yes')?.wbsId ?? 'WBS-100',
                  progressMethod: 'Milestones',
                  plannedProgress: 0.5,
                  actualProgress: 0.5,
                  progressWeight: null,
                  statusDate: workbook.control.reportingDate || '2026-03-31',
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Progress Row
          </ActionButton>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS ID</th>
                <th>Measurement Method</th>
                <th className="num">Planned %</th>
                <th className="num">Actual Physical %</th>
                <th className="num">Weight % (Blank = BAC)</th>
                <th>Status Date</th>
                <th>Validation</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {computed.progressRows.map((row) => {
                const errFlags: string[] = [];
                if (row.errBounds) errFlags.push('Out of 0–100%');
                if (row.errWbs) errFlags.push('Bad WBS');
                if (row.errDupWbs) errFlags.push('Dup WBS');
                if (row.warnWeightDiff) errFlags.push('Weight Diff');

                return (
                  <tr key={row.id}>
                    <td>
                      <input
                        aria-label={`Progress WBS ID ${row.wbsId}`}
                        value={row.wbsId}
                        onChange={(e) => patchProgress(row.id, { wbsId: e.target.value })}
                        className="tw-input-cell w-24"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Progress Method ${row.wbsId}`}
                        value={row.progressMethod}
                        onChange={(e) => patchProgress(row.id, { progressMethod: e.target.value })}
                        className="tw-input-cell w-36"
                      />
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Planned Progress % for ${row.wbsId}`}
                        type="number"
                        step={0.5}
                        value={Number((row.plannedProgress * 100).toFixed(2))}
                        onChange={(e) =>
                          patchProgress(row.id, { plannedProgress: (Number(e.target.value) || 0) / 100 })
                        }
                        className="tw-input-cell w-24 text-right"
                      />
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Actual Progress % for ${row.wbsId}`}
                        type="number"
                        step={0.5}
                        value={Number((row.actualProgress * 100).toFixed(2))}
                        onChange={(e) =>
                          patchProgress(row.id, { actualProgress: (Number(e.target.value) || 0) / 100 })
                        }
                        className="tw-input-cell w-24 text-right"
                        data-testid={`actual-progress-${row.wbsId}`}
                      />
                      <div className="mt-1 flex justify-end">
                        <InlineBar value={Math.max(0, Math.min(1, row.actualProgress))} max={1} widthClass="w-20" />
                      </div>
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Manual Weight % for ${row.wbsId}`}
                        type="number"
                        step={0.1}
                        placeholder={`${(row.bacWeight * 100).toFixed(1)} (BAC)`}
                        value={row.progressWeight === null ? '' : Number((row.progressWeight * 100).toFixed(2))}
                        onChange={(e) =>
                          patchProgress(row.id, {
                            progressWeight: e.target.value === '' ? null : (Number(e.target.value) || 0) / 100,
                          })
                        }
                        className="tw-input-cell w-28 text-right"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Status Date for ${row.wbsId}`}
                        type="date"
                        value={row.statusDate}
                        onChange={(e) => patchProgress(row.id, { statusDate: e.target.value })}
                        className="tw-input-cell w-32"
                      />
                    </td>
                    <td>
                      <StatusPill
                        label={errFlags.length > 0 ? errFlags.join(', ') : 'OK'}
                        tone={
                          row.errBounds || row.errWbs || row.errDupWbs
                            ? 'danger'
                            : row.warnWeightDiff
                              ? 'warn'
                              : 'ok'
                        }
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => onUpdateProgress(workbook.progress.filter((p) => p.id !== row.id))}
                        aria-label={`Delete progress row ${row.wbsId}`}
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

      {/* 2. tbl_Schedule */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              Schedule Baseline &amp; Forecast Dates (tbl_Schedule)
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Positive Schedule Slip (Days) indicates forecasted delay beyond the approved Baseline Finish date.
            </p>
          </div>
          <ActionButton
            variant="secondary"
            onClick={() =>
              onUpdateSchedule([
                ...workbook.schedule,
                {
                  id: uid('sch'),
                  wbsId: workbook.wbs.find((w) => w.isLeafNode === 'Yes')?.wbsId ?? 'WBS-100',
                  baselineStart: '2026-01-05',
                  baselineFinish: '2026-06-30',
                  forecastStart: '2026-01-05',
                  forecastFinish: '2026-06-30',
                  plannedPeriod: '2026-06-30',
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Schedule Row
          </ActionButton>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS ID</th>
                <th>Baseline Start</th>
                <th>Baseline Finish</th>
                <th>Forecast Start</th>
                <th>Forecast Finish</th>
                <th>Planned Period</th>
                <th className="num">Slip (Days)</th>
                <th>Check</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {computed.scheduleRows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      aria-label={`Schedule WBS ID ${row.wbsId}`}
                      value={row.wbsId}
                      onChange={(e) => patchSchedule(row.id, { wbsId: e.target.value })}
                      className="tw-input-cell w-24"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`Baseline Start ${row.wbsId}`}
                      type="date"
                      value={row.baselineStart}
                      onChange={(e) => patchSchedule(row.id, { baselineStart: e.target.value })}
                      className="tw-input-cell w-32"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`Baseline Finish ${row.wbsId}`}
                      type="date"
                      value={row.baselineFinish}
                      onChange={(e) => patchSchedule(row.id, { baselineFinish: e.target.value })}
                      className="tw-input-cell w-32"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`Forecast Start ${row.wbsId}`}
                      type="date"
                      value={row.forecastStart}
                      onChange={(e) => patchSchedule(row.id, { forecastStart: e.target.value })}
                      className="tw-input-cell w-32"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`Forecast Finish ${row.wbsId}`}
                      type="date"
                      value={row.forecastFinish}
                      onChange={(e) => patchSchedule(row.id, { forecastFinish: e.target.value })}
                      className="tw-input-cell w-32"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`Schedule Planned Period ${row.wbsId}`}
                      type="date"
                      value={row.plannedPeriod}
                      onChange={(e) => patchSchedule(row.id, { plannedPeriod: e.target.value })}
                      className="tw-input-cell w-32"
                    />
                  </td>
                  <td className="num font-semibold">
                    {row.scheduleSlipDays > 0 ? `+${row.scheduleSlipDays} d` : `${row.scheduleSlipDays} d`}
                  </td>
                  <td>
                    <StatusPill
                      label={row.errWbs ? 'ALERT: Bad WBS' : row.scheduleSlipDays > 14 ? 'REVIEW' : 'OK'}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onUpdateSchedule(workbook.schedule.filter((s) => s.id !== row.id))}
                      aria-label={`Delete schedule row ${row.wbsId}`}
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
      </SheetCard>

      {/* 3. Optional Independent CBS Physical Progress (tbl_Progress_CBS) */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              Optional Independent CBS Physical Progress (tbl_Progress_CBS)
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Active CBS EV Mode in Control Panel:{' '}
              <strong style={{ color: 'var(--brand)' }}>{workbook.control.cbsEvMode}</strong>. This table drives Matrix EV only when CBS EV Mode is switched to Independent CBS.
            </p>
          </div>
          <ActionButton
            variant="secondary"
            onClick={() =>
              onUpdateProgressCbs([
                ...workbook.progressCbs,
                {
                  id: uid('pcbs'),
                  wbsId: workbook.wbs.find((w) => w.isLeafNode === 'Yes')?.wbsId ?? 'WBS-100',
                  cbsId: workbook.cbs[0]?.cbsId ?? 'CBS-01',
                  actualProgress: 0.5,
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add CBS Progress Row
          </ActionButton>
        </div>

        <InsightBlock>
          By default (<strong>Allocated (Default)</strong>), WBS × CBS Earned Value is derived proportionally from WBS Native EV using approved budget ratios so project-level EV remains strictly reconciled. Switch to <strong>Independent CBS</strong> in 01_CONTROL_PANEL if reliable independent CBS physical progress measurements exist.
        </InsightBlock>

        <div className="overflow-x-auto tw-scroll mt-3">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS ID</th>
                <th>CBS ID</th>
                <th className="num">Independent Actual Progress %</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {workbook.progressCbs.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      aria-label={`Independent CBS progress WBS ${row.wbsId} ${row.cbsId}`}
                      value={row.wbsId}
                      onChange={(e) => patchProgressCbs(row.id, { wbsId: e.target.value })}
                      className="tw-input-cell w-24"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`Independent CBS progress CBS ${row.wbsId} ${row.cbsId}`}
                      value={row.cbsId}
                      onChange={(e) => patchProgressCbs(row.id, { cbsId: e.target.value })}
                      className="tw-input-cell w-24"
                    />
                  </td>
                  <td className="num">
                    <input
                      aria-label={`Independent progress % ${row.wbsId} ${row.cbsId}`}
                      type="number"
                      step={0.5}
                      value={Number((row.actualProgress * 100).toFixed(2))}
                      onChange={(e) =>
                        patchProgressCbs(row.id, { actualProgress: (Number(e.target.value) || 0) / 100 })
                      }
                      className="tw-input-cell w-24 text-right"
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onUpdateProgressCbs(workbook.progressCbs.filter((p) => p.id !== row.id))}
                      aria-label={`Delete CBS progress ${row.wbsId} ${row.cbsId}`}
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
      </SheetCard>
    </div>
  );
}
