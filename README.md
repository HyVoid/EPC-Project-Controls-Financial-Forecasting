# EPC Project Controls & Financial Forecasting Toolkit
<img width="1920" height="890" alt="image" src="https://github.com/user-attachments/assets/04841f82-d099-427f-bb04-954ccde3633d" />

[![Made by Theseus Workshop](https://img.shields.io/badge/Made%20by-Theseus%20Workshop-1F4E78)](https://theseusworkshop.com)
[![Apache License 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
![Platform](https://img.shields.io/badge/Platform-Browser%20%2B%20Excel%20(No%20VBA)-217346)
![Category](https://img.shields.io/badge/Category-Construction%20%26%20Project%20Controls-2251FF)
![Method](https://img.shields.io/badge/Model-EVM%20%2B%20EAC%2FETC%20%2B%20Commitments-success)

**An independent EPC project financial performance and forecasting tool — built to answer one commercial question before handover: based on today's physical progress, actual costs, and open procurement commitments, what will this project actually cost, and how much profit will remain?**

> **Two ways to use this framework:**
>
> - 🌐 **[Open the Free Browser Version](https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/)** — A complete, immediately usable browser tool to test EPC forecasting scenarios and explore how cost, schedule, and commitments interact. No signup. No installation.
> - 📥 **[Get the Downloadable Excel Toolkit](https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=readme_hero)** — Built for ongoing weekly or monthly EPC reporting, offline project files, custom WBS-CBS cost structures, 11 automated validation checks, and printable management summaries. Includes a 30-day, no-questions-asked money-back guarantee.

---

## Why "Under Budget" in Accounting Often Hides an EPC Cost Overrun

Fixed-price and lump-sum EPC projects rarely lose financial control because teams lack spreadsheets. They lose control because accounting ledgers, procurement logs, and site progress updates each describe a different slice of the job — without reconciling them into one commercial forecast.

Consider a fixed-price EPC contract with a **USD 10,000,000** contract value and an **USD 8,500,000** approved project budget (BAC).

Midway through execution, the accounting ledger shows **USD 5,000,000** in posted expenditure. Looking only at budget versus spend, **USD 3,500,000** appears unspent and the project looks financially comfortable.

Yet that ledger balance cannot answer three questions that actually decide final profitability:

1. **How much verified physical work was earned for that USD 5,000,000?** If site completion lags behind expenditure, margin is already being eroded.
2. **How much cost is already committed under open purchase orders and subcontracts?** Procurement obligations rarely appear in posted accounting actuals until invoices arrive weeks or months later.
3. **If current execution efficiency holds, what will the remaining scope realistically cost?**

Once physical progress, accruals, and open commitments are reconciled together, that same "healthy" project may already be tracking toward a **USD 9,000,000** Estimate at Completion (EAC):

| Financial Indicator | Accounting Ledger View | Reconciled Project-Control View |
|---|---:|---:|
| Contract Value | USD 10,000,000 | USD 10,000,000 |
| Approved Budget (BAC) | USD 8,500,000 | USD 8,500,000 |
| Posted Actual Expenditure | USD 5,000,000 | USD 5,000,000 |
| Remaining Budget / Forecast Final Cost (EAC) | USD 3,500,000 unspent | **USD 9,000,000 EAC** |
| Forecast Cost Variance (VAC) | Not visible | **-USD 500,000 overrun** |
| Forecast Gross Profit & Margin | Assumed USD 1,500,000 (15.0%) | **USD 1,000,000 (10.0%)** |

The distinction is practical: **an accounting report records what has already been spent; a project-control forecast estimates what the job will ultimately cost before closeout.**

---

## Design Origin: Turning Senior Project Controls Logic into a Practical Layer

This toolkit was not designed as a generic project tracking template. Its architecture was distilled from the core monthly control workflows required of **Senior Project Controls Specialists** managing fixed-price utility-scale Solar PV and Battery Energy Storage (BESS) EPC contracts — environments where scope, schedule, procurement commitments, accruals, and financial forecasting must reconcile under tight commercial margins.

In large multinational EPC organizations, dedicated controls teams maintain this reconciliation layer across enterprise platforms. Mid-sized contractors, independent project managers, and commercial teams face the exact same margin dynamics on fixed-price jobs — just without a dedicated controls department or enterprise software rollout.

Rather than adding unnecessary complexity, the workbook focuses on the **three capabilities that actually protect forecast credibility**:

1. **Dual-Dimension $\text{WBS} \times \text{CBS}$ Cost Reconciliation:** Keeps work packages (WBS) responsible for physical progress and earned value, while cost categories (CBS) track equipment, installation, labor, and subcontract structure — linked through a validated many-to-many matrix.
2. **EVM-Driven EAC & ETC Forecasting:** Converts verified execution performance into transparent final-cost scenarios rather than relying on static remaining-budget assumptions.
3. **Hard Data-Quality Governance (`BLOCKED` Gate):** Checks incoming exports for duplicates, unmapped codes, invalid progress, and currency mismatches *before* displaying formal profit figures — because an authoritative-looking dashboard built on corrupted inputs is worse than no dashboard at all.

---

## Four Structural Blind Spots in EPC Cost Forecasting

Even practitioners who understand Earned Value Management (EVM) formulas on paper regularly hit structural traps when reconciling multi-source exports at month-end.

### Blind Spot 1 — Reading Budget Consumption as Physical Progress

* **The common assumption:** Half the budget is spent, so the job is roughly halfway done and tracking safely.
* **What happens on site:** Equipment deposits, mobilization milestones, or front-loaded subcontractor invoices often consume cash much faster than verified physical completion.
* **Numerical check:** Suppose a work package has $\text{BAC} = 1{,}000{,}000$, Planned Value ($\text{PV}$) $= 600{,}000$, Earned Value ($\text{EV}$) $= 400{,}000$, and Actual Cost ($\text{AC}$) $= 500{,}000$:
  $$\text{CPI} = \frac{400{,}000}{500{,}000} = 0.80, \qquad \text{SPI} = \frac{400{,}000}{600{,}000} = 0.67$$
* **Why it matters:** Paying for 50% of the budget while completing 40% of the physical scope against a 60% schedule plan signals both cost inefficiency and schedule drag. Physical progress must always be measured independently of expenditure.

### Blind Spot 2 — Merging WBS and CBS, or Averaging Work-Package CPIs

* **The common assumption:** Treat WBS and CBS as one flat list, or take the simple average of individual work-package CPIs to summarize overall project health.
* **Why it distorts reality:** Work packages carry vastly different financial weights, and one WBS package often spans multiple CBS categories (equipment, installation, labor).
* **Numerical check:**

| Work Package | Earned Value (EV) | Actual Cost (AC) | Package CPI |
|---|---:|---:|---:|
| WBS A (Major Equipment & Install) | USD 900,000 | USD 1,000,000 | 0.90 |
| WBS B (Minor Site Prep) | USD 10,000 | USD 5,000 | 2.00 |

  * Arithmetic average of package CPIs: $(0.90 + 2.00) / 2 = 1.45$ *(misleadingly optimistic)*
  * Aggregated project CPI from monetary totals:
    $$\text{Project CPI} = \frac{900{,}000 + 10{,}000}{1{,}000{,}000 + 5{,}000} = \frac{910{,}000}{1{,}005{,}000} \approx 0.905$$
* **Why it matters:** A small favorable package can easily mask a serious overrun in a core package unless indices are computed strictly from aggregated monetary totals.

### Blind Spot 3 — Double-Counting Actuals, Accruals, Open Commitments, and ETC

* **The common assumption:** Add posted actuals, period-end accruals, open purchase orders, and estimated remaining cost together to get total forecast cost.
* **What breaks in practice:** These four numbers represent overlapping cost states, not four independent buckets. Simply summing $\text{AC} + \text{Accrual} + \text{Commitment} + \text{ETC}$ inflates the forecast through double counting.
* **The structured rule:**
  * Eligible accruals enter EVM Actual Cost ($\text{AC}$) only when enabled — and previously accrued items that have now been invoiced must be reversed out of the current accrual export.
  * $\text{EAC}$ is calculated independently as the total forecast cost, with $\text{ETC} = \max(0, \text{EAC} - \text{AC})$.
  * Verified open commitments are reconciled *against* $\text{ETC}$ to isolate **Uncommitted ETC** ($\max(0, \text{ETC} - \text{Eligible Open Commitments})$) — never added again on top of $\text{EAC}$.

### Blind Spot 4 — Assuming Zero Remaining Budget Means Zero Remaining Cost

* **The common assumption:** Split a work package's remaining forecast cost ($\text{ETC}$) across cost categories (CBS) strictly in proportion to each category's remaining budget.
* **What breaks in practice:** A cost category that has already exceeded its approved budget often still carries valid open purchase orders. A remaining-budget split assigns it zero future cost and hides incoming invoices.
* **Numerical check:** Consider one WBS with two cost categories and a total modeled remaining cost $\text{ETC}_{\text{WBS}} = 100{,}000$:

| Metric | CBS A (Over Budget) | CBS B (Under Budget) |
|---|---:|---:|
| Approved Budget (BAC) | USD 100,000 | USD 100,000 |
| Actual Cost to Date (AC) | USD 120,000 | USD 60,000 |
| Eligible Open Commitments | USD 50,000 | USD 20,000 |
| Remaining Budget ($\max(0, \text{BAC} - \text{AC})$) | USD 0 | USD 40,000 |

  * Using a **Commitment-Aware Allocation Base** ($\text{Alloc\_Base} = \max(\text{Rem\_Budget}, \text{Eligible\_Open\_Comm})$):
    $$\text{CBS A Base} = 50{,}000, \qquad \text{CBS B Base} = 40{,}000, \qquad \text{Total Base} = 90{,}000$$
    $$\text{CBS A ETC} = 100{,}000 \times \frac{50{,}000}{90{,}000} = 55{,}555.56, \qquad \text{CBS B ETC} = 100{,}000 \times \frac{40{,}000}{90{,}000} = 44{,}444.44$$
* **Why it matters:** CBS A's USD 50,000 procurement obligation stays visible in the cost forecast, while total CBS ETC still reconciles to the penny with the USD 100,000 WBS forecast.

---

### Why Understanding the Formulas Is Only Half the Job

Each rule above is clear in isolation. The real friction hits at month-end when **all of these moving parts collide in one workbook**:

* WBS leaf nodes must roll up without double-counting parent rows, while mapping many-to-many to CBS categories whose allocations must total 100%.
* ERP actual exports, accrual cutoffs, open PO balances, and foreign-currency commitments arrive in separate files with different granularity.
* One duplicate transaction ID, a 120% progress entry, or an unmapped cost code can quietly skew the final margin if no automated check catches it first.

That is the practical gap this toolkit bridges: turning interlocking project-controls reasoning into a transparent, repeatable workbook where reconciliation errors are surfaced *before* numbers reach leadership.

---

## The Methodology: Five Connected Control Pillars

1. **Native WBS Earned Value Management (EVM):** Measures physical completion independently of cash outflow at the WBS leaf level to calculate PV, EV, AC, CV, SV, CPI, SPI, and TCPI. By default, CBS earned value is transparently derived from approved WBS-CBS budget allocations (with an optional mode for independent CBS physical progress when measured data exists).
2. **Three-Scenario EAC Forecasting:** Evaluates three transparent Estimate at Completion models side by side so leadership can test assumptions instead of relying on one opaque number:
   * **Budget-based:** $\text{EAC} = \text{AC} + \max(0, \text{BAC} - \text{EV})$ *(remaining scope finishes at original budgeted efficiency)*
   * **CPI-based:** $\text{EAC} = \text{AC} + \frac{\max(0, \text{BAC} - \text{EV})}{\text{CPI}}$ *(current cost efficiency continues)*
   * **$\text{CPI} \times \text{SPI}$ Composite:** $\text{EAC} = \text{AC} + \frac{\max(0, \text{BAC} - \text{EV})}{\text{CPI} \times \text{SPI}}$ *(sensitivity assumption reflecting combined cost and schedule pressure — should be evaluated against contract realities rather than treated as an automatic law)*
3. **Commitment-Aware Cost Reconciliation:** Separates verified open commitments (matching project currency and mapped WBS-CBS scope) from pending-verification items so unverified foreign-currency or unmapped POs never falsely reduce uncommitted ETC.
4. **Three-Layer $\text{WBS} \times \text{CBS}$ Reconciliation:** Enforces zero-difference reconciliation across WBS totals, the $\text{WBS} \times \text{CBS}$ matrix, and CBS totals — ensuring that drilling down by equipment, labor, or subcontracting never changes overall project figures.
5. **11-Check Governance Gate (`PASS` / `WARNING` / `BLOCKED`):** Runs 11 mandatory pre-publication checks on every refresh. If any critical check fails, the Executive Dashboard switches to `BLOCKED` and suppresses formal EAC, ETC, profit, and margin cards until the source exception is resolved.

---

## Worked Example: Fixed-Price Solar + BESS EPC Project

Here is how a single monthly reporting cutoff turns disconnected exports into clear commercial priorities.

**Project Setup:** Fixed-price Solar + Battery Storage EPC contract | Contract Value: USD 10,000,000 | Approved BAC: USD 8,500,000 | Reporting Date: June 30, 2026 | Accruals Included: Yes.

### 1. Execution Position at Cutoff

| Metric | Value | Practical Meaning |
|---|---:|---|
| Planned Value (PV) | USD 5,000,000 | Scope scheduled for completion by June 30 |
| Earned Value (EV) | USD 4,500,000 | Budgeted value of verified physical work completed |
| Actual Cost (AC) | USD 4,500,000 | USD 4,400,000 posted actuals + USD 100,000 eligible accrual |
| Cost Performance Index (CPI) | **1.00** | Cost efficiency is currently on budget |
| Schedule Performance Index (SPI) | **0.90** | Physical progress is 10% behind baseline schedule |

### 2. Comparing the Three EAC Scenarios

* **Budget-based EAC:** USD 8,500,000 *(assumes schedule delay causes zero cost overrun)*
* **CPI-based EAC:** USD 8,500,000 *(assumes current 1.00 cost efficiency holds to closeout)*
* **$\text{CPI} \times \text{SPI}$ Composite EAC:** $4{,}500{,}000 + \frac{4{,}000{,}000}{1.00 \times 0.90} \approx \text{USD } 8{,}944{,}444$ *(illustrates potential cost pressure if schedule recovery requires overtime or acceleration)*

### 3. Reconciling Open Procurement Commitments

Suppose the procurement export lists **USD 2,750,000** in open purchase orders:
* **USD 2,500,000** — Valid currency & mapped WBS-CBS scope *(eligible for automatic ETC coverage)*
* **USD 150,000** — Foreign-currency mismatch *(isolated as pending verification)*
* **USD 100,000** — Unmapped WBS-CBS code *(isolated as pending verification)*

Under the conservative **$\text{CPI} \times \text{SPI}$** view (EAC approx. USD 8,944,444):
* **Modeled Remaining Cost (ETC):** approx. USD 4,444,444
* **Covered by Verified Commitments:** USD 2,500,000
* **Uncommitted ETC Exposure:** approx. USD 1,944,444 *(portion of remaining forecast not yet backed by verified POs — not added on top of EAC)*
* **Forecast Profit & Margin:** approx. **USD 1,055,556 (10.56%)** compared against the original 15.0% baseline margin.

**Resulting Management Clarity:** Even though CPI looks clean at 1.00, the project team immediately identifies three concrete actions: (1) address the 10% schedule lag before recovery costs materialize, (2) monitor the USD 444,444 overrun sensitivity signaled by the $\text{CPI} \times \text{SPI}$ model, and (3) resolve the USD 250,000 in unverified commitments before relying on full commitment coverage.

---

## Step-by-Step Tutorial: How to Run a Monthly EPC Cost & Profit Forecast (Without Rebuilding Formulas)

The financial logic behind EPC project controls is intricate — **which is exactly why you should not have to rebuild formulas or troubleshoot broken links every month.**

You do not need to be a spreadsheet engineer to walk into a month-end review with clear, defensible project forecasts. Because all auto-matching lookup rules, structured Excel Tables, and validation checks are already pre-wired behind the scenes, you do not even need to drag fill handles or double-click cells to copy formulas down. Follow these four steps to move from raw project exports to clear commercial priorities in minutes — freeing up your peak project weeks for site execution, contractor management, and protecting margin.

### Step 1 — Test the Logic First, Then Set Your Reporting Rules Once (`01_CONTROL_PANEL` & `02_PROJECT_STRUCTURE`)

* **Want to see how the mechanics react before touching your own files?** Open the **[Free Browser Version](https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/)** right now — no signup or installation — and adjust physical progress, accruals, and open purchase orders to watch how EAC and final margin respond in real time.
* **Setting up your live project in Excel:** Enter your contract value, reporting cutoff date, approved baseline version, EAC forecasting model (`Budget-based`, `CPI`, or `CPI*SPI`), CPI/SPI warning thresholds, and WBS-CBS master mappings once. Those rules govern every future reporting cycle automatically.

### Step 2 — Paste Your Latest Project Exports Directly (`Sheets 03–06` — Zero Formula Dragging)

* Clear only the light-blue editable input columns in **Budget Baseline (`03`)**, **Actual Cost (`04`)**, **Open Commitments (`05`)**, and **Progress & Schedule (`06`)**.
* Paste your latest cumulative ERP, accounting, procurement, and site progress exports using **Paste Values** (`Ctrl + Shift + V` or `Alt + E + S + V`).
* **Auto-matching calculation rules handle the rest:** Because every input sheet uses native structured Excel Tables (`Ctrl + T`) cleanly separated from protected calculation layers, helper checks and cross-sheet lookups expand and synchronize automatically — **no double-clicking fill handles, no copying formulas down row by row, and no manually appending historical transactions.**

### Step 3 — Run One-Click Refresh & Automated 11-Check Verification (`Ctrl + Alt + F5`)

* Press **`Ctrl + Alt + F5`** to refresh the EVM engine, three-scenario EAC forecast engine, and dashboard slicers in one step.
* Glance at the governance banner on `01_CONTROL_PANEL` to verify **`PASS`** status. If a duplicate transaction ID, unmapped WBS/CBS code, foreign-currency PO mismatch, or out-of-range progress entry slipped into your source export, the **11 automated validation checks** flag the exact row immediately — catching data errors before your review meeting ever starts.

### Step 4 — Spot Your Decision Priorities & Reuse the Same Workbook Every Month (`09_EXECUTIVE_DASHBOARD`)

* Open the single-page 16:9 **Executive Dashboard** to review your reconciled **BAC vs. EAC, Remaining ETC, Open PO Coverage, S-Curve, WBS CPI-vs-SPI Performance Matrix, and Forecast Profit Margin** at a glance.
* Click the interactive **WBS and CBS slicers** to isolate exactly which work package or cost category (equipment, installation, labor, subcontracting) is driving an overrun, then export a clean static PDF report for leadership.

> **Ready to move from a one-time scenario check to a reusable monthly workflow?**
>
> Testing the logic in the browser shows you *why* reconciled forecasting matters. When you want that same clarity on tap for every upcoming weekly or monthly reporting cutoff — using your own local exports, custom WBS-CBS structure, and offline management archives — the downloadable Excel workbook is ready to put to work right away.
>
> * 🌐 **[Step 1: Explore the Logic in the Free Browser Version](https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/)** *(instant scenario sandbox — no signup)*
> * 📥 **[Step 2: Download the Reusable Excel Toolkit (.xlsx)](https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=readme_step4)** *(paste your data, refresh, and reuse every month — zero VBA, includes populated Solar+BESS Demo + Clean Blank Master + User Guide, backed by a 30-day money-back guarantee)*

> **Why cumulative replacement — and what is the trade-off?**
> Replacing full cumulative datasets each cycle keeps the workbook lightweight, avoids duplicate-row append errors, and requires zero database administration. The honest trade-off: while cumulative Actual Cost curves reconstruct automatically from transaction dates, overwriting prior periods means **past-period CPI/SPI/EAC forecast snapshots are not automatically stored inside the core P0 workflow**. Teams needing month-over-month forecast trend charts can append a single summary row each month to an optional snapshot log (detailed in the Technical Reference below).

---

## Choosing the Right Format: Browser Version vs. Excel Toolkit

Both formats apply the exact same underlying EPC forecasting methodology. Pick the one that fits what you need today:

| Capability | 🌐 Free Browser Version | 📥 Downloadable Excel Toolkit |
|---|---|---|
| **Best used for** | Exploring the forecasting logic, testing assumptions, quick scenario checks | Ongoing weekly/monthly EPC reporting, offline archives, management reviews |
| **Access & setup** | Instant in browser — no signup, no install | Native `.xlsx` workbook — works offline, zero VBA macros |
| **WBS-CBS depth** | Guided interactive structure | Full 9-sheet workbook with custom WBS, CBS & many-to-many mapping |
| **Data governance** | Guided input checks | All 11 automated validation checks + `PASS / WARNING / BLOCKED` gate |
| **Audit trail & sharing** | Session-based exploration | Permanent monthly files, protected formula layers, printable 16:9 PDF dashboard |
| **Included package** | Web application | Populated Solar+BESS Demo Workbook + Clean Blank Master + User Guide & Data Dictionary |
| **Guarantee** | Complete free tool, available anytime | 30-day, no-questions-asked money-back guarantee |

* 🌐 **[Launch the Free Browser Version](https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/)**
* 📥 **[Get the Complete Excel Toolkit on Theseus Workshop](https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=readme_compare)**

---

## Who This Toolkit Is Built For

This framework is built for practitioners and teams managing fixed-price or lump-sum EPC execution where cost overruns directly affect margin:

* **EPC Project Managers & Project Directors** who need one reconciled commercial view of cost, progress, open commitments, and expected final profit before monthly reviews.
* **Project Controls & Cost Engineers** consolidating disconnected accounting, procurement, and site progress exports into auditable EVM and EAC reports.
* **Commercial & Finance Leads** monitoring contract margin erosion, verified vs. unverified commitments, and remaining cost exposure.
* **Small and Mid-Sized EPC Contractors** seeking structured, audit-ready financial forecasting in Microsoft Excel without the cost or implementation overhead of an enterprise controls suite.

---

## Honest Scope & Three-Tier Capability Boundaries

Practical tools work best when responsibilities are clearly divided between formulas, project leadership, and enterprise systems:

* **✅ What This Toolkit Handles (In Scope — Core P0):** Standardized cumulative data consolidation, WBS-CBS mapping checks, non-overlapping reconciliation of actuals/accruals/commitments, native WBS EVM, three-scenario EAC/ETC forecasting, commitment-aware CBS allocation, 11-check validation governance, and single-page executive reporting.
* **⚠️ What Requires Your Project & Commercial Judgment (Shared Responsibility):** Defining formal WBS/CBS coding standards, measuring physical progress accurately on site, confirming accrual cutoffs and revenue recognition rules, validating foreign-currency or unmapped POs, selecting the appropriate EAC assumption, approving contract variations, and driving field corrective actions.
* **❌ What It Is Not Built to Replace (Out of Scope):** This toolkit acts as an independent decision-support consolidation layer — it does not replace Primavera P6 critical-path scheduling, enterprise ERP/accounting databases, multi-user real-time approval workflows, certified quantity surveying, formal financial audits, or legal/contractual claims sign-off.

### Software Compatibility & Release Scope

* **Excel Compatibility:** Recommended on **Microsoft Excel 365** or **Excel 2021+**. Core formulas are engineered for **Excel 2019+** compatibility (`SUMIFS`, `COUNTIFS`, `INDEX/MATCH`; avoids `XLOOKUP`, `FILTER`, `LET`, volatile functions, and VBA macros).
* **Google Sheets Note:** Because the workbook relies on structured Excel Tables, worksheet protection rules, and PivotTable slicers, **Microsoft Excel is strongly recommended** for full dashboard interactivity and sheet protection.
* **Core P0 vs. Optional Extensions:** The core workbook focuses on reconciled EVM, three-scenario EAC/ETC, commitment coverage, profit/margin forecasting, and executive exception reporting. Time-phased cash flow assumptions, variation registers, risk/contingency logs, FX exposure modules, Power Query folder refresh, and historical snapshot tables are documented below as clean optional extensions (and require dedicated source schedules — EAC is never substituted for a payment schedule).

---

## Technical Reference & Data Governance Architecture

<details>
<summary><strong>Click to expand: 9-Sheet Architecture, Data Flow, Validation Rules (CHK-01 to CHK-11), Calculation Mechanics & Operating SOP</strong></summary>

### 1. Nine-Sheet One-Directional Workbook Architecture

The workbook separates configuration, master data, cumulative source inputs, read-only calculation engines, and executive output to prevent circular dependencies.

| Sheet | Name | Layer | Primary Responsibility |
|---|---|---|---|
| 01 | `01_CONTROL_PANEL` | Control | Project parameters, EAC method selection, 11 validation checks, and global model status. |
| 02 | `02_PROJECT_STRUCTURE` | Master Data | WBS hierarchy (`tbl_WBS`), CBS hierarchy (`tbl_CBS`), and many-to-many mapping (`tbl_WBS_CBS_Map`). |
| 03 | `03_BUDGET_BASELINE` | Input | Approved budget and time-phased performance measurement baseline (`tbl_Budget`). |
| 04 | `04_ACTUAL_COST` | Input | Cumulative posted actual expenditure and eligible accrual transactions (`tbl_Actuals`). |
| 05 | `05_COMMITMENTS` | Input | Open purchase orders, subcontract commitments, and outstanding balances (`tbl_Commitments`). |
| 06 | `06_PROGRESS_SCHEDULE` | Input | Independent physical progress (`tbl_Progress`) and baseline/forecast dates (`tbl_Schedule`). |
| 07 | `07_EVM_ENGINE` | Calculation | Native WBS EVM, WBS-CBS matrix, and CBS reconciliation (`tbl_EVM_*`). |
| 08 | `08_FORECAST_ENGINE` | Calculation | Three EAC models, commitment-aware ETC allocation, profit forecast, and chart helpers (`tbl_Forecast_*`). |
| 09 | `09_EXECUTIVE_DASHBOARD` | Output | Single-page 16:9 management dashboard with KPI gates, charts, slicers, and exception monitoring. |

#### Data Flow Diagram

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
             │ WBS-CBS Matrix             │
             │ CBS Reconciliation         │
             └──────────────┬─────────────┘
                            │
                            ▼
                   FORECAST ENGINE
             ┌────────────────────────────┐
             │ Three EAC Models           │
             │ Commitment-Aware ETC Split │
             │ Profit & Margin Forecast   │
             └──────────────┬─────────────┘
                            │
                            ▼
                  EXECUTIVE DASHBOARD
             ┌────────────────────────────┐
             │ Project Performance KPIs   │
             │ Cost & Commitment Exposure │
             │ S-Curve & CPI/SPI Matrix   │
             │ Exception Monitoring       │
             └────────────────────────────┘
```

### 2. Formula Engineering & Formatting Standards

* **No volatile functions:** Avoids `INDIRECT`, `OFFSET`, `TODAY()`, `NOW()`, and `CELL()`. All reporting cutoffs anchor to `rng_Reporting_Date`.
* **Structured tables & named ranges:** Uses native Excel Tables (`Ctrl + T`) and `rng_` named ranges for cross-sheet links rather than fragile cell coordinates.
* **Dynamic engine synchronization (Excel 2019+ safe):** Uses sequential helper columns (`Leaf_Seq` and `Active_Seq`) with `INDEX/MATCH` rather than dynamic-array-only functions. Initial capacity covers approx. 150 active WBS leaf nodes and 500 WBS-CBS mapping rows; `CHK-11` blocks the model if active records exceed engine capacity so rows are never silently truncated.
* **Color conventions:**
  * User inputs: Blue font, light blue fill (`#D9E1F2`)
  * Same-sheet formulas: Black font, white fill
  * Cross-sheet formulas: Green font, white fill
  * Helper & validation columns: Light yellow fill (`#FFF2CC`, protected)
  * Status indicators: Green (`PASS`), Yellow (`WARNING`), Red (`BLOCKED`)

### 3. Eleven Mandatory Validation Checks (`tbl_Validation`)

| Check ID | Validation Rule | Severity |
|---|---|---|
| `CHK-01` | Every source Project ID matches `rng_Project_ID`. | `BLOCKED` |
| `CHK-02` | Every referenced WBS ID exists in `tbl_WBS`. | `BLOCKED` |
| `CHK-03` | Every referenced CBS ID exists in `tbl_CBS`. | `BLOCKED` |
| `CHK-04` | No duplicate Transaction IDs, duplicate active baseline budget keys, or duplicate progress rows. | `BLOCKED` |
| `CHK-05` | WBS, WBS-CBS matrix, and CBS budget/cost totals reconcile to zero difference. | `BLOCKED` |
| `CHK-06` | Planned and actual physical progress values remain within 0%–100%. | `BLOCKED` |
| `CHK-07` | Reporting date is populated and consistent with baseline dates (missing date always triggers `BLOCKED`). | `WARNING` / `BLOCKED` |
| `CHK-08` | Actual cost amounts are populated and currencies match `rng_Project_Currency`. | `BLOCKED` |
| `CHK-09` | Procurement balances, statuses (`Open` / `Partially Received` / `Closed` / `Cancelled`), currencies, and mapping scope are consistent. | `WARNING` |
| `CHK-10` | Project BAC is positive and actual costs posted against zero-budget WBS nodes are flagged. | `BLOCKED` |
| `CHK-11` | Active WBS-CBS allocations sum to 100% per budgeted leaf node and fit within engine row capacity. | `BLOCKED` |

**Dashboard Governance Behavior:**
* `PASS`: Displays all validated KPIs, EAC, ETC, and profit margins.
* `WARNING`: Displays results alongside an explicit caution banner (e.g., pending FX commitments).
* `BLOCKED`: Suppresses formal EAC, ETC, forecast profit, and margin cards with `"BLOCKED — Check 01_CONTROL_PANEL"` so corrupted data is never presented as an authoritative forecast.

### 4. Key Calculation Mechanics

* **WBS Leaf-Node Protection:** Only leaf nodes (`Is_Leaf_Node = "Yes"`) aggregate into Project BAC, PV, EV, and AC — preventing parent-node double counting.
* **Accrual Double-Counting Protection:** Cumulative exports must contain all historical posted actuals plus only the *current period's* net outstanding accruals (previously accrued items that have subsequently been posted must be reversed or excluded).
* **Commitment Eligibility:** Only open commitments matching project currency and valid WBS-CBS mapping enter `Eligible_Comm_Coverage`. Closed/cancelled POs evaluate to zero; currency- or scope-mismatched POs remain visible as `Pending_Verify_Comm` and never offset uncommitted ETC.
* **Commitment-Aware ETC Allocation:** For each WBS-CBS row, `Alloc_Base = MAX(MAX(0, BAC - AC), Eligible_Open_Comm)`. WBS ETC is allocated proportionally by `Alloc_Base`, falling back to approved `Allocation_Pct` if all bases equal zero. Project totals always satisfy:
  $$\sum \text{EAC}_{\text{WBS}} = \sum \text{EAC}_{\text{Matrix}} = \sum \text{EAC}_{\text{CBS}}$$
* **Zero-EV & Boundary Fallbacks:** All three EAC models include explicit `IF`/`IFERROR` guards for unstarted work packages (`EV = 0`) and non-positive indices. CPI/SPI values where `EV > 0` and denominator is zero are capped at `9.99` as a display convention and interpreted alongside raw monetary values.

### 5. Operating SOP: Cumulative Data Replacement

#### Standard Excel Table Replacement (No VBA Required)
1. In `01_CONTROL_PANEL`, update `Reporting_Date`, `Last_Update_Date`, `Baseline_Version`, `EAC_Method`, and set `Update_Status = Draft`.
2. Clear only the editable blue input columns in Sheets `03–06`, keeping headers and protected formula columns intact.
3. Paste the latest complete cumulative ERP, accounting, procurement, and progress exports using **Paste Values** (never append new cumulative exports underneath old ones).
4. Add any new WBS/CBS codes in `02_PROJECT_STRUCTURE` and verify allocations sum to 100%.
5. Press `Ctrl + Alt + F5`, inspect `tbl_Validation`, and resolve any `BLOCKED` items.
6. Set `Update_Status = Finalized` and export `09_EXECUTIVE_DASHBOARD` as a static PDF archive.

#### Optional Extensions & Power Query Automation (Phase 1 / Phase 2 Architecture)
* **Power Query Standardized Import:** Teams with consistent ERP export schemas can connect four queries (`pq_Budget`, `pq_Actuals`, `pq_Commitments`, `pq_Progress`) to a fixed folder (`rng_Source_Folder`) so monthly updates reduce to replacing source files and clicking `Data > Refresh All`.
* **Optional Financial & Historical Extensions:** The data model supports clean optional extensions without altering the core EVM/EAC calculation chain — including `tbl_History_Snapshot` (append-only month-end log for CPI/SPI/EAC trends), `tbl_Variations` (only `Approved` variations enter formal revenue), `tbl_Cashflow_Assumptions` (protected by a `NO PAYMENT PLAN PROVIDED` gate so EAC is never treated as payment timing), `tbl_Risks`, `tbl_Contingency`, and `tbl_FX`.

</details>

---

## About Theseus Workshop

**Professional Knowledge, Made Practical.**  
*Practical Tools. Clear Decisions. Less Repetitive Work.*

This toolkit is **Made by Theseus Workshop** — a curated workshop guided by a simple creed: *Stay Curious. Choose Thoughtfully. Deliver Reliably.*

Across construction and project controls, inventory and supply chain, finance and cash flow, pricing and costing, and operational planning, we turn multi-variable domain methods into lightweight, transparent tools that working teams can actually put to use.

* 🧭 **Explore more practical tools:** [Theseus Workshop](https://theseusworkshop.com) | [More GitHub Repositories](https://github.com/HyVoid)

## Ongoing Support, Bug Fixes & Product Updates

As a flagship **Theseus Workshop** product, this workbook is actively maintained and continuously refined based on real-world user feedback. Use the channels below so we can resolve issues quickly and keep your workflow running smoothly:

- **Report a reproducible technical issue:** [Open a bug report](https://github.com/HyVoid/EPC-Project-Controls-Financial-Forecasting/issues/new?template=bug_report.yml). Include the affected workflow, Excel version/OS, and steps to reproduce.
- **Ask a usage question:** [Theseus Workshop Community Q&A](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions).
- **Suggest an improvement or discuss a use case:** [Share an idea](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas).
- **Follow product announcements & updates:** [Product Updates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates).

### Privacy & Safe Examples

Do not publish customer, supplier, employee, property-owner, traveler, tenant, transaction, booking, payment, or other confidential business information in public GitHub Issues or Discussions. Do not attach unredacted accounting exports, bank statements, invoices, contracts, identity documents, credentials, or complete operational datasets.

Use synthetic examples wherever possible. If a real-world example is necessary, remove direct and indirect identifiers and commercially sensitive values. Column names, fabricated sample rows, approximate row counts, exact error messages, and expected-versus-actual results are usually enough to reproduce a problem.

For any free browser-based demo, do not upload production data until you have independently reviewed the demo's current privacy and data-handling information and confirmed that its use is appropriate. This README does not claim that browser data is processed only on your device or is never transmitted or retained.

## License

This repository's documentation and open-source components are licensed under the **Apache License 2.0**. See the [LICENSE](LICENSE) file for the complete license terms.
