import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS } from '../engine/links';

export function ExcelToolkitCallout() {
  return (
    <aside
      aria-label="Downloadable Excel Toolkit"
      className="tw-card px-5 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      style={{
        borderLeft: '3px solid var(--excel)',
        backgroundColor: 'var(--surface)',
      }}
      data-testid="excel-toolkit-callout"
    >
      <div className="min-w-0 max-w-3xl">
        <h2 className="font-display text-[19px] font-semibold leading-snug" style={{ color: 'var(--brand)' }}>
          Need to run this monthly on your real project data?
        </h2>
        <p className="mt-1 text-[12.5px] leading-relaxed" style={{ color: 'var(--brand-65)' }}>
          This browser tool is built for quick scenario exploration. For offline project files, custom WBS-CBS structures, cumulative ERP data imports, 11 automated validation checks, and printable management PDFs, the downloadable Excel toolkit (No VBA) is ready to use.
        </p>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
        <a
          href={EXTERNAL_LINKS.excelToolkitResultCta}
          target="_blank"
          rel="noopener noreferrer"
          className="tw-btn-excel inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-[12.5px] font-semibold whitespace-nowrap shrink-0 no-underline"
        >
          View the Excel Toolkit
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
        <span className="text-[11.5px] whitespace-nowrap" style={{ color: 'var(--muted)' }}>
          30-day no-questions-asked guarantee
        </span>
      </div>
    </aside>
  );
}
