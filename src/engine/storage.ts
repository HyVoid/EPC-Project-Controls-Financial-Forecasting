import { WorkbookData } from './types';
import { createSeedWorkbookData } from './seedData';
import { todayIsoDate } from './format';

const STORAGE_KEY = 'theseus_epc_controls_toolkit_v1';
const SAVED_AT_KEY = 'theseus_epc_controls_toolkit_saved_at_v1';

export interface BackupEnvelope {
  app: 'Theseus Workshop - EPC Project Controls & Financial Forecasting Toolkit';
  schemaVersion: number;
  exportedAt: string;
  data: WorkbookData;
}

export function loadWorkbookFromStorage(): { data: WorkbookData; lastSavedAt: string | null } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const savedAt = window.localStorage.getItem(SAVED_AT_KEY);
    if (!raw) {
      const seed = createSeedWorkbookData();
      const nowIso = new Date().toISOString();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      window.localStorage.setItem(SAVED_AT_KEY, nowIso);
      return { data: seed, lastSavedAt: nowIso };
    }
    const parsed = JSON.parse(raw);
    const validated = validateWorkbookData(parsed);
    if (!validated.ok) {
      const seed = createSeedWorkbookData();
      return { data: seed, lastSavedAt: null };
    }
    return { data: validated.data!, lastSavedAt: savedAt };
  } catch {
    return { data: createSeedWorkbookData(), lastSavedAt: null };
  }
}

export function saveWorkbookToStorage(data: WorkbookData): string {
  const nowIso = new Date().toISOString();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.localStorage.setItem(SAVED_AT_KEY, nowIso);
  } catch {
    // Ignore storage quota errors gracefully
  }
  return nowIso;
}

export function validateWorkbookData(input: unknown): { ok: boolean; data?: WorkbookData; error?: string } {
  if (!input || typeof input !== 'object') {
    return { ok: false, error: 'Backup file must contain a valid JSON object.' };
  }
  const candidate = ('data' in input && (input as BackupEnvelope).data ? (input as BackupEnvelope).data : input) as Partial<WorkbookData>;

  if (!candidate.control || typeof candidate.control !== 'object') {
    return { ok: false, error: 'Invalid backup format: missing Control Panel parameters.' };
  }
  const requiredArrays: Array<keyof WorkbookData> = [
    'wbs',
    'cbs',
    'wbsCbsMap',
    'budget',
    'actuals',
    'commitments',
    'progress',
    'schedule',
  ];
  for (const key of requiredArrays) {
    if (!Array.isArray(candidate[key])) {
      return { ok: false, error: `Invalid backup format: missing or corrupted "${key}" table.` };
    }
  }

  const seed = createSeedWorkbookData();
  const merged: WorkbookData = {
    schemaVersion: 1,
    control: { ...seed.control, ...candidate.control },
    wbs: candidate.wbs!,
    cbs: candidate.cbs!,
    wbsCbsMap: candidate.wbsCbsMap!,
    budget: candidate.budget!,
    actuals: candidate.actuals!,
    commitments: candidate.commitments!,
    progress: candidate.progress!,
    schedule: candidate.schedule!,
    progressCbs: Array.isArray(candidate.progressCbs) ? candidate.progressCbs : [],
    cashflowAssumptions: Array.isArray(candidate.cashflowAssumptions) ? candidate.cashflowAssumptions : [],
    variations: Array.isArray(candidate.variations) ? candidate.variations : [],
    risks: Array.isArray(candidate.risks) ? candidate.risks : [],
    contingency: Array.isArray(candidate.contingency) ? candidate.contingency : [],
    fx: Array.isArray(candidate.fx) ? candidate.fx : [],
  };
  return { ok: true, data: merged };
}

export function createBackupJson(data: WorkbookData): { filename: string; content: string } {
  const envelope: BackupEnvelope = {
    app: 'Theseus Workshop - EPC Project Controls & Financial Forecasting Toolkit',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
  return {
    filename: `epc-project-controls-toolkit-backup-${todayIsoDate()}.json`,
    content: JSON.stringify(envelope, null, 2),
  };
}
