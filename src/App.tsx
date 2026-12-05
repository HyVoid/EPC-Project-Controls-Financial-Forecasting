import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { SheetId, WorkbookData } from './engine/types';
import { computeWorkbook } from './engine/formulas';
import { createSeedWorkbookData } from './engine/seedData';
import { EXTERNAL_LINKS } from './engine/links';
import {
  createBackupJson,
  loadWorkbookFromStorage,
  saveWorkbookToStorage,
  validateWorkbookData,
} from './engine/storage';
import { CsvImportModal, DataToolsBar, ResetConfirmModal } from './components/DataManagementModals';
import { ExecutiveDashboardView } from './views/ExecutiveDashboardView';
import { ControlPanelView } from './views/ControlPanelView';
import { ProjectStructureView } from './views/ProjectStructureView';
import { BudgetBaselineView } from './views/BudgetBaselineView';
import { ActualCostView } from './views/ActualCostView';
import { CommitmentsView } from './views/CommitmentsView';
import { ProgressScheduleView } from './views/ProgressScheduleView';
import { EVMEngineView } from './views/EVMEngineView';
import { ForecastEngineView } from './views/ForecastEngineView';

interface NavTab {
  id: SheetId;
  label: string;
  sheetName: string;
}

const NAV_TABS: NavTab[] = [
  { id: 'dashboard', label: 'Dashboard', sheetName: '09_EXECUTIVE_DASHBOARD' },
  { id: 'control', label: 'Control', sheetName: '01_CONTROL_PANEL' },
  { id: 'structure', label: 'Structure', sheetName: '02_PROJECT_STRUCTURE' },
  { id: 'budget', label: 'Budget', sheetName: '03_BUDGET_BASELINE' },
  { id: 'actuals', label: 'Actuals', sheetName: '04_ACTUAL_COST' },
  { id: 'commitments', label: 'Commitments', sheetName: '05_COMMITMENTS' },
  { id: 'progress', label: 'Progress', sheetName: '06_PROGRESS_SCHEDULE' },
  { id: 'evm', label: 'EVM Engine', sheetName: '07_EVM_ENGINE' },
  { id: 'forecast', label: 'Forecast', sheetName: '08_FORECAST_ENGINE' },
];

function getInitialSheetFromHash(): SheetId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as SheetId;
  return NAV_TABS.some((t) => t.id === hash) ? hash : 'dashboard';
}

export default function App() {
  const initialLoaded = useMemo(() => loadWorkbookFromStorage(), []);
  const [workbook, setWorkbook] = useState<WorkbookData>(initialLoaded.data);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(initialLoaded.lastSavedAt);
  const [activeSheet, setActiveSheet] = useState<SheetId>(getInitialSheetFromHash);
  const [csvModalOpen, setCsvModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'danger'; text: string } | null>(null);

  // Sync hash navigation without BrowserRouter (safe for GitHub Pages subpath base './')
  useEffect(() => {
    const onHashChange = () => {
      setActiveSheet(getInitialSheetFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (sheet: SheetId) => {
    setActiveSheet(sheet);
    if (window.location.hash !== `#${sheet}`) {
      window.location.hash = `#${sheet}`;
    }
    window.scrollTo({ top: 0 });
  };

  // Update workbook + auto-save immediately to localStorage
  const mutateWorkbook = (updater: (prev: WorkbookData) => WorkbookData) => {
    setWorkbook((prev) => {
      const next = updater(prev);
      const savedIso = saveWorkbookToStorage(next);
      setLastSavedAt(savedIso);
      return next;
    });
  };

  const computed = useMemo(() => computeWorkbook(workbook), [workbook]);

  const handleExportBackup = () => {
    const { filename, content } = createBackupJson(workbook);
    const blob = new Blob([content], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: `Exported backup file: ${filename}` });
  };

  const handleImportBackupFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? ''));
        const validated = validateWorkbookData(parsed);
        if (!validated.ok || !validated.data) {
          setFeedback({ type: 'danger', text: validated.error ?? 'Backup validation failed.' });
          return;
        }
        const savedIso = saveWorkbookToStorage(validated.data);
        setWorkbook(validated.data);
        setLastSavedAt(savedIso);
        setFeedback({ type: 'ok', text: `Restored backup from "${file.name}" successfully.` });
      } catch {
        setFeedback({ type: 'danger', text: 'Invalid JSON file. Please select a valid toolkit backup JSON.' });
      }
    };
    reader.onerror = () => {
      setFeedback({ type: 'danger', text: 'Unable to read the selected backup file.' });
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    const fresh = createSeedWorkbookData();
    const savedIso = saveWorkbookToStorage(fresh);
    setWorkbook(fresh);
    setLastSavedAt(savedIso);
    setResetModalOpen(false);
    setFeedback({ type: 'ok', text: 'All worksheets have been reset to the default Solar PV & BESS EPC dataset.' });
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--brand)' }}>
      {/* Position 1: Sticky Top Horizontal Navigation Bar (56px, white surface, 1px bottom divider) */}
      <header
        className="sticky top-0 z-40 h-14 border-b flex items-center"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--brand-14)',
        }}
      >
        <div className="w-full max-w-[1400px] mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
          {/* Left: Product title + Made by Theseus Workshop subtitle */}
          <div className="flex items-baseline gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="font-display text-[19px] sm:text-[20px] font-semibold tracking-tight whitespace-nowrap truncate cursor-pointer"
              style={{ color: 'var(--brand)' }}
            >
              EPC Project Controls &amp; Forecasting
            </button>
            <span
              className="hidden md:inline text-[12px] whitespace-nowrap shrink-0"
              style={{ color: 'var(--muted)' }}
            >
              Made by Theseus Workshop
            </span>
          </div>

          {/* Right: Two quiet CTAs (GitHub Ghost + Excel Green Outline) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={EXTERNAL_LINKS.githubReadme}
              target="_blank"
              rel="noopener noreferrer"
              className="tw-btn-ghost-nav hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 no-underline"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Methodology &amp; Guide (GitHub)
            </a>
            <a
              href={EXTERNAL_LINKS.excelToolkitHeader}
              target="_blank"
              rel="noopener noreferrer"
              className="tw-btn-excel-outline inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap shrink-0 no-underline"
              data-testid="header-excel-cta"
            >
              Get Excel Version (.xlsx)
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Workbook 9-Sheet Tab Navigation Strip */}
      <div
        className="border-b tw-no-print"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--brand-10)',
        }}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <nav
            aria-label="Workbook Worksheets"
            className="flex items-center gap-1 overflow-x-auto tw-scroll h-11"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeSheet === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigateTo(tab.id)}
                  title={tab.sheetName}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative h-full px-3 text-[12.5px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    color: isActive ? 'var(--brand)' : 'var(--muted)',
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  {tab.label}
                  {isActive && (
                    <span
                      className="absolute left-2 right-2 bottom-0 h-[2.5px] rounded-t-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Persistent Data Management, Last Saved & Position 3 Export Handoff Bar */}
      <DataToolsBar
        lastSavedAt={lastSavedAt}
        computed={computed}
        onExportBackup={handleExportBackup}
        onImportBackupFile={handleImportBackupFile}
        onOpenCsvModal={() => setCsvModalOpen(true)}
        onOpenResetModal={() => setResetModalOpen(true)}
        onNavigate={navigateTo}
        feedbackMessage={feedback}
        onClearFeedback={() => setFeedback(null)}
      />

      {/* Main Content Container (max-w-1400px, horizontal padding 40px on desktop) */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-5 md:px-10 py-7">
        {activeSheet === 'dashboard' && (
          <ExecutiveDashboardView
            workbook={workbook}
            computed={computed}
            onNavigate={navigateTo}
            onChangeEacMethod={(method) =>
              mutateWorkbook((prev) => ({ ...prev, control: { ...prev.control, eacMethod: method } }))
            }
          />
        )}

        {activeSheet === 'control' && (
          <ControlPanelView
            control={workbook.control}
            computed={computed}
            onChangeControl={(patch) =>
              mutateWorkbook((prev) => ({ ...prev, control: { ...prev.control, ...patch } }))
            }
            onNavigate={navigateTo}
          />
        )}

        {activeSheet === 'structure' && (
          <ProjectStructureView
            workbook={workbook}
            computed={computed}
            onUpdateWbs={(next) => mutateWorkbook((prev) => ({ ...prev, wbs: next }))}
            onUpdateCbs={(next) => mutateWorkbook((prev) => ({ ...prev, cbs: next }))}
            onUpdateMap={(next) => mutateWorkbook((prev) => ({ ...prev, wbsCbsMap: next }))}
          />
        )}

        {activeSheet === 'budget' && (
          <BudgetBaselineView
            workbook={workbook}
            computed={computed}
            onUpdateBudget={(next) => mutateWorkbook((prev) => ({ ...prev, budget: next }))}
          />
        )}

        {activeSheet === 'actuals' && (
          <ActualCostView
            workbook={workbook}
            computed={computed}
            onUpdateActuals={(next) => mutateWorkbook((prev) => ({ ...prev, actuals: next }))}
          />
        )}

        {activeSheet === 'commitments' && (
          <CommitmentsView
            workbook={workbook}
            computed={computed}
            onUpdateCommitments={(next) => mutateWorkbook((prev) => ({ ...prev, commitments: next }))}
          />
        )}

        {activeSheet === 'progress' && (
          <ProgressScheduleView
            workbook={workbook}
            computed={computed}
            onUpdateProgress={(next) => mutateWorkbook((prev) => ({ ...prev, progress: next }))}
            onUpdateSchedule={(next) => mutateWorkbook((prev) => ({ ...prev, schedule: next }))}
            onUpdateProgressCbs={(next) => mutateWorkbook((prev) => ({ ...prev, progressCbs: next }))}
          />
        )}

        {activeSheet === 'evm' && (
          <EVMEngineView workbook={workbook} computed={computed} />
        )}

        {activeSheet === 'forecast' && (
          <ForecastEngineView
            workbook={workbook}
            computed={computed}
            onChangeEacMethod={(method) =>
              mutateWorkbook((prev) => ({ ...prev, control: { ...prev.control, eacMethod: method } }))
            }
            onUpdateCashflow={(next) => mutateWorkbook((prev) => ({ ...prev, cashflowAssumptions: next }))}
            onUpdateVariations={(next) => mutateWorkbook((prev) => ({ ...prev, variations: next }))}
            onUpdateRisks={(next) => mutateWorkbook((prev) => ({ ...prev, risks: next }))}
            onUpdateContingency={(next) => mutateWorkbook((prev) => ({ ...prev, contingency: next }))}
            onUpdateFx={(next) => mutateWorkbook((prev) => ({ ...prev, fx: next }))}
          />
        )}
      </main>

      {/* Footer — Brand Long-Term Equity & Disclaimers */}
      <footer className="border-t py-7 mt-10" style={{ borderColor: 'var(--brand-10)', backgroundColor: 'var(--surface)' }}>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 space-y-3">
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
            <div>
              <div className="font-display text-[17px] font-semibold" style={{ color: 'var(--brand)' }}>
                Made by Theseus Workshop &mdash; Professional Knowledge, Made Practical.
              </div>
              <div className="text-[12.5px] mt-0.5" style={{ color: 'var(--brand-65)' }}>
                Stay Curious. Choose Thoughtfully. Deliver Reliably.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px]">
              <a
                href={EXTERNAL_LINKS.githubReadme}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:underline"
                style={{ color: 'var(--brand)' }}
              >
                Methodology &amp; Source on GitHub
              </a>
              <span aria-hidden="true" style={{ color: 'var(--brand-20)' }}>
                &middot;
              </span>
              <a
                href={EXTERNAL_LINKS.excelToolkitFooter}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
                style={{ color: 'var(--excel)' }}
              >
                Downloadable Excel Toolkit
              </a>
              <span aria-hidden="true" style={{ color: 'var(--brand-20)' }}>
                &middot;
              </span>
              <a
                href={EXTERNAL_LINKS.moreTools}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:underline"
                style={{ color: 'var(--brand)' }}
              >
                More Tools by Theseus Workshop
              </a>
            </div>
          </div>

          <div
            className="pt-3 border-t space-y-1 text-[11.5px] leading-relaxed"
            style={{ borderColor: 'var(--brand-10)', color: 'var(--muted)' }}
          >
            <p className="m-0">
              Disclaimer: Supports structured project-control analysis; does not replace ERP systems, certified quantity surveying, or formal financial and contractual review.
            </p>
            <p className="m-0">
              All data in this tool is stored in your browser&apos;s localStorage. The page itself does not retain any user data.
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <CsvImportModal
        open={csvModalOpen}
        onClose={() => setCsvModalOpen(false)}
        workbook={workbook}
        onApplyPatch={(patch, summary) => {
          mutateWorkbook((prev) => ({ ...prev, ...patch }));
          setFeedback({ type: 'ok', text: summary });
        }}
      />

      <ResetConfirmModal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirmReset={handleConfirmReset}
      />
    </div>
  );
}
