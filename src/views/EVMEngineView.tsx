import React from 'react';
import { ComputedWorkbook, WorkbookData } from '../engine/types';
import { formatCurrency, formatNumber, formatPercent } from '../engine/format';
import { InlineBar, InsightBlock, SectionHeader, SheetCard, StatusPill } from '../components/ui';

export function EVMEngineView({
  workbook,
  computed,
}: {
  workbook: WorkbookData;
  computed: ComputedWorkbook;
}) {
  const currency = workbook.control.projectCurrency;
  const { evmTotals, evmReconciliation } = computed;
  const maxWbsBac = Math.max(1, ...computed.evmWbs.map((r) => Math.max(r.bac, r.ac)));
  const maxCbsBac = Math.max(1, ...computed.evmCbs.map((r) => Math.max(r.bac, r.ac)));

  const reconPass = evmReconciliation.totalDiff < 0.01;

  return (
    <div className="tw-view-enter space-y-6">
      <SectionHeader
        sheetCode="07_EVM_ENGINE · Read-Only Three-Layer Formula Engine"
        title="Earned Value Management Engine"
        subtitle="Layer 1 WBS Native EVM, Layer 2 WBS × CBS Dual-Dimension Matrix, and Layer 3 CBS Rollup with live 3-way reconciliation."
      />

      {/* 3-Layer Reconciliation Bar */}
      <SheetCard className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-[13px]">
            <div>
              <span style={{ color: 'var(--muted)' }}>BAC 3-Layer Drift: </span>
              <strong className="tabular-nums">{formatNumber(evmReconciliation.diffBac, 2)}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--muted)' }}>AC 3-Layer Drift: </span>
              <strong className="tabular-nums">{formatNumber(evmReconciliation.diffAc, 2)}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--muted)' }}>EV Allocation Drift: </span>
              <strong className="tabular-nums">{formatNumber(evmReconciliation.diffEv, 2)}</strong>
            </div>
          </div>
          <StatusPill label={reconPass ? 'PASS: 3-Layer Reconciled (0.00)' : 'BLOCKED: Reconciliation Drift'} tone={reconPass ? 'ok' : 'danger'} />
        </div>
      </SheetCard>

      {/* Block 1: tbl_EVM_WBS */}
      <SheetCard className="p-5">
        <div className="mb-3">
          <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
            Layer 1: WBS Native EVM (tbl_EVM_WBS)
          </h2>
          <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
            Project CPI = SUM(EV) / SUM(AC) and Project SPI = SUM(EV) / SUM(PV) — weighted totals, never arithmetic means.
          </p>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS</th>
                <th className="num">BAC</th>
                <th className="num">PV</th>
                <th className="num">Actual %</th>
                <th className="num">EV</th>
                <th className="num">AC Actual</th>
                <th className="num">AC Accrual</th>
                <th className="num">AC Total</th>
                <th className="num">CV</th>
                <th className="num">SV</th>
                <th className="num">CPI</th>
                <th className="num">SPI</th>
                <th className="num">TCPI (BAC)</th>
                <th>Alerts</th>
              </tr>
            </thead>
            <tbody>
              <tr className="tw-total-row">
                <td>Project Total (Weighted)</td>
                <td className="num">{formatCurrency(evmTotals.bac, currency)}</td>
                <td className="num">{formatCurrency(evmTotals.pv, currency)}</td>
                <td className="num">{formatPercent(evmTotals.overallActualPct)}</td>
                <td className="num">{formatCurrency(evmTotals.ev, currency)}</td>
                <td className="num">{formatCurrency(evmTotals.acActual, currency)}</td>
                <td className="num">{formatCurrency(evmTotals.acAccrual, currency)}</td>
                <td className="num">{formatCurrency(evmTotals.ac, currency)}</td>
                <td className="num">{formatCurrency(evmTotals.cv, currency)}</td>
                <td className="num">{formatCurrency(evmTotals.sv, currency)}</td>
                <td className="num" style={{ color: 'var(--accent)' }}>{formatNumber(evmTotals.cpi, 2)}</td>
                <td className="num" style={{ color: 'var(--accent)' }}>{formatNumber(evmTotals.spi, 2)}</td>
                <td className="num">{evmTotals.tcpiBac !== null ? formatNumber(evmTotals.tcpiBac, 2) : 'N/A'}</td>
                <td>
                  <StatusPill
                    label={
                      evmTotals.cpi < workbook.control.cpiThreshold || evmTotals.spi < workbook.control.spiThreshold
                        ? 'ALERT'
                        : 'OK'
                    }
                  />
                </td>
              </tr>
              {computed.evmWbs.map((row) => (
                <tr key={row.wbsId}>
                  <td>
                    <div className="font-semibold">{row.wbsId}</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                      {row.wbsName}
                    </div>
                  </td>
                  <td className="num">
                    <div>{formatCurrency(row.bac, currency)}</div>
                    <div className="mt-1 flex justify-end">
                      <InlineBar value={row.bac} max={maxWbsBac} widthClass="w-16" />
                    </div>
                  </td>
                  <td className="num">{formatCurrency(row.pv, currency)}</td>
                  <td className="num">{formatPercent(row.actualPct)}</td>
                  <td className="num font-medium">{formatCurrency(row.ev, currency)}</td>
                  <td className="num">{formatCurrency(row.acActual, currency)}</td>
                  <td className="num">{formatCurrency(row.acAccrual, currency)}</td>
                  <td className="num font-medium">{formatCurrency(row.ac, currency)}</td>
                  <td className="num">{formatCurrency(row.cv, currency)}</td>
                  <td className="num">{formatCurrency(row.sv, currency)}</td>
                  <td className="num font-semibold">{formatNumber(row.cpi, 2)}</td>
                  <td className="num font-semibold">{formatNumber(row.spi, 2)}</td>
                  <td className="num">{row.tcpiBac !== null ? formatNumber(row.tcpiBac, 2) : 'N/A'}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <StatusPill label={`CPI: ${row.cpiAlert}`} tone={row.cpiAlert === 'ALERT' ? 'danger' : row.cpiAlert === 'OK' ? 'ok' : 'neutral'} />
                      <StatusPill label={`SPI: ${row.spiAlert}`} tone={row.spiAlert === 'ALERT' ? 'danger' : row.spiAlert === 'OK' ? 'ok' : 'neutral'} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SheetCard>

      {/* Block 2: tbl_EVM_Matrix */}
      <SheetCard className="p-5">
        <div className="mb-3">
          <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
            Layer 2: WBS × CBS Dual-Dimension Matrix (tbl_EVM_Matrix)
          </h2>
          <p className="text-[12px]" style={{ color: 'var(--muted)' }}>
            Active EV Basis: <strong style={{ color: 'var(--brand)' }}>{workbook.control.cbsEvMode}</strong> · Pending Verify Comm captures currency/scope-mismatched POs separately from eligible coverage.
          </p>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>WBS</th>
                <th>CBS</th>
                <th className="num">BAC</th>
                <th className="num">PV</th>
                <th className="num">Alloc %</th>
                <th className="num">EV Derived</th>
                <th>EV Basis</th>
                <th className="num">AC</th>
                <th className="num">Eligible Open Comm</th>
                <th className="num">Pending Verify</th>
                <th className="num">CV Derived</th>
              </tr>
            </thead>
            <tbody>
              {computed.evmMatrix.map((row) => (
                <tr key={row.mapKey}>
                  <td className="font-medium whitespace-nowrap">{row.wbsId}</td>
                  <td className="whitespace-nowrap">
                    <span className="font-medium">{row.cbsId}</span>{' '}
                    <span style={{ color: 'var(--muted)' }}>· {row.cbsName}</span>
                  </td>
                  <td className="num">{formatCurrency(row.bac, currency)}</td>
                  <td className="num">{formatCurrency(row.pv, currency)}</td>
                  <td className="num">{formatPercent(row.allocationPct)}</td>
                  <td className="num font-medium">{formatCurrency(row.evDerived, currency)}</td>
                  <td className="text-[12px]" style={{ color: 'var(--muted)' }}>
                    {row.evBasisTag}
                  </td>
                  <td className="num">{formatCurrency(row.ac, currency)}</td>
                  <td className="num">{formatCurrency(row.eligibleOpenComm, currency)}</td>
                  <td className="num" style={{ color: row.pendingVerifyComm > 0 ? 'var(--warn-text)' : 'var(--muted)' }}>
                    {formatCurrency(row.pendingVerifyComm, currency)}
                  </td>
                  <td className="num">{formatCurrency(row.cvDerived, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SheetCard>

      {/* Block 3: tbl_EVM_CBS */}
      <SheetCard className="p-5">
        <div className="mb-3">
          <h2 className="font-display text-[20px] font-semibold" style={{ color: 'var(--brand)' }}>
            Layer 3: CBS Cost Category Rollup (tbl_EVM_CBS)
          </h2>
        </div>

        <div className="overflow-x-auto tw-scroll">
          <table className="tw-table">
            <thead>
              <tr>
                <th>CBS ID</th>
                <th>Cost Category</th>
                <th className="num">BAC</th>
                <th className="num">PV</th>
                <th className="num">EV Derived</th>
                <th className="num">AC</th>
                <th className="num">Eligible Open Comm</th>
                <th className="num">CV Derived</th>
                <th className="num">CBS CPI</th>
              </tr>
            </thead>
            <tbody>
              {computed.evmCbs.map((row) => (
                <tr key={row.cbsId}>
                  <td className="font-semibold">{row.cbsId}</td>
                  <td>{row.cbsName}</td>
                  <td className="num">
                    <div>{formatCurrency(row.bac, currency)}</div>
                    <div className="mt-1 flex justify-end">
                      <InlineBar value={row.bac} max={maxCbsBac} widthClass="w-16" />
                    </div>
                  </td>
                  <td className="num">{formatCurrency(row.pv, currency)}</td>
                  <td className="num">{formatCurrency(row.evDerived, currency)}</td>
                  <td className="num font-medium">{formatCurrency(row.ac, currency)}</td>
                  <td className="num">{formatCurrency(row.eligibleOpenComm, currency)}</td>
                  <td className="num">{formatCurrency(row.cvDerived, currency)}</td>
                  <td className="num font-semibold" style={{ color: 'var(--accent)' }}>
                    {formatNumber(row.cbsCpi, 2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4">
          <InsightBlock title="Read-Only Formula Integrity">
            All metrics in 07_EVM_ENGINE are computed strictly downstream from 02–06 tables. Zero division and unstarted work packages default gracefully to CPI/SPI = 1.00 (or 9.99 if EV &gt; 0 with zero spend/PV), preventing #DIV/0! errors from leaking into executive views.
          </InsightBlock>
        </div>
      </SheetCard>
    </div>
  );
}
