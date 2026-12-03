import { WorkbookData } from './types';

const PERIODS = [
  '2026-01-31',
  '2026-02-28',
  '2026-03-31',
  '2026-04-30',
  '2026-05-31',
  '2026-06-30',
];

function buildPhasedBudget(
  projectId: string,
  baselineVersion: string,
  entries: Array<{ wbsId: string; cbsId: string; monthly: [number, number, number, number, number, number] }>
) {
  const rows: WorkbookData['budget'] = [];
  let seq = 1;
  for (const entry of entries) {
    entry.monthly.forEach((pv, idx) => {
      rows.push({
        id: `bud-${seq++}`,
        projectId,
        wbsId: entry.wbsId,
        cbsId: entry.cbsId,
        baselineVersion,
        plannedPeriod: PERIODS[idx],
        budgetAmount: pv,
        plannedValue: pv,
        approvedFlag: 'Yes',
      });
    });
  }
  return rows;
}

export function createSeedWorkbookData(): WorkbookData {
  const projectId = 'EPC-SOLAR-001';
  const baselineVersion = 'BL-V1.0';

  const budget = buildPhasedBudget(projectId, baselineVersion, [
    // WBS-100 Engineering & Permitting (BAC 900,000)
    { wbsId: 'WBS-100', cbsId: 'CBS-03', monthly: [260000, 240000, 180000, 80000, 20000, 0] }, // 780,000
    { wbsId: 'WBS-100', cbsId: 'CBS-04', monthly: [40000, 40000, 20000, 20000, 0, 0] }, // 120,000

    // WBS-200 Solar PV Equipment & Modules (BAC 3,200,000)
    { wbsId: 'WBS-200', cbsId: 'CBS-01', monthly: [350000, 650000, 800000, 600000, 400000, 0] }, // 2,800,000
    { wbsId: 'WBS-200', cbsId: 'CBS-04', monthly: [40000, 80000, 100000, 100000, 80000, 0] }, // 400,000

    // WBS-300 BESS & Substation Package (BAC 2,100,000)
    { wbsId: 'WBS-300', cbsId: 'CBS-01', monthly: [150000, 350000, 450000, 350000, 200000, 0] }, // 1,500,000
    { wbsId: 'WBS-300', cbsId: 'CBS-02', monthly: [0, 50000, 120000, 150000, 100000, 30000] }, // 450,000
    { wbsId: 'WBS-300', cbsId: 'CBS-03', monthly: [30000, 40000, 40000, 20000, 20000, 0] }, // 150,000

    // WBS-400 Civil, Mechanical & Electrical Installation (BAC 1,600,000)
    { wbsId: 'WBS-400', cbsId: 'CBS-02', monthly: [50000, 180000, 300000, 350000, 270000, 150000] }, // 1,300,000
    { wbsId: 'WBS-400', cbsId: 'CBS-03', monthly: [20000, 50000, 70000, 70000, 60000, 30000] }, // 300,000

    // WBS-500 Logistics, Testing & Commissioning (BAC 700,000)
    { wbsId: 'WBS-500', cbsId: 'CBS-03', monthly: [0, 0, 30000, 60000, 100000, 110000] }, // 300,000
    { wbsId: 'WBS-500', cbsId: 'CBS-04', monthly: [0, 0, 40000, 90000, 120000, 150000] }, // 400,000
  ]);

  return {
    schemaVersion: 1,
    control: {
      projectId,
      projectName: 'Helios 120MW Solar PV & BESS EPC',
      contractType: 'Lump-sum EPC',
      contractValue: 10000000,
      projectCurrency: 'USD',
      reportingDate: '2026-03-31',
      baselineVersion,
      eacMethod: 'CPI',
      cpiThreshold: 0.95,
      spiThreshold: 0.95,
      includeAccruals: 'Yes',
      cbsEvMode: 'Allocated (Default)',
      forecastConfidence: 'High',
      lastUpdateDate: '2026-03-31',
      updateStatus: 'Ready for Review',
      chk07Severity: 'WARNING',
    },
    wbs: [
      {
        id: 'wbs-0',
        wbsId: 'WBS-000',
        wbsParent: '',
        wbsName: 'Helios EPC Total Project',
        wbsLevel: 1,
        controlAccount: 'CA-00',
        isLeafNode: 'No',
      },
      {
        id: 'wbs-1',
        wbsId: 'WBS-100',
        wbsParent: 'WBS-000',
        wbsName: 'Engineering & Permitting',
        wbsLevel: 2,
        controlAccount: 'CA-10',
        isLeafNode: 'Yes',
      },
      {
        id: 'wbs-2',
        wbsId: 'WBS-200',
        wbsParent: 'WBS-000',
        wbsName: 'Solar PV Equipment & Modules',
        wbsLevel: 2,
        controlAccount: 'CA-20',
        isLeafNode: 'Yes',
      },
      {
        id: 'wbs-3',
        wbsId: 'WBS-300',
        wbsParent: 'WBS-000',
        wbsName: 'BESS & Substation Package',
        wbsLevel: 2,
        controlAccount: 'CA-30',
        isLeafNode: 'Yes',
      },
      {
        id: 'wbs-4',
        wbsId: 'WBS-400',
        wbsParent: 'WBS-000',
        wbsName: 'Civil, Mechanical & Electrical Installation',
        wbsLevel: 2,
        controlAccount: 'CA-40',
        isLeafNode: 'Yes',
      },
      {
        id: 'wbs-5',
        wbsId: 'WBS-500',
        wbsParent: 'WBS-000',
        wbsName: 'Logistics, Testing & Commissioning',
        wbsLevel: 2,
        controlAccount: 'CA-50',
        isLeafNode: 'Yes',
      },
    ],
    cbs: [
      {
        id: 'cbs-1',
        cbsId: 'CBS-01',
        cbsParent: 'CBS-00',
        cbsName: 'Major Equipment',
        cbsLevel: 1,
        activeFlag: 'Yes',
      },
      {
        id: 'cbs-2',
        cbsId: 'CBS-02',
        cbsParent: 'CBS-00',
        cbsName: 'Installation & Subcontracts',
        cbsLevel: 1,
        activeFlag: 'Yes',
      },
      {
        id: 'cbs-3',
        cbsId: 'CBS-03',
        cbsParent: 'CBS-00',
        cbsName: 'Engineering & Direct Labor',
        cbsLevel: 1,
        activeFlag: 'Yes',
      },
      {
        id: 'cbs-4',
        cbsId: 'CBS-04',
        cbsParent: 'CBS-00',
        cbsName: 'Logistics & Commissioning',
        cbsLevel: 1,
        activeFlag: 'Yes',
      },
    ],
    wbsCbsMap: [
      { id: 'map-1', wbsId: 'WBS-100', cbsId: 'CBS-03', budgetAllocation: 780000, activeFlag: 'Yes' },
      { id: 'map-2', wbsId: 'WBS-100', cbsId: 'CBS-04', budgetAllocation: 120000, activeFlag: 'Yes' },
      { id: 'map-3', wbsId: 'WBS-200', cbsId: 'CBS-01', budgetAllocation: 2800000, activeFlag: 'Yes' },
      { id: 'map-4', wbsId: 'WBS-200', cbsId: 'CBS-04', budgetAllocation: 400000, activeFlag: 'Yes' },
      { id: 'map-5', wbsId: 'WBS-300', cbsId: 'CBS-01', budgetAllocation: 1500000, activeFlag: 'Yes' },
      { id: 'map-6', wbsId: 'WBS-300', cbsId: 'CBS-02', budgetAllocation: 450000, activeFlag: 'Yes' },
      { id: 'map-7', wbsId: 'WBS-300', cbsId: 'CBS-03', budgetAllocation: 150000, activeFlag: 'Yes' },
      { id: 'map-8', wbsId: 'WBS-400', cbsId: 'CBS-02', budgetAllocation: 1300000, activeFlag: 'Yes' },
      { id: 'map-9', wbsId: 'WBS-400', cbsId: 'CBS-03', budgetAllocation: 300000, activeFlag: 'Yes' },
      { id: 'map-10', wbsId: 'WBS-500', cbsId: 'CBS-03', budgetAllocation: 300000, activeFlag: 'Yes' },
      { id: 'map-11', wbsId: 'WBS-500', cbsId: 'CBS-04', budgetAllocation: 400000, activeFlag: 'Yes' },
    ],
    budget,
    actuals: [
      // WBS-100 (EV = 900k * 82% = 738k, AC = 695k -> CPI 1.062 ahead & under budget)
      { id: 'act-1', transactionId: 'TXN-2026-001', wbsId: 'WBS-100', cbsId: 'CBS-03', transactionDate: '2026-01-25', postingPeriod: '2026-01-31', costType: 'Actual', amount: 245000, currency: 'USD', sourceReference: 'INV-ENG-101' },
      { id: 'act-2', transactionId: 'TXN-2026-002', wbsId: 'WBS-100', cbsId: 'CBS-03', transactionDate: '2026-02-22', postingPeriod: '2026-02-28', costType: 'Actual', amount: 215000, currency: 'USD', sourceReference: 'INV-ENG-108' },
      { id: 'act-3', transactionId: 'TXN-2026-003', wbsId: 'WBS-100', cbsId: 'CBS-03', transactionDate: '2026-03-26', postingPeriod: '2026-03-31', costType: 'Actual', amount: 145000, currency: 'USD', sourceReference: 'INV-ENG-115' },
      { id: 'act-4', transactionId: 'TXN-2026-004', wbsId: 'WBS-100', cbsId: 'CBS-04', transactionDate: '2026-02-18', postingPeriod: '2026-02-28', costType: 'Actual', amount: 90000, currency: 'USD', sourceReference: 'INV-PRM-019' },

      // WBS-200 (EV = 3.2M * 60% = 1,920k, AC = 1,980k -> CPI 0.970)
      { id: 'act-5', transactionId: 'TXN-2026-005', wbsId: 'WBS-200', cbsId: 'CBS-01', transactionDate: '2026-01-28', postingPeriod: '2026-01-31', costType: 'Actual', amount: 420000, currency: 'USD', sourceReference: 'PO-PV-201-M1' },
      { id: 'act-6', transactionId: 'TXN-2026-006', wbsId: 'WBS-200', cbsId: 'CBS-01', transactionDate: '2026-02-26', postingPeriod: '2026-02-28', costType: 'Actual', amount: 640000, currency: 'USD', sourceReference: 'PO-PV-201-M2' },
      { id: 'act-7', transactionId: 'TXN-2026-007', wbsId: 'WBS-200', cbsId: 'CBS-01', transactionDate: '2026-03-28', postingPeriod: '2026-03-31', costType: 'Actual', amount: 610000, currency: 'USD', sourceReference: 'PO-PV-201-M3' },
      { id: 'act-8', transactionId: 'TXN-2026-008', wbsId: 'WBS-200', cbsId: 'CBS-01', transactionDate: '2026-03-31', postingPeriod: '2026-03-31', costType: 'Accrual', amount: 110000, currency: 'USD', sourceReference: 'ACC-PV-MAR' },
      { id: 'act-9', transactionId: 'TXN-2026-009', wbsId: 'WBS-200', cbsId: 'CBS-04', transactionDate: '2026-03-19', postingPeriod: '2026-03-31', costType: 'Actual', amount: 200000, currency: 'USD', sourceReference: 'FRT-PV-044' },

      // WBS-300 (EV = 2.1M * 42% = 882k, PV = 1,230k -> SPI 0.717, AC = 1,075k -> CPI 0.820)
      { id: 'act-10', transactionId: 'TXN-2026-010', wbsId: 'WBS-300', cbsId: 'CBS-01', transactionDate: '2026-01-30', postingPeriod: '2026-01-31', costType: 'Actual', amount: 220000, currency: 'USD', sourceReference: 'PO-BESS-301-M1' },
      { id: 'act-11', transactionId: 'TXN-2026-011', wbsId: 'WBS-300', cbsId: 'CBS-01', transactionDate: '2026-02-27', postingPeriod: '2026-02-28', costType: 'Actual', amount: 340000, currency: 'USD', sourceReference: 'PO-BESS-301-M2' },
      { id: 'act-12', transactionId: 'TXN-2026-012', wbsId: 'WBS-300', cbsId: 'CBS-01', transactionDate: '2026-03-29', postingPeriod: '2026-03-31', costType: 'Actual', amount: 240000, currency: 'USD', sourceReference: 'PO-BESS-301-M3' },
      { id: 'act-13', transactionId: 'TXN-2026-013', wbsId: 'WBS-300', cbsId: 'CBS-02', transactionDate: '2026-03-27', postingPeriod: '2026-03-31', costType: 'Actual', amount: 115000, currency: 'USD', sourceReference: 'SUB-SUBS-012' },
      { id: 'act-14', transactionId: 'TXN-2026-014', wbsId: 'WBS-300', cbsId: 'CBS-02', transactionDate: '2026-03-31', postingPeriod: '2026-03-31', costType: 'Accrual', amount: 55000, currency: 'USD', sourceReference: 'ACC-BESS-MAR' },
      { id: 'act-15', transactionId: 'TXN-2026-015', wbsId: 'WBS-300', cbsId: 'CBS-03', transactionDate: '2026-03-20', postingPeriod: '2026-03-31', costType: 'Actual', amount: 105000, currency: 'USD', sourceReference: 'INV-GRID-009' },

      // WBS-400 (EV = 1.6M * 42% = 672k, PV = 670k -> SPI 1.003, AC = 685k -> CPI 0.981)
      { id: 'act-16', transactionId: 'TXN-2026-016', wbsId: 'WBS-400', cbsId: 'CBS-02', transactionDate: '2026-01-29', postingPeriod: '2026-01-31', costType: 'Actual', amount: 65000, currency: 'USD', sourceReference: 'SUB-CIV-401' },
      { id: 'act-17', transactionId: 'TXN-2026-017', wbsId: 'WBS-400', cbsId: 'CBS-02', transactionDate: '2026-02-25', postingPeriod: '2026-02-28', costType: 'Actual', amount: 195000, currency: 'USD', sourceReference: 'SUB-CIV-402' },
      { id: 'act-18', transactionId: 'TXN-2026-018', wbsId: 'WBS-400', cbsId: 'CBS-02', transactionDate: '2026-03-28', postingPeriod: '2026-03-31', costType: 'Actual', amount: 245000, currency: 'USD', sourceReference: 'SUB-CIV-403' },
      { id: 'act-19', transactionId: 'TXN-2026-019', wbsId: 'WBS-400', cbsId: 'CBS-02', transactionDate: '2026-03-31', postingPeriod: '2026-03-31', costType: 'Accrual', amount: 40000, currency: 'USD', sourceReference: 'ACC-CIV-MAR' },
      { id: 'act-20', transactionId: 'TXN-2026-020', wbsId: 'WBS-400', cbsId: 'CBS-03', transactionDate: '2026-03-24', postingPeriod: '2026-03-31', costType: 'Actual', amount: 140000, currency: 'USD', sourceReference: 'LAB-SITE-031' },

      // WBS-500 (EV = 700k * 10% = 70k, PV = 70k -> SPI 1.000, AC = 72k -> CPI 0.972)
      { id: 'act-21', transactionId: 'TXN-2026-021', wbsId: 'WBS-500', cbsId: 'CBS-03', transactionDate: '2026-03-21', postingPeriod: '2026-03-31', costType: 'Actual', amount: 32000, currency: 'USD', sourceReference: 'COM-PREP-01' },
      { id: 'act-22', transactionId: 'TXN-2026-022', wbsId: 'WBS-500', cbsId: 'CBS-04', transactionDate: '2026-03-25', postingPeriod: '2026-03-31', costType: 'Actual', amount: 40000, currency: 'USD', sourceReference: 'LOG-MOB-002' },
    ],
    commitments: [
      { id: 'com-1', commitmentId: 'PO-1001', vendor: 'Meridian Engineering Group', wbsId: 'WBS-100', cbsId: 'CBS-03', currency: 'USD', originalCommitment: 720000, revisedCommitment: 720000, actualIncurred: 605000, outstandingCommitment: 115000, forecastPeriod: '2026-05-31', status: 'Partially Received' },
      { id: 'com-2', commitmentId: 'PO-1002', vendor: 'Apex Permitting Advisory', wbsId: 'WBS-100', cbsId: 'CBS-04', currency: 'USD', originalCommitment: 90000, revisedCommitment: 90000, actualIncurred: 90000, outstandingCommitment: 0, forecastPeriod: '2026-02-28', status: 'Closed' },
      { id: 'com-3', commitmentId: 'PO-2001', vendor: 'Solstice Tier-1 Modules', wbsId: 'WBS-200', cbsId: 'CBS-01', currency: 'USD', originalCommitment: 2650000, revisedCommitment: 2740000, actualIncurred: 1780000, outstandingCommitment: 960000, forecastPeriod: '2026-05-31', status: 'Partially Received' },
      { id: 'com-4', commitmentId: 'PO-2002', vendor: 'Pacific Heavy Haulage', wbsId: 'WBS-200', cbsId: 'CBS-04', currency: 'USD', originalCommitment: 360000, revisedCommitment: 360000, actualIncurred: 200000, outstandingCommitment: 160000, forecastPeriod: '2026-05-31', status: 'Partially Received' },
      { id: 'com-5', commitmentId: 'PO-3001', vendor: 'VoltGrid Storage Systems', wbsId: 'WBS-300', cbsId: 'CBS-01', currency: 'USD', originalCommitment: 1480000, revisedCommitment: 1620000, actualIncurred: 800000, outstandingCommitment: 820000, forecastPeriod: '2026-05-31', status: 'Partially Received' },
      { id: 'com-6', commitmentId: 'PO-3002', vendor: 'Highline Substation Builders', wbsId: 'WBS-300', cbsId: 'CBS-02', currency: 'USD', originalCommitment: 420000, revisedCommitment: 450000, actualIncurred: 170000, outstandingCommitment: 280000, forecastPeriod: '2026-06-30', status: 'Partially Received' },
      { id: 'com-7', commitmentId: 'PO-4001', vendor: 'TerraForm Civil & Mechanical', wbsId: 'WBS-400', cbsId: 'CBS-02', currency: 'USD', originalCommitment: 1220000, revisedCommitment: 1220000, actualIncurred: 545000, outstandingCommitment: 675000, forecastPeriod: '2026-06-30', status: 'Partially Received' },
      { id: 'com-8', commitmentId: 'PO-5001', vendor: 'GridSync Testing & SCADA', wbsId: 'WBS-500', cbsId: 'CBS-04', currency: 'USD', originalCommitment: 290000, revisedCommitment: 290000, actualIncurred: 40000, outstandingCommitment: 250000, forecastPeriod: '2026-06-30', status: 'Open' },
    ],
    progress: [
      { id: 'prg-1', wbsId: 'WBS-100', progressMethod: 'Weighted Steps', plannedProgress: 0.8667, actualProgress: 0.90, progressWeight: null, statusDate: '2026-03-31' },
      { id: 'prg-2', wbsId: 'WBS-200', progressMethod: 'Milestones', plannedProgress: 0.625, actualProgress: 0.60, progressWeight: null, statusDate: '2026-03-31' },
      { id: 'prg-3', wbsId: 'WBS-300', progressMethod: 'Milestones', plannedProgress: 0.5857, actualProgress: 0.42, progressWeight: null, statusDate: '2026-03-31' },
      { id: 'prg-4', wbsId: 'WBS-400', progressMethod: 'Units Completed', plannedProgress: 0.4188, actualProgress: 0.45, progressWeight: null, statusDate: '2026-03-31' },
      { id: 'prg-5', wbsId: 'WBS-500', progressMethod: 'Weighted Steps', plannedProgress: 0.10, actualProgress: 0.115, progressWeight: null, statusDate: '2026-03-31' },
    ],
    schedule: [
      { id: 'sch-1', wbsId: 'WBS-100', baselineStart: '2026-01-05', baselineFinish: '2026-05-15', forecastStart: '2026-01-05', forecastFinish: '2026-05-08', plannedPeriod: '2026-05-31' },
      { id: 'sch-2', wbsId: 'WBS-200', baselineStart: '2026-01-12', baselineFinish: '2026-05-25', forecastStart: '2026-01-12', forecastFinish: '2026-05-28', plannedPeriod: '2026-05-31' },
      { id: 'sch-3', wbsId: 'WBS-300', baselineStart: '2026-01-15', baselineFinish: '2026-06-15', forecastStart: '2026-01-22', forecastFinish: '2026-07-06', plannedPeriod: '2026-06-30' },
      { id: 'sch-4', wbsId: 'WBS-400', baselineStart: '2026-01-20', baselineFinish: '2026-06-25', forecastStart: '2026-01-20', forecastFinish: '2026-06-25', plannedPeriod: '2026-06-30' },
      { id: 'sch-5', wbsId: 'WBS-500', baselineStart: '2026-03-01', baselineFinish: '2026-06-30', forecastStart: '2026-03-01', forecastFinish: '2026-07-10', plannedPeriod: '2026-06-30' },
    ],
    progressCbs: [
      { id: 'pcbs-1', wbsId: 'WBS-100', cbsId: 'CBS-03', actualProgress: 0.82 },
      { id: 'pcbs-2', wbsId: 'WBS-100', cbsId: 'CBS-04', actualProgress: 0.82 },
      { id: 'pcbs-3', wbsId: 'WBS-200', cbsId: 'CBS-01', actualProgress: 0.61 },
      { id: 'pcbs-4', wbsId: 'WBS-200', cbsId: 'CBS-04', actualProgress: 0.53 },
      { id: 'pcbs-5', wbsId: 'WBS-300', cbsId: 'CBS-01', actualProgress: 0.44 },
      { id: 'pcbs-6', wbsId: 'WBS-300', cbsId: 'CBS-02', actualProgress: 0.34 },
      { id: 'pcbs-7', wbsId: 'WBS-300', cbsId: 'CBS-03', actualProgress: 0.46 },
      { id: 'pcbs-8', wbsId: 'WBS-400', cbsId: 'CBS-02', actualProgress: 0.41 },
      { id: 'pcbs-9', wbsId: 'WBS-400', cbsId: 'CBS-03', actualProgress: 0.46 },
      { id: 'pcbs-10', wbsId: 'WBS-500', cbsId: 'CBS-03', actualProgress: 0.11 },
      { id: 'pcbs-11', wbsId: 'WBS-500', cbsId: 'CBS-04', actualProgress: 0.09 },
    ],
    cashflowAssumptions: [
      { id: 'cf-1', wbsId: 'WBS-200', cbsId: 'CBS-01', forecastPeriod: '2026-04-30', expectedPayment: 620000, expectedReceipt: 1500000, paymentBasis: 'Milestone 4 Shipment', sourceReference: 'MS-OWNER-04' },
      { id: 'cf-2', wbsId: 'WBS-300', cbsId: 'CBS-01', forecastPeriod: '2026-04-30', expectedPayment: 540000, expectedReceipt: 0, paymentBasis: 'BESS Factory Acceptance', sourceReference: 'PO-3001-FAT' },
      { id: 'cf-3', wbsId: 'WBS-400', cbsId: 'CBS-02', forecastPeriod: '2026-05-31', expectedPayment: 580000, expectedReceipt: 1800000, paymentBasis: 'Mechanical Completion', sourceReference: 'MS-OWNER-05' },
      { id: 'cf-4', wbsId: 'WBS-300', cbsId: 'CBS-02', forecastPeriod: '2026-05-31', expectedPayment: 390000, expectedReceipt: 0, paymentBasis: 'Substation Energization', sourceReference: 'PO-3002-M3' },
      { id: 'cf-5', wbsId: 'WBS-500', cbsId: 'CBS-04', forecastPeriod: '2026-06-30', expectedPayment: 510000, expectedReceipt: 2200000, paymentBasis: 'COD & Handover Retention', sourceReference: 'MS-OWNER-06' },
    ],
    variations: [
      { id: 'var-1', varId: 'VO-001', description: 'Additional MV Feeder Protection Relay Upgrade', wbsId: 'WBS-300', cbsId: 'CBS-01', amount: 320000, status: 'Pending' },
    ],
    risks: [
      { id: 'rsk-1', riskId: 'RSK-01', category: 'BESS Transformer Delivery Delay', probability: 0.35, costImpact: 240000 },
      { id: 'rsk-2', riskId: 'RSK-02', category: 'Soil Trenching Rock Excavation', probability: 0.25, costImpact: 180000 },
      { id: 'rsk-3', riskId: 'RSK-03', category: 'Port Congestion Demurrage', probability: 0.20, costImpact: 120000 },
    ],
    contingency: [
      { id: 'ctg-1', category: 'EPC Technical & Construction Contingency', original: 350000, used: 95000 },
      { id: 'ctg-2', category: 'Management Reserve', original: 200000, used: 0 },
    ],
    fx: [
      { id: 'fx-1', currency: 'EUR', baselineRate: 1.08, currentRate: 1.105, exposure: 420000 },
      { id: 'fx-2', currency: 'CNY', baselineRate: 0.138, currentRate: 0.139, exposure: 1100000 },
    ],
  };
}
