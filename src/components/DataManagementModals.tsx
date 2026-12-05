import React, { useRef, useState } from 'react';
import { Download, Upload, FileSpreadsheet, RotateCcw, X, CheckCircle2, AlertTriangle, Printer } from 'lucide-react';
import { ComputedWorkbook, SheetId, WorkbookData } from '../engine/types';
import { CSV_TABLE_SPECS, CsvTargetTable, buildCsvTemplate, parseCsvForTable } from '../engine/csv';
import { formatTimestamp } from '../engine/format';
import { EXTERNAL_LINKS } from '../engine/links';
import { ActionButton, StatusPill } from './ui';

export function DataToolsBar({
  lastSavedAt,
  computed,
  onExportBackup,
  onImportBackupFile,
  onOpenCsvModal,
  onOpenResetModal,
  onNavigate,
  feedbackMessage,
  onClearFeedback,
}: {
  lastSavedAt: string | null;
  computed: ComputedWorkbook;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
  onOpenCsvModal: () => void;
  onOpenResetModal: () => void;
  onNavigate: (sheet: SheetId) => void;
  feedbackMessage: { type: 'ok' | 'danger'; text: string } | null;
  onClearFeedback: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div
      className="border-b tw-no-print"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--brand-10)',
      }}
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-[12px]">
          <button
            type="button"
            onClick={() => onNavigate('control')}
            className="inline-flex items-center gap-2 cursor-pointer hover:opacity-85"
            aria-label={`Model gate status ${computed.gate.modelStatus}. Click to inspect Control Panel.`}
          >
            <span style={{ color: 'var(--muted)' }}>Model Gate:</span>
            <StatusPill label={computed.gate.modelStatus} />
          </button>
          <span aria-hidden="true" style={{ color: 'var(--brand-20)' }}>
            ·
          </span>
          <span className="tabular-nums" style={{ color: 'var(--muted)' }} data-testid="last-saved-indicator">
            Last saved: <strong style={{ color: 'var(--brand)', fontWeight: 500 }}>{formatTimestamp(lastSavedAt)}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ActionButton
            variant="secondary"
            onClick={() => window.print()}
            ariaLabel="Print or Save Summary PDF"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Print Summary
          </ActionButton>

          <ActionButton variant="secondary" onClick={onExportBackup} ariaLabel="Export Backup JSON">
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Export Backup
          </ActionButton>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            aria-label="Import Backup JSON file"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onImportBackupFile(file);
                e.target.value = '';
              }
            }}
          />
          <ActionButton
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
            ariaLabel="Import Backup JSON"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            Import Backup
          </ActionButton>

          <ActionButton variant="secondary" onClick={onOpenCsvModal} ariaLabel="Open Bulk CSV Import">
            <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
            Bulk CSV Import
          </ActionButton>

          <ActionButton variant="ghost" onClick={onOpenResetModal} ariaLabel="Reset Data to Demo Defaults">
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset Data
          </ActionButton>
        </div>
      </div>

      {/* Position 3: Calm contextual handoff beside export/save controls */}
      <div
        className="max-w-[1400px] mx-auto px-5 md:px-10 pb-2 flex flex-wrap items-center justify-end gap-x-2 gap-y-1 text-[11.5px]"
        style={{ color: 'var(--muted)' }}
        data-testid="export-excel-handoff"
      >
        <span>Want reusable offline monthly files &amp; protected audit sheets?</span>
        <a
          href={EXTERNAL_LINKS.excelToolkitHandoff}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold hover:underline whitespace-nowrap"
          style={{ color: 'var(--excel)' }}
        >
          Get the .xlsx Toolkit &rarr;
        </a>
      </div>

      {feedbackMessage && (
        <div
          className="max-w-[1400px] mx-auto px-5 md:px-10 pb-2.5"
          role="status"
          aria-live="polite"
        >
          <div
            className="px-3.5 py-2 rounded-lg text-[12px] flex items-center justify-between gap-3"
            style={{
              backgroundColor: feedbackMessage.type === 'ok' ? 'var(--ok-12)' : 'var(--danger-12)',
              color: feedbackMessage.type === 'ok' ? 'var(--ok-text)' : 'var(--danger-text)',
            }}
          >
            <span className="inline-flex items-center gap-2 font-medium">
              {feedbackMessage.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              {feedbackMessage.text}
            </span>
            <button
              type="button"
              onClick={onClearFeedback}
              aria-label="Dismiss message"
              className="p-0.5 cursor-pointer hover:opacity-75"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function CsvImportModal({
  open,
  onClose,
  workbook,
  onApplyPatch,
}: {
  open: boolean;
  onClose: () => void;
  workbook: WorkbookData;
  onApplyPatch: (patch: Partial<WorkbookData>, summary: string) => void;
}) {
  const [target, setTarget] = useState<CsvTargetTable>('actuals');
  const [mode, setMode] = useState<'replace' | 'append'>('replace');
  const [csvText, setCsvText] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const spec = CSV_TABLE_SPECS.find((s) => s.id === target)!;

  const handleLoadSample = () => {
    setCsvText(buildCsvTemplate(target));
    setError(null);
  };

  const handleDownloadTemplate = () => {
    const content = buildCsvTemplate(target);
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `epc-template-${target}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setCsvText(String(reader.result ?? ''));
      setError(null);
    };
    reader.onerror = () => setError('Failed to read the selected CSV file.');
    reader.readAsText(file);
  };

  const handleImport = () => {
    const result = parseCsvForTable(target, csvText, mode, workbook);
    if (!result.ok || !result.patch) {
      setError(result.error ?? 'CSV import failed.');
      return;
    }
    const modeLabel = mode === 'replace' ? 'replaced all rows in' : 'appended to';
    onApplyPatch(
      result.patch,
      `Imported ${result.rowCount} row(s) (${modeLabel} ${spec.label}).`
    );
    setCsvText('');
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--backdrop)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="csv-modal-title"
    >
      <div
        className="w-full max-w-2xl rounded-xl p-6 max-h-[90vh] overflow-y-auto tw-scroll"
        style={{
          backgroundColor: 'var(--surface)',
          boxShadow: 'var(--shadow-modal)',
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h2 id="csv-modal-title" className="font-display text-[24px] font-semibold" style={{ color: 'var(--brand)' }}>
              Bulk CSV Import
            </h2>
            <p className="text-[12px] mt-0.5" style={{ color: 'var(--muted)' }}>
              Upload or paste CSV rows directly into any EPC master or input table. Cumulative Overwrite mode mirrors the workbook SOP.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bulk CSV Import dialog"
            className="p-1.5 rounded-lg cursor-pointer hover:opacity-75"
            style={{ color: 'var(--muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="csv-target-select" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1.5" style={{ color: 'var(--brand)' }}>
              Target Data Table
            </label>
            <select
              id="csv-target-select"
              value={target}
              onChange={(e) => {
                setTarget(e.target.value as CsvTargetTable);
                setError(null);
              }}
              className="tw-input w-full"
            >
              {CSV_TABLE_SPECS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.sheetRef} — {s.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="csv-mode-select" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1.5" style={{ color: 'var(--brand)' }}>
              Import Mode
            </label>
            <select
              id="csv-mode-select"
              value={mode}
              onChange={(e) => setMode(e.target.value as 'replace' | 'append')}
              className="tw-input w-full"
            >
              <option value="replace">Replace All Rows (Cumulative Overwrite SOP)</option>
              <option value="append">Append to Existing Rows</option>
            </select>
          </div>
        </div>

        <div
          className="rounded-lg p-3 mb-4 text-[12px]"
          style={{ backgroundColor: 'var(--brand-4)', color: 'var(--brand)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span className="font-semibold">Required CSV Headers:</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLoadSample}
                className="underline cursor-pointer text-[12px] font-medium"
                style={{ color: 'var(--accent)' }}
              >
                Insert Sample Row
              </button>
              <span aria-hidden="true" style={{ color: 'var(--brand-20)' }}>
                ·
              </span>
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="underline cursor-pointer text-[12px] font-medium"
                style={{ color: 'var(--accent)' }}
              >
                Download Template
              </button>
            </div>
          </div>
          <code className="block break-all text-[11px]" style={{ color: 'var(--brand-65)' }}>
            {spec.headers.join(', ')}
          </code>
        </div>

        <div className="mb-3">
          <label htmlFor="csv-file-upload" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1.5" style={{ color: 'var(--brand)' }}>
            Upload CSV File (optional)
          </label>
          <input
            id="csv-file-upload"
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFileUpload(f);
            }}
            className="text-[12px]"
            style={{ color: 'var(--brand)' }}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="csv-paste-area" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1.5" style={{ color: 'var(--brand)' }}>
            CSV Content
          </label>
          <textarea
            id="csv-paste-area"
            rows={7}
            value={csvText}
            onChange={(e) => {
              setCsvText(e.target.value);
              setError(null);
            }}
            placeholder={`${spec.headers.join(',')}\n${spec.sampleRow.join(',')}`}
            className="tw-input w-full font-mono text-[12px]"
          />
        </div>

        {error && (
          <div
            className="mb-4 px-3 py-2 rounded-lg text-[12px] font-medium"
            style={{ backgroundColor: 'var(--danger-12)', color: 'var(--danger-text)' }}
            role="alert"
          >
            {error}
          </div>
        )}

        <div className="flex items-center justify-end gap-2">
          <ActionButton variant="secondary" onClick={onClose}>
            Cancel
          </ActionButton>
          <ActionButton variant="primary" onClick={handleImport}>
            Validate &amp; Import CSV
          </ActionButton>
        </div>
      </div>
    </div>
  );
}

export function ResetConfirmModal({
  open,
  onClose,
  onConfirmReset,
}: {
  open: boolean;
  onClose: () => void;
  onConfirmReset: () => void;
}) {
  const [confirmText, setConfirmText] = useState('');

  if (!open) return null;

  const canConfirm = confirmText.trim().toUpperCase() === 'RESET';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--backdrop)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div
        className="w-full max-w-md rounded-xl p-6"
        style={{
          backgroundColor: 'var(--surface)',
          boxShadow: 'var(--shadow-modal)',
        }}
      >
        <h2 id="reset-modal-title" className="font-display text-[22px] font-semibold mb-2" style={{ color: 'var(--brand)' }}>
          Confirm Reset to Initial Data
        </h2>
        <p className="text-[13px] mb-4" style={{ color: 'var(--muted)' }}>
          This will overwrite all locally stored edits across all 9 worksheets and restore the default Helios 120MW Solar PV &amp; BESS EPC demo dataset. Export a backup first if you want to keep your current data.
        </p>

        <label htmlFor="reset-confirm-input" className="block text-[11px] font-semibold uppercase tracking-[0.06em] mb-1.5" style={{ color: 'var(--brand)' }}>
          Type RESET to confirm
        </label>
        <input
          id="reset-confirm-input"
          type="text"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          placeholder="RESET"
          className="tw-input w-full mb-5"
        />

        <div className="flex items-center justify-end gap-2">
          <ActionButton
            variant="secondary"
            onClick={() => {
              setConfirmText('');
              onClose();
            }}
          >
            Cancel
          </ActionButton>
          <ActionButton
            variant="danger"
            disabled={!canConfirm}
            onClick={() => {
              setConfirmText('');
              onConfirmReset();
            }}
          >
            Reset All Data
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
