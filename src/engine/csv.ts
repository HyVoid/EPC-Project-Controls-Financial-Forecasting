import {
  ActualCostRow,
  BudgetRow,
  CBSItem,
  CommitmentRow,
  CommitmentStatus,
  CostType,
  ProgressRow,
  ScheduleRow,
  WBSCBSMapItem,
  WBSItem,
  WorkbookData,
  YesNo,
} from './types';
import { uid } from './format';

export type CsvTargetTable =
  | 'budget'
  | 'actuals'
  | 'commitments'
  | 'progress'
  | 'schedule'
  | 'wbs'
  | 'cbs'
  | 'wbsCbsMap';

export interface CsvTableSpec {
  id: CsvTargetTable;
  label: string;
  sheetRef: string;
  headers: string[];
  sampleRow: string[];
}

export const CSV_TABLE_SPECS: CsvTableSpec[] = [
  {
    id: 'budget',
    label: 'Budget Baseline (tbl_Budget)',
    sheetRef: '03_BUDGET_BASELINE',
    headers: ['Project_ID', 'WBS_ID', 'CBS_ID', 'Baseline_Version', 'Planned_Period', 'Budget_Amount', 'Planned_Value', 'Approved_Flag'],
    sampleRow: ['EPC-SOLAR-001', 'WBS-100', 'CBS-03', 'BL-V1.0', '2026-01-31', '260000', '260000', 'Yes'],
  },
  {
    id: 'actuals',
    label: 'Actual Cost & Accruals (tbl_Actuals)',
    sheetRef: '04_ACTUAL_COST',
    headers: ['Transaction_ID', 'WBS_ID', 'CBS_ID', 'Transaction_Date', 'Posting_Period', 'Cost_Type', 'Amount', 'Currency', 'Source_Reference'],
    sampleRow: ['TXN-2026-101', 'WBS-100', 'CBS-03', '2026-03-31', '2026-03-31', 'Actual', '125000', 'USD', 'INV-ENG-201'],
  },
  {
    id: 'commitments',
    label: 'Commitments / Open POs (tbl_Commitments)',
    sheetRef: '05_COMMITMENTS',
    headers: ['Commitment_ID', 'Vendor', 'WBS_ID', 'CBS_ID', 'Currency', 'Original_Commitment', 'Revised_Commitment', 'Actual_Incurred', 'Outstanding_Commitment', 'Forecast_Period', 'Status'],
    sampleRow: ['PO-9001', 'Solstice Modules Inc', 'WBS-200', 'CBS-01', 'USD', '500000', '520000', '220000', '300000', '2026-05-31', 'Partially Received'],
  },
  {
    id: 'progress',
    label: 'Physical Progress (tbl_Progress)',
    sheetRef: '06_PROGRESS_SCHEDULE',
    headers: ['WBS_ID', 'Progress_Method', 'Planned_Progress', 'Actual_Progress', 'Progress_Weight', 'Status_Date'],
    sampleRow: ['WBS-100', 'Weighted Steps', '0.76', '0.82', '', '2026-03-31'],
  },
  {
    id: 'schedule',
    label: 'Schedule Dates (tbl_Schedule)',
    sheetRef: '06_PROGRESS_SCHEDULE',
    headers: ['WBS_ID', 'Baseline_Start', 'Baseline_Finish', 'Forecast_Start', 'Forecast_Finish', 'Planned_Period'],
    sampleRow: ['WBS-100', '2026-01-05', '2026-05-15', '2026-01-05', '2026-05-08', '2026-05-31'],
  },
  {
    id: 'wbs',
    label: 'WBS Master (tbl_WBS)',
    sheetRef: '02_PROJECT_STRUCTURE',
    headers: ['WBS_ID', 'WBS_Parent', 'WBS_Name', 'WBS_Level', 'Control_Account', 'Is_Leaf_Node'],
    sampleRow: ['WBS-600', 'WBS-000', 'Grid Interconnection', '2', 'CA-60', 'Yes'],
  },
  {
    id: 'cbs',
    label: 'CBS Master (tbl_CBS)',
    sheetRef: '02_PROJECT_STRUCTURE',
    headers: ['CBS_ID', 'CBS_Parent', 'CBS_Name', 'CBS_Level', 'Active_Flag'],
    sampleRow: ['CBS-05', 'CBS-00', 'Permits & Insurance', '1', 'Yes'],
  },
  {
    id: 'wbsCbsMap',
    label: 'WBS x CBS Mapping (tbl_WBS_CBS_Map)',
    sheetRef: '02_PROJECT_STRUCTURE',
    headers: ['WBS_ID', 'CBS_ID', 'Budget_Allocation', 'Active_Flag'],
    sampleRow: ['WBS-100', 'CBS-03', '780000', 'Yes'],
  },
];

export function parseCsvMatrix(raw: string): string[][] {
  const text = raw.replace(/^\uFEFF/, '').trim();
  if (!text) return [];
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell.trim());
        cell = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(cell.trim());
        if (row.some((v) => v !== '')) rows.push(row);
        row = [];
        cell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(cell.trim());
        if (row.some((v) => v !== '')) rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }
  row.push(cell.trim());
  if (row.some((v) => v !== '')) rows.push(row);
  return rows;
}

function parseNum(val: string, fallback = 0): number {
  const cleaned = val.replace(/[$,%\s]/g, '');
  if (cleaned === '') return fallback;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

function parseRatio(val: string): number {
  const trimmed = val.trim();
  if (!trimmed) return 0;
  const isPct = trimmed.endsWith('%');
  const n = parseNum(trimmed, NaN);
  if (Number.isNaN(n)) return NaN;
  return isPct ? n / 100 : n > 1.5 && n <= 100 ? n / 100 : n;
}

function normalizeYesNo(val: string, fallback: YesNo = 'Yes'): YesNo {
  const v = val.trim().toLowerCase();
  if (v === 'no' || v === 'false' || v === '0') return 'No';
  if (v === 'yes' || v === 'true' || v === '1') return 'Yes';
  return fallback;
}

export interface CsvImportResult {
  ok: boolean;
  error?: string;
  rowCount?: number;
  patch?: Partial<WorkbookData>;
}

export function parseCsvForTable(
  target: CsvTargetTable,
  csvText: string,
  mode: 'replace' | 'append',
  current: WorkbookData
): CsvImportResult {
  const matrix = parseCsvMatrix(csvText);
  if (matrix.length < 2) {
    return {
      ok: false,
      error: 'CSV must include a header row and at least one data row.',
    };
  }

  const spec = CSV_TABLE_SPECS.find((s) => s.id === target);
  if (!spec) {
    return { ok: false, error: 'Unsupported target table.' };
  }

  const headers = matrix[0].map((h) => h.trim().toLowerCase());
  const colIdx = (name: string) => headers.indexOf(name.toLowerCase());

  const missingHeaders = spec.headers.filter((h) => colIdx(h) === -1);
  if (missingHeaders.length > 0) {
    return {
      ok: false,
      error: `Missing required CSV column(s): ${missingHeaders.join(', ')}. Expected headers: ${spec.headers.join(', ')}`,
    };
  }

  const dataRows = matrix.slice(1);
  const get = (row: string[], header: string) => row[colIdx(header)] ?? '';

  try {
    if (target === 'budget') {
      const parsed: BudgetRow[] = dataRows.map((r, i) => {
        const budgetAmount = parseNum(get(r, 'Budget_Amount'), NaN);
        const plannedValue = parseNum(get(r, 'Planned_Value'), NaN);
        if (Number.isNaN(budgetAmount) || Number.isNaN(plannedValue)) {
          throw new Error(`Row ${i + 2}: Budget_Amount and Planned_Value must be valid numbers.`);
        }
        return {
          id: uid('bud'),
          projectId: get(r, 'Project_ID'),
          wbsId: get(r, 'WBS_ID'),
          cbsId: get(r, 'CBS_ID'),
          baselineVersion: get(r, 'Baseline_Version'),
          plannedPeriod: get(r, 'Planned_Period'),
          budgetAmount,
          plannedValue,
          approvedFlag: normalizeYesNo(get(r, 'Approved_Flag'), 'Yes'),
        };
      });
      return {
        ok: true,
        rowCount: parsed.length,
        patch: { budget: mode === 'replace' ? parsed : [...current.budget, ...parsed] },
      };
    }

    if (target === 'actuals') {
      const parsed: ActualCostRow[] = dataRows.map((r) => {
        const rawAmt = get(r, 'Amount');
        const amount = rawAmt === '' ? null : parseNum(rawAmt, NaN);
        const rawType = get(r, 'Cost_Type').toLowerCase();
        const costType: CostType = rawType === 'accrual' ? 'Accrual' : 'Actual';
        return {
          id: uid('act'),
          transactionId: get(r, 'Transaction_ID'),
          wbsId: get(r, 'WBS_ID'),
          cbsId: get(r, 'CBS_ID'),
          transactionDate: get(r, 'Transaction_Date'),
          postingPeriod: get(r, 'Posting_Period'),
          costType,
          amount: amount !== null && Number.isNaN(amount) ? null : amount,
          currency: get(r, 'Currency') || current.control.projectCurrency,
          sourceReference: get(r, 'Source_Reference'),
        };
      });
      return {
        ok: true,
        rowCount: parsed.length,
        patch: { actuals: mode === 'replace' ? parsed : [...current.actuals, ...parsed] },
      };
    }

    if (target === 'commitments') {
      const validStatuses: CommitmentStatus[] = ['Open', 'Partially Received', 'Closed', 'Cancelled'];
      const parsed: CommitmentRow[] = dataRows.map((r, i) => {
        const orig = parseNum(get(r, 'Original_Commitment'), NaN);
        const rev = parseNum(get(r, 'Revised_Commitment'), NaN);
        const inc = parseNum(get(r, 'Actual_Incurred'), NaN);
        const rawOut = get(r, 'Outstanding_Commitment');
        const out = rawOut === '' ? null : parseNum(rawOut, NaN);
        if (Number.isNaN(orig) || Number.isNaN(rev) || Number.isNaN(inc) || (out !== null && Number.isNaN(out))) {
          throw new Error(`Row ${i + 2}: Commitment numeric fields must be valid numbers.`);
        }
        const statusRaw = get(r, 'Status');
        const status =
          validStatuses.find((s) => s.toLowerCase() === statusRaw.toLowerCase()) ?? 'Open';
        return {
          id: uid('com'),
          commitmentId: get(r, 'Commitment_ID'),
          vendor: get(r, 'Vendor'),
          wbsId: get(r, 'WBS_ID'),
          cbsId: get(r, 'CBS_ID'),
          currency: get(r, 'Currency') || current.control.projectCurrency,
          originalCommitment: orig,
          revisedCommitment: rev,
          actualIncurred: inc,
          outstandingCommitment: out,
          forecastPeriod: get(r, 'Forecast_Period'),
          status,
        };
      });
      return {
        ok: true,
        rowCount: parsed.length,
        patch: { commitments: mode === 'replace' ? parsed : [...current.commitments, ...parsed] },
      };
    }

    if (target === 'progress') {
      const parsed: ProgressRow[] = dataRows.map((r, i) => {
        const planned = parseRatio(get(r, 'Planned_Progress'));
        const actual = parseRatio(get(r, 'Actual_Progress'));
        const rawWeight = get(r, 'Progress_Weight');
        const weight = rawWeight === '' ? null : parseRatio(rawWeight);
        if (Number.isNaN(planned) || Number.isNaN(actual) || (weight !== null && Number.isNaN(weight))) {
          throw new Error(`Row ${i + 2}: Progress columns must be valid decimals (0–1) or percentages.`);
        }
        return {
          id: uid('prg'),
          wbsId: get(r, 'WBS_ID'),
          progressMethod: get(r, 'Progress_Method') || 'Milestones',
          plannedProgress: planned,
          actualProgress: actual,
          progressWeight: weight,
          statusDate: get(r, 'Status_Date') || current.control.reportingDate,
        };
      });
      return {
        ok: true,
        rowCount: parsed.length,
        patch: { progress: mode === 'replace' ? parsed : [...current.progress, ...parsed] },
      };
    }

    if (target === 'schedule') {
      const parsed: ScheduleRow[] = dataRows.map((r) => ({
        id: uid('sch'),
        wbsId: get(r, 'WBS_ID'),
        baselineStart: get(r, 'Baseline_Start'),
        baselineFinish: get(r, 'Baseline_Finish'),
        forecastStart: get(r, 'Forecast_Start'),
        forecastFinish: get(r, 'Forecast_Finish'),
        plannedPeriod: get(r, 'Planned_Period'),
      }));
      return {
        ok: true,
        rowCount: parsed.length,
        patch: { schedule: mode === 'replace' ? parsed : [...current.schedule, ...parsed] },
      };
    }

    if (target === 'wbs') {
      const parsed: WBSItem[] = dataRows.map((r) => ({
        id: uid('wbs'),
        wbsId: get(r, 'WBS_ID'),
        wbsParent: get(r, 'WBS_Parent'),
        wbsName: get(r, 'WBS_Name'),
        wbsLevel: parseNum(get(r, 'WBS_Level'), 2) || 2,
        controlAccount: get(r, 'Control_Account'),
        isLeafNode: normalizeYesNo(get(r, 'Is_Leaf_Node'), 'Yes'),
      }));
      return {
        ok: true,
        rowCount: parsed.length,
        patch: { wbs: mode === 'replace' ? parsed : [...current.wbs, ...parsed] },
      };
    }

    if (target === 'cbs') {
      const parsed: CBSItem[] = dataRows.map((r) => ({
        id: uid('cbs'),
        cbsId: get(r, 'CBS_ID'),
        cbsParent: get(r, 'CBS_Parent'),
        cbsName: get(r, 'CBS_Name'),
        cbsLevel: parseNum(get(r, 'CBS_Level'), 1) || 1,
        activeFlag: normalizeYesNo(get(r, 'Active_Flag'), 'Yes'),
      }));
      return {
        ok: true,
        rowCount: parsed.length,
        patch: { cbs: mode === 'replace' ? parsed : [...current.cbs, ...parsed] },
      };
    }

    // wbsCbsMap
    const parsed: WBSCBSMapItem[] = dataRows.map((r, i) => {
      const alloc = parseNum(get(r, 'Budget_Allocation'), NaN);
      if (Number.isNaN(alloc)) {
        throw new Error(`Row ${i + 2}: Budget_Allocation must be a valid number.`);
      }
      return {
        id: uid('map'),
        wbsId: get(r, 'WBS_ID'),
        cbsId: get(r, 'CBS_ID'),
        budgetAllocation: alloc,
        activeFlag: normalizeYesNo(get(r, 'Active_Flag'), 'Yes'),
      };
    });
    return {
      ok: true,
      rowCount: parsed.length,
      patch: { wbsCbsMap: mode === 'replace' ? parsed : [...current.wbsCbsMap, ...parsed] },
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to parse CSV data.',
    };
  }
}

export function buildCsvTemplate(target: CsvTargetTable): string {
  const spec = CSV_TABLE_SPECS.find((s) => s.id === target);
  if (!spec) return '';
  return `${spec.headers.join(',')}\n${spec.sampleRow.join(',')}\n`;
}
