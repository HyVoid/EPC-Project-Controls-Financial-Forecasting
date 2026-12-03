import React, { useEffect, useMemo, useState } from 'react';
import { SheetId, WorkbookData } from './engine/types';
import { computeWorkbook } from './engine/formulas';
import { createSeedWorkbookData } from './engine/seedData';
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
      {/* Sticky Top Horizontal Navigation Bar (56px, white surface, 1px bottom divider) */}
      <header
        className="sticky top-0 z-40 h-14 border-b flex items-center"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--brand-14)',
        }}
      >
        <div className="w-full max-w-[1400px] mx-auto px-5 md:px-10 flex items-center justify-between gap-6">
          {/* Left: Brand Theseus Workshop + One-line Product Description */}
          <div className="flex items-baseline gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="font-display text-[20px] font-semibold tracking-tight whitespace-nowrap cursor-pointer"
              style={{ color: 'var(--brand)' }}
            >
              Theseus Workshop
            </button>
            <span
              className="hidden xl:inline text-[12px] whitespace-nowrap truncate max-w-[270px]"
              style={{ color: 'var(--muted)' }}
            >
              EPC Project Controls &amp; Financial Forecasting
            </span>
          </div>

          {/* Right: 9 Workbook Worksheet Tabs */}
          <nav
            aria-label="Workbook Worksheets"
            className="flex items-center gap-1 overflow-x-auto tw-scroll h-14"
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
                  className="relative h-full px-2.5 text-[12.5px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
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
      </header>

      {/* Persistent Data Management & Last Saved Bar */}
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

      {/* Footer Disclaimer */}
      <footer className="border-t py-5 mt-8" style={{ borderColor: 'var(--brand-10)' }}>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 flex flex-wrap items-center justify-between gap-2 text-[12px]" style={{ color: 'var(--muted)' }}>
          <span>
            All data in this tool is stored in your browser&apos;s localStorage. The page itself does not retain any user data.
          </span>
          <span>Theseus Workshop · EPC Project Controls &amp; Financial Forecasting Toolkit</span>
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
