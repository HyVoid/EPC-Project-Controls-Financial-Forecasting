import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CBSEVMode,
  ComputedWorkbook,
  ContractType,
  ControlPanelParams,
  CurrencyCode,
  EACMethod,
  ForecastConfidence,
  SheetId,
  UpdateStatus,
  ValidationSeverity,
  YesNo,
} from '../engine/types';
import { ActionButton, InsightBlock, SectionHeader, SheetCard, StatusPill } from '../components/ui';

export function ControlPanelView({
  control,
  computed,
  onChangeControl,
  onNavigate,
}: {
  control: ControlPanelParams;
  computed: ComputedWorkbook;
  onChangeControl: (patch: Partial<ControlPanelParams>) => void;
  onNavigate: (sheet: SheetId) => void;
}) {
  const { gate, validations } = computed;

  return (
    <div className="tw-view-enter space-y-6">
      <SectionHeader
        sheetCode="01_CONTROL_PANEL · Global Parameters & Validation Gate"
        title="Control Panel & 11-Point Data Gate"
        subtitle="Configure project governance parameters, switch EAC forecasting models instantaneously, and audit all 11 mandatory integrity checks."
        actions={
          <ActionButton variant="primary" onClick={() => onNavigate('dashboard')}>
            Executive Dashboard
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </ActionButton>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Global Parameters Form */}
        <SheetCard className="p-5 lg:col-span-8">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              Global Parameters
            </h2>
            <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
              Shaded cells are live editable inputs — all sheets recalculate instantly
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="ctrl-project-id" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Project ID
              </label>
              <input
                id="ctrl-project-id"
                type="text"
                value={control.projectId}
                onChange={(e) => onChangeControl({ projectId: e.target.value })}
                className="tw-input w-full"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="ctrl-project-name" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Project Name
              </label>
              <input
                id="ctrl-project-name"
                type="text"
                value={control.projectName}
                onChange={(e) => onChangeControl({ projectName: e.target.value })}
                className="tw-input w-full"
              />
            </div>

            <div>
              <label htmlFor="ctrl-contract-type" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Contract Type
              </label>
              <select
                id="ctrl-contract-type"
                value={control.contractType}
                onChange={(e) => onChangeControl({ contractType: e.target.value as ContractType })}
                className="tw-input w-full"
              >
                <option value="Lump-sum EPC">Lump-sum EPC</option>
                <option value="Fixed-price">Fixed-price</option>
              </select>
            </div>

            <div>
              <label htmlFor="ctrl-contract-value" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Original Contract Value
              </label>
              <input
                id="ctrl-contract-value"
                type="number"
                min={0}
                step={10000}
                value={control.contractValue}
                onChange={(e) => onChangeControl({ contractValue: Number(e.target.value) || 0 })}
                className="tw-input w-full text-right"
              />
            </div>

            <div>
              <label htmlFor="ctrl-currency" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Project Currency
              </label>
              <select
                id="ctrl-currency"
                value={control.projectCurrency}
                onChange={(e) => onChangeControl({ projectCurrency: e.target.value as CurrencyCode })}
                className="tw-input w-full"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="CNY">CNY</option>
                <option value="JPY">JPY</option>
                <option value="AUD">AUD</option>
              </select>
            </div>

            <div>
              <label htmlFor="ctrl-reporting-date" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Reporting Date
              </label>
              <input
                id="ctrl-reporting-date"
                type="date"
                value={control.reportingDate}
                onChange={(e) => onChangeControl({ reportingDate: e.target.value })}
                className="tw-input w-full"
              />
            </div>

            <div>
              <label htmlFor="ctrl-baseline-ver" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Active Baseline Version
              </label>
              <input
                id="ctrl-baseline-ver"
                type="text"
                value={control.baselineVersion}
                onChange={(e) => onChangeControl({ baselineVersion: e.target.value })}
                className="tw-input w-full"
              />
            </div>

            <div>
              <label htmlFor="ctrl-eac-method" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                EAC Forecasting Model
              </label>
              <select
                id="ctrl-eac-method"
                value={control.eacMethod}
                onChange={(e) => onChangeControl({ eacMethod: e.target.value as EACMethod })}
                className="tw-input w-full"
              >
                <option value="CPI">CPI (Cost Performance)</option>
                <option value="CPI*SPI">CPI*SPI (Composite Cost &amp; Schedule)</option>
                <option value="Budget-based">Budget-based (Remaining at Plan)</option>
              </select>
            </div>

            <div>
              <label htmlFor="ctrl-cpi-thresh" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                CPI Alert Threshold
              </label>
              <input
                id="ctrl-cpi-thresh"
                type="number"
                step={0.01}
                min={0.5}
                max={1.2}
                value={control.cpiThreshold}
                onChange={(e) => onChangeControl({ cpiThreshold: Number(e.target.value) || 0.95 })}
                className="tw-input w-full text-right"
              />
            </div>

            <div>
              <label htmlFor="ctrl-spi-thresh" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                SPI Alert Threshold
              </label>
              <input
                id="ctrl-spi-thresh"
                type="number"
                step={0.01}
                min={0.5}
                max={1.2}
                value={control.spiThreshold}
                onChange={(e) => onChangeControl({ spiThreshold: Number(e.target.value) || 0.95 })}
                className="tw-input w-full text-right"
              />
            </div>

            <div>
              <label htmlFor="ctrl-include-accruals" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Include Accruals in EVM AC
              </label>
              <select
                id="ctrl-include-accruals"
                value={control.includeAccruals}
                onChange={(e) => onChangeControl({ includeAccruals: e.target.value as YesNo })}
                className="tw-input w-full"
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div>
              <label htmlFor="ctrl-cbs-ev-mode" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                CBS EV Mode
              </label>
              <select
                id="ctrl-cbs-ev-mode"
                value={control.cbsEvMode}
                onChange={(e) => onChangeControl({ cbsEvMode: e.target.value as CBSEVMode })}
                className="tw-input w-full"
              >
                <option value="Allocated (Default)">Allocated (Default)</option>
                <option value="Independent CBS">Independent CBS</option>
              </select>
            </div>

            <div>
              <label htmlFor="ctrl-confidence" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Forecast Confidence
              </label>
              <select
                id="ctrl-confidence"
                value={control.forecastConfidence}
                onChange={(e) => onChangeControl({ forecastConfidence: e.target.value as ForecastConfidence })}
                className="tw-input w-full"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>

            <div>
              <label htmlFor="ctrl-update-status" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Update Status
              </label>
              <select
                id="ctrl-update-status"
                value={control.updateStatus}
                onChange={(e) => onChangeControl({ updateStatus: e.target.value as UpdateStatus })}
                className="tw-input w-full"
              >
                <option value="Draft">Draft</option>
                <option value="Data Imported">Data Imported</option>
                <option value="Ready for Review">Ready for Review</option>
                <option value="Finalized">Finalized</option>
              </select>
            </div>

            <div>
              <label htmlFor="ctrl-last-update" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                Last Cumulative Import Date
              </label>
              <input
                id="ctrl-last-update"
                type="date"
                value={control.lastUpdateDate}
                onChange={(e) => onChangeControl({ lastUpdateDate: e.target.value })}
                className="tw-input w-full"
              />
            </div>

            <div>
              <label htmlFor="ctrl-chk07-sev" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1">
                CHK-07 Date Severity
              </label>
              <select
                id="ctrl-chk07-sev"
                value={control.chk07Severity}
                onChange={(e) => onChangeControl({ chk07Severity: e.target.value as ValidationSeverity })}
                className="tw-input w-full"
              >
                <option value="WARNING">WARNING</option>
                <option value="BLOCKED">BLOCKED</option>
              </select>
            </div>
          </div>
        </SheetCard>

        {/* System Status & Gate Control */}
        <SheetCard className="p-5 lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
                Model Gate Summary
              </h2>
              <StatusPill label={gate.modelStatus} />
            </div>

            <dl className="space-y-3 text-[13px]">
              <div className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--brand-10)' }}>
                <dt style={{ color: 'var(--muted)' }}>Fatal Errors (BLOCKED)</dt>
                <dd className="kpi-value text-[22px]" style={{ color: gate.blockedCount > 0 ? 'var(--danger)' : 'var(--brand)' }} data-testid="control-blocked-count">
                  {gate.blockedCount}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--brand-10)' }}>
                <dt style={{ color: 'var(--muted)' }}>Warnings (WARNING)</dt>
                <dd className="kpi-value text-[22px]" style={{ color: gate.warningCount > 0 ? 'var(--warn-text)' : 'var(--brand)' }}>
                  {gate.warningCount}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--brand-10)' }}>
                <dt style={{ color: 'var(--muted)' }}>Validation Status</dt>
                <dd className="font-semibold text-right">{gate.validationStatusText}</dd>
              </div>
              <div className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--brand-10)' }}>
                <dt style={{ color: 'var(--muted)' }}>Full EVM Ready</dt>
                <dd className="font-semibold text-right">{gate.evmReadyText}</dd>
              </div>
              <div className="flex items-center justify-between py-2">
                <dt style={{ color: 'var(--muted)' }}>Effective Confidence</dt>
                <dd className="font-semibold text-right">{gate.effectiveConfidence}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-4">
            <InsightBlock title="Cumulative Overwrite Scope">
              This toolkit natively computes point-in-time CPI/SPI, 3-model EAC/ETC, WBS × CBS drill-down, full time-phased PV S-Curve, and transaction-rebuilt cumulative AC through Reporting Date.
            </InsightBlock>
          </div>
        </SheetCard>
      </div>

      {/* 11-Point Mandatory Pre-Flight Validation Table */}
      <SheetCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
              11 Mandatory Data Integrity Checks (tbl_Validation)
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
              Any non-zero BLOCKED check automatically locks official EAC, ETC, and Profit outputs on the Executive Dashboard.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>Check ID</th>
                <th>Validation Rule</th>
                <th>Description</th>
                <th>Severity</th>
                <th className="num">Error Count</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {validations.map((v) => (
                <tr key={v.checkId} data-testid={`validation-row-${v.checkId}`}>
                  <td className="font-semibold whitespace-nowrap">{v.checkId}</td>
                  <td className="font-medium whitespace-nowrap">{v.name}</td>
                  <td style={{ color: 'var(--muted)' }}>{v.description}</td>
                  <td>
                    <StatusPill label={v.severity} tone={v.severity === 'BLOCKED' ? 'neutral' : 'neutral'} />
                  </td>
                  <td className="num font-semibold" style={{ color: v.errorCount > 0 ? 'var(--danger)' : 'var(--brand)' }}>
                    {v.errorCount}
                  </td>
                  <td>
                    <StatusPill label={v.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onNavigate(v.targetSheet)}
                      className="text-[12px] font-medium underline cursor-pointer whitespace-nowrap"
                      style={{ color: 'var(--accent)' }}
                    >
                      Open Sheet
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
