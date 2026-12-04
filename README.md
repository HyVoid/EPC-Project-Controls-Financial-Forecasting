
# EPC Project Controls & Financial Forecasting Toolkit

[![Apache License 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
![Platform](https://img.shields.io/badge/Platform-Browser%20%2B%20Excel-217346)
![Category](https://img.shields.io/badge/Tool-Project%20Controls%20%26%20Forecasting-2251FF)
![Status](https://img.shields.io/badge/Model-EVM%20%2B%20EAC%2FETC-success)

**Turn EPC project budgets, actual costs, physical progress, and procurement commitments into a reliable forecast of final project cost and profit — without manually rebuilding reports every month.**

> **Start with the free browser version. No signup. No installation.**
>
> Use the browser-based version for immediate access. For offline operation, permanent project records, audit trails, and repeated monthly reporting, the Excel version is available with a 30-day, no-questions-asked money-back guarantee.
>
> - 🌐 **[Open in Browser](https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/)** — Browser-based version
> - 📥 **[Get the Excel Version](https://theseusworkshop.com/l/luakp)** — Downloadable Excel toolkit
>
> *Publication note: Replace these two access links with the actual browser demo and Excel distribution URLs before release.*

---

## What It Helps You Track

EPC projects rarely lose financial control because of a lack of reports. They lose control because different reports describe different parts of the project without reconciling them.

This toolkit brings the essential financial and execution dimensions into one decision-support framework.

- **Budget vs. final cost:** Compare the approved budget against the latest Estimate at Completion (EAC), revealing expected overruns before project closeout.
- **Physical progress vs. expenditure:** Identify work packages where actual spending is accelerating faster than earned progress.
- **Actual costs vs. procurement commitments:** Distinguish costs already incurred from outstanding purchase orders and subcontract commitments.
- **WBS and CBS cost exposure:** Identify which work packages and cost categories are driving forecast overruns.
- **Cost and schedule performance:** Monitor CPI, SPI, cost variance, schedule variance, and remaining performance requirements.
- **Forecast profit and margin:** Understand how current execution performance changes the expected financial outcome of a fixed-price EPC contract.

## Quick Start Workflow

The toolkit follows a straightforward operating cycle: configure the project once, replace the cumulative data at each reporting period, and review the updated forecast.

### 1. Set Project Parameters

Enter the project ID, project name, contract value, reporting currency, reporting date, and approved baseline version.

Select the EAC forecasting method and configure the CPI/SPI warning thresholds. Confirm whether accrued costs should be included in the EVM actual-cost calculation.

These settings establish the reporting rules for the project.

### 2. Import Existing Project Data

Paste or load the latest cumulative exports into the designated input tables:

- Approved budget and time-phased baseline.
- Actual cost and accrual transactions.
- Open procurement and subcontract commitments.
- Physical progress and schedule information.

Existing ERP, accounting, procurement, and project scheduling exports can serve as source data.

The input structure separates editable data from calculated validation columns. Once the source fields are aligned, the reporting cycle does not require rebuilding formulas.

### 3. Review the Results

Open the Executive Dashboard to review:

- Project BAC, EAC, and ETC.
- CPI and SPI performance.
- Forecast profit and margin.
- Actual cost, open commitments, and uncommitted cost exposure.
- WBS/CBS cost breakdowns and performance exceptions.

All results update through the calculation chain. Invalid source data is identified before formal forecast figures are released.

### 4. Refresh Periodically

Repeat the cumulative data replacement process for each weekly or monthly reporting cycle.

The model uses the latest complete cumulative dataset rather than requiring users to manually append the same historical transactions repeatedly.

After validation, finalize the reporting status and export the dashboard as a static PDF management report.

**Set the project parameters. Replace the cumulative data. Review the forecast. Refresh when the next reporting period arrives.**

---

## Why I Built This

EPC project reporting often creates a misleading sense of financial control.

A project can appear to be within budget because its accounting expenditure remains below the approved budget. At the same time, physical progress may be behind schedule, outstanding procurement commitments may be substantial, and the remaining work may be considerably more expensive than originally planned.

The problem is that budget consumption, accounting expenditure, earned progress, and procurement commitments are frequently reviewed in separate reports.

Consider a fixed-price EPC project with a contract value of $10 million and an approved project budget of $8.5 million.

The accounting report shows $5 million in actual expenditure. Looking only at expenditure against budget, the project appears to have $3.5 million remaining.

But that number does not explain how much work has actually been completed, whether the remaining procurement obligations have been recognized, or whether current execution efficiency can be sustained.

Suppose the integrated performance model estimates a final project cost of $9 million.

The expected result is:

| Indicator | Value |
|---|---:|
| Contract Value | $10,000,000 |
| Approved Budget (BAC) | $8,500,000 |
| Forecast Final Cost (EAC) | $9,000,000 |
| Forecast Cost Overrun | $500,000 |
| Forecast Profit | $1,000,000 |
| Forecast Profit Margin | 10.0% |

The decision has changed. Instead of assuming that the remaining budget represents available financial capacity, management can recognize an expected $500,000 cost overrun and a corresponding reduction in project margin.

I designed this toolkit as a form of **productized project-control reasoning**.

It combines established project performance measurement, procurement exposure analysis, cost forecasting, and financial reconciliation into a reusable framework. The objective is not to generate more reports. It is to make the assumptions behind the final cost forecast visible, testable, and repeatable.

## Common EPC Project Control Problems This Solves

| Problem | Without This Tool | With This Tool |
|---|---|---|
| Expenditure mistaken for progress | A project appears healthy because actual expenditure remains below budget, even when physical progress is behind plan. | WBS-based Earned Value Management compares physical progress, planned value, and actual cost. |
| Procurement commitments overlooked | Open purchase orders and subcontract balances remain outside the financial forecast. | Eligible outstanding commitments are reconciled against the remaining cost forecast at WBS × CBS level. |
| Misleading project-wide performance | Individual work-package CPI values are averaged, producing an incorrect project-level performance indicator. | Project CPI and SPI are calculated from aggregated earned, actual, and planned values. |
| Remaining cost underestimated | A cost category with zero remaining budget is assumed to require no further expenditure, despite outstanding procurement obligations. | A commitment-aware allocation method preserves forecast ETC across cost categories. |
| Forecasts depend on one assumption | Management receives a single final-cost estimate without understanding how performance assumptions affect it. | Three EAC models provide alternative views of expected final cost. |
| Dirty data produces convincing reports | Duplicate transactions, unmapped costs, and invalid progress percentages remain unnoticed. | Eleven validation checks control whether formal forecast figures can be released. |

## Who This Is For

This toolkit is designed for:

- **Project Controls Engineers** responsible for integrating cost, schedule, progress, and procurement information.
- **EPC Project Managers and Project Directors** who need a consolidated view of project execution and final financial exposure.
- **Cost Engineers** responsible for budget reconciliation, earned value measurement, and Estimate at Completion reporting.
- **Commercial and Finance Teams** monitoring contract profitability, cost overruns, and remaining commitments.
- **Small and mid-sized EPC contractors** that need structured project financial forecasting without implementing a full enterprise project-controls platform.

It is particularly useful for fixed-price and lump-sum EPC projects where cost overruns directly affect contractor profitability.

It is not intended to replace ERP, procurement, accounting, or enterprise scheduling systems. It is a decision-support layer that consolidates their outputs.

No spreadsheet expertise is needed to begin. Open the free browser version and start exploring the reporting workflow immediately.

---

## About

I build lightweight operational tools and decision-support frameworks for situations where too many moving parts make it difficult to understand what is actually happening.

The central question behind each tool is simple:

**What information needs to be brought together to make the next decision confidently?**

The EPC Project Controls & Financial Forecasting Toolkit applies this approach to project execution and financial performance. Instead of treating budgets, progress, procurement, and profitability as isolated reporting topics, it connects them through a consistent analytical framework.

The goal is practical: fewer disconnected spreadsheets, more transparent assumptions, and better-informed project decisions.



## Technical Details

<details>
<summary>For technical reviewers, Excel practitioners, and project-controls collaborators</summary>

### Workbook Architecture

The toolkit is structured around a nine-sheet architecture with a strictly controlled, one-directional data flow.

The design separates project configuration, master data, cumulative source inputs, calculation engines, and management reporting.

This prevents circular dependencies and ensures that the Executive Dashboard never becomes an independent calculation layer.

#### 1. Nine-Sheet Workbook Structure

| Sheet | Name | Layer | Primary Responsibility |
|---|---|---|---|
| 01 | `01_CONTROL_PANEL` | Control | Project parameters, forecasting method, validation results, and global model status. |
| 02 | `02_PROJECT_STRUCTURE` | Master Data | WBS, CBS, and many-to-many mapping relationships. |
| 03 | `03_BUDGET_BASELINE` | Input | Approved budget and time-phased performance measurement baseline. |
| 04 | `04_ACTUAL_COST` | Input | Cumulative actual expenditure and accrual transactions. |
| 05 | `05_COMMITMENTS` | Input | Open purchase orders, subcontract commitments, and outstanding balances. |
| 06 | `06_PROGRESS_SCHEDULE` | Input | Physical progress measurement and baseline/forecast schedule dates. |
| 07 | `07_EVM_ENGINE` | Calculation | Native WBS EVM, WBS × CBS matrix, and CBS reconciliation. |
| 08 | `08_FORECAST_ENGINE` | Calculation | Three EAC models, ETC allocation, commitment coverage, and profit forecasting. |
| 09 | `09_EXECUTIVE_DASHBOARD` | Output | Management KPIs, performance charts, cost exposure, and exception reporting. |

#### 2. Data Flow

```text
                  CONTROL & MASTER DATA
             ┌────────────────────────────┐
             │ 01_CONTROL_PANEL           │
             │ 02_PROJECT_STRUCTURE       │
             └──────────────┬─────────────┘
                            │
                            ▼
                  CUMULATIVE INPUT LAYER
             ┌────────────────────────────┐
             │ 03_BUDGET_BASELINE         │
             │ 04_ACTUAL_COST             │
             │ 05_COMMITMENTS             │
             │ 06_PROGRESS_SCHEDULE       │
             └──────────────┬─────────────┘
                            │
                            ▼
                   VALIDATION GATE
             ┌────────────────────────────┐
             │ 11 Automated Checks        │
             │ PASS / WARNING / BLOCKED   │
             └──────────────┬─────────────┘
                            │
                            ▼
                     EVM ENGINE
             ┌────────────────────────────┐
             │ WBS Native EVM             │
             │ WBS × CBS Matrix           │
             │ CBS Reconciliation         │
             └──────────────┬─────────────┘
                            │
                            ▼
                   FORECAST ENGINE
             ┌────────────────────────────┐
             │ Three EAC Models           │
             │ WBS / CBS ETC Allocation   │
             │ Commitment Reconciliation │
             │ Profit Forecast            │
             └──────────────┬─────────────┘
                            │
                            ▼
                  EXECUTIVE DASHBOARD
             ┌────────────────────────────┐
             │ Project Performance        │
             │ Cost Forecast              │
             │ Profit & Margin            │
             │ Exception Monitoring       │
             └────────────────────────────┘
````

The calculation layer is read-only. Source inputs do not reference dashboard outputs, and the dashboard does not independently recalculate financial metrics.

A global validation gate determines whether calculated results can be formally presented.

#### **3. Table and Naming Conventions**

All structured datasets and calculation tables use native Excel Tables (`Ctrl + T`).

**Master data tables**

- `tbl_WBS`
- `tbl_CBS`
- `tbl_WBS_CBS_Map`

**Input tables**

- `tbl_Budget`
- `tbl_Actuals`
- `tbl_Commitments`
- `tbl_Progress`
- `tbl_Schedule`
- `tbl_Progress_CBS` (optional extension)

**Validation and calculation tables**

- `tbl_Validation`
- `tbl_EVM_WBS`
- `tbl_EVM_Matrix`
- `tbl_EVM_CBS`
- `tbl_Forecast_WBS`
- `tbl_Forecast_Matrix`
- `tbl_Forecast_CBS`

**Optional financial and risk extension tables**

- `tbl_Cashflow_Assumptions`
- `tbl_Variations`
- `tbl_Risks`
- `tbl_Contingency`
- `tbl_FX`

**Chart helper tables**

- `tbl_Chart_Scurve`
- `tbl_Chart_CBS_Stack`

Global parameters and reporting KPIs use named ranges with the `rng_` prefix. Cross-sheet formulas should reference named ranges instead of hardcoded cell coordinates.

#### **4. Formula Engineering Standards**

The calculation environment follows several non-negotiable rules:

- Avoid volatile functions such as `INDIRECT`, `OFFSET`, `TODAY()`, `NOW()`, and `CELL()`.
- Use `SUMIFS`, `COUNTIFS`, `INDEX`, and `MATCH` for structured aggregation and lookup.
- Use `IFERROR` and explicit boundary conditions to prevent division-by-zero and missing-key errors from reaching management reports.
- Use the reporting date parameter rather than the computer's current date.
- Separate user inputs, same-sheet calculations, cross-sheet references, and validation helpers through consistent formatting.
- Protect calculation tables and validation columns against accidental overwriting.

Recommended color conventions:

| Element                       | Formatting                                |
| ----------------------------- | ----------------------------------------- |
| User input                    | Blue font, light blue fill `#D9E1F2`      |
| Same-sheet formula            | Black font, white fill                    |
| Cross-sheet formula           | Green font, white fill                    |
| Main section headers          | Dark blue-gray `#1F4E78`, white bold font |
| Helper and validation columns | Light yellow `#FFF2CC`                    |
| PASS / OK                     | Green                                     |
| WARNING / REVIEW              | Yellow                                    |
| BLOCKED / ALERT               | Red                                       |

#### **5. Dynamic Calculation Table Synchronization**

The calculation tables must remain synchronized with their source master tables.

`tbl_EVM_WBS` and `tbl_Forecast_WBS` must contain one row per active WBS leaf node.

`tbl_EVM_Matrix` and `tbl_Forecast_Matrix` must contain one row per active WBS × CBS mapping combination.

For Excel 2019+ compatibility, the implementation uses sequence helper columns rather than relying on dynamic-array functions.

In `tbl_WBS`:

```
=IF([@[Is_Leaf_Node]]="Yes",
   COUNTIFS($F$5:F5,"Yes"),
   0)
```

In `tbl_WBS_CBS_Map`:

```
=IF([@[Active_Flag]]="Yes",
   COUNTIFS($X$5:X5,"Yes"),
   0)
```

The calculation tables retrieve their source keys through `INDEX/MATCH`.

The initial implementation provides approximately 150 WBS engine rows and 500 mapping engine rows. These are configurable capacity assumptions, not hard limits.

`CHK-11` blocks the model whenever the number of active source records exceeds the available calculation capacity.

This prevents silent truncation when new work packages or cost mappings are added.

### **Project Configuration & Data Model**

#### **Sheet 01 —&#x20;**`01_CONTROL_PANEL`

The Control Panel is the central configuration and governance interface.

It contains three functional areas.

**A. Global Project Parameters**

| Parameter           | Named Range               | Purpose                                                       |
| ------------------- | ------------------------- | ------------------------------------------------------------- |
| Project ID          | `rng_Project_ID`          | Unique project identifier.                                    |
| Project Name        | `rng_Project_Name`        | Full project name.                                            |
| Contract Type       | `rng_Contract_Type`       | `Fixed-price` / `Lump-sum EPC`.                               |
| Contract Value      | `rng_Contract_Value`      | Original contract amount.                                     |
| Project Currency    | `rng_Project_Currency`    | Reporting currency.                                           |
| Reporting Date      | `rng_Reporting_Date`      | Current reporting cutoff date.                                |
| Baseline Version    | `rng_Baseline_Version`    | Active approved baseline version.                             |
| EAC Method          | `rng_EAC_Method`          | `CPI`, `CPI*SPI`, or `Budget-based`.                          |
| CPI Threshold       | `rng_CPI_Threshold`       | Configurable cost performance warning threshold.              |
| SPI Threshold       | `rng_SPI_Threshold`       | Configurable schedule performance warning threshold.          |
| Include Accruals    | `rng_Include_Accruals`    | `Yes` / `No` switch for EVM actual cost.                      |
| CBS EV Mode         | `rng_CBS_EV_Mode`         | `Allocated (Default)` / `Independent CBS`.                    |
| Forecast Confidence | `rng_Forecast_Confidence` | `High`, `Medium`, `Low`, or `Under Review`.                   |
| Last Update Date    | `rng_Last_Update_Date`    | Date of the latest cumulative data replacement.               |
| Update Status       | `rng_Update_Status`       | `Draft`, `Data Imported`, `Ready for Review`, or `Finalized`. |

**B. Global Model Status**

The Control Panel aggregates validation results into a single model status.

| Named Range                | Logic                                                    |
| -------------------------- | -------------------------------------------------------- |
| `rng_Blocked_Count`        | Counts validation records with `BLOCKED` status.         |
| `rng_Warning_Count`        | Counts validation records with `WARNING` status.         |
| `rng_Validation_Status`    | Displays overall validation results.                     |
| `rng_EVM_Ready`            | Confirms whether minimum EVM conditions are satisfied.   |
| `rng_Model_Status`         | Determines `PASS`, `WARNING`, or `BLOCKED`.              |
| `rng_Effective_Confidence` | Adjusts forecast confidence according to model validity. |

Global model status:

```
=IF(rng_Blocked_Count>0,"BLOCKED",
   IF(rng_Warning_Count>0,"WARNING","PASS"))
```

Forecast confidence:

```
=IF(rng_Model_Status="BLOCKED",
   "INVALID (BLOCKED)",
   IF(rng_Model_Status="WARNING",
      "CAUTION - "&rng_Forecast_Confidence,
      rng_Forecast_Confidence))
```

**C. Eleven Mandatory Validation Checks**

The `tbl_Validation` table centralizes all pre-calculation and pre-publication checks.

| Check ID | Validation                                                    | Severity  |
| -------- | ------------------------------------------------------------- | --------- |
| CHK-01   | Project ID consistency across source datasets.                | BLOCKED   |
| CHK-02   | WBS ID existence in the master structure.                     | BLOCKED   |
| CHK-03   | CBS ID existence in the master structure.                     | BLOCKED   |
| CHK-04   | Duplicate transaction and budget record detection.            | BLOCKED   |
| CHK-05   | WBS/CBS budget reconciliation.                                | BLOCKED   |
| CHK-06   | Physical progress within the 0%–100% range.                   | BLOCKED   |
| CHK-07   | Reporting date and baseline date consistency.                 | WARNING\* |
| CHK-08   | Actual cost amount and currency completeness.                 | BLOCKED   |
| CHK-09   | Procurement balance, status, currency, and scope consistency. | WARNING   |
| CHK-10   | EVM calculation prerequisites and unbudgeted cost detection.  | BLOCKED   |
| CHK-11   | WBS/CBS mapping completeness and calculation capacity.        | BLOCKED   |

*CHK-07 can be configured as BLOCKED. A missing reporting date must always result in BLOCKED.*

Each check returns an error count and a corresponding status.

```
=IF([@[Error_Count]]>0,[@Severity],"PASS")
```

The overall model status follows a strict priority:

1. `BLOCKED` — Formal forecast outputs are invalid and must be suppressed.
2. `WARNING` — Outputs remain visible with explicit qualification.
3. `PASS` — All mandatory checks have passed.

#### **Sheet 02 —&#x20;**`02_PROJECT_STRUCTURE`

This sheet maintains the project's WBS, CBS, and allocation relationships.

Three master tables are positioned horizontally to prevent table expansion from overwriting neighboring datasets.

**A.&#x20;**`tbl_WBS`**&#x20;— Work Breakdown Structure**

| Field             | Type       | Description                                              |
| ----------------- | ---------- | -------------------------------------------------------- |
| `WBS_ID`          | Input      | Unique work package identifier.                          |
| `WBS_Parent`      | Input      | Parent WBS identifier.                                   |
| `WBS_Name`        | Input      | Work package description.                                |
| `WBS_Level`       | Input      | Hierarchy level.                                         |
| `Control_Account` | Input      | Control account reference.                               |
| `Is_Leaf_Node`    | Input      | `Yes` / `No`; identifies EVM aggregation nodes.          |
| `BAC`             | Formula    | Approved budget for the WBS leaf node.                   |
| `Map_Alloc_Sum`   | Formula    | Total active allocation percentage.                      |
| `Err_Alloc_Pct`   | Validation | Identifies allocation percentage errors.                 |
| `Leaf_Seq`        | Helper     | Sequential index for calculation engine synchronization. |

BAC calculation:

```
=IF([@[Is_Leaf_Node]]="Yes",
   SUMIFS(tbl_Budget[Planned_Value],
          tbl_Budget[WBS_ID],[@[WBS_ID]],
          tbl_Budget[Is_Active_BL],1),
   0)
```

Allocation percentage validation:

```
=IF(AND([@[Is_Leaf_Node]]="Yes",
        [@BAC]>0,
        ABS([@[Map_Alloc_Sum]]-1)>0.0001),
   1,0)
```

Only leaf nodes participate in EVM aggregation. Parent nodes are excluded to prevent double counting.

**B.&#x20;**`tbl_CBS`**&#x20;— Cost Breakdown Structure**

| Field         | Type  | Description                               |
| ------------- | ----- | ----------------------------------------- |
| `CBS_ID`      | Input | Unique cost category identifier.          |
| `CBS_Parent`  | Input | Parent cost category.                     |
| `CBS_Name`    | Input | Cost category description.                |
| `CBS_Level`   | Input | Cost hierarchy level.                     |
| `Active_Flag` | Input | Indicates whether the category is active. |

Typical cost categories include equipment, installation, labor, engineering, subcontracting, and other project costs.

**C.&#x20;**`tbl_WBS_CBS_Map`**&#x20;— Many-to-Many Allocation Mapping**

The mapping table establishes the analytical relationship between work packages and cost categories.

A single WBS can contain multiple CBS categories. A CBS category can also appear across multiple WBS work packages.

| Field               | Type       | Description                                    |
| ------------------- | ---------- | ---------------------------------------------- |
| `WBS_ID`            | Input      | Associated work package.                       |
| `CBS_ID`            | Input      | Associated cost category.                      |
| `Budget_Allocation` | Input      | Approved budget for the WBS × CBS combination. |
| `Allocation_Pct`    | Formula    | Relative allocation within the WBS.            |
| `Active_Flag`       | Input      | `Yes` / `No`.                                  |
| `Map_Key`           | Helper     | Combined WBS/CBS identifier.                   |
| `Err_Dup_Pair`      | Validation | Detects duplicate mapping pairs.               |
| `Err_Master_Link`   | Validation | Detects invalid master data references.        |
| `Active_Seq`        | Helper     | Sequential index for engine synchronization.   |

Combined mapping key:

```
=[@[WBS_ID]]&"|"&[@[CBS_ID]]
```

Allocation percentage:

```
=IF([@[Active_Flag]]="Yes",
   IFERROR(
      [@[Budget_Allocation]]/
      SUMIFS([Budget_Allocation],
             [WBS_ID],[@[WBS_ID]],
             [Active_Flag],"Yes"),
      0),
   0)
```

**Mandatory mathematical constraint:**

For every budgeted WBS leaf node:

```
SUM(Allocation_Pct) = 100%
```

Any deviation exceeding 0.01 percentage points blocks formal reporting.

#### **Sheet 03 —&#x20;**`03_BUDGET_BASELINE`

The budget baseline table is named `tbl_Budget`.

Its fundamental data grain is:

```
Project × WBS × CBS × Period × Baseline Version
```

| Field               | Type       | Description                                                   |
| ------------------- | ---------- | ------------------------------------------------------------- |
| `Project_ID`        | Input      | Project identifier.                                           |
| `WBS_ID`            | Input      | Work package identifier.                                      |
| `CBS_ID`            | Input      | Cost category identifier.                                     |
| `Baseline_Version`  | Input      | Approved baseline version.                                    |
| `Planned_Period`    | Input      | Monthly reporting period, represented by month-end date.      |
| `Budget_Amount`     | Input      | Period budget reference amount.                               |
| `Planned_Value`     | Input      | Time-phased budget value used for BAC/PV calculations.        |
| `Approved_Flag`     | Input      | `Yes` / `No`.                                                 |
| `Is_Active_BL`      | Formula    | Identifies records belonging to the active approved baseline. |
| `Is_PV_Eligible`    | Formula    | Identifies baseline values up to the reporting date.          |
| `Budget_Key`        | Helper     | Unique budget record key.                                     |
| `Err_Dup_Budget`    | Validation | Detects duplicate budget records.                             |
| `Err_WBS`           | Validation | Checks WBS master linkage.                                    |
| `Err_CBS`           | Validation | Checks CBS master linkage.                                    |
| `Err_Unmapped_Pair` | Validation | Checks WBS/CBS mapping completeness.                          |

Active baseline logic:

```
=IF(AND([@[Project_ID]]=rng_Project_ID,
        [@[Baseline_Version]]=rng_Baseline_Version,
        [@[Approved_Flag]]="Yes"),
   1,0)
```

PV eligibility:

```
=IF(AND([@[Is_Active_BL]]=1,
        [@[Planned_Period]]<=rng_Reporting_Date),
   1,0)
```

Budget record key:

```
=[@[Project_ID]]&"|"&
[@[WBS_ID]]&"|"&
[@[CBS_ID]]&"|"&
[@[Baseline_Version]]&"|"&
TEXT([@[Planned_Period]],"yyyymmdd")
```

**Important baseline rule**

`Planned_Value` represents the budget distributed into an individual reporting period.

The sum of all periods for a WBS × CBS combination must equal its approved `Budget_Allocation`.

Therefore:

```
BAC = SUM(All Active Baseline Planned Values)

PV = SUM(Active Baseline Planned Values
         where Planned_Period <= Reporting_Date)
```

The model must not repeat the full budget amount in every monthly record.

#### **Sheet 04 —&#x20;**`04_ACTUAL_COST`

The actual cost table is named `tbl_Actuals`.

It contains the cumulative transaction-level cost dataset and is fully replaced at each reporting cutoff.

| Field                | Type       | Description                                   |
| -------------------- | ---------- | --------------------------------------------- |
| `Transaction_ID`     | Input      | Unique ERP/accounting transaction identifier. |
| `WBS_ID`             | Input      | Associated work package.                      |
| `CBS_ID`             | Input      | Associated cost category.                     |
| `Transaction_Date`   | Input      | Transaction occurrence date.                  |
| `Posting_Period`     | Input      | Accounting posting period.                    |
| `Cost_Type`          | Input      | `Actual` or `Accrual`.                        |
| `Amount`             | Input      | Transaction amount.                           |
| `Currency`           | Input      | Transaction currency.                         |
| `Source_Reference`   | Input      | Voucher, invoice, or PO reference.            |
| `Map_Key`            | Helper     | Combined WBS/CBS key.                         |
| `EVM_AC_Amount`      | Formula    | Eligible actual cost amount for EVM.          |
| `Err_WBS`            | Validation | Invalid WBS reference.                        |
| `Err_CBS`            | Validation | Invalid CBS reference.                        |
| `Err_Dup_Txn`        | Validation | Duplicate transaction ID.                     |
| `Err_Unmapped_Pair`  | Validation | Missing WBS/CBS mapping.                      |
| `Row_Exception_Flag` | Status     | `EXCEPTION` or `OK`.                          |

EVM cost eligibility:

```
=IF(AND([@[Transaction_Date]]<=rng_Reporting_Date,
        OR([@[Cost_Type]]="Actual",
           AND([@[Cost_Type]]="Accrual",
               rng_Include_Accruals="Yes"))),
   [@Amount],0)
```

The reporting logic distinguishes:

- `Actual`: Posted expenditure recognized by the accounting system.
- `Accrual`: Valid period-end expenditure not yet posted, included only when enabled.

**Accrual double-counting protection**

The cumulative source export must contain all historical posted actual costs plus only the current reporting period's outstanding net accruals.

Previously accrued amounts that have subsequently been posted must be reversed or excluded from the accrual dataset.

The input sheet should provide a visible exception summary showing:

- Number of unmatched transactions.
- Total value of exception transactions.
- Duplicate transaction count.
- WBS/CBS mapping exceptions.

Users can filter `Row_Exception_Flag = EXCEPTION` to identify problematic records.

#### **Sheet 05 —&#x20;**`05_COMMITMENTS`

The procurement commitment table is named `tbl_Commitments`.

It captures the remaining financial obligations under purchase orders and subcontract agreements.

| Field                    | Type       | Description                                             |
| ------------------------ | ---------- | ------------------------------------------------------- |
| `Commitment_ID`          | Input      | PO or subcontract identifier.                           |
| `Vendor`                 | Input      | Supplier or subcontractor.                              |
| `WBS_ID`                 | Input      | Associated work package.                                |
| `CBS_ID`                 | Input      | Associated cost category.                               |
| `Currency`               | Input      | Commitment currency.                                    |
| `Original_Commitment`    | Input      | Original PO/contract amount.                            |
| `Revised_Commitment`     | Input      | Latest revised commitment value.                        |
| `Actual_Incurred`        | Input      | Cost already incurred or received.                      |
| `Outstanding_Commitment` | Input      | Outstanding balance exported from procurement system.   |
| `Forecast_Period`        | Input      | Expected fulfillment period.                            |
| `Status`                 | Input      | `Open`, `Partially Received`, `Closed`, or `Cancelled`. |
| `Map_Key`                | Helper     | Combined WBS/CBS identifier.                            |
| `Effective_Outstanding`  | Formula    | Effective outstanding commitment balance.               |
| `Err_WBS` / `Err_CBS`    | Validation | Master data checks.                                     |
| `Err_Curr_Mismatch`      | Validation | Currency consistency check.                             |
| `Err_Scope_Mismatch`     | Validation | WBS/CBS mapping check.                                  |
| `Eligible_Comm_Coverage` | Formula    | Eligible commitment amount for ETC coverage.            |
| `Warn_Balance_Status`    | Validation | Outstanding balance and commitment status warning.      |

Effective outstanding balance:

```
=IF(OR([@Status]="Closed",
       [@Status]="Cancelled"),
   0,
   IF(ISNUMBER([@[Outstanding_Commitment]]),
      MAX(0,[@[Outstanding_Commitment]]),
      MAX(0,[@[Revised_Commitment]]-[@[Actual_Incurred]])
   )
)
```

Only commitments with valid currency and WBS/CBS scope are eligible for automatic ETC coverage.

```
=IF(AND([@[Err_Curr_Mismatch]]=0,
        [@[Err_Scope_Mismatch]]=0),
   [@[Effective_Outstanding]],
   0)
```

The distinction between eligible and pending commitments is critical.

| Commitment Condition                  | Treatment                           |
| ------------------------------------- | ----------------------------------- |
| Valid currency and mapped scope       | Eligible for ETC coverage.          |
| Currency mismatch                     | Pending verification.               |
| Missing WBS/CBS mapping               | Pending verification.               |
| Closed or cancelled PO                | Zero effective outstanding balance. |
| Open commitment exceeding modeled ETC | Forecast review alert.              |

Unverified commitments must never automatically reduce the uncommitted ETC exposure.

They remain visible as pending verification items and trigger a warning.

#### **Sheet 06 —&#x20;**`06_PROGRESS_SCHEDULE`

This sheet contains two independent tables positioned horizontally.

**A.&#x20;**`tbl_Progress`**&#x20;— Physical Progress**

| Field              | Type            | Description                                           |
| ------------------ | --------------- | ----------------------------------------------------- |
| `WBS_ID`           | Input           | Leaf-node work package.                               |
| `Progress_Method`  | Input           | `Milestones`, `Units Completed`, or `Weighted Steps`. |
| `Planned_Progress` | Input           | Cumulative planned physical completion.               |
| `Actual_Progress`  | Input           | Actual physical completion.                           |
| `Progress_Weight`  | Input / Formula | Work package reporting weight.                        |
| `Status_Date`      | Input           | Physical progress measurement cutoff.                 |
| `Err_WBS`          | Validation      | Invalid WBS reference.                                |
| `Err_Dup_WBS`      | Validation      | Duplicate progress records.                           |
| `Warn_Weight_Diff` | Validation      | Monitors progress weighting inconsistencies.          |

Default progress weighting:

```
=IFERROR(
   SUMIFS(tbl_WBS[BAC],
          tbl_WBS[WBS_ID],[@[WBS_ID]])/
   SUM(tbl_WBS[BAC]),
   0)
```

Physical progress must be independently measured.

**Cost expenditure percentage must never be substituted for physical completion percentage.**

Both planned and actual progress must remain within 0%–100%.

**B.&#x20;**`tbl_Schedule`**&#x20;— Schedule Dates**

| Field                | Type       | Description                                 |
| -------------------- | ---------- | ------------------------------------------- |
| `WBS_ID`             | Input      | Work package identifier.                    |
| `Baseline_Start`     | Input      | Original planned start date.                |
| `Baseline_Finish`    | Input      | Original planned finish date.               |
| `Forecast_Start`     | Input      | Latest forecast start date.                 |
| `Forecast_Finish`    | Input      | Latest forecast finish date.                |
| `Planned_Period`     | Input      | Primary completion/reporting period.        |
| `Schedule_Slip_Days` | Formula    | Forecast completion delay in calendar days. |
| `Err_WBS`            | Validation | Invalid WBS reference.                      |

Schedule delay calculation:

```
=[@[Forecast_Finish]]-[@[Baseline_Finish]]
```

Positive values indicate forecast delays.

**Optional CBS Progress Extension**

Where reliable independent physical measurement is available for individual cost categories, an additional `tbl_Progress_CBS` table can be introduced:

```
WBS_ID | CBS_ID | Actual_Progress
```

This supports independent CBS earned-value measurement instead of deriving CBS progress from WBS-level performance.


---


### EVM & Financial Forecasting Engines

#### Sheet 07 — `07_EVM_ENGINE`

The EVM Engine contains three interconnected calculation layers.

1. Native WBS-level Earned Value Management.
2. WBS × CBS allocation and cost reconciliation.
3. CBS-level financial performance aggregation.

All calculations are formula-driven and protected against manual overwriting.

##### A. Layer 1 — `tbl_EVM_WBS`

The WBS engine automatically retrieves all active leaf nodes from `tbl_WBS`.

Each work package receives an independent performance calculation.

| Field | Calculation | Business Meaning |
|---|---|---|
| `WBS_ID` | `INDEX/MATCH` using `Leaf_Seq` | Active work package identifier. |
| `WBS_Name` | Master data lookup | Work package description. |
| `BAC` | Active baseline aggregation | Budget at Completion. |
| `PV` | Baseline aggregation through reporting date | Planned Value. |
| `Actual_Pct` | Physical progress aggregation | Actual physical completion. |
| `EV` | `BAC × Actual_Pct` | Earned Value. |
| `AC_Actual` | Actual transaction aggregation | Posted actual cost. |
| `AC_Accrual` | Eligible accrual aggregation | Included accrued cost. |
| `AC` | `AC_Actual + AC_Accrual` | Total EVM Actual Cost. |
| `CV` | `EV - AC` | Cost Variance. |
| `SV` | `EV - PV` | Schedule Variance. |
| `CPI` | `EV / AC` | Cost Performance Index. |
| `SPI` | `EV / PV` | Schedule Performance Index. |
| `TCPI_BAC` | Remaining required performance | To-Complete Performance Index. |
| `CPI_Alert` | CPI threshold comparison | Cost performance warning. |
| `SPI_Alert` | SPI threshold comparison | Schedule performance warning. |

Core calculations:

```excel
BAC = SUMIFS(tbl_Budget[Planned_Value],
             tbl_Budget[WBS_ID],[@[WBS_ID]],
             tbl_Budget[Is_Active_BL],1)
````

```
PV = SUMIFS(tbl_Budget[Planned_Value],
            tbl_Budget[WBS_ID],[@[WBS_ID]],
            tbl_Budget[Is_PV_Eligible],1)
```

```
EV = [@BAC]*[@[Actual_Pct]]
```

```
AC = [@[AC_Actual]]+[@[AC_Accrual]]
```

```
CV = [@EV]-[@AC]
```

```
SV = [@EV]-[@PV]
```

CPI:

```
=IF([@AC]=0,
    IF([@EV]>0,9.99,1),
    [@EV]/[@AC])
```

SPI:

```
=IF([@PV]=0,
    IF([@EV]>0,9.99,1),
    [@EV]/[@PV])
```

TCPI against the original budget:

```
=IF(([@BAC]-[@AC])<=0,
    "N/A",
    ([@BAC]-[@EV])/([@BAC]-[@AC]))
```

The `9.99` value is a capped display convention for cases where earned value exists without recorded actual cost, or where planned value is zero while earned value exists. It is not a mathematically valid infinite performance index and should be interpreted alongside the underlying values.

The engine also distinguishes work packages that have not started from those that have started but are performing below the configured thresholds.

#### **B. Project-Level EVM Aggregation**

Project-level performance must be calculated from aggregate monetary values.

It must never be calculated as the arithmetic average of individual WBS CPI or SPI values.

```
Project BAC = SUM(tbl_EVM_WBS[BAC])

Project PV = SUM(tbl_EVM_WBS[PV])

Project EV = SUM(tbl_EVM_WBS[EV])

Project AC = SUM(tbl_EVM_WBS[AC])
```

Project CPI:

```
=IFERROR(rng_Proj_EV/rng_Proj_AC,0)
```

Project SPI:

```
=IFERROR(rng_Proj_EV/rng_Proj_PV,0)
```

This ensures that large work packages contribute proportionally to project-level performance.

#### **C. Layer 2 —&#x20;**`tbl_EVM_Matrix`

The second layer creates a complete analytical view of each active WBS × CBS combination.

| Field                 | Calculation                                 | Purpose                                       |
| --------------------- | ------------------------------------------- | --------------------------------------------- |
| `WBS_ID` / `CBS_ID`   | Active mapping lookup                       | Combined analytical key.                      |
| `BAC`                 | Budget aggregation by WBS and CBS           | Approved cost baseline.                       |
| `PV`                  | Time-phased budget aggregation              | Planned value by cost category.               |
| `Allocation_Pct`      | Mapping table lookup                        | Approved budget allocation percentage.        |
| `EV_Derived`          | WBS EV × allocation percentage              | Default CBS earned value.                     |
| `EV_Basis_Tag`        | Mode identification                         | Discloses earned-value methodology.           |
| `AC`                  | Actual cost aggregation                     | Actual expenditure by cost category.          |
| `Eligible_Open_Comm`  | Valid commitment aggregation                | Verified outstanding procurement obligations. |
| `Pending_Verify_Comm` | Total outstanding less eligible commitments | Unverified procurement exposure.              |
| `CV_Derived`          | `EV_Derived - AC`                           | CBS-level cost variance.                      |

Default CBS earned value:

```
=IF(rng_CBS_EV_Mode="Allocated (Default)",
   SUMIFS(tbl_EVM_WBS[EV],
          tbl_EVM_WBS[WBS_ID],[@[WBS_ID]])
   *[@[Allocation_Pct]],
   [@BAC]*
   SUMIFS(tbl_Progress_CBS[Actual_Progress],
          tbl_Progress_CBS[WBS_ID],[@[WBS_ID]],
          tbl_Progress_CBS[CBS_ID],[@[CBS_ID]]))
```

Two measurement modes are supported:

- **Allocated (Default):** WBS earned value is distributed according to the approved WBS/CBS budget allocation.
- **Independent CBS:** Earned value is calculated using independently measured CBS physical progress.

The second mode requires the optional CBS progress dataset to be implemented and populated. It must not be enabled with missing or incomplete measurements.

The earned-value basis must be disclosed in reports.

#### **D. Layer 3 —&#x20;**`tbl_EVM_CBS`

This table aggregates the WBS × CBS matrix by cost category.

It provides:

- CBS BAC.
- CBS PV.
- CBS EV.
- CBS AC.
- Eligible open commitments.
- Derived cost variance.
- CBS CPI.

CBS CPI:

```
=IFERROR([@[EV_Derived]]/[@AC],1)
```

A three-layer reconciliation bar compares WBS, matrix, and CBS totals.

```
Diff_BAC =
ABS(WBS BAC - Matrix BAC)
+
ABS(WBS BAC - CBS BAC)
```

```
Diff_AC =
ABS(WBS AC - Matrix AC)
+
ABS(WBS AC - CBS AC)
```

```
Diff_EV =
ABS(WBS EV - Matrix Derived EV)
```

These reconciliation results feed `CHK-05`.

The purpose is to ensure that changing analytical dimensions does not change the underlying project financial totals.

#### **Sheet 08 —&#x20;**`08_FORECAST_ENGINE`

The Forecast Engine converts current performance and remaining obligations into an estimate of final project cost.

It contains four main functional areas:

1. Three-model EAC calculation.
2. Commitment-aware ETC allocation.
3. Project profit and margin forecasting.
4. Optional cash flow, risk, variation, and foreign exchange extensions.

#### **A. Stage A —&#x20;**`tbl_Forecast_WBS`

Three forecasting models run simultaneously.

The selected method is controlled through `rng_EAC_Method`.

| Model        | Formula                               | Assumption                                                       |
| ------------ | ------------------------------------- | ---------------------------------------------------------------- |
| Budget-based | `AC + MAX(0, BAC - EV)`               | Remaining work is completed at the original budgeted efficiency. |
| CPI          | `AC + MAX(0, BAC - EV) / CPI`         | Current cost efficiency continues.                               |
| CPI × SPI    | `AC + MAX(0, BAC - EV) / (CPI × SPI)` | Both cost and schedule performance affect remaining cost.        |

**1. Budget-based EAC**

```
=[@AC]+MAX(0,[@BAC]-[@EV])
```

This is the reference case where remaining work is assumed to be completed according to the original budget.

**2. CPI-based EAC**

```
=IF([@EV]=0,
    MAX([@BAC],[@AC]),
    IF([@CPI]<=0,
       [@[EAC_Budget]],
       [@AC]+MAX(0,[@BAC]-[@EV])/[@CPI]))
```

This model assumes that historical cost efficiency is representative of future execution.

**3. CPI × SPI EAC**

```
=IF(OR([@EV]=0,[@CPI]*[@SPI]<=0),
    [@[EAC_CPI]],
    [@AC]+MAX(0,[@BAC]-[@EV])/([@CPI]*[@SPI]))
```

This model introduces schedule performance into the remaining-cost estimate.

**Selected EAC**

```
=IF(rng_EAC_Method="CPI",
    [@[EAC_CPI]],
    IF(rng_EAC_Method="CPI*SPI",
       [@[EAC_CPI_SPI]],
       [@[EAC_Budget]]))
```

**Remaining Cost Forecast**

```
=MAX(0,[@[EAC_Selected]]-[@AC])
```

**Cost Variance at Completion**

```
=[@BAC]-[@[EAC_Selected]]
```

Interpretation:

- Positive VAC: Expected cost savings.
- Negative VAC: Expected budget overrun.
- Zero VAC: Expected completion at budget.

The engine also retrieves eligible open commitments at WBS level.

Commitment coverage warning:

```
=IF([@[Eligible_Open_Comm]]>
    [@[ETC_WBS]]+0.01,
    "REVIEW: Open Comm > ETC",
    "OK")
```

This warning identifies work packages where verified outstanding procurement obligations exceed the remaining cost forecast.

It does not silently rewrite the selected EAC model.

#### **B. Stage B —&#x20;**`tbl_Forecast_Matrix`

The forecast matrix allocates WBS-level ETC into individual WBS × CBS combinations.

This is a critical part of the model.

A simple remaining-budget allocation is insufficient when a cost category has already exceeded its budget but still has outstanding procurement obligations.

The model therefore uses a **Commitment-Aware Effective Remaining Base Allocation Method**.

**Step 1 — Calculate Remaining Budget**

```
Rem_Budget = MAX(0,BAC-AC)
```

**Step 2 — Introduce Eligible Open Commitments**

```
Alloc_Base = MAX(Rem_Budget,Eligible_Open_Comm)
```

This ensures that a CBS with zero remaining budget but a valid outstanding purchase order still receives an appropriate share of the forecast ETC.

**Step 3 — Calculate WBS Allocation Base**

```
WBS_Base_Sum =
SUMIFS(tbl_Forecast_Matrix[Alloc_Base],
       tbl_Forecast_Matrix[WBS_ID],
       [@[WBS_ID]])
```

**Step 4 — Allocate WBS ETC**

```
=IF([@[WBS_Base_Sum]]>0,
    [@[WBS_ETC_Total]]*
    ([@[Alloc_Base]]/[@[WBS_Base_Sum]]),
    [@[WBS_ETC_Total]]*
    INDEX(tbl_WBS_CBS_Map[Allocation_Pct],
          MATCH([@[WBS_ID]]&"|"&[@[CBS_ID]],
                tbl_WBS_CBS_Map[Map_Key],0)))
```

The fallback allocation uses the original approved budget allocation percentage when all CBS allocation bases are zero.

This protects the mathematical completeness of the forecast.

**Step 5 — Calculate CBS EAC**

```
EAC_Matrix = AC + ETC_Allocated
```

**Step 6 — Calculate Uncommitted ETC**

```
Uncommitted_ETC =
MAX(0,ETC_Allocated-Eligible_Open_Comm)
```

This represents the remaining forecast exposure that has not yet been covered by verified procurement commitments.

**Step 7 — Commitment Status**

```
=IF([@[Pending_Verify_Comm]]>0.01,
    "PENDING VERIFY (Scope/FX)",
    IF([@[Eligible_Open_Comm]]>
       [@[ETC_Allocated]]+0.01,
       "FLAG: Comm > ETC",
       "OK"))
```

**Mandatory reconciliation constraint**

For every WBS:

```
SUM(ETC_Allocated by CBS) = ETC_WBS
```

At project level:

```
SUM(EAC_WBS)
=
SUM(EAC_Matrix)
=
SUM(EAC_CBS)
```

The resulting `tbl_Forecast_CBS` aggregates:

- BAC.
- AC.
- Eligible Open Commitment.
- Uncommitted ETC.
- Allocated ETC.
- EAC.
- VAC.

**Important accounting distinction**

Actual cost, accruals, commitments, and ETC are not four independent amounts to be added together.

The model uses EAC as the final-cost estimate and ETC as its remaining-cost component.

Open commitments are used to identify how much of the forecast remaining cost is already covered by procurement obligations.

They are not added again on top of EAC.

#### **C. Project Profit Forecast**

The Profit Forecast Block provides a consolidated financial outcome.

| Metric                  | Named Range           | Calculation                                       |
| ----------------------- | --------------------- | ------------------------------------------------- |
| Original Contract Value | `rng_Contract_Value`  | Control Panel input.                              |
| Approved Variations     | `rng_Approved_Var`    | Sum of approved variation amounts.                |
| Forecast Revenue        | `rng_Forecast_Rev`    | Contract value + approved variations.             |
| Project EAC             | `rng_Project_EAC`     | Sum of selected WBS EAC.                          |
| Project ETC             | `rng_Project_ETC`     | Sum of WBS remaining cost forecasts.              |
| Project Cost Variance   | `rng_Project_VAC`     | Project BAC − Project EAC.                        |
| Forecast Profit         | `rng_Forecast_Profit` | Forecast revenue − Project EAC.                   |
| Forecast Margin         | `rng_Forecast_Margin` | Forecast profit / forecast revenue.               |
| Pending Variations      | `rng_Pending_Var`     | Pending variations, excluded from formal revenue. |

Approved variations:

```
=SUMIFS(tbl_Variations[Amount],
        tbl_Variations[Status],"Approved")
```

Forecast revenue:

```
=rng_Contract_Value+rng_Approved_Var
```

Project EAC:

```
=SUM(tbl_Forecast_WBS[EAC_Selected])
```

Project ETC:

```
=SUM(tbl_Forecast_WBS[ETC_WBS])
```

Project VAC:

```
=rng_Proj_BAC-rng_Project_EAC
```

Forecast profit:

```
=rng_Forecast_Rev-rng_Project_EAC
```

Forecast margin:

```
=IFERROR(rng_Forecast_Profit/rng_Forecast_Rev,0)
```

Pending variations are treated as potential commercial opportunities or exposures.

They are not recognized as approved forecast revenue.

#### **D. Optional Phase 1 Extensions**

The following modules are designed as extensions without changing the core EVM and EAC calculation chain.

**1. Cash Flow Forecasting**

Input table: `tbl_Cashflow_Assumptions`

```
WBS_ID
CBS_ID
Forecast_Period
Expected_Payment
Expected_Receipt
Payment_Basis
Source_Reference
```

Monthly cash flow calculations:

```
Net Cash Flow(t)
=
Inflows(t) - Outflows(t)
```

```
Cumulative Cash Flow(t)
=
Cumulative Cash Flow(t-1)
+
Net Cash Flow(t)
```

A mandatory availability gate prevents the system from presenting invented cash flow forecasts.

```
=IF(COUNTA(tbl_Cashflow_Assumptions[Forecast_Period])=0,
    "NO PAYMENT PLAN PROVIDED",
    "ACTIVE")
```

When no payment schedule is provided, the dashboard must explicitly display:

`NO PAYMENT PLAN PROVIDED`

EAC is a cost forecast, not a payment schedule. It must never be used as a substitute for actual expected payment timing.

**2. Variation Management**

Table: `tbl_Variations`

```
Var_ID
Description
WBS_ID
CBS_ID
Amount
Status
```

Supported statuses:

- Approved
- Pending
- Rejected

Only approved variations are included in formal forecast revenue.

**3. Risk Register**

Table: `tbl_Risks`

```
Risk_ID
Category
Probability
Cost_Impact
EMV
```

Expected Monetary Value:

```
=Probability*Cost_Impact
```

**4. Contingency Tracking**

Table: `tbl_Contingency`

```
Category
Original
Used
Remaining
```

```
=Original-Used
```

**5. Foreign Exchange Exposure**

Table: `tbl_FX`

```
Currency
Baseline_Rate
Current_Rate
Exposure
FX_Impact
```

```
=(Current_Rate-Baseline_Rate)*Exposure
```

Foreign exchange exposure must be separately identified. Unconverted foreign-currency commitments must not enter the eligible commitment coverage calculation.

#### **E. Chart Helper Tables**

Two dedicated helper tables support dashboard visualization.

`tbl_Chart_Scurve`

Fields:

```
Period
Cum_PV
Cum_AC
Current_EV_Point
Final_EAC_Point
```

The table provides:

- Full time-phased cumulative PV.
- Cumulative AC reconstructed from transaction dates.
- Current reporting-period EV marker.
- Final-period EAC marker.

For cumulative AC, transactions are accumulated using `Transaction_Date` up to the relevant period.

Periods after the reporting cutoff return `NA()` where necessary to prevent the historical actual-cost line from extending into future periods.

`tbl_Chart_CBS_Stack`

Fields:

```
CBS_Name
AC
Eligible_Open_Comm
Uncommitted_ETC
BAC
```

This table supports a stacked cost exposure chart with a BAC reference line.

#### **Sheet 09 —&#x20;**`09_EXECUTIVE_DASHBOARD`

The Executive Dashboard is the final management reporting interface.

It uses a 16:9 single-page layout.

All formal financial KPI cards are tied to the global model validity gate.

**A. Forecast Output Protection**

Example EAC display:

```
=IF(rng_Model_Status="BLOCKED",
    "BLOCKED — Check 01_CONTROL_PANEL",
    rng_Project_EAC)
```

Example margin display:

```
=IF(rng_Model_Status="BLOCKED",
    "BLOCKED",
    TEXT(rng_Forecast_Margin,"0.0%"))
```

Dashboard behavior:

| Status  | Display Behavior                                               |
| ------- | -------------------------------------------------------------- |
| PASS    | Display all validated forecast outputs.                        |
| WARNING | Display results with a visible warning banner.                 |
| BLOCKED | Suppress formal EAC, ETC, forecast profit, and margin figures. |

This is a governance feature, not merely conditional formatting.

A visually complete dashboard must never be mistaken for a valid forecast when its source data has failed mandatory checks.

**B. Dashboard Layout**

| Dashboard Area         | Content                                                                                                              |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Top governance banner  | Project name, contract type, reporting date, EAC method, EV basis, model status, and forecast confidence.            |
| KPI row                | Contract value, forecast revenue, BAC vs EAC, cost exposure, CPI/SPI, forecast profit/margin, and physical progress. |
| Performance charts     | CBS cost composition and WBS CPI/SPI performance.                                                                    |
| Forecast curves        | Planned PV, historical cumulative AC, current EV, and final EAC.                                                     |
| Interactive drill-down | WBS × CBS PivotTable with WBS and CBS slicers.                                                                       |
| Exception management   | Low-performing work packages, commitment exceptions, and validation failures.                                        |

**C. Core KPI Cards**

The dashboard includes:

1. Contract & Forecast Revenue.
2. BAC vs. EAC, including VAC.
3. Cost Breakdown: AC / Open Commitment / Uncommitted ETC.
4. Project CPI & SPI.
5. Forecast Profit & Margin.
6. Overall Physical Progress.

Overall physical progress:

```
Actual Physical Progress = Project EV / Project BAC

Planned Physical Progress = Project PV / Project BAC
```

**D. Core Visualizations**

**1. CBS Cost Composition & Forecast**

A stacked column chart showing:

- Actual Cost.
- Eligible Open Commitment.
- Uncommitted ETC.
- BAC reference line.

This highlights cost categories where forecast expenditure is approaching or exceeding the approved budget.

**2. WBS CPI vs. SPI Performance Matrix**

A bubble chart:

- X-axis: SPI.
- Y-axis: CPI.
- Bubble size: BAC.
- Vertical warning line: configured SPI threshold.
- Horizontal warning line: configured CPI threshold.

The chart highlights large-budget work packages with weak cost and schedule performance.

**3. Project S-Curve**

A time-series comparison of:

- Cumulative PV.
- Cumulative AC.
- Current EV.
- Final EAC.

**4. WBS × CBS Drill-Down**

A PivotTable connected to:

- WBS slicer.
- CBS slicer.

Available fields:

```
BAC
AC
Open Commitment
Uncommitted ETC
EAC
VAC
```

**5. Exception Management Panel**

The dashboard identifies:

- WBS records with CPI below threshold.
- WBS records with SPI below threshold.
- Open commitments exceeding modeled ETC.
- Pending commitment scope or currency verification.
- All BLOCKED and WARNING validation items.

### **Three Traps That Catch Even Experienced EPC Project Controls Engineers**

The following scenarios demonstrate why disconnected financial and execution reports can produce incorrect management decisions.

#### **Trap 1 — Treating Budget Consumption as Project Performance**

**1. The decision**

Management decides that a project remains financially healthy because actual expenditure is still below the approved budget.

**2. The unnoticed flaw**

Actual expenditure does not measure completed work.

A project may have spent heavily on equipment procurement, mobilization, or subcontract advances without achieving equivalent physical progress.

**3. How the recommendation changes**

Consider:

| Metric | Value      |
| ------ | ---------- |
| BAC    | $1,000,000 |
| PV     | $600,000   |
| EV     | $400,000   |
| AC     | $500,000   |

The accounting view suggests that only 50% of the budget has been consumed.

However:

```
CPI = 400,000 / 500,000 = 0.80

SPI = 400,000 / 600,000 = 0.67
```

**4. Why the reasoning is incorrect**

The project has incurred $500,000 but earned only $400,000 of budgeted work.

It is both cost-inefficient and behind schedule.

**5. Corrected approach**

Use physical progress to calculate EV, accounting records to calculate AC, and the time-phased baseline to calculate PV.

**6. Corrected decision outcome**

The project requires cost and schedule intervention rather than being classified as healthy based on expenditure alone.

**7. Formula reference**

#### **Trap 2 — Averaging WBS Performance to Calculate Project CPI**

**1. The decision**

Management uses the arithmetic average of work-package CPI values to evaluate overall project cost efficiency.

**2. The unnoticed flaw**

Individual work packages have different financial weights.

A small work package must not influence project performance as much as a major equipment or installation package.

**3. How the recommendation changes**

Consider two work packages:

| Work Package | EV       | AC         | CPI  |
| ------------ | -------- | ---------- | ---- |
| WBS A        | $900,000 | $1,000,000 | 0.90 |
| WBS B        | $10,000  | $5,000     | 2.00 |

Incorrect arithmetic average:

```
(0.90 + 2.00) / 2 = 1.45
```

Correct project CPI:

```
Total EV = $910,000

Total AC = $1,005,000

Project CPI = 910,000 / 1,005,000

Project CPI ≈ 0.905
```

**4. Why the reasoning is incorrect**

The arithmetic average gives the small work package the same weight as the major work package.

It materially overstates project performance.

**5. Corrected approach**

Aggregate earned value and actual cost first, then calculate the project index.

**6. Corrected decision outcome**

The project is performing below cost efficiency expectations, despite one small work package reporting exceptionally high CPI.

**7. Formula reference**

#### **Trap 3 — Assuming Zero Remaining Budget Means Zero Remaining Cost**

**1. The decision**

Management assumes that a CBS category with no remaining budget does not require further financial provision.

**2. The unnoticed flaw**

The cost category may already be over budget while still carrying outstanding procurement commitments.

A forecast based only on remaining budget would assign zero allocation to that category.

**3. How the recommendation changes**

Consider a WBS with two CBS categories:

| Metric                   | CBS A    | CBS B    |
| ------------------------ | -------- | -------- |
| BAC                      | $100,000 | $100,000 |
| AC                       | $120,000 | $60,000  |
| Eligible Open Commitment | $50,000  | $20,000  |
| Remaining Budget         | $0       | $40,000  |

Assume the selected WBS forecast produces:

```
ETC_WBS = $100,000
```

A simple remaining-budget allocation would allocate all ETC to CBS B.

That would leave CBS A with zero forecast ETC despite its $50,000 outstanding commitment.

**4. Why the reasoning is incorrect**

Remaining budget measures unused baseline capacity, not the existence of future financial obligations.

**5. Corrected approach**

Use the greater of remaining budget and eligible open commitments as the allocation base.

```
CBS A: MAX(0,50,000) = 50,000

CBS B: MAX(40,000,20,000) = 40,000
```

Total allocation base:

```
50,000 + 40,000 = 90,000
```

Allocated ETC:

```
CBS A = 100,000 × 50,000 / 90,000
      = 55,555.56

CBS B = 100,000 × 40,000 / 90,000
      = 44,444.44
```

**6. Corrected decision outcome**

CBS A receives a forecast ETC allocation that recognizes its procurement obligation.

The total remains mathematically consistent:

```
55,555.56 + 44,444.44 = 100,000
```

**7. Formula reference**

### **Example Scenario — Solar + Battery Storage EPC Project**

The following example illustrates how the calculation chain converts project execution data into a financial forecast.

Assume a fixed-price solar and battery storage EPC contract.

#### **1. Project Inputs**

| Parameter                | Value         |
| ------------------------ | ------------- |
| Contract Value           | $10,000,000   |
| Approved BAC             | $8,500,000    |
| Reporting Date           | June 30, 2026 |
| Current Reporting Period | June 2026     |
| EAC Method               | CPI           |
| Accrual Inclusion        | Yes           |

Assume the active project baseline contains six months of time-phased planned value.

#### **2. Performance Data**

At the project level:

| Metric             | Value      |
| ------------------ | ---------- |
| BAC                | $8,500,000 |
| PV                 | $5,000,000 |
| EV                 | $4,500,000 |
| Posted Actual Cost | $4,400,000 |
| Eligible Accrual   | $100,000   |
| Total AC           | $4,500,000 |

The resulting performance indices are:

```
CPI = 4,500,000 / 4,500,000 = 1.00

SPI = 4,500,000 / 5,000,000 = 0.90
```

The project is performing at budgeted cost efficiency but is behind the planned schedule.

#### **3. Three Forecast Scenarios**

Budget-based:

```
EAC = 4,500,000 + (8,500,000 - 4,500,000)

EAC = $8,500,000
```

CPI-based:

```
EAC = 4,500,000 + 4,000,000 / 1.00

EAC = $8,500,000
```

CPI × SPI:

```
EAC = 4,500,000 + 4,000,000 / (1.00 × 0.90)

EAC ≈ $8,944,444
```

The three models provide different perspectives.

The budget and CPI scenarios assume that remaining work can be completed without deterioration in cost efficiency.

The CPI × SPI scenario introduces schedule performance into the remaining-cost assumption.

These are alternative forecasting models, not independent costs to be added together.

#### **4. Procurement Commitment Review**

Assume the latest procurement export contains:

| Commitment Category      | Outstanding Balance |
| ------------------------ | ------------------- |
| Valid mapped commitments | $2,500,000          |
| Currency mismatch        | $150,000            |
| Unmapped WBS/CBS scope   | $100,000            |
| Total Outstanding        | $2,750,000          |

Only $2,500,000 is eligible for automatic ETC coverage.

The remaining $250,000 must be reviewed before it can be treated as verified commitment coverage.

Under the CPI × SPI scenario:

```
EAC ≈ $8,944,444

ETC ≈ $4,444,444

Eligible Open Commitment = $2,500,000

Uncommitted ETC ≈ $1,944,444
```

The uncommitted ETC is the portion of modeled remaining cost not yet covered by eligible procurement obligations.

It is not an additional amount on top of EAC.

#### **5. Financial Outcome**

Using the CPI × SPI scenario and assuming no approved contract variations:

| Metric           | Forecast    |
| ---------------- | ----------- |
| Contract Revenue | $10,000,000 |
| Project EAC      | $8,944,444  |
| Forecast Profit  | $1,055,556  |
| Forecast Margin  | 10.56%      |

#### **6. Management Interpretation**

The project has achieved only 90% of planned earned value relative to its reporting-date baseline, even though its cost performance index remains at 1.00.

The combined cost and schedule forecast indicates that final cost may exceed the original budget.

The procurement review also identifies $250,000 of outstanding commitments requiring currency or scope verification.

Management can therefore distinguish three separate issues:

1. Schedule recovery is required.
2. The forecast remaining cost must be monitored against the CPI × SPI scenario.
3. Unverified procurement exposure must be resolved before relying on the full commitment coverage report.

The result is a more complete management decision than simply comparing posted expenditure against the approved budget.

### **Formula Reference**

This section provides the principal calculation logic used throughout the workbook.

#### **1. Project Configuration & Validation**

#### **2. Earned Value Management**

#### **3. EAC / ETC Forecasting**

#### **4. Procurement & Commitment Reconciliation**

#### **5. Project Financial Performance**

#### **6. Dashboard & Reconciliation**

### **Validation Rules**

All mandatory checks are maintained in `tbl_Validation`.

The following table defines the required control behavior.

| Check  | Validation Rule                                                                                                     | Error Behavior    |
| ------ | ------------------------------------------------------------------------------------------------------------------- | ----------------- |
| CHK-01 | Every source project ID must match `rng_Project_ID`.                                                                | BLOCKED           |
| CHK-02 | Every referenced WBS ID must exist in `tbl_WBS`.                                                                    | BLOCKED           |
| CHK-03 | Every referenced CBS ID must exist in `tbl_CBS`.                                                                    | BLOCKED           |
| CHK-04 | Transaction IDs and active baseline budget keys must be unique; duplicate progress records must also be identified. | BLOCKED           |
| CHK-05 | WBS, WBS × CBS, and CBS budget totals must reconcile.                                                               | BLOCKED           |
| CHK-06 | Planned and actual physical progress must remain between 0% and 100%.                                               | BLOCKED           |
| CHK-07 | Reporting date must be populated and consistent with baseline schedule dates.                                       | WARNING / BLOCKED |
| CHK-08 | Actual transaction amounts must be populated and currencies must match the project reporting currency.              | BLOCKED           |
| CHK-09 | Procurement balances, statuses, currencies, and mapping scope must be consistent.                                   | WARNING           |
| CHK-10 | EVM requires a positive project BAC and must identify actual costs recorded against zero-budget WBS nodes.          | BLOCKED           |
| CHK-11 | Active WBS/CBS mappings must be complete, unique, valid, and within engine capacity.                                | BLOCKED           |

**Additional boundary controls**

1. An actual cost against a zero-budget WBS must not be silently absorbed into another work package.
2. An unmatched CBS transaction must remain visible as an exception.
3. An invalid currency commitment must not automatically offset ETC.
4. A closed or cancelled PO must not contribute outstanding commitment coverage.
5. Unapproved variations must not increase formal forecast revenue.
6. A missing payment plan must not generate an assumed cash flow forecast.
7. An incomplete CBS progress dataset must prevent activation of independent CBS EV mode.
8. Calculation table capacity must be checked before engine outputs are accepted.
9. All three EAC models must handle zero EV and non-positive performance indices through explicit fallback rules.
10. WBS, matrix, and CBS totals must reconcile before the forecast is released.

The validation framework is designed to prevent incomplete or structurally inconsistent source data from producing apparently authoritative management reports.

````

---

## Cumulative Data Replacement & Operating SOP

The toolkit follows a **full cumulative replacement model**.

It does not require users to maintain a separate transaction history inside the workbook or manually append the same historical records every month.

### Mode A — Standard Excel Table Replacement (P0)

This is the mandatory baseline operating method. It requires no VBA and no external automation environment.

| Step | Operation | Required Action |
|---|---|---|
| 1 | Update reporting parameters | Set Reporting Date, Last Update Date, Baseline Version, EAC Method, and Update Status = Draft. |
| 2 | Clear previous data | Clear the editable blue input columns in Sheets 03–06 while preserving table headers and formula structure. |
| 3 | Import cumulative datasets | Paste the latest complete ERP, finance, procurement, and progress exports using Paste Values. |
| 4 | Synchronize master data | Add new WBS/CBS records and verify that allocation percentages total 100%. |
| 5 | Refresh and validate | Press `Ctrl + Alt + F5`, inspect validation results, and resolve all BLOCKED exceptions. |
| 6 | Finalize reporting | Set Update Status = Finalized and export the Executive Dashboard as a PDF archive. |

**Important operating rule**

The source exports must represent the complete cumulative position as of the current reporting date.

Do not append the previous reporting period's dataset to the new cumulative export.

Doing so would duplicate historical transactions.

### Mode B — Power Query Standardized Import (Optional P1)

For projects with stable ERP, accounting, procurement, and progress export formats, Power Query can automate the replacement process.

Configure a named range:

```text
rng_Source_Folder
````

This points to the local or OneDrive folder containing the latest source exports.

Create four independent queries:

| Query            | Source                                |
| ---------------- | ------------------------------------- |
| `pq_Budget`      | Latest approved budget export.        |
| `pq_Actuals`     | Latest cumulative actual cost export. |
| `pq_Commitments` | Latest procurement commitment export. |
| `pq_Progress`    | Latest physical progress export.      |

Each query performs:

1. File retrieval using a fixed filename.
2. Data type conversion for dates, numbers, and text.
3. Whitespace normalization.
4. Removal of completely blank rows.
5. Column alignment with the destination table.
6. Replacement of the corresponding input dataset.

The queries load directly into their designated input tables.

Configure the destination table properties to preserve column layout and ensure adjacent calculated columns remain synchronized with refreshed rows.

The reporting process then becomes:

```
Replace source files
        ↓
Excel Data → Refresh All
        ↓
Recalculate validation and forecast
        ↓
Review model status
        ↓
Finalize management report
```

## **Reporting Capabilities & Known Limitations**

The toolkit is designed around the current cumulative reporting position.

Its reporting boundaries must be understood before implementation.

| Capability                                                          | Initial Release        |
| ------------------------------------------------------------------- | ---------------------- |
| Current CPI and SPI                                                 | Supported              |
| Current EAC and ETC                                                 | Supported              |
| WBS × CBS cost analysis                                             | Supported              |
| Time-phased cumulative PV curve                                     | Supported              |
| Historical cumulative AC curve reconstructed from transaction dates | Supported              |
| Current actual vs. planned physical progress                        | Supported              |
| Historical CPI/SPI trend by reporting period                        | Not natively supported |
| Historical EAC forecast revision tracking                           | Not natively supported |
| Historical physical progress S-Curve snapshots                      | Not natively supported |

The full replacement model intentionally does not maintain historical reporting snapshots.

It can reconstruct historical cumulative expenditure from transaction dates, but it cannot recover previous reporting-period forecast assumptions or physical progress values that have been overwritten.

### **Phase 2 — Historical Trend Tracking**

Historical trend reporting can be introduced without redesigning the core calculation engines.

Add an append-only snapshot table:

`tbl_History_Snapshot`

Fields:

```
Reporting_Date
BAC
PV
EV
AC
CPI
SPI
EAC
Forecast_Margin
EAC_Method
```

At the end of each finalized reporting period:

1. Copy the approved project summary.
2. Paste the values into the next available snapshot row.
3. Preserve all previous snapshots.
4. Build historical trend charts from the accumulated records.

This extension enables:

- CPI and SPI performance trends.
- EAC forecast revision history.
- Forecast margin movement.
- Reporting-period comparisons.
- Management assessment of forecast stability.

The historical snapshot module is optional and does not interfere with the P0 cumulative replacement process.

## **Implementation Roadmap & Acceptance Testing**

### **Four-Sprint Development Plan**

The initial P0 release is estimated at approximately 8–10 working days.

| Sprint                                | Duration             | Core Development                                                                                                    | Deliverable                                          |
| ------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Sprint 1 — Architecture & Master Data | 2 days               | Nine-sheet structure, naming conventions, Control Panel, WBS/CBS master data, allocation mapping.                   | Complete workbook skeleton and master data model.    |
| Sprint 2 — Inputs & Validation        | 2 days               | Four input sheets, protected helper columns, eleven validation checks, global model status.                         | Cumulative import and data-quality control layer.    |
| Sprint 3 — EVM & Forecast Engines     | 3 days               | Native WBS EVM, WBS × CBS matrix, three EAC models, ETC allocation, procurement reconciliation, profit forecasting. | Reconciled calculation and forecasting engines.      |
| Sprint 4 — Dashboard & Acceptance     | 2–3 days             | Executive Dashboard, KPI gates, charts, slicers, exception reporting, and acceptance testing.                       | Production-ready P0 `.xlsx` workbook and user guide. |
| Phase 1 — Financial Extensions        | Subsequent iteration | Cash flow, variations, risks, contingency, FX, and Power Query.                                                     | Enhanced financial and risk management workbook.     |
| Phase 2 — Historical Reporting        | As required          | Append-only historical snapshot table and trend analysis.                                                           | Historical performance reporting extension.          |

### **Acceptance Test Dataset**

The release must be tested using a simulated solar + battery storage EPC project containing:

- At least 5 WBS leaf nodes.
- At least 4 CBS categories.
- Many-to-many WBS/CBS mappings.
- Six months of time-phased baseline data.
- Multiple cumulative actual cost reporting periods.
- Procurement commitments with valid and invalid mappings.
- Both cost-efficient and underperforming work packages.

### **Ten Mandatory Acceptance Tests**

| Test ID | Test Scenario                                                                                                 | Expected Result                                                                       |
| ------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| TC-01   | Replace the first reporting period with a second complete cumulative dataset.                                 | No duplicate transactions, no broken formulas, and correct table expansion.           |
| TC-02   | Compare WBS, matrix, and CBS totals.                                                                          | BAC, AC, ETC, and EAC reconcile to zero difference.                                   |
| TC-03   | Test actual cost, accrual, and open commitments separately; inject a foreign-currency PO.                     | No double counting. Unverified commitments do not offset ETC.                         |
| TC-04   | Test one over-budget/behind-schedule WBS and one efficient/ahead-of-schedule WBS.                             | Correct PV, EV, AC, CPI, SPI, CV, and SV.                                             |
| TC-05   | Switch between CPI, CPI × SPI, and Budget-based models.                                                       | EAC, ETC, profit, and margin update consistently.                                     |
| TC-06   | Create a CBS with zero remaining budget but $50,000 of eligible outstanding procurement commitments.          | CBS receives a positive ETC allocation and total allocated ETC reconciles to WBS ETC. |
| TC-07   | Inject duplicate transactions, invalid WBS IDs, 120% progress, duplicate budgets, and 95% mapping allocation. | Relevant checks fail and global model status becomes BLOCKED.                         |
| TC-08   | Test a $10 million contract, $8.5 million BAC, and $9 million EAC.                                            | VAC = -$500,000; profit = $1 million; margin = 10.0%.                                 |
| TC-09   | Change Reporting Date from March 31, 2026 to June 30, 2026 and import the corresponding cumulative data.      | PV, EV, AC, CPI, SPI, EAC, ETC, and chart helpers recalculate.                        |
| TC-10   | Review the Dashboard under PASS, WARNING, and BLOCKED conditions and operate both slicers.                    | Correct status behavior, interactive filtering, and no visible formula errors.        |

### **Detailed Acceptance Criteria**

**TC-01 — Cumulative Replacement Integrity**

The second reporting period must contain the complete cumulative transaction history plus new transactions.

After replacement:

- Source row counts must match the latest export.
- `Err_Dup_Txn` must equal zero.
- Formula columns must remain aligned.
- No `#REF!` errors may appear.

**TC-02 — Three-Dimensional Reconciliation**

The following dimensions must agree:

```
WBS
WBS × CBS
CBS
```

For each applicable financial measure:

```
Total Difference = 0.00
```

**TC-03 — No Double Counting**

Test the following inputs:

```
Actual Cost = 100
Accrual = 20
Open Commitment = 50
```

Switch the accrual inclusion setting between Yes and No.

Verify:

- Accrual inclusion changes AC as expected.
- Open commitments never enter AC.
- EAC is not calculated by adding AC, accrual, commitment, and ETC independently.
- Foreign-currency commitments trigger verification warnings.

**TC-04 — Native WBS EVM**

Manually calculate each test work package and compare the results against the engine.

Project CPI and SPI must use aggregated monetary values, not arithmetic averages.

**TC-05 — Dynamic EAC Selection**

Each forecasting method must produce a corresponding selected EAC.

The project-level forecast profit and margin must respond to the selected model.

**TC-06 — Zero Remaining Budget with Open Commitment**

Create a CBS with:

```
BAC = 100,000
AC = 120,000
Eligible Open Commitment = 50,000
```

The CBS must receive a positive ETC allocation if its WBS has positive ETC.

The sum of CBS allocations must remain equal to the WBS ETC.

**TC-07 — Invalid Source Data**

Inject the following exceptions:

- Duplicate Transaction ID.
- Unknown WBS ID.
- Physical progress of 120%.
- Duplicate active baseline record.
- WBS/CBS allocation of 95%.

The corresponding validation checks must fail.

The dashboard must suppress formal EAC and profit figures.

**TC-08 — Profit Forecast Calculation**

Given:

```
Contract Value = 10,000,000

BAC = 8,500,000

EAC = 9,000,000
```

Expected:

```
VAC = -500,000

Forecast Profit = 1,000,000

Forecast Margin = 10.0%
```

**TC-09 — Reporting Date Recalculation**

Change the reporting cutoff from March 31, 2026 to June 30, 2026.

Import the corresponding complete cumulative datasets.

The model must recalculate all reporting-date-dependent outputs.

**TC-10 — Dashboard State & Interaction**

Verify the three global model states:

- PASS: All formal KPIs are visible.
- WARNING: Results are visible with warning indicators.
- BLOCKED: Formal financial forecasts are suppressed.

Verify WBS and CBS slicer interaction and inspect all charts for formula errors or broken references.

## **Delivery Package & Release Governance**

### **1. Standard Deliverables**

The production release consists of three deliverables.

| File                                          | Purpose                                                                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `EPC_Forecast_Toolkit_Demo_v1.0.xlsx`         | Fully populated solar + battery storage EPC demonstration workbook for executive presentations, training, and interactive analysis.   |
| `EPC_Forecast_Toolkit_Blank_Master_v1.0.xlsx` | Clean production master with Sheets 03–06 input records cleared while preserving formulas, table structures, and protection settings. |
| `User_Guide_and_Data_Dictionary.pdf`          | Operating SOP, field dictionary, reporting methodology, and cumulative replacement limitations.                                       |

### **2. Workbook Protection**

The production workbook must apply worksheet protection consistently.

Protection requirements:

- Lock `07_EVM_ENGINE` calculation areas.
- Lock `08_FORECAST_ENGINE` calculation areas.
- Lock `09_EXECUTIVE_DASHBOARD`.
- Lock yellow helper and validation columns.
- Unlock designated blue input cells.
- Unlock approved manual P1 assumption areas only.
- Preserve PivotTable and PivotChart interaction.
- Allow slicer operation under the dashboard protection settings.

Internal protection credentials should be maintained by the workbook administrator.

### **3. Excel Compatibility**

The recommended environment is Microsoft Excel 365 or Excel 2021+.

The core formula layer is designed for Excel 2019+ compatibility.

The initial implementation avoids dependencies on:

- `XLOOKUP`
- `FILTER`
- `LET`
- Dynamic-array-only calculation patterns.
- Complex VBA automation.
- Volatile formula-driven reporting dates.

Before delivery, the complete acceptance test suite must be executed in the client's minimum supported Excel environment, such as Excel 2019 or LTSC 2021.

### **4. Release Governance Checklist**

Before the workbook is released:

- All nine worksheets are present.
- All master and input tables use the prescribed names.
- All global named ranges are configured.
- WBS leaf-node logic excludes parent-node double counting.
- WBS/CBS allocation percentages reconcile to 100%.
- The eleven mandatory validation checks are functional.
- Engine tables synchronize with active source records.
- All three EAC models return valid results.
- Commitment eligibility checks are operational.
- WBS, matrix, and CBS totals reconcile.
- BLOCKED status suppresses formal forecast outputs.
- PASS and WARNING states display correctly.
- Dashboard charts and slicers operate under worksheet protection.
- All ten acceptance tests pass.
- The blank master and populated demo are independently tested.
- The user guide documents the cumulative replacement process and historical trend limitations.

```

---

## The Business Logic & Methodology

The toolkit is built around one commercial question: **How much will the EPC project ultimately cost, and how much of the contract revenue will remain as profit?**

It connects project execution performance with financial obligations instead of treating accounting expenditure, physical progress, and procurement as independent reporting subjects.

The methodology combines five complementary approaches:

- **Earned Value Management (EVM):** Compares the value of physically completed work against planned progress and incurred expenditure. This reveals whether cost consumption is producing the expected amount of completed work.
- **Performance-Based Forecasting:** Uses budget-based, CPI-based, and CPI × SPI forecasting scenarios to estimate final project cost under different execution assumptions. Management can assess whether current performance is likely to erode the original project margin.
- **Commitment-Aware Cost Forecasting:** Recognizes outstanding purchase orders and subcontract obligations when distributing remaining costs. This prevents over-budget cost categories from appearing financially complete while procurement obligations remain outstanding.
- **Multi-Dimensional Cost Reconciliation:** Connects work packages with cost categories, making it possible to investigate whether a project-level overrun originates from equipment, installation, labor, subcontracting, or another cost component.
- **Data Quality Governance:** Applies mandatory validation before releasing financial forecasts. Missing mappings, duplicate transactions, invalid progress, and unverified commitments remain visible instead of being hidden inside aggregate numbers.

The commercial distinction is important: an accounting report explains what has already been spent; a project-control forecast estimates what the project is likely to spend before completion.

By connecting both views with physical progress and procurement obligations, the toolkit makes final cost, remaining exposure, and expected profitability easier to evaluate.

---

## Other Tools in This Series

Explore more lightweight Excel and browser-based operational decision-support tools:

- [More Tools by HyVoid](https://github.com/HyVoid) — Additional financial, operational, and project management frameworks.

## License

This project is licensed under the **Apache License 2.0**.

See the [LICENSE](LICENSE) file for the complete license terms.
