import React from 'react';

export type PillTone = 'ok' | 'warn' | 'danger' | 'neutral';

export function toneFromStatus(status: string): PillTone {
  const s = status.toUpperCase();
  if (s === 'PASS' || s === 'OK' || s === 'ACTIVE' || s === 'FINALIZED' || s === 'APPROVED') {
    return 'ok';
  }
  if (
    s.includes('BLOCKED') ||
    s.includes('ALERT') ||
    s.includes('EXCEPTION') ||
    s.includes('FAILED') ||
    s.includes('INVALID') ||
    s === 'REJECTED'
  ) {
    return 'danger';
  }
  if (
    s.includes('WARN') ||
    s.includes('REVIEW') ||
    s.includes('PENDING') ||
    s.includes('FLAG') ||
    s.includes('CAUTION')
  ) {
    return 'warn';
  }
  return 'neutral';
}

export function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone?: PillTone;
}) {
  const resolved = tone ?? toneFromStatus(label);
  const cls =
    resolved === 'ok'
      ? 'tw-pill tw-pill-ok'
      : resolved === 'warn'
        ? 'tw-pill tw-pill-warn'
        : resolved === 'danger'
          ? 'tw-pill tw-pill-danger'
          : 'tw-pill tw-pill-neutral';
  return <span className={cls}>{label}</span>;
}

export function InlineBar({
  value,
  max,
  widthClass = 'w-20',
}: {
  value: number;
  max: number;
  widthClass?: string;
}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div className={`tw-bar-track ${widthClass}`} aria-hidden="true">
      <div className="tw-bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function InsightBlock({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="tw-insight px-4 py-3 text-[13px] leading-relaxed" style={{ color: 'var(--brand)' }}>
      {title && (
        <div className="font-semibold mb-1" style={{ color: 'var(--brand)' }}>
          {title}
        </div>
      )}
      <div style={{ color: 'var(--brand-65)' }}>{children}</div>
    </div>
  );
}

export function SheetCard({
  children,
  className = '',
  interactive = false,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div className={`tw-card ${interactive ? 'tw-card-interactive' : ''} ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeader({
  sheetCode,
  title,
  subtitle,
  actions,
}: {
  sheetCode?: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
      <div>
        {sheetCode && (
          <div
            className="text-[11px] font-semibold uppercase tracking-[0.08em] mb-1"
            style={{ color: 'var(--muted)' }}
          >
            {sheetCode}
          </div>
        )}
        <h1 className="font-display text-[28px] font-semibold leading-tight" style={{ color: 'var(--brand)' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-[13px]" style={{ color: 'var(--muted)' }}>
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function ActionButton({
  children,
  onClick,
  variant = 'secondary',
  disabled = false,
  ariaLabel,
  type = 'button',
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  disabled?: boolean;
  ariaLabel?: string;
  type?: 'button' | 'submit';
  className?: string;
}) {
  const styles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--brand)',
      color: 'var(--surface)',
      border: '1px solid var(--brand)',
    },
    secondary: {
      backgroundColor: 'var(--surface)',
      color: 'var(--brand)',
      border: '1px solid var(--brand-20)',
    },
    danger: {
      backgroundColor: 'var(--danger)',
      color: 'var(--surface)',
      border: '1px solid var(--danger)',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--brand)',
      border: '1px solid transparent',
    },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={styles[variant]}
      className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}
