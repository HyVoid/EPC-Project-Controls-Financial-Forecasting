export type YesNo = 'Yes' | 'No';
export type ContractType = 'Fixed-price' | 'Lump-sum EPC';
export type CurrencyCode = 'USD' | 'EUR' | 'CNY' | 'JPY' | 'AUD';
export type EACMethod = 'CPI' | 'CPI*SPI' | 'Budget-based';
export type CBSEVMode = 'Allocated (Default)' | 'Independent CBS';
export type ForecastConfidence = 'High' | 'Medium' | 'Low' | 'Under Review';
export type UpdateStatus = 'Draft' | 'Data Imported' | 'Ready for Review' | 'Finalized';
export type CostType = 'Actual' | 'Accrual';
export type CommitmentStatus = 'Open' | 'Partially Received' | 'Closed' | 'Cancelled';
export type VariationStatus = 'Approved' | 'Pending' | 'Rejected';
export type ValidationSeverity = 'BLOCKED' | 'WARNING';
export type GateStatus = 'PASS' | 'WARNING' | 'BLOCKED';

export type SheetId =
  | 'dashboard'
  | 'control'
  | 'structure'
  | 'budget'
  | 'actuals'
  | 'commitments'
  | 'progress'
  | 'evm'
  | 'forecast';

export interface ControlPanelParams {
  projectId: string;
  projectName: string;
  contractType: ContractType;
  contractValue: number;
  projectCurrency: CurrencyCode;
  reportingDate: string; // YYYY-MM-DD
  baselineVersion: string;
  eacMethod: EACMethod;
  cpiThreshold: number;
  spiThreshold: number;
  includeAccruals: YesNo;
  cbsEvMode: CBSEVMode;
  forecastConfidence: ForecastConfidence;
  lastUpdateDate: string; // YYYY-MM-DD
  updateStatus: UpdateStatus;
  chk07Severity: ValidationSeverity;
}

export interface WBSItem {
  id: string;
  wbsId: string;
  wbsParent: string;
  wbsName: string;
  wbsLevel: number;
  controlAccount: string;
  isLeafNode: YesNo;
}

export interface CBSItem {
  id: string;
  cbsId: string;
  cbsParent: string;
  cbsName: string;
  cbsLevel: number;
  activeFlag: YesNo;
}

export interface WBSCBSMapItem {
  id: string;
  wbsId: string;
  cbsId: string;
  budgetAllocation: number;
  activeFlag: YesNo;
}

export interface BudgetRow {
  id: string;
  projectId: string;
  wbsId: string;
  cbsId: string;
  baselineVersion: string;
  plannedPeriod: string; // YYYY-MM-DD month-end
  budgetAmount: number;
  plannedValue: number;
  approvedFlag: YesNo;
}

export interface ActualCostRow {
  id: string;
  transactionId: string;
  wbsId: string;
  cbsId: string;
  transactionDate: string;
  postingPeriod: string;
  costType: CostType;
  amount: number | null;
  currency: string;
  sourceReference: string;
}

export interface CommitmentRow {
  id: string;
  commitmentId: string;
  vendor: string;
  wbsId: string;
  cbsId: string;
  currency: string;
  originalCommitment: number;
  revisedCommitment: number;
  actualIncurred: number;
  outstandingCommitment: number | null;
  forecastPeriod: string;
  status: CommitmentStatus;
}

export interface ProgressRow {
  id: string;
  wbsId: string;
  progressMethod: string;
  plannedProgress: number; // 0..1
  actualProgress: number; // 0..1
  progressWeight: number | null; // 0..1 or null to auto-use BAC share
  statusDate: string;
}

export interface ScheduleRow {
  id: string;
  wbsId: string;
  baselineStart: string;
  baselineFinish: string;
  forecastStart: string;
  forecastFinish: string;
  plannedPeriod: string;
}

export interface ProgressCBSRow {
  id: string;
  wbsId: string;
  cbsId: string;
  actualProgress: number; // 0..1
}

export interface CashflowAssumptionRow {
  id: string;
  wbsId: string;
  cbsId: string;
  forecastPeriod: string;
  expectedPayment: number;
  expectedReceipt: number;
  paymentBasis: string;
  sourceReference: string;
}

export interface VariationRow {
  id: string;
  varId: string;
  description: string;
  wbsId: string;
  cbsId: string;
  amount: number;
  status: VariationStatus;
}

export interface RiskRow {
  id: string;
  riskId: string;
  category: string;
  probability: number; // 0..1
  costImpact: number;
}

export interface ContingencyRow {
  id: string;
  category: string;
  original: number;
  used: number;
}

export interface FxRow {
  id: string;
  currency: string;
  baselineRate: number;
  currentRate: number;
  exposure: number;
}

export interface WorkbookData {
  schemaVersion: number;
  control: ControlPanelParams;
  wbs: WBSItem[];
  cbs: CBSItem[];
  wbsCbsMap: WBSCBSMapItem[];
  budget: BudgetRow[];
  actuals: ActualCostRow[];
  commitments: CommitmentRow[];
  progress: ProgressRow[];
  schedule: ScheduleRow[];
  progressCbs: ProgressCBSRow[];
  cashflowAssumptions: CashflowAssumptionRow[];
  variations: VariationRow[];
  risks: RiskRow[];
  contingency: ContingencyRow[];
  fx: FxRow[];
}

/* ==================== COMPUTED / DERIVED TYPES ==================== */

export interface ComputedWBSRow extends WBSItem {
  bac: number;
  mapAllocSum: number;
  errAllocPct: number;
  leafSeq: number;
}

export interface ComputedMapRow extends WBSCBSMapItem {
  allocationPct: number;
  mapKey: string;
  errDupPair: number;
  errMasterLink: number;
  activeSeq: number;
}

export interface ComputedBudgetRow extends BudgetRow {
  isActiveBl: number;
  isPvEligible: number;
  budgetKey: string;
  errDupBudget: number;
  errWbs: number;
  errCbs: number;
  errUnmappedPair: number;
}

export interface ComputedActualRow extends ActualCostRow {
  mapKey: string;
  evmAcAmount: number;
  errWbs: number;
  errCbs: number;
  errDupTxn: number;
  errUnmappedPair: number;
  errAmountOrCurr: number;
  rowExceptionFlag: 'EXCEPTION' | 'OK';
}

export interface ComputedCommitmentRow extends CommitmentRow {
  mapKey: string;
  effectiveOutstanding: number;
  errWbs: number;
  errCbs: number;
  errCurrMismatch: number;
  errScopeMismatch: number;
  eligibleCommCoverage: number;
  warnBalanceStatus: number;
}

export interface ComputedProgressRow extends ProgressRow {
  bacWeight: number;
  effectiveWeight: number;
  errWbs: number;
  errDupWbs: number;
  errBounds: number;
  warnWeightDiff: number;
}

export interface ComputedScheduleRow extends ScheduleRow {
  scheduleSlipDays: number;
  errWbs: number;
}

export interface EVMWBSRow {
  wbsId: string;
  wbsName: string;
  bac: number;
  pv: number;
  actualPct: number;
  ev: number;
  acActual: number;
  acAccrual: number;
  ac: number;
  cv: number;
  sv: number;
  cpi: number;
  spi: number;
  tcpiBac: number | null;
  cpiAlert: 'Not Started' | 'ALERT' | 'OK';
  spiAlert: 'Not Started' | 'ALERT' | 'OK';
}

export interface EVMMatrixRow {
  wbsId: string;
  wbsName: string;
  cbsId: string;
  cbsName: string;
  mapKey: string;
  bac: number;
  pv: number;
  allocationPct: number;
  evDerived: number;
  evBasisTag: string;
  ac: number;
  eligibleOpenComm: number;
  pendingVerifyComm: number;
  cvDerived: number;
}

export interface EVMCBSRow {
  cbsId: string;
  cbsName: string;
  bac: number;
  pv: number;
  evDerived: number;
  ac: number;
  eligibleOpenComm: number;
  pendingVerifyComm: number;
  cvDerived: number;
  cbsCpi: number;
}

export interface ForecastWBSRow {
  wbsId: string;
  wbsName: string;
  bac: number;
  ev: number;
  ac: number;
  cpi: number;
  spi: number;
  eacBudget: number;
  eacCpi: number;
  eacCpiSpi: number;
  eacSelected: number;
  etcWbs: number;
  costVarianceVac: number;
  eligibleOpenComm: number;
  commCoverageAlert: 'REVIEW: Open Comm > ETC' | 'OK';
}

export interface ForecastMatrixRow {
  wbsId: string;
  wbsName: string;
  cbsId: string;
  cbsName: string;
  mapKey: string;
  bac: number;
  ac: number;
  eligibleOpenComm: number;
  pendingVerifyComm: number;
  remBudget: number;
  allocBase: number;
  wbsBaseSum: number;
  wbsEtcTotal: number;
  etcAllocated: number;
  eacMatrix: number;
  uncommittedEtc: number;
  vacMatrix: number;
  commCheckStatus: 'PENDING VERIFY (Scope/FX)' | 'FLAG: Comm > ETC' | 'OK';
}

export interface ForecastCBSRow {
  cbsId: string;
  cbsName: string;
  bac: number;
  ac: number;
  eligibleOpenComm: number;
  pendingVerifyComm: number;
  uncommittedEtc: number;
  etcAllocated: number;
  eacMatrix: number;
  vac: number;
}

export interface ValidationCheckRow {
  checkId: string;
  name: string;
  description: string;
  severity: ValidationSeverity;
  errorCount: number;
  status: GateStatus;
  targetSheet: SheetId;
}

export interface SCurvePoint {
  period: string;
  cumPv: number;
  cumAc: number | null;
  currentEvPoint: number | null;
  finalEacPoint: number | null;
}

export interface CashflowPeriodRow {
  period: string;
  inflows: number;
  outflows: number;
  netCashFlow: number;
  cumulativeCf: number;
}

export interface ComputedWorkbook {
  wbsRows: ComputedWBSRow[];
  mapRows: ComputedMapRow[];
  budgetRows: ComputedBudgetRow[];
  actualRows: ComputedActualRow[];
  commitmentRows: ComputedCommitmentRow[];
  progressRows: ComputedProgressRow[];
  scheduleRows: ComputedScheduleRow[];

  actualExceptionCount: number;
  actualExceptionAmount: number;
  totalProgressWeight: number;

  evmWbs: EVMWBSRow[];
  evmMatrix: EVMMatrixRow[];
  evmCbs: EVMCBSRow[];
  evmTotals: {
    bac: number;
    pv: number;
    ev: number;
    acActual: number;
    acAccrual: number;
    ac: number;
    cv: number;
    sv: number;
    cpi: number;
    spi: number;
    tcpiBac: number | null;
    overallActualPct: number;
    overallPlannedPct: number;
    eligibleOpenComm: number;
    pendingVerifyComm: number;
  };
  evmReconciliation: {
    diffBac: number;
    diffAc: number;
    diffEv: number;
    totalDiff: number;
  };

  forecastWbs: ForecastWBSRow[];
  forecastMatrix: ForecastMatrixRow[];
  forecastCbs: ForecastCBSRow[];
  forecastReconciliation: {
    diffEacWbsMatrix: number;
    diffEacWbsCbs: number;
    diffEtcWbsMatrix: number;
    totalDiff: number;
  };

  profitSummary: {
    originalContractValue: number;
    approvedVariations: number;
    pendingVariations: number;
    forecastRevenue: number;
    projectEac: number;
    projectEtc: number;
    projectVac: number;
    forecastProfit: number;
    forecastMargin: number;
    eacBudgetTotal: number;
    eacCpiTotal: number;
    eacCpiSpiTotal: number;
  };

  cashflow: {
    status: 'NO PAYMENT PLAN PROVIDED' | 'ACTIVE';
    periods: CashflowPeriodRow[];
    totalInflows: number;
    totalOutflows: number;
    endingCash: number;
  };

  risksComputed: Array<RiskRow & { emv: number }>;
  totalRiskEmv: number;
  contingencyComputed: Array<ContingencyRow & { remaining: number }>;
  totalContingencyRemaining: number;
  fxComputed: Array<FxRow & { fxImpact: number }>;
  totalFxImpact: number;

  sCurve: SCurvePoint[];
  cbsStack: Array<{
    cbsId: string;
    cbsName: string;
    ac: number;
    eligibleOpenComm: number;
    uncommittedEtc: number;
    bac: number;
    eac: number;
  }>;

  validations: ValidationCheckRow[];
  gate: {
    blockedCount: number;
    warningCount: number;
    validationStatusText: string;
    evmReadyText: string;
    modelStatus: GateStatus;
    effectiveConfidence: string;
  };
}
