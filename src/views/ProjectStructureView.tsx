import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CBSItem, ComputedWorkbook, WBSCBSMapItem, WBSItem, WorkbookData, YesNo } from '../engine/types';
import { formatCurrency, formatPercent, uid } from '../engine/format';
import { ActionButton, InlineBar, InsightBlock, SectionHeader, SheetCard, StatusPill } from '../components/ui';

export function ProjectStructureView({
  workbook,
  computed,
  onUpdateWbs,
  onUpdateCbs,
  onUpdateMap,
}: {
  workbook: WorkbookData;
  computed: ComputedWorkbook;
  onUpdateWbs: (next: WBSItem[]) => void;
  onUpdateCbs: (next: CBSItem[]) => void;
  onUpdateMap: (next: WBSCBSMapItem[]) => void;
}) {
  const currency = workbook.control.projectCurrency;
  const maxBac = Math.max(1, ...computed.wbsRows.map((w) => w.bac));

  const patchWbs = (id: string, patch: Partial<WBSItem>) => {
    onUpdateWbs(workbook.wbs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const patchCbs = (id: string, patch: Partial<CBSItem>) => {
    onUpdateCbs(workbook.cbs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const patchMap = (id: string, patch: Partial<WBSCBSMapItem>) => {
    onUpdateMap(workbook.wbsCbsMap.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const totalWbsBac = computed.wbsRows.reduce((s, r) => s + r.bac, 0);
  const totalMapAlloc = computed.mapRows
    .filter((m) => m.activeFlag === 'Yes')
    .reduce((s, r) => s + r.budgetAllocation, 0);

  return (
    <div className="tw-view-enter space-y-6">
      <SectionHeader
        sheetCode="02_PROJECT_STRUCTURE · Master Data & WBS × CBS Mapping"
        title="Project Structure & Dual-Dimension Mapping"
        subtitle="Maintain WBS work packages, CBS cost categories, and many-to-many allocation ratios. Every budgeted leaf WBS must sum to 100.0% across active CBS mappings."
      />

      <InsightBlock title="Strict Leaf-Node & 100% Allocation Constraint">
        Only WBS rows marked <strong>Is_Leaf_Node = Yes</strong> roll up into BAC and EVM calculations (preventing parent/child double-counting). Any budgeted leaf WBS whose active WBS × CBS allocation sum deviates from 100% by more than 0.01% triggers CHK-11 BLOCKED.
      </InsightBlock>

      {/* 1. tbl_WBS */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              WBS Master (tbl_WBS)
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Total Leaf BAC: <strong style={{ color: 'var(--brand)' }}>{formatCurrency(totalWbsBac, currency)}</strong>
            </p>
          </div>
          <ActionButton
            variant="secondary"
            onClick={() =>
              onUpdateWbs([
                ...workbook.wbs,
                {
                  id: uid('wbs'),
                  wbsId: `WBS-${(workbook.wbs.length + 1) * 100}`,
                  wbsParent: 'WBS-000',
                  wbsName: 'New Work Package',
                  wbsLevel: 2,
                  controlAccount: 'CA-NEW',
                  isLeafNode: 'Yes',
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add WBS Row
          </ActionButton>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS ID</th>
                <th>Parent</th>
                <th>Work Package Name</th>
                <th className="num">Level</th>
                <th>Control Acct</th>
                <th>Is Leaf</th>
                <th className="num">BAC (Formula)</th>
                <th className="num">Map Alloc Sum</th>
                <th>Check</th>
                <th className="num">Leaf Seq</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {computed.wbsRows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      aria-label={`WBS ID for ${row.wbsName}`}
                      value={row.wbsId}
                      onChange={(e) => patchWbs(row.id, { wbsId: e.target.value })}
                      className="tw-input-cell w-24"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`WBS Parent for ${row.wbsId}`}
                      value={row.wbsParent}
                      onChange={(e) => patchWbs(row.id, { wbsParent: e.target.value })}
                      className="tw-input-cell w-24"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`WBS Name for ${row.wbsId}`}
                      value={row.wbsName}
                      onChange={(e) => patchWbs(row.id, { wbsName: e.target.value })}
                      className="tw-input-cell min-w-[200px]"
                    />
                  </td>
                  <td className="num">
                    <input
                      aria-label={`WBS Level for ${row.wbsId}`}
                      type="number"
                      min={1}
                      max={6}
                      value={row.wbsLevel}
                      onChange={(e) => patchWbs(row.id, { wbsLevel: Number(e.target.value) || 1 })}
                      className="tw-input-cell w-16 text-right"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`Control Account for ${row.wbsId}`}
                      value={row.controlAccount}
                      onChange={(e) => patchWbs(row.id, { controlAccount: e.target.value })}
                      className="tw-input-cell w-24"
                    />
                  </td>
                  <td>
                    <select
                      aria-label={`Is Leaf Node for ${row.wbsId}`}
                      value={row.isLeafNode}
                      onChange={(e) => patchWbs(row.id, { isLeafNode: e.target.value as YesNo })}
                      className="tw-input-cell w-20"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </td>
                  <td className="num">
                    <div>{formatCurrency(row.bac, currency)}</div>
                    <div className="mt-1 flex justify-end">
                      <InlineBar value={row.bac} max={maxBac} widthClass="w-16" />
                    </div>
                  </td>
                  <td className="num">{row.isLeafNode === 'Yes' ? formatPercent(row.mapAllocSum) : '—'}</td>
                  <td>
                    <StatusPill label={row.errAllocPct > 0 ? 'ALERT' : 'OK'} />
                  </td>
                  <td className="num">{row.leafSeq || '—'}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onUpdateWbs(workbook.wbs.filter((w) => w.id !== row.id))}
                      aria-label={`Delete WBS ${row.wbsId}`}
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

      {/* 2. tbl_CBS */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              CBS Master (tbl_CBS)
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Cost Breakdown Structure categories across equipment, installation, labor, and logistics
            </p>
          </div>
          <ActionButton
            variant="secondary"
            onClick={() =>
              onUpdateCbs([
                ...workbook.cbs,
                {
                  id: uid('cbs'),
                  cbsId: `CBS-0${workbook.cbs.length + 1}`,
                  cbsParent: 'CBS-00',
                  cbsName: 'New Cost Category',
                  cbsLevel: 1,
                  activeFlag: 'Yes',
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add CBS Row
          </ActionButton>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>CBS ID</th>
                <th>Parent</th>
                <th>Cost Category Name</th>
                <th className="num">Level</th>
                <th>Active</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {workbook.cbs.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      aria-label={`CBS ID for ${row.cbsName}`}
                      value={row.cbsId}
                      onChange={(e) => patchCbs(row.id, { cbsId: e.target.value })}
                      className="tw-input-cell w-24"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`CBS Parent for ${row.cbsId}`}
                      value={row.cbsParent}
                      onChange={(e) => patchCbs(row.id, { cbsParent: e.target.value })}
                      className="tw-input-cell w-24"
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`CBS Name for ${row.cbsId}`}
                      value={row.cbsName}
                      onChange={(e) => patchCbs(row.id, { cbsName: e.target.value })}
                      className="tw-input-cell min-w-[220px]"
                    />
                  </td>
                  <td className="num">
                    <input
                      aria-label={`CBS Level for ${row.cbsId}`}
                      type="number"
                      min={1}
                      max={4}
                      value={row.cbsLevel}
                      onChange={(e) => patchCbs(row.id, { cbsLevel: Number(e.target.value) || 1 })}
                      className="tw-input-cell w-16 text-right"
                    />
                  </td>
                  <td>
                    <select
                      aria-label={`CBS Active Flag for ${row.cbsId}`}
                      value={row.activeFlag}
                      onChange={(e) => patchCbs(row.id, { activeFlag: e.target.value as YesNo })}
                      className="tw-input-cell w-20"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onUpdateCbs(workbook.cbs.filter((c) => c.id !== row.id))}
                      aria-label={`Delete CBS ${row.cbsId}`}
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

      {/* 3. tbl_WBS_CBS_Map */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              WBS × CBS Allocation Map (tbl_WBS_CBS_Map)
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Active Map Budget Total: <strong style={{ color: 'var(--brand)' }}>{formatCurrency(totalMapAlloc, currency)}</strong> · Difference vs Leaf WBS BAC:{' '}
              <strong style={{ color: Math.abs(totalWbsBac - totalMapAlloc) > 0.01 ? 'var(--danger)' : 'var(--brand)' }}>
                {formatCurrency(totalWbsBac - totalMapAlloc, currency)}
              </strong>
            </p>
          </div>
          <ActionButton
            variant="secondary"
            onClick={() =>
              onUpdateMap([
                ...workbook.wbsCbsMap,
                {
                  id: uid('map'),
                  wbsId: workbook.wbs.find((w) => w.isLeafNode === 'Yes')?.wbsId ?? 'WBS-100',
                  cbsId: workbook.cbs[0]?.cbsId ?? 'CBS-01',
                  budgetAllocation: 0,
                  activeFlag: 'Yes',
                },
              ])
            }
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Mapping Pair
          </ActionButton>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS ID</th>
                <th>CBS ID</th>
                <th className="num">Budget Allocation</th>
                <th className="num">Allocation %</th>
                <th>Active</th>
                <th>Map Key</th>
                <th>Integrity</th>
                <th className="num">Active Seq</th>
                <th aria-label="Remove row" />
              </tr>
            </thead>
            <tbody>
              {computed.mapRows.map((row) => {
                const hasErr = row.errDupPair > 0 || row.errMasterLink > 0;
                return (
                  <tr key={row.id}>
                    <td>
                      <input
                        aria-label={`Mapping WBS ID ${row.mapKey}`}
                        value={row.wbsId}
                        onChange={(e) => patchMap(row.id, { wbsId: e.target.value })}
                        className="tw-input-cell w-24"
                      />
                    </td>
                    <td>
                      <input
                        aria-label={`Mapping CBS ID ${row.mapKey}`}
                        value={row.cbsId}
                        onChange={(e) => patchMap(row.id, { cbsId: e.target.value })}
                        className="tw-input-cell w-24"
                      />
                    </td>
                    <td className="num">
                      <input
                        aria-label={`Budget Allocation for ${row.mapKey}`}
                        type="number"
                        step={10000}
                        value={row.budgetAllocation}
                        onChange={(e) => patchMap(row.id, { budgetAllocation: Number(e.target.value) || 0 })}
                        className="tw-input-cell w-32 text-right"
                      />
                    </td>
                    <td className="num">
                      <div>{formatPercent(row.allocationPct)}</div>
                      <div className="mt-1 flex justify-end">
                        <InlineBar value={row.allocationPct} max={1} widthClass="w-16" />
                      </div>
                    </td>
                    <td>
                      <select
                        aria-label={`Active flag for ${row.mapKey}`}
                        value={row.activeFlag}
                        onChange={(e) => patchMap(row.id, { activeFlag: e.target.value as YesNo })}
                        className="tw-input-cell w-20"
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="font-mono text-[12px]" style={{ color: 'var(--muted)' }}>
                      {row.mapKey}
                    </td>
                    <td>
                      <StatusPill
                        label={
                          row.errDupPair > 0
                            ? 'ALERT: Dup Pair'
                            : row.errMasterLink > 0
                              ? 'ALERT: Master Link'
                              : 'OK'
                        }
                      />
                    </td>
                    <td className="num">{row.activeSeq || '—'}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => onUpdateMap(workbook.wbsCbsMap.filter((m) => m.id !== row.id))}
                        aria-label={`Delete mapping ${row.mapKey}`}
                        className="p-1.5 rounded cursor-pointer hover:opacity-70"
                        style={{ color: hasErr ? 'var(--danger)' : 'var(--muted)' }}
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
