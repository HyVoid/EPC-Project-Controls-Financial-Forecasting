# EPC Project Controls & Financial Forecasting Toolkit (Excel EVM, EAC/ETC & Commitment Control)

<img width="1920" height="890" alt="EPC Project Controls and Financial Forecasting Dashboard Preview" src="https://github.com/user-attachments/assets/04841f82-d099-427f-bb04-954ccde3633d" />

[![Made by Theseus Workshop](https://img.shields.io/badge/Made%20by-Theseus%20Workshop-1F4E78)](https://theseusworkshop.com)
[![Apache License 2.0](https://img.shields.io/badge/Repo%20License-Apache%202.0-blue.svg)](LICENSE)
![Format](https://img.shields.io/badge/Format-Excel%20(.xlsx%2C%20No%20VBA)%20%2B%20Browser%20Trial-217346)
![Category](https://img.shields.io/badge/Category-Construction%20%26%20Project%20Controls-2251FF)
![Method](https://img.shields.io/badge/Model-EVM%20%2B%20EAC%2FETC%20%2B%20Commitments-success)

**An Excel-based EPC project controls and financial forecasting workbook for fixed-price and lump-sum contractors — built to answer one commercial question before handover: based on verified physical progress, actual expenditure, accruals, and open procurement commitments, what will this project actually cost, and how much gross margin will remain?**

Designed for EPC Project Managers, Project Controls Engineers, and Commercial Leads, the workbook reconciles multi-source accounting, procurement, and site progress exports into a dual-dimension $\text{WBS} \times \text{CBS}$ Earned Value Management (EVM) engine, three Estimate at Completion (EAC) scenarios, commitment-aware Estimate to Complete (ETC) tracking, and an 11-check data-governance gate — all in native Microsoft Excel with zero VBA macros.

> **Try the workflow:** 🌐 **[Open the Interactive Browser Trial Experience](https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/)**. Explore a representative EPC forecasting workflow in your browser to see how physical progress, actuals, and open commitments affect EAC and final margin. This browser trial demonstrates the problem-solving process; it does not include the full 9-sheet analysis, custom WBS-CBS reconciliation, or automated governance checks of the Excel workbook.
>
> **Use the Excel workbook:** 📥 **[Get the Downloadable Excel Toolkit (.xlsx)](https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=readme_hero)**. Built for ongoing weekly or monthly EPC reporting, local offline project files, custom $\text{WBS} \times \text{CBS}$ cost structures, 11 automated validation checks (`PASS` / `WARNING` / `BLOCKED`), and printable 16:9 executive summaries. Includes a 30-day, no-questions-asked money-back guarantee.

---

## Browser Trial Experience vs. Excel Toolkit at a Glance

This product is delivered as one complete Excel workbook (**EPC Project Controls & Financial Forecasting Toolkit**, `.xlsx`) paired with a free **Interactive Browser Trial Experience** hosted on GitHub Pages. The browser trial lets you test the core EPC forecasting logic on a guided scenario before adopting the workbook; the Excel Toolkit contains the full multi-sheet calculation engine, data-governance rules, and reusable monthly reporting system.

| Capability / Component | 🌐 Browser Trial Experience | 📥 Downloadable Excel Toolkit (`.xlsx`) |
|---|:---:|:---:|
| **Role & Best For** | Experiencing a representative EPC forecasting workflow and testing cost/schedule interactions | Running full weekly or monthly EPC project controls, offline reporting archives, and management reviews |
| **Access & Format** | Instant in browser (no signup or installation) | Native Microsoft Excel workbook (`.xlsx`), runs locally offline with zero VBA macros |
| **Save & Reuse Work** | Session-based scenario exploration only | Permanent local project files reused across reporting cycles with static PDF archiving |
| **WBS & CBS Cost Structure** | Guided, fixed representative structure | Full 9-sheet architecture supporting custom WBS hierarchy, CBS categories, and many-to-many $\text{WBS} \times \text{CBS}$ mapping |
| **EVM & Three-Scenario EAC/ETC Engine** | Simplified interactive demonstration of core logic | Complete leaf-node WBS EVM, WBS-CBS matrix reconciliation, and Budget-based / $\text{CPI}$ / $\text{CPI} \times \text{SPI}$ forecasting |
| **Commitment-Aware CBS Allocation** | Representative illustration | Full separation of verified vs. pending-verification POs (FX/unmapped isolation) and commitment-aware ETC allocation |
| **Data-Quality Governance Gate** | Basic guided input checks | All 11 automated validation checks (`CHK-01` to `CHK-11`) with `PASS` / `WARNING` / `BLOCKED` dashboard suppression |
| **Executive Dashboard & Slicers** | Basic browser output summary | Single-page 16:9 Executive Dashboard with S-Curve, WBS CPI-vs-SPI Matrix, interactive WBS/CBS slicers, and exception tracking |
| **Bundled Package** | Online walkthrough demo | Populated Solar + BESS Demo Workbook + Clean Blank Master + User Guide & Data Dictionary |
| **Commercial & Access Terms** | Free online trial experience | One-time purchase via Theseus Workshop (includes 30-day, no-questions-asked money-back guarantee) |

- 🌐 **Try the representative workflow:** [Launch the Interactive Browser Trial](https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/)
- 📥 **Get the complete analysis tool:** [Download the Excel Toolkit on Theseus Workshop](https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=readme_compare)

---

## What It Helps You Track

Fixed-price EPC margins rarely erode from a single obvious line item. They erode in the gaps between accounting actuals, uninvoiced site accruals, open purchase orders, and lagging physical completion. The table below maps the core commercial questions this workbook is built to resolve (the browser trial previews selected forecasting mechanics, while the Excel Toolkit runs the complete multi-sheet reconciliation):

| Commercial Question / Project Control Problem | What the Excel Workbook Handles | Output or Decision Supported |
|---|---|---|
| **Is the project genuinely under budget, or just under-earned?** | Separates verified physical progress (`tbl_Progress`) from cash outflow (`tbl_Actuals`) to compute native WBS Planned Value ($\text{PV}$), Earned Value ($\text{EV}$), Actual Cost ($\text{AC}$), $\text{CPI}$, and $\text{SPI}$. | Exposes early cost overruns and schedule drag hidden behind low ledger spend. |
| **What will the project actually cost at completion?** | Runs three transparent Estimate at Completion (EAC) formulas side by side (Budget-based, $\text{CPI}$-based, and $\text{CPI} \times \text{SPI}$ composite) with explicit zero-EV and boundary guards. | Gives leadership a defensible final-cost range and Variance at Completion ($\text{VAC}$) instead of a static remaining-budget assumption. |
| **How much remaining cost is already locked in under open POs and subcontracts?** | Reconciles open commitments (`tbl_Commitments`) against modeled $\text{ETC}$ without double-counting, isolating verified coverage from foreign-currency or unmapped POs pending verification. | Clarifies true **Uncommitted ETC** exposure and flags procurement records requiring commercial cleanup. |
| **Which work package (WBS) or cost type (CBS) is driving margin erosion?** | Maintains a validated many-to-many $\text{WBS} \times \text{CBS}$ matrix with commitment-aware ETC allocation and zero-difference three-layer reconciliation. | Lets managers slice by equipment, installation, labor, or subcontracting without changing total project EAC or profit. |
| **How much gross profit and margin will survive handover?** | Connects contract value, approved BAC, active EAC scenario, and reconciled cost exposure directly to the Executive Dashboard. | Tracks baseline vs. forecast gross profit and margin percentage before closeout. |
| **Can leadership trust the numbers before the monthly review?** | Executes 11 automated validation checks (`CHK-01` to `CHK-11`) for duplicate IDs, unmapped codes, invalid progress, currency mismatches, and row-capacity limits. | Switches the dashboard to `BLOCKED` and suppresses formal profit/EAC KPIs whenever critical input errors exist. |

---

## Quick Start Workflow

Because structured Excel Tables (`Ctrl + T`), auto-matching lookups, and validation checks are pre-wired into protected calculation layers, you do not need to rebuild formulas or drag fill handles down row by row each month.

> **Note on the Browser Trial vs. Excel Workflow:** Visitors can preview how physical progress, accruals, and open commitments shift EAC and margin inside the [Interactive Browser Trial](https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/). The four-step monthly reporting workflow below requires the downloadable **Excel Toolkit (`.xlsx`)**.

### Step 1 — Configure Project Controls & Master Structure Once (`01_CONTROL_PANEL` & `02_PROJECT_STRUCTURE`)

- Enter your contract value, project currency, reporting cutoff date, approved baseline version, active EAC forecasting model (`Budget-based`, `CPI`, or `CPI*SPI`), and CPI/SPI warning thresholds on `01_CONTROL_PANEL`.
- Define your WBS hierarchy (`tbl_WBS`), CBS cost categories (`tbl_CBS`), and many-to-many $\text{WBS} \times \text{CBS}$ budget allocation percentages (`tbl_WBS_CBS_Map`) on `02_PROJECT_STRUCTURE`. These rules govern every future reporting cutoff automatically.

### Step 2 — Paste Latest Cumulative Exports into Input Tables (`Sheets 03–06`)

- Clear only the light-blue editable input columns in **Budget Baseline (`03`)**, **Actual Cost (`04`)**, **Open Commitments (`05`)**, and **Progress & Schedule (`06`)**.
- Paste your latest cumulative ERP, accounting, procurement, and site progress exports using **Paste Values** (`Ctrl + Shift + V` or `Alt + E + S + V`).
- Structured Excel Tables expand automatically to keep helper checks and cross-sheet references synchronized without manual formula dragging.

### Step 3 — Refresh & Pass the 11-Check Governance Gate (`Ctrl + Alt + F5`)

- Press **`Ctrl + Alt + F5`** to recalculate the EVM engine (`07_EVM_ENGINE`), three-scenario forecast engine (`08_FORECAST_ENGINE`), and dashboard slicers.
- Check the global status banner on `01_CONTROL_PANEL` to confirm **`PASS`**. If a duplicate transaction ID, unmapped WBS/CBS code, foreign-currency PO mismatch, or out-of-range progress percentage enters from a source export, the 11 automated checks flag the exact exception before the meeting starts.

### Step 4 — Review Decision Priorities & Export the Monthly Report (`09_EXECUTIVE_DASHBOARD`)

- Open the single-page 16:9 **Executive Dashboard** to review reconciled **BAC vs. EAC, Remaining ETC, Verified vs. Pending PO Coverage, S-Curve, WBS CPI-vs-SPI Performance Matrix, and Forecast Gross Margin**.
- Use the interactive **WBS and CBS slicers** to isolate which work package or cost category is driving an overrun, then export a clean static PDF report for leadership archives.

> **Why cumulative replacement — and what is the trade-off?**
> Replacing full cumulative datasets each cycle keeps the workbook lightweight, prevents duplicate-row append errors, and requires zero database administration. The explicit trade-off: while cumulative Actual Cost curves reconstruct automatically from transaction dates, overwriting prior periods means **past-period CPI/SPI/EAC forecast snapshots are not automatically stored inside the core P0 workflow**. Teams needing month-over-month forecast trend charts can log one summary row per cycle into an optional snapshot table (documented under Technical Details).

---

## The Business Logic & Methodology

### The Industry Logic Behind EPC Cost Forecasting (and 4 Structural Blind Spots)

> **An accounting ledger records what has already been paid or posted; a project-control forecast estimates what the completed contract will ultimately cost before handover.**

Fixed-price and lump-sum EPC contracts rarely lose commercial control because project teams lack spreadsheets. They lose control because accounting ledgers, procurement logs, and site progress updates each report a different slice of reality without reconciling them into one commercial forecast.

Consider a fixed-price EPC contract with a **USD 10,000,000** contract value and an **USD 8,500,000** approved project budget (BAC). Midway through execution, the accounting ledger shows **USD 5,000,000** in posted expenditure. Comparing budget against spend alone leaves **USD 3,500,000** seemingly unspent — suggesting the job is comfortable. Yet that ledger balance cannot answer how much verified physical work was earned, how much cost is already locked under open purchase orders, or what the remaining scope will cost at current execution efficiency.

Once physical progress, accruals, and open commitments are reconciled together, that same "under-budget" project may already be tracking toward a **USD 9,000,000** Estimate at Completion (EAC):

| Financial Indicator | Accounting Ledger View | Reconciled Project-Control View |
|---|---:|---:|
| Contract Value | USD 10,000,000 | USD 10,000,000 |
| Approved Budget (BAC) | USD 8,500,000 | USD 8,500,000 |
| Posted Actual Expenditure | USD 5,000,000 | USD 5,000,000 |
| Remaining Budget / Forecast Final Cost (EAC) | USD 3,500,000 unspent | **USD 9,000,000 EAC** |
| Forecast Cost Variance (VAC) | Not visible | **-USD 500,000 overrun** |
| Forecast Gross Profit & Margin | Assumed USD 1,500,000 (15.0%) | **USD 1,000,000 (10.0%)** |

This architecture was distilled from the monthly control workflows required of **Senior Project Controls Specialists** managing fixed-price utility-scale Solar PV and Battery Energy Storage (BESS) EPC contracts — bringing enterprise-style reconciliation discipline into a transparent Excel layer for teams operating without a dedicated controls software rollout.

Even practitioners familiar with EVM formulas regularly run into four structural blind spots during month-end closeout:

#### Blind Spot 1 — Reading Budget Consumption as Physical Progress ("Spend-as-Progress")

- **What happens in practice:** Equipment deposits, mobilization milestones, or front-loaded subcontractor invoices consume cash faster (or slower) than verified physical installation on site.
- **Why the common approach fails:** Treating 50% budget spent as 50% physical completion conflates cash flow with earned scope.
- **Illustrative numerical check:** Suppose a work package has $\text{BAC} = 1{,}000{,}000$, Planned Value ($\text{PV}$) $= 600{,}000$, Earned Value ($\text{EV}$) $= 400{,}000$, and Actual Cost ($\text{AC}$) $= 500{,}000$:
  $$\text{CPI} = \frac{400{,}000}{500{,}000} = 0.80, \qquad \text{SPI} = \frac{400{,}000}{600{,}000} = 0.67$$
- **The consequence:** Spending 50% of budget to earn 40% of scope against a 60% baseline plan masks simultaneous cost erosion and schedule drag until late in construction.
- **How this workbook addresses it:** Physical progress is captured strictly in `06_PROGRESS_SCHEDULE` independent of accounting actuals, calculating native WBS Earned Value directly at the leaf level.

#### Blind Spot 2 — Flat WBS/CBS Lists and Unweighted CPI Averages ("Flat Average Distortion")

- **What happens in practice:** Teams collapse WBS work packages and CBS cost types into one flat list, or take a simple arithmetic average of package CPIs to summarize project health.
- **Why the common approach fails:** Work packages carry vastly different monetary weights, and one WBS package typically spans multiple CBS categories (equipment, civil, electrical, subcontracting).
- **Illustrative numerical check:**

| Work Package | Earned Value (EV) | Actual Cost (AC) | Package CPI |
|---|---:|---:|---:|
| WBS A (Major Equipment & Install) | USD 900,000 | USD 1,000,000 | 0.90 |
| WBS B (Minor Site Prep) | USD 10,000 | USD 5,000 | 2.00 |

  - Arithmetic average of package CPIs: $(0.90 + 2.00) / 2 = 1.45$ *(misleadingly optimistic)*
  - Aggregated project CPI from monetary totals:
    $$\text{Project CPI} = \frac{900{,}000 + 10{,}000}{1{,}000{,}000 + 5{,}000} = \frac{910{,}000}{1{,}005{,}000} \approx 0.905$$
- **The consequence:** A small favorable package hides a material overrun in a major equipment or installation package.
- **How this workbook addresses it:** Computes all project- and category-level indices exclusively from aggregated monetary totals across validated WBS leaf nodes and a separate many-to-many $\text{WBS} \times \text{CBS}$ mapping matrix.

#### Blind Spot 3 — Double-Counting Actuals, Accruals, Open Commitments, and ETC ("Overlapping Buckets")

- **What happens in practice:** Cost controllers pull posted actuals, period-end accruals, open PO logs, and remaining estimates into one sheet and sum them to estimate final cost.
- **Why the common approach fails:** Those four figures represent overlapping cost states rather than mutually exclusive buckets. Summing $\text{AC} + \text{Accrual} + \text{Commitment} + \text{ETC}$ inflates the forecast through double counting.
- **The consequence:** Forecasts swing wildly month to month, causing leadership to distrust cost reports and ignore real overrun signals.
- **How this workbook addresses it:** Eligible net accruals enter $\text{AC}$ only when enabled (with invoiced prior accruals excluded); $\text{EAC}$ is modeled as total final cost with $\text{ETC} = \max(0, \text{EAC} - \text{AC})$; verified open commitments reconcile *against* $\text{ETC}$ to isolate **Uncommitted ETC** ($\max(0, \text{ETC} - \text{Eligible Open Commitments})$) and are never added again on top of $\text{EAC}$.

#### Blind Spot 4 — Assuming Zero Remaining Budget Means Zero Remaining Cost ("Exhausted-Budget Blindness")

- **What happens in practice:** When breaking down a work package's modeled remaining cost ($\text{ETC}$) across CBS categories, spreadsheets often allocate $\text{ETC}$ strictly in proportion to each category's remaining budget.
- **Why the common approach fails:** A CBS category that has already exceeded its approved budget frequently still holds valid open purchase orders.
- **Illustrative numerical check:** Consider one WBS with two cost categories and total modeled remaining cost $\text{ETC}_{\text{WBS}} = 100{,}000$:

| Metric | CBS A (Over Budget) | CBS B (Under Budget) |
|---|---:|---:|
| Approved Budget (BAC) | USD 100,000 | USD 100,000 |
| Actual Cost to Date (AC) | USD 120,000 | USD 60,000 |
| Eligible Open Commitments | USD 50,000 | USD 20,000 |
| Remaining Budget ($\max(0, \text{BAC} - \text{AC})$) | USD 0 | USD 40,000 |

  - Remaining-budget allocation assigns **USD 0** future cost to CBS A despite its USD 50,000 open PO.
  - Using a **Commitment-Aware Allocation Base** ($\text{Alloc\_Base} = \max(\text{Rem\_Budget}, \text{Eligible\_Open\_Comm})$):
    $$\text{CBS A Base} = 50{,}000, \qquad \text{CBS B Base} = 40{,}000, \qquad \text{Total Base} = 90{,}000$$
    $$\text{CBS A ETC} = 100{,}000 \times \frac{50{,}000}{90{,}000} \approx 55{,}555.56, \qquad \text{CBS B ETC} = 100{,}000 \times \frac{40{,}000}{90{,}000} \approx 44{,}444.44$$
- **The consequence:** Over-budget cost categories appear artificially "finished" while active PO invoices continue arriving.
- **How this workbook addresses it:** Allocates WBS ETC across CBS lines using the commitment-aware base so active obligations remain visible while total CBS ETC still reconciles to the penny with WBS ETC.

---

### Why Understanding EVM Formulas Is Easy — But Applying Them Manually Breaks Down

Each EVM or commitment rule looks straightforward in isolation. In live month-end reporting, friction appears when multiple exports, hierarchies, and currencies must stay synchronized inside one workbook:

| Interacting Factor | What Goes Wrong in a DIY Spreadsheet / Manual Process | How This Workbook Handles It |
|---|---|---|
| **WBS Hierarchy Rollups** | Parent summary rows and child leaf rows get summed together, silently doubling BAC, EV, or AC. | Aggregates project totals strictly from flagged leaf nodes (`Is_Leaf_Node = "Yes"`). |
| **Many-to-Many $\text{WBS} \times \text{CBS}$ Splits** | Allocation percentages drift above or below 100% after scope updates, causing WBS totals and CBS totals to disagree. | Enforces 100% allocation validation (`CHK-11`) and three-layer zero-difference reconciliation (`CHK-05`). |
| **Actuals, Accruals & Open POs** | Uninvoiced accruals and open POs overlap with posted ERP actuals, inflating EAC or hiding uncommitted exposure. | Separates posted actuals/accruals in `AC`, derives `ETC` from `EAC`, and nets only verified open POs against `ETC`. |
| **Foreign-Currency & Unmapped POs** | Unconverted FX purchase orders or typos in cost codes quietly distort project-currency totals or falsely reduce uncommitted ETC. | Isolates currency-mismatched and unmapped POs into `Pending_Verify_Comm` via `CHK-08` and `CHK-09` so they never corrupt verified coverage. |
| **Zero-EV & Early-Stage Work Packages** | Unstarted packages (`EV = 0`) trigger `#DIV/0!` errors across CPI/SPI formulas, breaking downstream summary cards and charts. | Built-in `IF` / `IFERROR` fallback guards and index capping protect all three EAC models from broken formulas. |
| **Month-End Export Drift & Truncation** | Pasting longer ERP exports leaves helper formulas un-copied or silently drops rows beyond a fixed formula range. | Uses structured Excel Tables (`Ctrl + T`) for inputs and `CHK-11` row-capacity governance so active rows are never silently truncated. |

---

### Everyday DIY Spreadsheets vs. This Workbook

| Real-World Challenge | Common DIY / Manual Approach | How This Workbook Handles It |
|---|---|---|
| **Monthly data refresh** | Copying formulas down, relinking tabs, and reconciling broken references after every ERP and PO export. | Cumulative Paste Values into blue table columns (`Sheets 03–06`) followed by a single `Ctrl + Alt + F5` refresh. |
| **Testing forecast assumptions** | Maintaining one hard-coded "best guess" final cost column or duplicating files to test schedule-pressure scenarios. | Calculates Budget-based, $\text{CPI}$-based, and $\text{CPI} \times \text{SPI}$ EAC models simultaneously on `08_FORECAST_ENGINE`, selectable from `01_CONTROL_PANEL`. |
| **Catching corrupted source data** | Spotting duplicate invoices, 120% progress entries, or unmapped codes manually — often *during* the review meeting. | Runs 11 automated checks (`CHK-01` to `CHK-11`) and switches `09_EXECUTIVE_DASHBOARD` to `BLOCKED` if a critical rule fails. |
| **Executive communication** | Assembling ad-hoc slides from multiple tabs whose WBS and CBS subtotals do not quite match. | Single-page 16:9 Executive Dashboard with reconciled KPIs, S-Curve, CPI-vs-SPI Matrix, and interactive WBS/CBS slicers ready for static PDF export. |

---

### Five Connected Control Pillars

1. **Native WBS Earned Value Management (EVM):** Measures physical completion independently of cash outflow at the WBS leaf level to calculate $\text{PV}$, $\text{EV}$, $\text{AC}$, $\text{CV}$, $\text{SV}$, $\text{CPI}$, $\text{SPI}$, and $\text{TCPI}$. By default, CBS earned value is derived transparently from approved $\text{WBS} \times \text{CBS}$ budget allocations (with an optional mode for independent CBS physical progress when measured data exists).
2. **Three-Scenario EAC Forecasting:** Evaluates three transparent Estimate at Completion models side by side so leadership can test assumptions rather than relying on one opaque figure:
   - **Budget-based:** $\text{EAC} = \text{AC} + \max(0, \text{BAC} - \text{EV})$ *(remaining scope finishes at original budgeted efficiency)*
   - **$\text{CPI}$-based:** $\text{EAC} = \text{AC} + \frac{\max(0, \text{BAC} - \text{EV})}{\text{CPI}}$ *(current cost efficiency continues)*
   - **$\text{CPI} \times \text{SPI}$ Composite:** $\text{EAC} = \text{AC} + \frac{\max(0, \text{BAC} - \text{EV})}{\text{CPI} \times \text{SPI}}$ *(sensitivity assumption reflecting combined cost and schedule pressure — evaluated against contract realities rather than treated as an automatic law)*
3. **Commitment-Aware Cost Reconciliation:** Separates verified open commitments (matching project currency and mapped WBS-CBS scope) from pending-verification items so unverified FX or unmapped POs never falsely reduce uncommitted ETC.
4. **Three-Layer $\text{WBS} \times \text{CBS}$ Reconciliation:** Enforces zero-difference reconciliation across WBS totals, the $\text{WBS} \times \text{CBS}$ matrix, and CBS totals — ensuring that drilling down by equipment, labor, or subcontracting never alters overall project figures.
5. **11-Check Governance Gate (`PASS` / `WARNING` / `BLOCKED`):** Runs 11 mandatory pre-publication checks on every refresh. If any critical check fails, the Executive Dashboard switches to `BLOCKED` and suppresses formal EAC, ETC, profit, and margin cards until the source exception is resolved.

---

### Worked Example: Fixed-Price Solar + BESS EPC Project

**Project Setup:** Fixed-price Solar + Battery Storage EPC contract | Contract Value: USD 10,000,000 | Approved BAC: USD 8,500,000 | Reporting Date: June 30, 2026 | Accruals Included: Yes.

#### 1. Execution Position at Cutoff

| Metric | Value | Practical Meaning |
|---|---:|---|
| Planned Value ($\text{PV}$) | USD 5,000,000 | Scope scheduled for completion by June 30 |
| Earned Value ($\text{EV}$) | USD 4,500,000 | Budgeted value of verified physical work completed |
| Actual Cost ($\text{AC}$) | USD 4,500,000 | USD 4,400,000 posted actuals + USD 100,000 eligible accrual |
| Cost Performance Index ($\text{CPI}$) | **1.00** | Cost efficiency is currently on budget |
| Schedule Performance Index ($\text{SPI}$) | **0.90** | Physical progress is 10% behind baseline schedule |

#### 2. Comparing the Three EAC Scenarios

- **Budget-based EAC:** USD 8,500,000 *(assumes schedule delay causes zero cost overrun)*
- **$\text{CPI}$-based EAC:** USD 8,500,000 *(assumes current $1.00$ cost efficiency holds to closeout)*
- **$\text{CPI} \times \text{SPI}$ Composite EAC:** $4{,}500{,}000 + \frac{4{,}000{,}000}{1.00 \times 0.90} \approx \text{USD } 8{,}944{,}444$ *(illustrates potential cost pressure if schedule recovery requires overtime or acceleration)*

#### 3. Reconciling Open Procurement Commitments

Suppose the procurement export lists **USD 2,750,000** in open purchase orders:
- **USD 2,500,000** — Valid currency & mapped WBS-CBS scope *(eligible for automatic ETC coverage)*
- **USD 150,000** — Foreign-currency mismatch *(isolated as pending verification)*
- **USD 100,000** — Unmapped WBS-CBS code *(isolated as pending verification)*

Under the conservative **$\text{CPI} \times \text{SPI}$** view ($\text{EAC} \approx \text{USD } 8{,}944{,}444$):
- **Modeled Remaining Cost ($\text{ETC}$):** $\approx \text{USD } 4{,}444{,}444$
- **Covered by Verified Commitments:** USD 2,500,000
- **Uncommitted ETC Exposure:** $\approx \text{USD } 1{,}944{,}444$ *(portion of remaining forecast not yet backed by verified POs — never added on top of EAC)*
- **Forecast Profit & Margin:** $\approx$ **USD 1,055,556 (10.56%)** compared against the original 15.0% baseline margin.

**Resulting Management Clarity:** Even though $\text{CPI}$ looks clean at $1.00$, the project team immediately identifies three concrete actions: (1) address the 10% schedule lag before acceleration costs materialize, (2) monitor the USD 444,444 overrun sensitivity signaled by the $\text{CPI} \times \text{SPI}$ model, and (3) resolve the USD 250,000 in unverified commitments before relying on full commitment coverage.

---

## Who This Workbook Is Built For & Supported Scenarios

### Target Users & Typical Applications

This workbook is designed for practitioners and teams executing **fixed-price, lump-sum, or turnkey EPC contracts** (such as Solar PV, BESS, industrial facilities, utilities, and civil/MEP packages) where cost overruns directly erode contractor margin:

- **EPC Project Managers & Project Directors** who need one reconciled commercial view of cost, progress, open commitments, and expected final profit before monthly reviews.
- **Project Controls & Cost Engineers** consolidating disconnected ERP accounting, procurement, and site progress exports into auditable EVM and EAC reports.
- **Commercial & Finance Leads** monitoring contract margin erosion, verified vs. unverified commitments, and remaining uncommitted cost exposure.
- **Small and Mid-Sized EPC Contractors** seeking structured, audit-ready financial forecasting in Microsoft Excel without the cost or implementation overhead of an enterprise controls suite.

### Honest Scope & Three-Tier Capability Boundaries

- **✅ What This Workbook Handles (In Scope — Core P0):** Standardized cumulative data consolidation, WBS-CBS mapping checks, non-overlapping reconciliation of actuals/accruals/commitments, native WBS EVM, three-scenario EAC/ETC forecasting, commitment-aware CBS allocation, 11-check validation governance, and single-page executive reporting.
- **⚠️ What Requires Your Project & Commercial Judgment (Shared Responsibility):** Defining formal WBS/CBS coding standards, measuring physical progress accurately on site, confirming accrual cutoffs and revenue recognition rules, validating foreign-currency or unmapped POs, selecting the appropriate EAC assumption, approving contract variations, and driving field corrective actions.
- **❌ What It Is Not Built to Replace (Out of Scope):** This workbook acts as an independent decision-support consolidation layer — it does not replace Primavera P6 critical-path scheduling, enterprise ERP/accounting databases, multi-user real-time approval workflows, certified quantity surveying, formal financial audits, or legal/contractual claims sign-off.

### Software Compatibility & Release Scope

- **Excel Compatibility:** Recommended on **Microsoft Excel 365** or **Excel 2021+**. Core formulas are engineered for **Excel 2019+** compatibility (`SUMIFS`, `COUNTIFS`, `INDEX/MATCH`; avoids `XLOOKUP`, `FILTER`, `LET`, volatile functions, and VBA macros).
- **Core P0 vs. Optional Extensions:** The core workbook focuses on reconciled EVM, three-scenario EAC/ETC, commitment coverage, profit/margin forecasting, and executive exception reporting. Time-phased cash flow assumptions, variation registers, risk/contingency logs, FX exposure modules, Power Query folder refresh, and historical snapshot tables are documented under Technical Details as clean optional extensions (and require dedicated source schedules — EAC is never substituted for a payment schedule).

---

## Technical Details

<details>
<summary><strong>Click to expand: 9-Sheet Architecture, Browser Trial Scope, Data Flow, Validation Rules (CHK-01 to CHK-11), Calculation Mechanics & Operating SOP</strong></summary>

### 1. Nine-Sheet One-Directional Workbook Architecture (Excel Toolkit)

The Excel workbook separates configuration, master data, cumulative source inputs, read-only calculation engines, and executive output to prevent circular dependencies.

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

> **Scope note for the GitHub Pages Browser Trial:** The browser trial (`https://hyvoid.github.io/EPC-Project-Controls-Financial-Forecasting/`) implements a lightweight, representative scenario interface to illustrate how physical progress, actuals, accruals, and commitments interact in EAC/ETC forecasting. It intentionally omits the full 9-sheet table architecture, custom multi-level WBS/CBS uploads, 11-check validation table (`tbl_Validation`), Power Query integration hooks, and printable 16:9 Excel dashboard.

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

- **No volatile functions:** Avoids `INDIRECT`, `OFFSET`, `TODAY()`, `NOW()`, and `CELL()`. All reporting cutoffs anchor to `rng_Reporting_Date`.
- **Structured tables & named ranges:** Uses native Excel Tables (`Ctrl + T`) and `rng_` named ranges for cross-sheet links rather than fragile cell coordinates.
- **Dynamic engine synchronization (Excel 2019+ safe):** Uses sequential helper columns (`Leaf_Seq` and `Active_Seq`) with `INDEX/MATCH` rather than dynamic-array-only functions. Initial capacity covers approx. 150 active WBS leaf nodes and 500 WBS-CBS mapping rows; `CHK-11` blocks the model if active records exceed engine capacity so rows are never silently truncated.
- **Color conventions:**
  - User inputs: Blue font, light blue fill (`#D9E1F2`)
  - Same-sheet formulas: Black font, white fill
  - Cross-sheet formulas: Green font, white fill
  - Helper & validation columns: Light yellow fill (`#FFF2CC`, protected)
  - Status indicators: Green (`PASS`), Yellow (`WARNING`), Red (`BLOCKED`)

### 3. Eleven Mandatory Validation Checks (`tbl_Validation`)

| Check ID | Validation Rule | Severity |
|---|---|---|
| `CHK-01` | Every source Project ID matches `rng_Project_ID`. | `BLOCKED` |
| `CHK-02` | Every referenced WBS ID exists in `tbl_WBS`. | `BLOCKED` |
| `CHK-03` | Every referenced CBS ID exists in `tbl_CBS`. | `BLOCKED` |
| `CHK-04` | No duplicate Transaction IDs, duplicate active baseline budget keys, or duplicate progress rows. | `BLOCKED` |
| `CHK-05` | WBS, WBS-CBS matrix, and CBS budget/cost totals reconcile to zero difference. | `BLOCKED` |
| `CHK-06` | Planned and actual physical progress values remain within $0\%$–$100\%$. | `BLOCKED` |
| `CHK-07` | Reporting date is populated and consistent with baseline dates (missing date always triggers `BLOCKED`). | `WARNING` / `BLOCKED` |
| `CHK-08` | Actual cost amounts are populated and currencies match `rng_Project_Currency`. | `BLOCKED` |
| `CHK-09` | Procurement balances, statuses (`Open` / `Partially Received` / `Closed` / `Cancelled`), currencies, and mapping scope are consistent. | `WARNING` |
| `CHK-10` | Project BAC is positive and actual costs posted against zero-budget WBS nodes are flagged. | `BLOCKED` |
| `CHK-11` | Active WBS-CBS allocations sum to $100\%$ per budgeted leaf node and fit within engine row capacity. | `BLOCKED` |

**Dashboard Governance Behavior:**
- `PASS`: Displays all validated KPIs, EAC, ETC, and profit margins.
- `WARNING`: Displays results alongside an explicit caution banner (e.g., pending FX commitments).
- `BLOCKED`: Suppresses formal EAC, ETC, forecast profit, and margin cards with `"BLOCKED — Check 01_CONTROL_PANEL"` so corrupted data is never presented as an authoritative forecast.

### 4. Key Calculation Mechanics

- **WBS Leaf-Node Protection:** Only leaf nodes (`Is_Leaf_Node = "Yes"`) aggregate into Project BAC, PV, EV, and AC — preventing parent-node double counting.
- **Accrual Double-Counting Protection:** Cumulative exports must contain all historical posted actuals plus only the *current period's* net outstanding accruals (previously accrued items that have subsequently been posted must be reversed or excluded).
- **Commitment Eligibility:** Only open commitments matching project currency and valid WBS-CBS mapping enter `Eligible_Comm_Coverage`. Closed/cancelled POs evaluate to zero; currency- or scope-mismatched POs remain visible as `Pending_Verify_Comm` and never offset uncommitted ETC.
- **Commitment-Aware ETC Allocation:** For each WBS-CBS row, `Alloc_Base = MAX(MAX(0, BAC - AC), Eligible_Open_Comm)`. WBS ETC is allocated proportionally by `Alloc_Base`, falling back to approved `Allocation_Pct` if all bases equal zero. Project totals always satisfy:
  $$\sum \text{EAC}_{\text{WBS}} = \sum \text{EAC}_{\text{Matrix}} = \sum \text{EAC}_{\text{CBS}}$$
- **Zero-EV & Boundary Fallbacks:** All three EAC models include explicit `IF`/`IFERROR` guards for unstarted work packages ($\text{EV} = 0$) and non-positive indices. $\text{CPI}$/$\text{SPI}$ values where $\text{EV} > 0$ and the denominator is zero are capped at `9.99` as a display convention and interpreted alongside raw monetary values.

### 5. Operating SOP: Cumulative Data Replacement

#### Standard Excel Table Replacement (No VBA Required)
1. In `01_CONTROL_PANEL`, update `Reporting_Date`, `Last_Update_Date`, `Baseline_Version`, `EAC_Method`, and set `Update_Status = Draft`.
2. Clear only the editable blue input columns in Sheets `03–06`, keeping headers and protected formula columns intact.
3. Paste the latest complete cumulative ERP, accounting, procurement, and progress exports using **Paste Values** (never append new cumulative exports underneath old ones).
4. Add any new WBS/CBS codes in `02_PROJECT_STRUCTURE` and verify allocations sum to $100\%$.
5. Press `Ctrl + Alt + F5`, inspect `tbl_Validation`, and resolve any `BLOCKED` items.
6. Set `Update_Status = Finalized` and export `09_EXECUTIVE_DASHBOARD` as a static PDF archive.

#### Optional Extensions & Power Query Automation (Phase 1 / Phase 2 Architecture)
- **Power Query Standardized Import:** Teams with consistent ERP export schemas can connect four queries (`pq_Budget`, `pq_Actuals`, `pq_Commitments`, `pq_Progress`) to a fixed folder (`rng_Source_Folder`) so monthly updates reduce to replacing source files and clicking `Data > Refresh All`.
- **Optional Financial & Historical Extensions:** The data model supports clean optional extensions without altering the core EVM/EAC calculation chain — including `tbl_History_Snapshot` (append-only month-end log for CPI/SPI/EAC trends), `tbl_Variations` (only `Approved` variations enter formal revenue), `tbl_Cashflow_Assumptions` (protected by a `NO PAYMENT PLAN PROVIDED` gate so EAC is never treated as payment timing), `tbl_Risks`, `tbl_Contingency`, and `tbl_FX`.

</details>

---

## Questions, Feedback & Ongoing Product Updates

This workbook is maintained and improved through practical field use and user feedback. If you use the tool, you can ask questions, suggest improvements, report technical issues, or follow product updates through the links below:

- **Questions & workflow fit:** [Ask a question](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Ideas & improvements:** [Suggest an improvement](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Report a bug or issue:** [Open the product issue form](https://github.com/HyVoid/EPC-Project-Controls-Financial-Forecasting/issues/new?template=bug-report.yml) *(please include the affected workflow, Excel version/OS, and steps to reproduce)*
- **Product updates & changelog:** [Follow product updates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

_Privacy reminder: Share synthetic or anonymized sample data only. Do not publish unredacted ERP/accounting exports, purchase order logs, subcontractor pricing, invoices, contract schedules, client or vendor identities, or confidential project financials in public GitHub Issues or Discussions. Column headers, fabricated sample rows, approximate row counts, exact error messages, and expected-versus-actual outputs are usually sufficient to reproduce an issue. For the browser trial experience, do not enter confidential production data unless you have independently reviewed its current data-handling behavior and confirmed it is appropriate for your use; this README does not claim that browser inputs are processed solely on your device or never transmitted or retained._

---

## About Theseus Workshop

**Practical Tools for Clearer Business Decisions.**

Theseus Workshop turns recurring operational and industry logic into editable, unlocked Excel workbooks and operational guides. We build focused spreadsheet systems for teams and independent operators who need traceable calculations in familiar tools.

- **Get this workbook:** [View EPC Project Controls in the Workshop](https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=readme_about)
- **Explore all nine domains on GitHub:** [Business Decision Toolbox](https://github.com/HyVoid/business-decision-toolbox)
- **Publisher standards and background:** [About Theseus Workshop](https://github.com/HyVoid/HyVoid)

### Companion Tools

- **[Construction Estimating & BOQ Pricing Workbench](https://github.com/HyVoid/construction-estimating):** Build structured Bills of Quantities (BOQ), unit-rate buildups, and pre-award cost estimates that feed cleanly into your post-award EPC project baseline.

---

## License

This repository's documentation and open-source repository components (including the browser trial source files where present) are licensed under the **Apache License 2.0**. See the [LICENSE](LICENSE) file for the complete license terms.

The downloadable commercial **EPC Project Controls & Financial Forecasting Toolkit (`.xlsx`)** distributed through Theseus Workshop is governed by its separate commercial purchase and license terms rather than the repository's Apache License 2.0.

---

## Keep Thinking with Theseus Workshop

Every repository in Theseus Workshop documents the logic behind a recurring operational decision. Pick up where it helps most:

1. **Put this method to work:** [View EPC Project Controls in the Workshop](https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=readme_about) to inspect workbook previews and download the editable Excel workbook.
2. **Read the logic behind the numbers:** [Explore Construction & Project Controls in the Journal](https://blog.theseusworkshop.com/solutions/construction-project-controls) for operational guides on scheduling rules, progress measurement, and construction cash curves.
3. **Look through other operational domains:** [Browse the Workshop](https://theseusworkshop.com/) to inspect editable workbooks and free starter sheets across nine domains. Buying is optional.
4. **Follow for the long term:** [Subscribe by email](https://theseusworkshop.com/subscribe) or follow the [RSS feed](https://blog.theseusworkshop.com/feed.xml) for quiet notes on new operational guides, free starter sheets, and domain workbooks.

---

**Theseus Workshop**  
*Stay Curious. Choose Thoughtfully. Deliver Reliably.*

Build the judgment everyday work rarely teaches.  
**Keep thinking with Theseus Workshop.**
