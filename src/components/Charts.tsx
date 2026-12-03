import React, { useState } from 'react';
import { CurrencyCode, EVMWBSRow, SCurvePoint } from '../engine/types';
import { formatCurrency, formatNumber, formatShortMonth } from '../engine/format';

export function CBSStackChart({
  data,
  currency,
  blocked,
}: {
  data: Array<{
    cbsId: string;
    cbsName: string;
    ac: number;
    eligibleOpenComm: number;
    uncommittedEtc: number;
    bac: number;
    eac: number;
  }>;
  currency: CurrencyCode;
  blocked: boolean;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="py-12 text-center text-[13px]" style={{ color: 'var(--muted)' }}>
        No active CBS categories available.
      </div>
    );
  }

  const width = 560;
  const height = 270;
  const padL = 62;
  const padR = 20;
  const padT = 22;
  const padB = 56;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const maxVal = Math.max(
    1,
    ...data.map((d) => Math.max(d.bac, d.ac + d.eligibleOpenComm + d.uncommittedEtc))
  ) * 1.12;

  const colSlot = chartW / data.length;
  const barW = Math.min(54, colSlot * 0.52);
  const yScale = (v: number) => padT + chartH - (v / maxVal) * chartH;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => maxVal * t);

  const bacPoints = data
    .map((d, i) => `${padL + i * colSlot + colSlot / 2},${yScale(d.bac)}`)
    .join(' ');

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-4 text-[11px] mb-2" style={{ color: 'var(--muted)' }}>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: 'var(--brand)' }} />
          Actual Cost (AC)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: 'var(--accent)' }} />
          Eligible Open Comm
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: 'var(--brand-20)' }} />
          Uncommitted ETC
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-4 h-0.5" style={{ backgroundColor: 'var(--danger)' }} />
          Approved BAC
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="CBS Cost Structure and Forecast Stacked Chart"
      >
        {ticks.map((t, i) => {
          const y = yScale(t);
          return (
            <g key={i}>
              <line x1={padL} x2={width - padR} y1={y} y2={y} stroke="var(--brand-10)" strokeWidth="1" />
              <text
                x={padL - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                fill="var(--muted)"
              >
                {formatCurrency(t, currency, true)}
              </text>
            </g>
          );
        })}

        {data.map((d, i) => {
          const cx = padL + i * colSlot + colSlot / 2;
          const x = cx - barW / 2;
          const acH = (d.ac / maxVal) * chartH;
          const commH = blocked ? 0 : (d.eligibleOpenComm / maxVal) * chartH;
          const uncommH = blocked ? 0 : (d.uncommittedEtc / maxVal) * chartH;

          const acY = padT + chartH - acH;
          const commY = acY - commH;
          const uncommY = commY - uncommH;

          const shortLabel = d.cbsName.length > 16 ? `${d.cbsName.slice(0, 15)}…` : d.cbsName;

          return (
            <g
              key={d.cbsId}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={x - 6}
                y={padT}
                width={barW + 12}
                height={chartH}
                fill={hoveredIdx === i ? 'var(--brand-4)' : 'transparent'}
                rx="4"
              />
              <rect x={x} y={acY} width={barW} height={Math.max(0, acH)} fill="var(--brand)" rx="2" />
              {!blocked && (
                <>
                  <rect x={x} y={commY} width={barW} height={Math.max(0, commH)} fill="var(--accent)" />
                  <rect x={x} y={uncommY} width={barW} height={Math.max(0, uncommH)} fill="var(--brand-20)" rx="2" />
                </>
              )}
              <text x={cx} y={height - 28} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--brand)">
                {d.cbsId}
              </text>
              <text x={cx} y={height - 13} textAnchor="middle" fontSize="10" fill="var(--muted)">
                {shortLabel}
              </text>
            </g>
          );
        })}

        <polyline
          fill="none"
          stroke="var(--danger)"
          strokeWidth="2"
          strokeDasharray="4 3"
          points={bacPoints}
        />
        {data.map((d, i) => {
          const cx = padL + i * colSlot + colSlot / 2;
          return (
            <circle
              key={`bac-${d.cbsId}`}
              cx={cx}
              cy={yScale(d.bac)}
              r="4"
              fill="var(--surface)"
              stroke="var(--danger)"
              strokeWidth="2"
            />
          );
        })}
      </svg>

      {hoveredIdx !== null && data[hoveredIdx] && (
        <div
          className="mt-2 px-3 py-2 rounded-lg text-[12px] flex flex-wrap items-center justify-between gap-3"
          style={{ backgroundColor: 'var(--brand-4)', color: 'var(--brand)' }}
        >
          <span className="font-semibold">
            {data[hoveredIdx].cbsId} · {data[hoveredIdx].cbsName}
          </span>
          <span className="tabular-nums">
            BAC {formatCurrency(data[hoveredIdx].bac, currency)} · AC {formatCurrency(data[hoveredIdx].ac, currency)} · Open Comm{' '}
            {formatCurrency(data[hoveredIdx].eligibleOpenComm, currency)} ·{' '}
            {blocked ? 'Forecast BLOCKED' : `EAC ${formatCurrency(data[hoveredIdx].eac, currency)}`}
          </span>
        </div>
      )}
    </div>
  );
}

export function WBSQuadrantBubbleChart({
  rows,
  cpiThreshold,
  spiThreshold,
  currency,
  selectedWbs,
  onSelectWbs,
}: {
  rows: EVMWBSRow[];
  cpiThreshold: number;
  spiThreshold: number;
  currency: CurrencyCode;
  selectedWbs: string;
  onSelectWbs: (wbsId: string) => void;
}) {
  const [hovered, setHovered] = useState<EVMWBSRow | null>(null);

  if (rows.length === 0) {
    return (
      <div className="py-12 text-center text-[13px]" style={{ color: 'var(--muted)' }}>
        No leaf WBS work packages available.
      </div>
    );
  }

  const width = 560;
  const height = 270;
  const padL = 48;
  const padR = 24;
  const padT = 22;
  const padB = 42;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const clampX = (val: number) => Math.max(0.62, Math.min(1.28, val));
  const clampY = (val: number) => Math.max(0.62, Math.min(1.26, val));
  const minX = 0.55;
  const maxX = 1.35;
  const minY = 0.55;
  const maxY = 1.35;

  const xScale = (v: number) => padL + ((v - minX) / (maxX - minX)) * chartW;
  const yScale = (v: number) => padT + chartH - ((v - minY) / (maxY - minY)) * chartH;

  const maxBac = Math.max(1, ...rows.map((r) => r.bac));
  const rScale = (bac: number) => 8 + Math.sqrt(bac / maxBac) * 13;

  const xThresh = xScale(spiThreshold);
  const yThresh = yScale(cpiThreshold);
  const axisTicks = [0.6, 0.8, 1.0, 1.2];
  // Render larger bubbles first so smaller bubbles remain visible and clickable on top
  const sortedRows = [...rows].sort((a, b) => b.bac - a.bac);

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] mb-2" style={{ color: 'var(--muted)' }}>
        <span>Click any WBS bubble to filter the WBS × CBS matrix below</span>
        <span className="tabular-nums">
          Threshold crosshair: SPI {formatNumber(spiThreshold, 2)} · CPI {formatNumber(cpiThreshold, 2)}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="WBS Performance Quadrant Bubble Chart (CPI vs SPI)"
      >
        {/* High-risk quadrant highlight (bottom-left below thresholds) */}
        <rect
          x={padL}
          y={yThresh}
          width={Math.max(0, xThresh - padL)}
          height={Math.max(0, padT + chartH - yThresh)}
          fill="var(--danger-12)"
        />
        {/* Nominal quadrant subtle tint */}
        <rect
          x={xThresh}
          y={padT}
          width={Math.max(0, padL + chartW - xThresh)}
          height={Math.max(0, yThresh - padT)}
          fill="var(--brand-4)"
        />

        {axisTicks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={padL + chartW} y1={yScale(t)} y2={yScale(t)} stroke="var(--brand-10)" strokeWidth="1" />
            <line x1={xScale(t)} x2={xScale(t)} y1={padT} y2={padT + chartH} stroke="var(--brand-10)" strokeWidth="1" />
            <text x={padL - 8} y={yScale(t) + 3.5} textAnchor="end" fontSize="10" fill="var(--muted)">
              {t.toFixed(1)}
            </text>
            <text x={xScale(t)} y={padT + chartH + 16} textAnchor="middle" fontSize="10" fill="var(--muted)">
              {t.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Threshold crosshairs */}
        <line x1={xThresh} x2={xThresh} y1={padT} y2={padT + chartH} stroke="var(--brand)" strokeWidth="1.25" strokeDasharray="4 3" />
        <line x1={padL} x2={padL + chartW} y1={yThresh} y2={yThresh} stroke="var(--brand)" strokeWidth="1.25" strokeDasharray="4 3" />

        <text x={padL + 8} y={padT + chartH - 7} fontSize="10" fontWeight="600" fill="var(--danger)">
          Over Budget &amp; Behind
        </text>
        <text x={padL + chartW - 8} y={padT + 13} textAnchor="end" fontSize="10" fontWeight="600" fill="var(--brand)">
          On Track / Under Budget
        </text>

        {/* Axis Titles */}
        <text x={padL + chartW / 2} y={height - 6} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--brand)">
          Schedule Performance Index (SPI)
        </text>
        <text
          x={14}
          y={padT + chartH / 2}
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="var(--brand)"
          transform={`rotate(-90 14 ${padT + chartH / 2})`}
        >
          CPI
        </text>

        {sortedRows.map((r) => {
          const cx = xScale(clampX(r.spi));
          const cy = yScale(clampY(r.cpi));
          const rad = rScale(r.bac);
          const isAlert = r.cpiAlert === 'ALERT' || r.spiAlert === 'ALERT';
          const isSelected = selectedWbs === r.wbsId;
          return (
            <g
              key={r.wbsId}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(r)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelectWbs(isSelected ? 'ALL' : r.wbsId)}
            >
              <circle
                cx={cx}
                cy={cy}
                r={rad}
                fill={isAlert ? 'var(--danger)' : 'var(--accent)'}
                fillOpacity={isSelected ? 0.94 : 0.78}
                stroke={isSelected ? 'var(--brand)' : 'var(--surface)'}
                strokeWidth={isSelected ? 2.5 : 1.75}
              />
              <text
                x={cx}
                y={cy + 3.5}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="var(--surface)"
              >
                {r.wbsId.replace('WBS-', '')}
              </text>
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div
          className="mt-2 px-3 py-2 rounded-lg text-[12px] flex flex-wrap items-center justify-between gap-2"
          style={{ backgroundColor: 'var(--brand-4)', color: 'var(--brand)' }}
        >
          <span className="font-semibold">
            {hovered.wbsId} · {hovered.wbsName}
          </span>
          <span className="tabular-nums">
            BAC {formatCurrency(hovered.bac, currency)} · CPI {formatNumber(hovered.cpi, 2)} · SPI{' '}
            {formatNumber(hovered.spi, 2)}
          </span>
        </div>
      )}
    </div>
  );
}

export function SCurveChart({
  points,
  currency,
  blocked,
}: {
  points: SCurvePoint[];
  currency: CurrencyCode;
  blocked: boolean;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (points.length === 0) {
    return (
      <div className="py-12 text-center text-[13px]" style={{ color: 'var(--muted)' }}>
        No active baseline periods found for S-Curve rendering.
      </div>
    );
  }

  const width = 560;
  const height = 260;
  const padL = 62;
  const padR = 26;
  const padT = 22;
  const padB = 38;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const maxY =
    Math.max(
      1,
      ...points.flatMap((p) => [
        p.cumPv,
        p.cumAc ?? 0,
        p.currentEvPoint ?? 0,
        blocked ? 0 : p.finalEacPoint ?? 0,
      ])
    ) * 1.1;

  const xScale = (i: number) =>
    points.length === 1 ? padL + chartW / 2 : padL + (i / (points.length - 1)) * chartW;
  const yScale = (v: number) => padT + chartH - (v / maxY) * chartH;

  const pvLine = points.map((p, i) => `${xScale(i)},${yScale(p.cumPv)}`).join(' ');
  const acPoints = points
    .map((p, i) => (p.cumAc !== null ? { x: xScale(i), y: yScale(p.cumAc), val: p.cumAc, i } : null))
    .filter((p): p is { x: number; y: number; val: number; i: number } => p !== null);
  const acLine = acPoints.map((p) => `${p.x},${p.y}`).join(' ');

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => maxY * t);

  const evIdx = points.findIndex((p) => p.currentEvPoint !== null);
  const eacIdx = points.findIndex((p) => p.finalEacPoint !== null);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4 text-[11px] mb-2" style={{ color: 'var(--muted)' }}>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-4 h-0.5" style={{ backgroundColor: 'var(--brand)' }} />
          Baseline Cum PV
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-4 h-0.5" style={{ backgroundColor: 'var(--accent)' }} />
          Rebuilt Cum AC
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--ok)' }} />
          Current EV Point
        </span>
        {!blocked && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--danger)' }} />
            Final EAC Forecast
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Baseline PV Curve vs Rebuilt Cumulative AC, Current EV, and Final EAC"
      >
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={padL} x2={padL + chartW} y1={yScale(t)} y2={yScale(t)} stroke="var(--brand-10)" strokeWidth="1" />
            <text x={padL - 8} y={yScale(t) + 3.5} textAnchor="end" fontSize="10" fill="var(--muted)">
              {formatCurrency(t, currency, true)}
            </text>
          </g>
        ))}

        {/* Dashed connector from last AC point to Final EAC */}
        {!blocked && acPoints.length > 0 && eacIdx >= 0 && points[eacIdx].finalEacPoint !== null && (
          <line
            x1={acPoints[acPoints.length - 1].x}
            y1={acPoints[acPoints.length - 1].y}
            x2={xScale(eacIdx)}
            y2={yScale(points[eacIdx].finalEacPoint!)}
            stroke="var(--danger)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        )}

        {/* Cum PV Curve */}
        <polyline fill="none" stroke="var(--brand)" strokeWidth="2.2" points={pvLine} />

        {/* Cum AC Curve */}
        {acLine && <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={acLine} />}

        {/* Data Points + Hover Hit Zones */}
        {points.map((p, i) => {
          const cx = xScale(i);
          return (
            <g
              key={p.period}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={cx - 24}
                y={padT}
                width={48}
                height={chartH}
                fill={hoveredIdx === i ? 'var(--brand-4)' : 'transparent'}
              />
              <circle cx={cx} cy={yScale(p.cumPv)} r="3.5" fill="var(--surface)" stroke="var(--brand)" strokeWidth="2" />
              {p.cumAc !== null && (
                <circle cx={cx} cy={yScale(p.cumAc)} r="4" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5" />
              )}
              <text x={cx} y={height - 14} textAnchor="middle" fontSize="10" fill="var(--muted)">
                {formatShortMonth(p.period)}
              </text>
            </g>
          );
        })}

        {/* Current EV Point */}
        {evIdx >= 0 && points[evIdx].currentEvPoint !== null && (
          <circle
            cx={xScale(evIdx)}
            cy={yScale(points[evIdx].currentEvPoint!)}
            r="6"
            fill="var(--ok)"
            stroke="var(--surface)"
            strokeWidth="2"
          />
        )}

        {/* Final EAC Point */}
        {!blocked && eacIdx >= 0 && points[eacIdx].finalEacPoint !== null && (
          <circle
            cx={xScale(eacIdx)}
            cy={yScale(points[eacIdx].finalEacPoint!)}
            r="6"
            fill="var(--danger)"
            stroke="var(--surface)"
            strokeWidth="2"
          />
        )}
      </svg>

      {hoveredIdx !== null && points[hoveredIdx] && (
        <div
          className="mt-2 px-3 py-2 rounded-lg text-[12px] flex flex-wrap items-center justify-between gap-2"
          style={{ backgroundColor: 'var(--brand-4)', color: 'var(--brand)' }}
        >
          <span className="font-semibold">Period {points[hoveredIdx].period}</span>
          <span className="tabular-nums">
            Cum PV {formatCurrency(points[hoveredIdx].cumPv, currency)}
            {points[hoveredIdx].cumAc !== null && ` · Cum AC ${formatCurrency(points[hoveredIdx].cumAc!, currency)}`}
            {points[hoveredIdx].currentEvPoint !== null &&
              ` · Current EV ${formatCurrency(points[hoveredIdx].currentEvPoint!, currency)}`}
            {!blocked &&
              points[hoveredIdx].finalEacPoint !== null &&
              ` · Final EAC ${formatCurrency(points[hoveredIdx].finalEacPoint!, currency)}`}
          </span>
        </div>
      )}
    </div>
  );
}
