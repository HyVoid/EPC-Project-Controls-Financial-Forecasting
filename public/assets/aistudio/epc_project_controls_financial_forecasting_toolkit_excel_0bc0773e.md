# EPC Project Controls & Financial Forecasting Toolkit — Excel 工程实施方案

> **产品定位**：An Independent EPC Project Financial Performance & Forecasting Tool  
> **核心业务价值**：基于当前工程绩效、累计成本与采购承诺，客观回答 *“项目最终实际成本是多少？最终能留存多少利润？”*  
> **技术栈**：Microsoft Excel（推荐 Excel 365 / 2021+；核心公式层完全兼容 Excel 2019+，禁用易失性函数与复杂 VBA）+ 可选 Power Query 标准化导入层  
> **核心特征**：累计数据全量覆盖更新 | WBS $\times$ CBS 双维度归集 | WBS 原生 EVM 引擎 | 三模型 EAC/ETC 预测 | 强数据核验与有效性门禁（`PASS` / `WARNING` / `BLOCKED`）

---

## 一、总体架构与建模工程标准

在创建公式之前，技术团队须统一工作簿拓扑、对象命名及公式工程规范，确保模型在“全量覆盖替换数据”的长期运行中稳定、可审计、零断链。

### 1.1 工作簿 9 张核心工作表架构与数据流向

数据严格按 **单向无环流（DAG）** 流动，禁止计算层反向引用输出层，禁止输入表之间互相引用计算结果：

```text
[控制与主数据层]                  [数据输入层 (全量覆盖)]
01_CONTROL_PANEL  <------------+  03_BUDGET_BASELINE (BAC / PV)
02_PROJECT_STRUCTURE           |  04_ACTUAL_COST     (AC / Accrual)
        |                      |  05_COMMITMENTS     (Open PO)
        v                      |  06_PROGRESS_SCHEDULE (Physical % / Dates)
[校验回写至 01_CONTROL_PANEL] --+
        |
        v (仅当全局状态非 BLOCKED 时正式放行预测值)
[计算引擎层 (只读公式)]           [管理层输出层]
07_EVM_ENGINE      ----------> 08_FORECAST_ENGINE ----------> 09_EXECUTIVE_DASHBOARD
(WBS原生 + 矩阵 + CBS)          (EAC/ETC + 利润 + 现金流/风险)   (KPI门禁 + 图表 + 切片器下钻)
```

| 序号 | 工作表名称（Sheet Name） | 所属分组 | 核心职责 | 工作表保护策略 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | `01_CONTROL_PANEL` | 控制与主数据 | 全局参数配置、模型切换、11 项数据核验面板、全局有效性状态门禁 | 仅解锁蓝色参数输入单元格，其余锁定 |
| 02 | `02_PROJECT_STRUCTURE` | 控制与主数据 | 维护 `WBS`、`CBS` 主数据及多对多映射比例表 | 解锁主数据输入列，锁定校验列 |
| 03 | `03_BUDGET_BASELINE` | 数据输入层 | 维护批准总预算与分期间计划基线（支持多基线版本留痕） | 左侧输入列解锁，右侧辅助/校验列锁定 |
| 04 | `04_ACTUAL_COST` | 数据输入层 | 全量覆盖导入累计实际成本与应计明细，实时捕获未匹配异常交易 | 左侧输入列解锁，右侧辅助/校验列锁定 |
| 05 | `05_COMMITMENTS` | 数据输入层 | 全量覆盖导入最新采购承诺、未履行余额及范围/币种核验 | 左侧输入列解锁，右侧辅助/校验列锁定 |
| 06 | `06_PROGRESS_SCHEDULE` | 数据输入层 | 全量覆盖导入 WBS 物理完成进度与基线/预测工期 | 左侧输入列解锁，右侧辅助/校验列锁定 |
| 07 | `07_EVM_ENGINE` | 计算引擎层 | 第一层 WBS 原生 EVM、第二层 WBS $\times$ CBS 双维度矩阵及 CBS 汇总 | 全表锁定（只读公式层） |
| 08 | `08_FORECAST_ENGINE` | 计算引擎层 | 三模型 EAC/ETC 预测、CBS 分摊、承诺覆盖核验、利润及 P1 现金流/风险 | 仅解锁 P1 手工输入区，计算区全锁定 |
| 09 | `09_EXECUTIVE_DASHBOARD` | 管理层输出 | CEO / 项目总监决策驾驶舱、KPI 门禁卡片、可视化图表与异常预警 | 全表锁定（勾选允许操作透视表与切片器） |

### 1.2 对象命名规范（Naming Conventions）

1. **Excel 超级表（Tables，前缀 `tbl_`）**：所有结构化明细与引擎表必须通过 `Ctrl + T` 创建，确保数据增减时公式区域自动伸缩：
   - 主数据表：`tbl_WBS`、`tbl_CBS`、`tbl_WBS_CBS_Map`
   - 输入数据表：`tbl_Budget`、`tbl_Actuals`、`tbl_Commitments`、`tbl_Progress`、`tbl_Schedule`（可选独立 CBS 进度表 `tbl_Progress_CBS`）
   - 核验与引擎表：`tbl_Validation`、`tbl_EVM_WBS`、`tbl_EVM_Matrix`、`tbl_EVM_CBS`、`tbl_Forecast_WBS`、`tbl_Forecast_Matrix`、`tbl_Forecast_CBS`
   - P1 扩展表：`tbl_Cashflow_Assumptions`、`tbl_Variations`、`tbl_Risks`、`tbl_Contingency`、`tbl_FX`
   - 图表辅助表（置于 `08_FORECAST_ENGINE` 隐藏/折叠区或专用区域）：`tbl_Chart_Scurve`、`tbl_Chart_CBS_Stack`
2. **名称管理器（Named Ranges，前缀 `rng_`）**：所有全局控制参数、汇总 KPI 与校验状态必须定义具名区域，严禁在跨表公式中硬编码如 `'01_CONTROL_PANEL'!$C$10` 的坐标。
3. **视觉与金融建模色彩规范**：
   - **蓝色字体 + 浅蓝底色（`#D9E1F2`）**：手工录入/覆盖粘贴输入区
   - **黑色字体 + 白色底色**：同表计算公式
   - **绿色字体 + 白色底色**：跨表引用公式
   - **深蓝灰底色（`#1F4E78`）+ 白色粗体**：主表头与功能区块标题
   - **浅黄底色（`#FFF2CC`）+ 棕色文字**：模型内部辅助键与校验列（支持按列分组折叠，不建议完全隐藏以免排错困难）
   - **红绿灯条件格式**：`PASS` / `OK`（绿底深绿字）、`WARNING` / `REVIEW`（黄底深棕字）、`BLOCKED` / `ALERT`（红底深红字）

### 1.3 公式工程铁律与引擎行同步机制

- **禁用易失性函数**：严禁使用 `INDIRECT`、`OFFSET`、`TODAY()`、`NOW()`、`CELL()`。报告截止日严格取自 `rng_Reporting_Date`。
- **结构化引用优先**：跨表归集统一采用 `SUMIFS`、`COUNTIFS`、`INDEX/MATCH`，零除与未启动工作包必须显式兜底，杜绝 `#DIV/0!`、`#N/A`、`#VALUE!` 渗入管理层视图。
- **引擎表行数自动同步机制（关键工程落地细节）**：
  - `tbl_EVM_WBS`、`tbl_Forecast_WBS` 需与 `tbl_WBS` 中的叶节点一一对应；`tbl_EVM_Matrix`、`tbl_Forecast_Matrix` 需与 `tbl_WBS_CBS_Map` 的有效组合一一对应。
  - **推荐兼容实现方案（兼容 Excel 2019+）**：
    1. 在 `tbl_WBS` 增加辅助序号列 `Leaf_Seq`：`=IF([@[Is_Leaf_Node]]="Yes", COUNTIFS($F$5:F5, "Yes"), 0)`；
    2. 在 `tbl_WBS_CBS_Map` 增加辅助序号列 `Active_Seq`：`=IF([@[Active_Flag]]="Yes", COUNTIFS($F$5:F5, "Yes"), 0)`；
    3. 在 `tbl_EVM_WBS`（预设如 150 行容量）与 `tbl_EVM_Matrix`（预设如 500 行容量）中，利用行号顺序通过 `INDEX/MATCH` 自动拉取对应有效主键，超出有效条数的行返回 `""` 且数值列返回 `0`；
    4. 在 `01_CONTROL_PANEL` 增加容量守护检查（内置于 `CHK-11`）：若 `MAX(tbl_WBS[Leaf_Seq]) > ROWS(tbl_EVM_WBS)` 或 `MAX(tbl_WBS_CBS_Map[Active_Seq]) > ROWS(tbl_EVM_Matrix)`，立即触发 `BLOCKED` 提示管理员向下拖拽扩展引擎表行数，彻底杜绝数据被静默截断。

---

## 二、9 张核心工作表详细实施规格

### 2.1 Sheet 01 — `01_CONTROL_PANEL`（项目参数与核验总控）

#### A. 全局参数配置区（建议区域：`A4:D22`）

| 单元格 | 名称管理器（Named Range） | 字段标签 | 类型 / 数据验证 | 规则与说明 |
| :--- | :--- | :--- | :--- | :--- |
| `C5` | `rng_Project_ID` | `Project_ID` | 文本输入 | 全局唯一项目编号（如 `EPC-SOLAR-001`） |
| `C6` | `rng_Project_Name` | `Project_Name` | 文本输入 | 项目全称 |
| `C7` | `rng_Contract_Type` | `Contract_Type` | 下拉列表 | `Fixed-price` / `Lump-sum EPC` |
| `C8` | `rng_Contract_Value` | `Contract_Value` | 数值输入（$>0$） | 原始合同总金额 |
| `C9` | `rng_Project_Currency` | `Project_Currency` | 下拉列表 | `USD` / `EUR` / `CNY` / `JPY` / `AUD` 等 |
| `C10` | `rng_Reporting_Date` | `Reporting_Date` | 日期输入 | 当前报告截止日（驱动 `PV` 与 `AC` 截止口径） |
| `C11` | `rng_Baseline_Version` | `Baseline_Version` | 文本输入 | 当前生效批准基线版本号（如 `BL-V1.0`） |
| `C12` | `rng_EAC_Method` | `EAC_Method` | 下拉列表 | `CPI` / `CPI*SPI` / `Budget-based`（避免特殊乘号，便于键入与匹配） |
| `C13` | `rng_CPI_Threshold` | `CPI_Threshold` | 数值输入（如 `0.95`） | 客户自定义 CPI 预警阈值（非强制管理制度） |
| `C14` | `rng_SPI_Threshold` | `SPI_Threshold` | 数值输入（如 `0.95`） | 客户自定义 SPI 预警阈值 |
| `C15` | `rng_Include_Accruals` | `Include_Accruals` | 下拉列表 | `Yes` / `No`（按客户财务口径决定 EVM 的 AC 是否纳入应计成本） |
| `C16` | `rng_CBS_EV_Mode` | `CBS_EV_Mode` | 下拉列表 | `Allocated (Default)` / `Independent CBS` |
| `C17` | `rng_Forecast_Confidence` | `Forecast_Confidence` | 下拉列表（人工复核） | `High` / `Medium` / `Low` / `Under Review`（由项目控制工程师确认） |
| `C18` | `rng_Last_Update_Date` | `Last_Update_Date` | 日期输入 | 上次累计数据覆盖导入日期 |
| `C19` | `rng_Update_Status` | `Update_Status` | 下拉列表 | `Draft` / `Data Imported` / `Ready for Review` / `Finalized` |

#### B. 系统状态与门禁总控区（建议区域：`F4:I12`）

| 名称管理器 | 指标名称 | Excel 公式逻辑 |
| :--- | :--- | :--- |
| `rng_Blocked_Count` | 致命错误项数（`BLOCKED`） | `=COUNTIFS(tbl_Validation[Status], "BLOCKED")` |
| `rng_Warning_Count` | 警告提示项数（`WARNING`） | `=COUNTIFS(tbl_Validation[Status], "WARNING")` |
| `rng_Validation_Status` | 数据核验状态 | `=IF(rng_Blocked_Count>0, "FAILED ("&rng_Blocked_Count&" BLOCKED)", IF(rng_Warning_Count>0, "PASSED WITH WARNINGS ("&rng_Warning_Count&")", "ALL CHECKS PASSED"))` |
| `rng_EVM_Ready` | 是否具备完整 EVM 条件 | `=IF(AND(SUM(tbl_EVM_WBS[BAC])>0, SUM(tbl_EVM_WBS[PV])>0, SUM(tbl_EVM_WBS[EV])>=0, rng_Blocked_Count=0), "YES - FULL EVM READY", "NO - INCOMPLETE")` |
| `rng_Model_Status` | **全局模型有效性状态** | `=IF(rng_Blocked_Count>0, "BLOCKED", IF(rng_Warning_Count>0, "WARNING", "PASS"))` |
| `rng_Effective_Confidence` | 最终输出置信度评级 | `=IF(rng_Model_Status="BLOCKED", "INVALID (BLOCKED)", IF(rng_Model_Status="WARNING", "CAUTION - "&rng_Forecast_Confidence, rng_Forecast_Confidence))` |

#### C. 11 项强制前置数据核验表（`tbl_Validation`，建议区域：`A25:H36`）

全面落实需求第 3.2 节与第 8.1 节的勾稽及质量控制规则：

| Check_ID | 检查项 | 严重级别 | `Error_Count` 核心 Excel 公式 | `Status` 输出公式 |
| :--- | :--- | :--- | :--- | :--- |
| `CHK-01` | Project ID 一致性 | `BLOCKED` | `=COUNTIF(tbl_Budget[Project_ID], "<>"&rng_Project_ID)`（若其他输入表含 `Project_ID` 一并累加） | `=IF([@[Error_Count]]>0, [@Severity], "PASS")` |
| `CHK-02` | WBS ID 主数据存在性 | `BLOCKED` | `=SUM(tbl_Budget[Err_WBS]) + SUM(tbl_Actuals[Err_WBS]) + SUM(tbl_Commitments[Err_WBS]) + SUM(tbl_Progress[Err_WBS]) + SUM(tbl_Schedule[Err_WBS])` | 同上 |
| `CHK-03` | CBS ID 主数据存在性 | `BLOCKED` | `=SUM(tbl_Budget[Err_CBS]) + SUM(tbl_Actuals[Err_CBS]) + SUM(tbl_Commitments[Err_CBS])` | 同上 |
| `CHK-04` | 交易唯一编号重复检查 | `BLOCKED` | `=SUM(tbl_Actuals[Err_Dup_Txn]) + SUM(tbl_Budget[Err_Dup_Budget]) + SUM(tbl_Progress[Err_Dup_WBS])` | 同上 |
| `CHK-05` | WBS / CBS 预算勾稽检查 | `BLOCKED` | `=IF(OR(ABS(SUM(tbl_WBS[BAC])-SUM(tbl_WBS_CBS_Map[Budget_Allocation]))>0.01, ABS(SUM(tbl_WBS[BAC])-SUMIFS(tbl_Budget[Planned_Value],tbl_Budget[Is_Active_BL],1))>0.01, SUM(tbl_EVM_CBS[Recon_Diff])>0.01), 1, 0)` | 同上 |
| `CHK-06` | 物理进度有效范围（$0\text{--}100\%$） | `BLOCKED` | `=COUNTIFS(tbl_Progress[Actual_Progress],"<0") + COUNTIFS(tbl_Progress[Actual_Progress],">1") + COUNTIFS(tbl_Progress[Planned_Progress],"<0") + COUNTIFS(tbl_Progress[Planned_Progress],">1")` | 同上 |
| `CHK-07` | 报告日期与基线日期检查 | `WARNING`（可切换 `BLOCKED`） | `=IF(OR(ISBLANK(rng_Reporting_Date), rng_Reporting_Date < MIN(tbl_Schedule[Baseline_Start])), 1, 0)` | 同上（注：若 `Reporting_Date` 为空直接输出 `BLOCKED`） |
| `CHK-08` | 实际成本金额与币种完整性 | `BLOCKED` | `=COUNTBLANK(tbl_Actuals[Amount]) + COUNTIF(tbl_Actuals[Currency], "<>"&rng_Project_Currency)` | 同上 |
| `CHK-09` | 采购承诺余额、状态与范围一致性 | `WARNING` | `=SUM(tbl_Commitments[Warn_Balance_Status]) + SUM(tbl_Commitments[Err_Curr_Mismatch]) + SUM(tbl_Commitments[Err_Scope_Mismatch])` | 同上 |
| `CHK-10` | EVM 基础计算条件与无预算成本拦截 | `BLOCKED` | `=IF(OR(SUM(tbl_EVM_WBS[BAC])<=0, COUNTIFS(tbl_EVM_WBS[AC],">0",tbl_EVM_WBS[BAC],"=0")>0), 1, 0)` | 同上 |
| `CHK-11` | WBS-CBS 映射完整度与引擎容量检查 | `BLOCKED` | `=SUM(tbl_WBS[Err_Alloc_Pct]) + SUM(tbl_WBS_CBS_Map[Err_Dup_Pair]) + SUM(tbl_Actuals[Err_Unmapped_Pair]) + IF(MAX(tbl_WBS[Leaf_Seq])>ROWS(tbl_EVM_WBS),1,0) + IF(MAX(tbl_WBS_CBS_Map[Active_Seq])>ROWS(tbl_EVM_Matrix),1,0)` | 同上 |

---

### 2.2 Sheet 02 — `02_PROJECT_STRUCTURE`（主数据与多对多双维度映射）

三张主表**横向并排放置**（中间各空 2 列），避免任意表格向下新增行时覆盖下方表格。

#### 1. `tbl_WBS`（建议位置：`A4:J...`）

| 列名 | 类型 | 公式 / 说明 |
| :--- | :--- | :--- |
| `WBS_ID` | 输入 | WBS 唯一编号（如 `WBS-100`） |
| `WBS_Parent` | 输入 | 上级 WBS 编号 |
| `WBS_Name` | 输入 | 工作包名称 |
| `WBS_Level` | 输入 | 工作分解层级（如 1 / 2 / 3） |
| `Control_Account` | 输入 | 控制账户编号 |
| `Is_Leaf_Node` | 输入 | `Yes` / `No`（标记参与 EVM 与汇总的最底层控制节点，防止父子节点重复加总） |
| `BAC` | 公式 | `=IF([@[Is_Leaf_Node]]="Yes", SUMIFS(tbl_Budget[Planned_Value], tbl_Budget[WBS_ID], [@[WBS_ID]], tbl_Budget[Is_Active_BL], 1), 0)` |
| `Map_Alloc_Sum` | 辅助校验 | `=SUMIFS(tbl_WBS_CBS_Map[Allocation_Pct], tbl_WBS_CBS_Map[WBS_ID], [@[WBS_ID]], tbl_WBS_CBS_Map[Active_Flag], "Yes")` |
| `Err_Alloc_Pct` | 辅助校验 | `=IF(AND([@[Is_Leaf_Node]]="Yes", [@BAC]>0, ABS([@[Map_Alloc_Sum]]-1)>0.0001), 1, 0)` |
| `Leaf_Seq` | 辅助同步键 | `=IF([@[Is_Leaf_Node]]="Yes", COUNTIFS($F$5:F5, "Yes"), 0)` |

#### 2. `tbl_CBS`（建议位置：`M4:Q...`）

| 列名 | 类型 | 说明 |
| :--- | :--- | :--- |
| `CBS_ID` | 输入 | CBS 唯一编号（如 `CBS-01`） |
| `CBS_Parent` | 输入 | 上级成本类别编号 |
| `CBS_Name` | 输入 | 成本类别名称（Equipment / Installation / Labor 等） |
| `CBS_Level` | 输入 | 成本分类层级 |
| `Active_Flag` | 输入 | `Yes` / `No` |

#### 3. `tbl_WBS_CBS_Map`（建议位置：`T4:AB...`）

支持 WBS 与 CBS 的多对多关系，构成整个双维度分析矩阵的基准骨架。

| 列名 | 类型 | 公式 / 说明 |
| :--- | :--- | :--- |
| `WBS_ID` | 输入 | 关联 `tbl_WBS[WBS_ID]` |
| `CBS_ID` | 输入 | 关联 `tbl_CBS[CBS_ID]` |
| `Budget_Allocation` | 输入 | 该 WBS $\times$ CBS 组合的批准总预算（作为与 `tbl_Budget` 勾稽的控制基线） |
| `Allocation_Pct` | 公式 | `=IF([@[Active_Flag]]="Yes", IFERROR([@[Budget_Allocation]] / SUMIFS([Budget_Allocation], [WBS_ID], [@[WBS_ID]], [Active_Flag], "Yes"), 0), 0)` |
| `Active_Flag` | 输入 | `Yes` / `No` |
| `Map_Key` | 辅助键 | `=[@[WBS_ID]] & "|" & [@[CBS_ID]]` |
| `Err_Dup_Pair` | 辅助校验 | `=IF(COUNTIF([Map_Key], [@[Map_Key]])>1, 1, 0)` |
| `Err_Master_Link` | 辅助校验 | `=IF(OR(COUNTIF(tbl_WBS[WBS_ID],[@[WBS_ID]])=0, COUNTIF(tbl_CBS[CBS_ID],[@[CBS_ID]])=0), 1, 0)` |
| `Active_Seq` | 辅助同步键 | `=IF([@[Active_Flag]]="Yes", COUNTIFS($X$5:X5, "Yes"), 0)` |

> **数学约束**：对每一个存在预算的叶节点 $WBS_i$，均自动强制校验 $\sum_{j} Allocation\_Pct_{i,j} = 100\%$，偏离容差超过 $0.01\%$ 即通过 `CHK-11` 阻断。

---

### 2.3 Sheet 03 — `03_BUDGET_BASELINE`（预算与时间分布基线）

核心数据表：`tbl_Budget`（建议位置：`A4:O...`），采用 **`Project x WBS x CBS x Period`** 标准化颗粒度。

| 区域 | 列名 | 类型 | 公式 / 说明 |
| :--- | :--- | :--- | :--- |
| 蓝色输入 | `Project_ID` | 输入 | 项目标识 |
| 蓝色输入 | `WBS_ID` | 输入 | 工作包编号 |
| 蓝色输入 | `CBS_ID` | 输入 | 成本类别编号 |
| 蓝色输入 | `Baseline_Version` | 输入 | 基线版本号（变更预算时新增版本号，保留旧版本不直接覆写） |
| 蓝色输入 | `Planned_Period` | 输入 | 计划期间（**规范为月末日期格式**，如 `2026-01-31`，便于直接与 `rng_Reporting_Date` 比较） |
| 蓝色输入 | `Budget_Amount` | 输入 | 该期间对应批准预算（用于口径对照；默认与 `Planned_Value` 一致） |
| 蓝色输入 | `Planned_Value` | 输入 | 该期间时间分布计划价值（所有期间求和即为 BAC；截至报告日求和即为 PV） |
| 蓝色输入 | `Approved_Flag` | 输入 | `Yes` / `No` |
| 黄色锁定 | `Is_Active_BL` | 辅助列 | `=IF(AND([@[Project_ID]]=rng_Project_ID, [@[Baseline_Version]]=rng_Baseline_Version, [@[Approved_Flag]]="Yes"), 1, 0)` |
| 黄色锁定 | `Is_PV_Eligible` | 辅助列 | `=IF(AND([@[Is_Active_BL]]=1, [@[Planned_Period]]<=rng_Reporting_Date), 1, 0)` |
| 黄色锁定 | `Budget_Key` | 辅助键 | `=[@[Project_ID]]&"|"&[@[WBS_ID]]&"|"&[@[CBS_ID]]&"|"&[@[Baseline_Version]]&"|"&TEXT([@[Planned_Period]],"yyyymmdd")` |
| 黄色锁定 | `Err_Dup_Budget` | 辅助校验 | `=IF(COUNTIF([Budget_Key], [@[Budget_Key]])>1, 1, 0)`（拦截同版本同期间重复预算） |
| 黄色锁定 | `Err_WBS` | 辅助校验 | `=IF(COUNTIF(tbl_WBS[WBS_ID], [@[WBS_ID]])=0, 1, 0)` |
| 黄色锁定 | `Err_CBS` | 辅助校验 | `=IF(COUNTIF(tbl_CBS[CBS_ID], [@[CBS_ID]])=0, 1, 0)` |
| 黄色锁定 | `Err_Unmapped_Pair` | 辅助校验 | `=IF(COUNTIF(tbl_WBS_CBS_Map[Map_Key], [@[WBS_ID]]&"|"&[@[CBS_ID]])=0, 1, 0)` |

> **实施防坑提示**：为避免总预算（BAC）与时间分布预算（PV）出现“一套表重复乘以月数”的错误，规定 `tbl_Budget` 每行只记录当期分摊值 `Planned_Value`，该 WBS $\times$ CBS 组合全期间的 `SUM(Planned_Value)` 必须严格等于 `tbl_WBS_CBS_Map[Budget_Allocation]`（由 `CHK-05` 强制校验）。

---

### 2.4 Sheet 04 — `04_ACTUAL_COST`（累计实际成本与应计）

核心数据表：`tbl_Actuals`（建议位置：`A4:P...`）——每次报告期**全量覆盖**。

| 区域 | 列名 | 类型 | 公式 / 说明 |
| :--- | :--- | :--- | :--- |
| 蓝色输入 | `Transaction_ID` | 输入 | ERP/财务系统唯一交易编号 |
| 蓝色输入 | `WBS_ID` | 输入 | 工作包编号 |
| 蓝色输入 | `CBS_ID` | 输入 | 成本类别编号 |
| 蓝色输入 | `Transaction_Date` | 输入 | 交易发生日期 |
| 蓝色输入 | `Posting_Period` | 输入 | 会计记账期间（月末日期格式） |
| 蓝色输入 | `Cost_Type` | 输入 | `Actual`（已入账）或 `Accrual`（期末有效未冲回应计） |
| 蓝色输入 | `Amount` | 输入 | 成本金额 |
| 蓝色输入 | `Currency` | 输入 | 交易币种 |
| 蓝色输入 | `Source_Reference` | 输入 | 凭证号 / 发票号 / PO 号 |
| 黄色锁定 | `Map_Key` | 辅助键 | `=[@[WBS_ID]] & "|" & [@[CBS_ID]]` |
| 黄色锁定 | `EVM_AC_Amount` | 辅助列 | `=IF(AND([@[Transaction_Date]]<=rng_Reporting_Date, OR([@[Cost_Type]]="Actual", AND([@[Cost_Type]]="Accrual", rng_Include_Accruals="Yes"))), [@Amount], 0)` |
| 黄色锁定 | `Err_WBS` | 辅助校验 | `=IF(COUNTIF(tbl_WBS[WBS_ID], [@[WBS_ID]])=0, 1, 0)` |
| 黄色锁定 | `Err_CBS` | 辅助校验 | `=IF(COUNTIF(tbl_CBS[CBS_ID], [@[CBS_ID]])=0, 1, 0)` |
| 黄色锁定 | `Err_Dup_Txn` | 辅助校验 | `=IF(COUNTIF([Transaction_ID], [@[Transaction_ID]])>1, 1, 0)` |
| 黄色锁定 | `Err_Unmapped_Pair` | 辅助校验 | `=IF(COUNTIF(tbl_WBS_CBS_Map[Map_Key], [@[Map_Key]])=0, 1, 0)` |
| 黄色锁定 | `Row_Exception_Flag` | 异常标签 | `=IF(([@[Err_WBS]]+[@[Err_CBS]]+[@[Err_Dup_Txn]]+[@[Err_Unmapped_Pair]])>0, "EXCEPTION", "OK")` |

- **异常交易捕获设计**：在 `04_ACTUAL_COST` 顶部设置 2 行汇总条，实时统计 `Row_Exception_Flag = "EXCEPTION"` 的笔数及涉及金额，用户直接点击列筛选 `EXCEPTION` 即可一键定位所有无法匹配 WBS/CBS 的异常交易。
- **应计防重口径**：由于采用累计全量覆盖导入，财务导出的 `tbl_Actuals` 中应仅包含**截至本次报告日的累计已入账 `Actual` + 本期期末尚未入账的净额 `Accrual`**（前期已转正的应计须由 ERP 自动冲回或剔除）。

---

### 2.5 Sheet 05 — `05_COMMITMENTS`（采购承诺与未履行余额）

核心数据表：`tbl_Commitments`（建议位置：`A4:R...`）——每次报告期**全量覆盖**。

| 区域 | 列名 | 类型 | 公式 / 说明 |
| :--- | :--- | :--- | :--- |
| 蓝色输入 | `Commitment_ID` | 输入 | 采购订单（PO）或分包合同号 |
| 蓝色输入 | `Vendor` | 输入 | 供应商 / 分包商 |
| 蓝色输入 | `WBS_ID` | 输入 | 工作包编号 |
| 蓝色输入 | `CBS_ID` | 输入 | 成本类别编号 |
| 蓝色输入 | `Currency` | 输入 | 合同/采购订单币种（用于核验与项目主币种一致性） |
| 蓝色输入 | `Original_Commitment` | 输入 | 原始合同/PO 金额 |
| 蓝色输入 | `Revised_Commitment` | 输入 | 变更后最新承诺总金额 |
| 蓝色输入 | `Actual_Incurred` | 输入 | 该承诺项下已发生/已收货金额 |
| 蓝色输入 | `Outstanding_Commitment` | 输入 | **优先填入采购系统导出的有效未履行余额**（留空时由公式回退计算） |
| 蓝色输入 | `Forecast_Period` | 输入 | 预计履约/发生期间 |
| 蓝色输入 | `Status` | 输入 | `Open` / `Partially Received` / `Closed` / `Cancelled` |
| 黄色锁定 | `Map_Key` | 辅助键 | `=[@[WBS_ID]] & "|" & [@[CBS_ID]]` |
| 黄色锁定 | `Effective_Outstanding` | 公式 | `=IF(OR([@Status]="Closed", [@Status]="Cancelled"), 0, IF(ISNUMBER([@[Outstanding_Commitment]]), MAX(0, [@[Outstanding_Commitment]]), MAX(0, [@[Revised_Commitment]]-[@[Actual_Incurred]])))` |
| 黄色锁定 | `Err_WBS` / `Err_CBS` | 辅助校验 | 分别核验 `WBS_ID`、`CBS_ID` 在主数据中的存在性 |
| 黄色锁定 | `Err_Curr_Mismatch` | 辅助校验 | `=IF([@Currency]<>rng_Project_Currency, 1, 0)`（拦截跨币种未折算承诺） |
| 黄色锁定 | `Err_Scope_Mismatch` | 辅助校验 | `=IF(COUNTIF(tbl_WBS_CBS_Map[Map_Key], [@[Map_Key]])=0, 1, 0)`（拦截未映射范围承诺） |
| 黄色锁定 | `Eligible_Comm_Coverage` | 辅助列 | `=IF(AND([@[Err_Curr_Mismatch]]=0, [@[Err_Scope_Mismatch]]=0), [@[Effective_Outstanding]], 0)`（**仅完全匹配的承诺允许自动核抵 ETC**） |
| 黄色锁定 | `Warn_Balance_Status` | 辅助校验 | `=IF(OR(AND(OR([@Status]="Closed",[@Status]="Cancelled"), [@[Outstanding_Commitment]]>0.01), AND([@Status]="Open", ABS([@[Effective_Outstanding]]-([@[Revised_Commitment]]-[@[Actual_Incurred]]))>1)), 1, 0)` |

> **落实需求第 5.3 节核心要求**：任何存在币种不一致（`Err_Curr_Mismatch=1`）或 WBS $\times$ CBS 范围未匹配（`Err_Scope_Mismatch=1`）的采购承诺，**不会自动冲抵 `Uncommitted_ETC`**，而是自动计入“待核验承诺余额”并在核验面板触发 `WARNING`。

---

### 2.6 Sheet 06 — `06_PROGRESS_SCHEDULE`（工程进度与计划）

两张表**横向并排放置**。

#### 1. `tbl_Progress`（建议位置：`A4:I...`）

| 区域 | 列名 | 类型 | 公式 / 说明 |
| :--- | :--- | :--- | :--- |
| 蓝色输入 | `WBS_ID` | 输入 | 叶节点工作包编号 |
| 蓝色输入 | `Progress_Method` | 输入 | 物理进度测量规则（`Milestones` / `Units Completed` / `Weighted Steps` 等） |
| 蓝色输入 | `Planned_Progress` | 输入 | 截至报告日的累计计划完成比例（$0\%\text{--}100\%$） |
| 蓝色输入 | `Actual_Progress` | 输入 | 截至报告日的累计物理实际完成比例（严禁用成本支出占比替代） |
| 蓝色输入 | `Progress_Weight` | 输入/公式 | 工作包进度权重（默认参考 BAC 占比：`=IFERROR(SUMIFS(tbl_WBS[BAC],tbl_WBS[WBS_ID],[@[WBS_ID]])/SUM(tbl_WBS[BAC]), 0)`） |
| 蓝色输入 | `Status_Date` | 输入 | 工程进度盘点截止日 |
| 黄色锁定 | `Err_WBS` | 辅助校验 | `=IF(COUNTIF(tbl_WBS[WBS_ID], [@[WBS_ID]])=0, 1, 0)` |
| 黄色锁定 | `Err_Dup_WBS` | 辅助校验 | `=IF(COUNTIF([WBS_ID], [@[WBS_ID]])>1, 1, 0)` |
| 黄色锁定 | `Warn_Weight_Diff` | 辅助校验 | 监控人工权重与 BAC 权重差异（表顶汇总 $\sum Progress\_Weight$ 应等于 $100\%$） |

#### 2. `tbl_Schedule`（建议位置：`L4:S...`）

| 区域 | 列名 | 类型 | 公式 / 说明 |
| :--- | :--- | :--- | :--- |
| 蓝色输入 | `WBS_ID` | 输入 | 工作包编号 |
| 蓝色输入 | `Baseline_Start` | 输入 | 基线开始日期 |
| 蓝色输入 | `Baseline_Finish` | 输入 | 基线完工日期 |
| 蓝色输入 | `Forecast_Start` | 输入 | 预测开始日期 |
| 蓝色输入 | `Forecast_Finish` | 输入 | 预测完工日期 |
| 蓝色输入 | `Planned_Period` | 输入 | 计划完工/主要归属期间 |
| 黄色锁定 | `Schedule_Slip_Days` | 公式 | `=[@[Forecast_Finish]] - [@[Baseline_Finish]]`（正值表示预计延期天数） |
| 黄色锁定 | `Err_WBS` | 辅助校验 | `=IF(COUNTIF(tbl_WBS[WBS_ID], [@[WBS_ID]])=0, 1, 0)` |

*(注：若客户未来具备可靠的 CBS 独立物理进度计量依据，可在 Sheet 06 最右侧预留扩展表 `tbl_Progress_CBS`，字段为 `WBS_ID | CBS_ID | Actual_Progress`)*。

---

### 2.7 Sheet 07 — `07_EVM_ENGINE`（双层绩效计算引擎）

全表只读公式，分为三大计算区块，且在每张表**顶部设置固定总计行**（防止随明细表行变化而位移）。

#### A. 区块 1：`tbl_EVM_WBS`（第一层：WBS 原生 EVM 引擎）

通过 `Leaf_Seq` 自动拉取 `tbl_WBS` 所有有效叶节点。以下公式在 `WBS_ID=""` 时统一返回 `0` 或 `""`：

| 列名 | 核心 Excel 公式（有效行核心逻辑） | 边界与业务说明 |
| :--- | :--- | :--- |
| `WBS_ID` | `=IFERROR(INDEX(tbl_WBS[WBS_ID], MATCH(ROW()-ROW($A$5)+1, tbl_WBS[Leaf_Seq], 0)), "")` | 自动同步叶节点主键 |
| `WBS_Name` | `=IF([@[WBS_ID]]="", "", INDEX(tbl_WBS[WBS_Name], MATCH([@[WBS_ID]], tbl_WBS[WBS_ID], 0)))` | 工作包名称 |
| `BAC` | `=IF([@[WBS_ID]]="", 0, SUMIFS(tbl_Budget[Planned_Value], tbl_Budget[WBS_ID], [@[WBS_ID]], tbl_Budget[Is_Active_BL], 1))` | 批准完工总预算 |
| `PV` | `=IF([@[WBS_ID]]="", 0, SUMIFS(tbl_Budget[Planned_Value], tbl_Budget[WBS_ID], [@[WBS_ID]], tbl_Budget[Is_PV_Eligible], 1))` | 截至报告日计划价值 |
| `Actual_Pct` | `=IF([@[WBS_ID]]="", 0, SUMIFS(tbl_Progress[Actual_Progress], tbl_Progress[WBS_ID], [@[WBS_ID]]))` | 物理实际完成比例 |
| `EV` | `=[@BAC] * [@[Actual_Pct]]` | 挣值（严格基于物理进度） |
| `AC_Actual` | `=IF([@[WBS_ID]]="", 0, SUMIFS(tbl_Actuals[EVM_AC_Amount], tbl_Actuals[WBS_ID], [@[WBS_ID]], tbl_Actuals[Cost_Type], "Actual"))` | 已入账实际成本 |
| `AC_Accrual` | `=IF([@[WBS_ID]]="", 0, SUMIFS(tbl_Actuals[EVM_AC_Amount], tbl_Actuals[WBS_ID], [@[WBS_ID]], tbl_Actuals[Cost_Type], "Accrual"))` | 纳入 EVM 口径的应计成本 |
| `AC` | `=[@[AC_Actual]] + [@[AC_Accrual]]` | EVM 实际成本合计 |
| `CV` | `=[@EV] - [@AC]` | 成本偏差（负值=超支） |
| `SV` | `=[@EV] - [@PV]` | 进度偏差（负值=滞后） |
| `CPI` | `=IF([@[WBS_ID]]="", "", IF([@AC]=0, IF([@EV]>0, 9.99, 1), [@EV]/[@AC]))` | 成本绩效指数 |
| `SPI` | `=IF([@[WBS_ID]]="", "", IF([@PV]=0, IF([@EV]>0, 9.99, 1), [@EV]/[@PV]))` | 进度绩效指数 |
| `TCPI_BAC` | `=IF([@[WBS_ID]]="", "", IF(([@BAC]-[@AC])<=0, "N/A", ([@BAC]-[@EV])/([@BAC]-[@AC])))` | 按预算完工尚需绩效指数 |
| `CPI_Alert` | `=IF([@[WBS_ID]]="", "", IF([@AC]=0, "Not Started", IF([@CPI]<rng_CPI_Threshold, "ALERT", "OK")))` | 动态预警 |
| `SPI_Alert` | `=IF([@[WBS_ID]]="", "", IF([@PV]=0, "Not Started", IF([@SPI]<rng_SPI_Threshold, "ALERT", "OK")))` | 动态预警 |

**项目整体汇总行（定义具名区域供 Dashboard 直接引用）**：
- `rng_Proj_BAC = SUM(tbl_EVM_WBS[BAC])`、`rng_Proj_PV = SUM(tbl_EVM_WBS[PV])`、`rng_Proj_EV = SUM(tbl_EVM_WBS[EV])`、`rng_Proj_AC = SUM(tbl_EVM_WBS[AC])`
- `rng_Proj_CPI = IFERROR(rng_Proj_EV / rng_Proj_AC, 0)`（严格遵守加权公式 $CPI_{Project} = \frac{\sum EV}{\sum AC}$，绝不对单包 CPI 求算术平均）
- `rng_Proj_SPI = IFERROR(rng_Proj_EV / rng_Proj_PV, 0)`（严格遵守 $SPI_{Project} = \frac{\sum EV}{\sum PV}$）

#### B. 区块 2：`tbl_EVM_Matrix`（第二层：WBS $\times$ CBS 双维度核算矩阵）

通过 `Active_Seq` 自动同步 `tbl_WBS_CBS_Map` 的有效组合。

| 列名 | 核心 Excel 公式（有效行核心逻辑） | 说明 |
| :--- | :--- | :--- |
| `WBS_ID` / `CBS_ID` | 按 `Active_Seq` 索引拉取 `tbl_WBS_CBS_Map` | 双维度联合主键 |
| `BAC` | `=SUMIFS(tbl_Budget[Planned_Value], tbl_Budget[WBS_ID], [@[WBS_ID]], tbl_Budget[CBS_ID], [@[CBS_ID]], tbl_Budget[Is_Active_BL], 1)` | 双维度批准预算 |
| `PV` | `=SUMIFS(tbl_Budget[Planned_Value], tbl_Budget[WBS_ID], [@[WBS_ID]], tbl_Budget[CBS_ID], [@[CBS_ID]], tbl_Budget[Is_PV_Eligible], 1)` | 双维度计划价值 |
| `Allocation_Pct` | `=INDEX(tbl_WBS_CBS_Map[Allocation_Pct], MATCH([@[WBS_ID]]&"|"&[@[CBS_ID]], tbl_WBS_CBS_Map[Map_Key], 0))` | WBS 至 CBS 批准预算占比 |
| `EV_Derived` | `=IF(rng_CBS_EV_Mode="Allocated (Default)", SUMIFS(tbl_EVM_WBS[EV], tbl_EVM_WBS[WBS_ID], [@[WBS_ID]]) * [@[Allocation_Pct]], [@BAC] * SUMIFS(tbl_Progress_CBS[Actual_Progress], tbl_Progress_CBS[WBS_ID], [@[WBS_ID]], tbl_Progress_CBS[CBS_ID], [@[CBS_ID]]))` | **默认由 WBS 物理 EV 按预算比例推导**；切换模式后支持独立 CBS 进度 |
| `EV_Basis_Tag` | `=IF(rng_CBS_EV_Mode="Allocated (Default)", "Derived (Budget Alloc)", "Independent CBS")` | 报告强制披露口径标签 |
| `AC` | `=SUMIFS(tbl_Actuals[EVM_AC_Amount], tbl_Actuals[WBS_ID], [@[WBS_ID]], tbl_Actuals[CBS_ID], [@[CBS_ID]])` | 双维度实际成本 |
| `Eligible_Open_Comm` | `=SUMIFS(tbl_Commitments[Eligible_Comm_Coverage], tbl_Commitments[WBS_ID], [@[WBS_ID]], tbl_Commitments[CBS_ID], [@[CBS_ID]])` | 双维度已匹配有效未履行承诺 |
| `Pending_Verify_Comm` | `=SUMIFS(tbl_Commitments[Effective_Outstanding], tbl_Commitments[WBS_ID], [@[WBS_ID]], tbl_Commitments[CBS_ID], [@[CBS_ID]]) - [@[Eligible_Open_Comm]]` | 币种或范围待核验的承诺余额 |
| `CV_Derived` | `=[@[EV_Derived]] - [@AC]` | 双维度成本偏差（管理分析视图） |

#### C. 区块 3：`tbl_EVM_CBS`（CBS 成本汇总视图与三层勾稽条）

按 `tbl_CBS[CBS_ID]` 对 `tbl_EVM_Matrix` 使用 `SUMIFS` 归集 `BAC`、`PV`、`EV_Derived`、`AC`、`Eligible_Open_Comm`、`CV_Derived` 及 `CBS_CPI = IFERROR([@[EV_Derived]]/[@AC], 1)`。

在表顶设置**三层勾稽校验条（Reconciliation Bar）**，反馈至 `CHK-05`：
- `Diff_BAC = ABS(SUM(tbl_EVM_WBS[BAC]) - SUM(tbl_EVM_Matrix[BAC])) + ABS(SUM(tbl_EVM_WBS[BAC]) - SUM(tbl_EVM_CBS[BAC]))`
- `Diff_AC = ABS(SUM(tbl_EVM_WBS[AC]) - SUM(tbl_EVM_Matrix[AC])) + ABS(SUM(tbl_EVM_WBS[AC]) - SUM(tbl_EVM_CBS[AC]))`
- `Diff_EV = ABS(SUM(tbl_EVM_WBS[EV]) - SUM(tbl_EVM_Matrix[EV_Derived]))`

---

### 2.8 Sheet 08 — `08_FORECAST_ENGINE`（预测引擎、承诺覆盖与利润/现金流）

#### A. 阶段 A：`tbl_Forecast_WBS`（按 WBS 计算三模型 EAC / ETC）

并行计算三种模型结果，便于管理层对比敏感度，最终按 `rng_EAC_Method` 输出选定预测值。

| 列名 | 核心 Excel 公式（有效行核心逻辑） | 说明与边界保护 |
| :--- | :--- | :--- |
| `WBS_ID` / `BAC` / `EV` / `AC` / `CPI` / `SPI` | 逐行直接引用 `tbl_EVM_WBS` | 降低重复计算开销 |
| `EAC_Budget` | `=[@AC] + MAX(0, [@BAC] - [@EV])` | **Budget Model**：剩余工作按原预算执行 |
| `EAC_CPI` | `=IF([@EV]=0, MAX([@BAC], [@AC]), IF([@CPI]<=0, [@[EAC_Budget]], [@AC] + MAX(0, [@BAC]-[@EV])/[@CPI]))` | **CPI Model**：若 `EV=0`（尚未产出挣值但可能已有预付款），取 `MAX(BAC, AC)` |
| `EAC_CPI_SPI` | `=IF(OR([@EV]=0, [@CPI]*[@SPI]<=0), [@[EAC_CPI]], [@AC] + MAX(0, [@BAC]-[@EV])/([@CPI]*[@SPI]))` | **CPI $\times$ SPI Model**：成本与进度联合绩效预测 |
| `EAC_Selected` | `=IF(rng_EAC_Method="CPI", [@[EAC_CPI]], IF(rng_EAC_Method="CPI*SPI", [@[EAC_CPI_SPI]], [@[EAC_Budget]]))` | 响应 Control Panel 动态切换 |
| `ETC_WBS` | `=MAX(0, [@[EAC_Selected]] - [@AC])` | 剩余完工成本预测（非负保护） |
| `Cost_Variance_VAC` | `=[@BAC] - [@[EAC_Selected]]` | 预计完工偏差（负值=预计超支） |
| `Eligible_Open_Comm` | `=SUMIFS(tbl_EVM_Matrix[Eligible_Open_Comm], tbl_EVM_Matrix[WBS_ID], [@[WBS_ID]])` | WBS 层级有效未履行承诺 |
| `Comm_Coverage_Alert` | `=IF([@[Eligible_Open_Comm]] > [@[ETC_WBS]] + 0.01, "REVIEW: Open Comm > ETC", "OK")` | **风控预警**：未履行合同已超过模型预测 ETC，提示绩效公式可能低估成本 |

#### B. 阶段 B：`tbl_Forecast_Matrix`（将 WBS 的 ETC 精确分摊至 WBS $\times$ CBS）

为彻底解决需求第 5.2 节提出的难点（*某 CBS 账面剩余预算为 0 但仍存在未履行采购承诺，不可将 ETC 简单置 0，同时须保证双维度总额严格相等*），采用**有效剩余基数分摊法**：

1. 计算每条 `(WBS_i, CBS_j)` 的常规账面剩余预算：
   $$Rem\_Budget_{i,j} = \max(0,\; BAC_{i,j} - AC_{i,j})$$
2. 引入已核验的未履行采购承诺作为保底权重，构造有效分摊基数：
   $$Alloc\_Base_{i,j} = \max(Rem\_Budget_{i,j},\; Eligible\_Open\_Comm_{i,j})$$
3. 若某 WBS 下所有 CBS 的 $Alloc\_Base$ 之和均等于 0（全线超支且无未履行 PO，但模型预测仍有 $ETC_i > 0$），则自动回退按 `tbl_WBS_CBS_Map[Allocation_Pct]` 分摊，确保数学上严格恒等：
   $$\sum_{j} ETC_{i,j} \equiv ETC_i, \quad \sum_{i,j} EAC_{i,j} \equiv EAC_{Project}$$

| 列名 | 核心 Excel 公式（有效行核心逻辑） | 说明 |
| :--- | :--- | :--- |
| `WBS_ID` / `CBS_ID` / `BAC` / `AC` / `Eligible_Open_Comm` / `Pending_Verify_Comm` | 直接引用 `tbl_EVM_Matrix` 对应行 | 基础数据 |
| `Rem_Budget` | `=MAX(0, [@BAC] - [@AC])` | 账面剩余预算 |
| `Alloc_Base` | `=MAX([@[Rem_Budget]], [@[Eligible_Open_Comm]])` | 有效分摊权重基数（解决零剩余预算但有采购承诺的问题） |
| `WBS_Base_Sum` | `=SUMIFS([Alloc_Base], [WBS_ID], [@[WBS_ID]])` | 同 WBS 下有效基数合计 |
| `WBS_ETC_Total` | `=SUMIFS(tbl_Forecast_WBS[ETC_WBS], tbl_Forecast_WBS[WBS_ID], [@[WBS_ID]])` | 所属 WBS 的总 ETC |
| `ETC_Allocated` | `=IF([@[WBS_Base_Sum]]>0, [@[WBS_ETC_Total]] * ([@[Alloc_Base]] / [@[WBS_Base_Sum]]), [@[WBS_ETC_Total]] * INDEX(tbl_WBS_CBS_Map[Allocation_Pct], MATCH([@[WBS_ID]]&"|"&[@[CBS_ID]], tbl_WBS_CBS_Map[Map_Key], 0)))` | 双维度分摊 ETC |
| `EAC_Matrix` | `=[@AC] + [@[ETC_Allocated]]` | 双维度预计完工总成本（绝不采用 $AC + Accrual + Comm + ETC$ 叠加） |
| `Uncommitted_ETC` | `=MAX(0, [@[ETC_Allocated]] - [@[Eligible_Open_Comm]])` | 尚未由有效采购承诺覆盖的剩余成本敞口 |
| `Comm_Check_Status` | `=IF([@[Pending_Verify_Comm]]>0.01, "PENDING VERIFY (Scope/FX)", IF([@[Eligible_Open_Comm]]>[@[ETC_Allocated]]+0.01, "FLAG: Comm > ETC", "OK"))` | 承诺覆盖核验状态 |

紧接构建汇总表 **`tbl_Forecast_CBS`**，按 `CBS_ID` 对 `tbl_Forecast_Matrix` 归集 `BAC`、`AC`、`Eligible_Open_Comm`、`Uncommitted_ETC`、`ETC_Allocated`、`EAC_Matrix` 及 `VAC`，并在顶部增加强制勾稽行验证 $\sum EAC_{WBS} = \sum EAC_{Matrix} = \sum EAC_{CBS}$。

#### C. 利润预测区（Profit Forecast Block，P0 核心范围）

| 指标名称 | 名称管理器 | Excel 公式逻辑 | 说明 |
| :--- | :--- | :--- | :--- |
| Original Contract Value | `rng_Contract_Value` | 引用 `01_CONTROL_PANEL` | 原始固定总价合同额 |
| Approved Variations | `rng_Approved_Var` | `=SUMIFS(tbl_Variations[Amount], tbl_Variations[Status], "Approved")` | 已批准变更额（P0 无变更时默认为 0） |
| **Forecast Revenue** | `rng_Forecast_Rev` | `=rng_Contract_Value + rng_Approved_Var` | 项目管理口径预计总收入 |
| **Project EAC** | `rng_Project_EAC` | `=SUM(tbl_Forecast_WBS[EAC_Selected])` | 项目预计完工总成本 |
| **Project ETC** | `rng_Project_ETC` | `=SUM(tbl_Forecast_WBS[ETC_WBS])` | 项目剩余完工成本 |
| **Project Cost Variance** | `rng_Project_VAC` | `=rng_Proj_BAC - rng_Project_EAC` | 预计完工预算偏差 |
| **Forecast Profit** | `rng_Forecast_Profit` | `=rng_Forecast_Rev - rng_Project_EAC` | 项目管理口径预计利润 |
| **Forecast Margin (%)** | `rng_Forecast_Margin` | `=IFERROR(rng_Forecast_Profit / rng_Forecast_Rev, 0)` | 预计利润率 |
| Unapproved Variations (Memo) | `rng_Pending_Var` | `=SUMIFS(tbl_Variations[Amount], tbl_Variations[Status], "Pending")` | 仅作为潜在机会/风险备忘，不计入正式收入 |

#### D. 现金流预测与轻量风险/变更扩展区（P1 预留，不干扰 P0 主链）

1. **独立现金流预测模块（`tbl_Cashflow_Assumptions` + 按月现金流汇总矩阵）**：
   - 输入表字段：`WBS_ID | CBS_ID | Forecast_Period | Expected_Payment | Expected_Receipt | Payment_Basis | Source_Reference`。
   - 汇总矩阵按月份横排展开：`Inflows(t)`、`Outflows(t)`、`Net_Cash_Flow(t) = Inflows(t) - Outflows(t)`、`Cumulative_CF(t) = Cumulative_CF(t-1) + Net_Cash_Flow(t)`。
   - **防误导门禁**：设置状态单元格 `rng_CF_Status = IF(COUNTA(tbl_Cashflow_Assumptions[Forecast_Period])=0, "NO PAYMENT PLAN PROVIDED", "ACTIVE")`。未导入付款计划时，现金流卡片明确显示“未提供付款计划”，绝不强行从 EAC 伪造现金流。
2. **轻量风险与变更入口表（P1）**：
   - `tbl_Variations`：`Var_ID | Description | WBS_ID | CBS_ID | Amount | Status (Approved/Pending/Rejected)`
   - `tbl_Risks`：`Risk_ID | Category | Probability | Cost_Impact | EMV (=Probability*Cost_Impact)`
   - `tbl_Contingency`：`Category | Original | Used | Remaining (=Original-Used)`
   - `tbl_FX`：`Currency | Baseline_Rate | Current_Rate | Exposure | FX_Impact (=(Current-Baseline)*Exposure)`

#### E. 图表专用辅助数据区（Helper Tables，置于 `08_FORECAST_ENGINE` 底部折叠区）

为防止数据透视表刷新或表格行数变动导致 Dashboard 图表断链，单独建立两张定长辅助表专供图表绑定：
- **`tbl_Chart_Scurve`**：按基线全周期月份列出 `Period | Cum_PV`（来自 `tbl_Budget`）`| Cum_AC`（按 `Transaction_Date <= Period` 从 `tbl_Actuals` 重建历史成本支出曲线，截至 `rng_Reporting_Date` 之后返回 `NA()` 使折线自然截断）`| Current_EV_Point`（仅在当前报告期显示 `rng_Proj_EV`，其余为 `NA()`）`| Final_EAC_Point`（仅在最终完工期显示 `rng_Project_EAC`）。
- **`tbl_Chart_CBS_Stack`**：直接引用 `tbl_Forecast_CBS`，输出 `CBS_Name | AC | Eligible_Open_Comm | Uncommitted_ETC | BAC`，供 CBS 成本结构堆叠柱状+基准线组合图使用。

---

### 2.9 Sheet 09 — `09_EXECUTIVE_DASHBOARD`（管理层决策驾驶舱）

#### A. 预测结果与数据有效性强绑定门禁（核心差异化特性）

所有正式管理层核心 KPI 卡片均嵌套 `rng_Model_Status` 阻断公式，彻底杜绝“脏数据生成漂亮假报表”：

```excel
=IF(rng_Model_Status="BLOCKED", "BLOCKED — 请核查 01_CONTROL_PANEL", rng_Project_EAC)
```
```excel
=IF(rng_Model_Status="BLOCKED", "BLOCKED", TEXT(rng_Forecast_Margin, "0.0%"))
```
- `PASS`：绿色状态灯，完整展示所有预测结果与利润率。
- `WARNING`：黄色状态灯，顶部横幅提示存在非致命警告，允许查看数字但加注风险警示。
- `BLOCKED`：红色状态灯，强制屏蔽正式 `EAC`、`ETC`、`Forecast Profit` 与 `Forecast Margin`，引导用户返回 `01_CONTROL_PANEL` 修复错误。

#### B. 16:9 单页驾驶舱视觉布局设计

1. **顶部治理横幅（Row 1–4）**：
   - 项目名称、合同类型、报告截止日（`rng_Reporting_Date`）、当前启用模型（`rng_EAC_Method`）、EV 计算口径标签（`WBS Native EVM`）；
   - 右上角大号数据质量门禁徽章（`PASS` / `WARNING` / `BLOCKED`）及最终预测置信度（`rng_Effective_Confidence`）。
2. **第一排核心 KPI 指标卡（Row 6–10，6 卡片横向排布）**：
   - **Contract & Forecast Revenue**（合同总价 / 预计总收入）
   - **BAC vs. EAC**（批准预算对比完工预测，副指标显示 `VAC` 超支/节约额及百分比）
   - **Cost Breakdown（AC / Open Comm / Uncommitted ETC）**（已发生成本 + 有效承诺 + 剩余敞口）
   - **Project CPI & SPI**（带红绿灯状态及客户配置阈值标注）
   - **Forecast Profit & Margin %**（预计利润与利润率，受 `BLOCKED` 强门禁保护）
   - **Overall Physical Progress**（整体物理进度 $\frac{\sum EV}{\sum BAC}$ 对比计划进度 $\frac{\sum PV}{\sum BAC}$）
3. **第二排核心绩效与成本图表（Row 12–26，左右双栏）**：
   - **左图 — CBS 成本构成与完工预测堆叠组合图**（绑定 `tbl_Chart_CBS_Stack`）：堆叠柱状图展示各 CBS 的 `AC` + `Eligible_Open_Comm` + `Uncommitted_ETC`，叠加折线/标记点展示 `BAC`，直观识别哪类成本正在突破预算。
   - **右图 — WBS 绩效象限气泡图（CPI vs. SPI）**（绑定 `tbl_EVM_WBS`）：X 轴为 `SPI`，Y 轴为 `CPI`，十字预警基准线绑定 `(rng_SPI_Threshold, rng_CPI_Threshold)`，气泡大小为 `BAC`，一眼锁定“大预算、低绩效”高危工作包。
4. **第三排曲线对比与双维度交互下钻（Row 28–42，左右双栏）**：
   - **左图 — 基线 PV 曲线与当前支出/预测对比图**（绑定 `tbl_Chart_Scurve`）：展示完整时间分布 `PV` 曲线、由交易日期重建的截至当前报告日累计 `AC` 曲线，以及当前时点 `EV` 标记点与终点 `EAC` 预测落点。
   - **右表 — WBS $\times$ CBS 双维度交互下钻摘要表**：基于 `tbl_Forecast_Matrix` 构建数据透视表（PivotTable），配套 **WBS 切片器** 与 **CBS 切片器**，支持 CEO/项目总监一键筛选下钻至任意工作包或成本类别的 `BAC | AC | Open Comm | Uncommitted ETC | EAC | VAC`。
5. **底部异常管理预警清单（Row 44–52）**：
   - 自动汇总展示三类核心风险：
     1. 触发 `CPI < rng_CPI_Threshold` 或 `SPI < rng_SPI_Threshold` 的重点预警 WBS 列表；
     2. 触发 `Open Commitment > ETC` 或 `PENDING VERIFY (Scope/FX)` 的承诺异常项；
     3. `01_CONTROL_PANEL` 中处于 `BLOCKED` / `WARNING` 的核验明细提示。

---

## 三、累计数据覆盖式更新机制与自动化落地

为落实“**全量累计覆盖、不建历史数据库、不写复杂 VBA**”原则，提供两种标准导入实现方案。

### 3.1 模式 A：标准 Excel Table 纯净覆盖 SOP（P0 必选，零环境依赖）

每次周报/月报更新严格按以下 6 步执行：
1. **更新控制参数**：在 `01_CONTROL_PANEL` 修改 `Reporting_Date`、`Last_Update_Date`，确认 `Baseline_Version`、`EAC_Method` 及 `Update_Status = "Draft"`。
2. **清空旧数据输入区（防护设计）**：
   - 因为所有输入表（Sheet 03–06）采用 **“左侧蓝色输入列（解锁）+ 右侧黄色公式校验列（锁定）”** 结构，操作人员只需选中旧数据左侧蓝色输入区域（不含表头），按 `Delete` 清空或删除旧表行（至少保留第 1 行表结构以免丢失表公式模板）。
3. **贴入最新全量累计数据**：将 ERP/财务/P6 导出的截至本次报告日的完整累计明细，通过 **“选择性粘贴 $\rightarrow$ 数值（Paste Values）”** 贴入对应输入表左侧区域；Excel Table 会自动扩展行数并向下复制右侧锁定的辅助校验公式。
4. **同步主数据（如有新增）**：若存在新 WBS 或新 WBS $\times$ CBS 映射组合，先在 `02_PROJECT_STRUCTURE` 增补并确认映射比例之和为 $100\%$。
5. **一键全表刷新与核验门禁检查**：按 `Ctrl + Alt + F5` 刷新所有透视表与计算链，切回 `01_CONTROL_PANEL` 核查 `rng_Model_Status`。若出现 `BLOCKED`，按 `tbl_Validation` 提示定位到对应输入表筛选 `EXCEPTION` 行进行修正。
6. **确认发布并静态归档**：核验通过后，将 `Update_Status` 设为 `Finalized`，在 `09_EXECUTIVE_DASHBOARD` 导出 PDF 作为本期静态管理报告存档。

### 3.2 模式 B：Power Query 标准化覆盖导入架构（P1 可选增强）

当客户上游系统导出的 CSV/Excel 文件格式固定时，可采用无 VBA 的 Power Query 标准化层：
1. 在 `01_CONTROL_PANEL` 增加命名单元格 `rng_Source_Folder`（存放本期最新导出文件的本地或 OneDrive 目录路径）；
2. 建立 4 条独立 Power Query 查询（`pq_Budget`、`pq_Actuals`、`pq_Commitments`、`pq_Progress`）：
   - 读取固定文件名（如 `Actuals_Latest.xlsx`） $\rightarrow$ 强制类型转换（日期/数值/文本） $\rightarrow$ 去除前后空格与完全空白行 $\rightarrow$ 严格对齐目标列顺序；
   - 加载方式（Load To）设为直接覆写对应输入表的 Table，同时在表属性中勾选 **“保留列排序/筛选/布局”** 与 **“向相邻列填充公式”**，确保右侧校验列自动随查询结果行数同步增减；
3. 更新时仅需将新导出文件覆盖放入指定文件夹，在 Excel 中点击 **“数据 $\rightarrow$ 全部刷新”** 即可一步完成覆盖替换与全表重算。

### 3.3 能力边界披露与 Phase 2 趋势扩展预留

须在工具内附带的《操作说明》中向客户透明披露：
- **首版原生支持**：当前时点 CPI/SPI、当前 EAC/ETC、WBS $\times$ CBS 双维度下钻、完整时间分布 PV 曲线、基于交易日期重建的截至当前累计 AC 曲线、当前实际与计划进度对比。
- **首版不原生支持**：历史各期 CPI/SPI 演化曲线、历史 EAC 预测波动追踪、历史各期物理进度 S-Curve（覆盖式更新无法恢复历史快照）。
- **Phase 2 零改造扩展方案**：后期如需历史趋势分析，仅需新增一张只追加的静态归档表 `tbl_History_Snapshot`（字段：`Reporting_Date | BAC | PV | EV | AC | CPI | SPI | EAC | Forecast_Margin | EAC_Method`），每期定稿后将汇总结果“粘贴数值”追加一行即可无缝生成趋势折线图。

---

## 四、分阶段实施路线图与验收测试方案

### 4.1 交付优先级与 4 冲刺开发排期（P0 首版约 8–10 工作日）

| 冲刺阶段 | 核心开发任务 | 优先级 | 阶段交付物 |
| :--- | :--- | :--- | :--- |
| **Sprint 1：骨架与主数据**（2 天） | 创建 9 张工作表、统一样式与命名管理器；搭建 `01_CONTROL_PANEL` 参数区与 `02_PROJECT_STRUCTURE` 三张主表及 100% 映射校验 | P0 | 完整静态框架与双维度主数据映射表 |
| **Sprint 2：输入层与核验门禁**（2 天） | 搭建 Sheet 03–06 四张输入表（左输入+右锁定校验公式）；完成 `tbl_Validation` 11 项自动核验逻辑与 `PASS`/`WARNING`/`BLOCKED` 状态控制 | P0 | 具备全量覆盖与脏数据拦截能力的输入层 |
| **Sprint 3：EVM 与预测双引擎**（3 天） | 开发 `07_EVM_ENGINE`（WBS 原生 + 双维度矩阵 + CBS 汇总与三层勾稽）与 `08_FORECAST_ENGINE`（三模型切换 + 有效剩余基数 ETC 分摊 + 承诺匹配核验 + 利润预测） | P0 | 数学严格勾稽的双维度计算与预测引擎 |
| **Sprint 4：驾驶舱与压测验收**（2–3 天） | 构建 `09_EXECUTIVE_DASHBOARD`（门禁绑定 KPI 卡、3 大核心图表、WBS $\times$ CBS 切片器透视表、异常看板）；构造标准 EPC 测试集跑通 10 项验收用例 | P0 | P0 正式可交付版 `.xlsx` 模板与操作手册 |
| **Phase 1 扩展（后续迭代）** | 激活 `tbl_Cashflow_Assumptions` 现金流时间轴、变更/风险/预备金/汇率轻量模块、Power Query 自动化导入 | P1 | 财务与风险增强版工作簿 |
| **Phase 2 扩展（按需迭代）** | 新增 `tbl_History_Snapshot` 快照归档表与历史趋势对比视图 | P2 | 历史趋势追踪扩展版 |

### 4.2 首版交付 10 项验收测试用例矩阵（逐条对齐需求第 9.1 节）

验收必须使用一套含至少 **5 个叶节点 WBS、4 个 CBS、多对多映射关系、跨 6 个月时间分布基线** 的模拟光伏 + 储能 EPC 数据集执行：

| 测试编号 | 对应验收标准 | 测试构造与操作步骤 | 预期通过标准 |
| :--- | :--- | :--- | :--- |
| **TC-01** | 累计数据覆盖替换无重复 | 先录入第 1 期累计数据；随后清空输入区并粘贴第 2 期全量累计数据（包含第 1 期历史交易 + 第 2 期新增交易） | 行数与第 2 期导出文件完全一致，`Err_Dup_Txn = 0`，右侧锁定校验列自动对齐且无 `#REF!` |
| **TC-02** | 三维成本汇总严格勾稽 | 核对 `07_EVM_ENGINE` 与 `08_FORECAST_ENGINE` 的 WBS、CBS、WBS $\times$ CBS 三个维度汇总行 | `BAC`、`AC`、`ETC`、`EAC` 在三个维度的合计差值全部严格等于 `0.00` |
| **TC-03** | AC / 应计 / 承诺零重复计入 | 针对同一工作包录入 `Actual=100`、`Accrual=20`、`Open Comm=50`，切换 `Include_Accruals` 开关；并注入 1 条跨币种 PO | `Open Comm` 不进入 `AC`；`EAC` 独立计算不出现四项相加；跨币种 PO 不自动扣减 `Uncommitted_ETC` 且触发 `PENDING VERIFY` |
| **TC-04** | WBS 原生 EVM 准确计算 | 构造 1 个超支滞后 WBS 与 1 个节约超前 WBS，手工核算各包及项目总计行的 `PV、EV、AC、CPI、SPI、CV、SV` | 单包公式误差为 `0.00`；项目总 `CPI = SUM(EV)/SUM(AC)`、总 `SPI = SUM(EV)/SUM(PV)`，验证绝非算术平均 |
| **TC-05** | 三种 EAC 模型动态切换 | 在 `01_CONTROL_PANEL` 依次切换 `CPI`、`CPI*SPI`、`Budget-based` | `tbl_Forecast_WBS[EAC_Selected]`、项目总 `EAC/ETC` 及 Dashboard 利润率瞬时联动更新且数学吻合 |
| **TC-06** | CBS 维度 ETC 分摊与边界勾稽 | 构造边界：某 CBS 已超支（$AC > BAC$，剩余预算为 $0$）但仍有有效未履行 PO $= 50,000$ | 该 CBS 的 `ETC_Allocated > 0`（未误置为 0），且所属 WBS 下所有 CBS 的 `ETC_Allocated` 之和严格等于 `ETC_WBS` |
| **TC-07** | 脏数据识别与 `BLOCKED` 阻断 | 分别注入：重复 `Transaction_ID`、无效 `WBS_ID`、进度 $= 120\%$、预算重复记录、映射之和 $= 95\%$ | `tbl_Validation` 对应检查项立即报错，全局状态转为 `BLOCKED`，Dashboard 正式 EAC 与利润率强制屏蔽显示 `"BLOCKED"` |
| **TC-08** | 项目整体预测与利润率核算 | 设定 `Contract_Value = 10,000,000`，`BAC = 8,500,000`，在模型输出 `EAC = 9,000,000` 场景下核对 | `Cost Variance (VAC) = -500,000`，`Forecast Profit = 1,000,000`，`Forecast Margin = 10.0%` |
| **TC-09** | 切换报告截止日全链联动 | 将 `Reporting_Date` 由 `2026-03-31` 调整为 `2026-06-30` 并覆盖导入对应累计数据 | `PV` 自动按时间分布基线累计更新，`EV/AC/CPI/SPI/EAC/ETC` 及 S-Curve 辅助表全链自动重算无报错 |
| **TC-10** | Executive Dashboard 展示完整性 | 依次在 `PASS`、`WARNING`、`BLOCKED` 三种状态下检查看板，并操作 WBS / CBS 切片器 | 状态灯与横幅颜色准确切换，切片器下钻流畅，图表无变形或 `#DIV/0!`、`#N/A` 残留 |

---

## 五、交付物清单与上线治理建议

1. **双文件交付包**：
   - `EPC_Forecast_Toolkit_Demo_v1.0.xlsx`：内置一套完整的光伏 + 储能 EPC 模拟项目全套数据，用于客户高管演示、团队培训及下钻体验。
   - `EPC_Forecast_Toolkit_Blank_Master_v1.0.xlsx`：清空 Sheet 03–06 蓝色输入数据行、保留完整结构与保护锁的纯净生产母版。
   - `User_Guide_and_Data_Dictionary.pdf`：包含 6 步覆盖式更新 SOP、字段字典及“覆盖更新与历史趋势边界说明”。
2. **权限保护规范**：正式交付版须开启工作表保护（建议团队内部统一保留解锁密码），重点锁定 `07_EVM_ENGINE`、`08_FORECAST_ENGINE` 计算区、`09_EXECUTIVE_DASHBOARD` 以及所有输入表右侧的黄色辅助/校验列，同时在 Dashboard 保护选项中勾选 **“使用数据透视表和数据透视图”** 及 **“编辑对象”**（确保切片器可正常交互）。
3. **版本兼容性检查**：交付前须在目标客户的最低版本 Excel（如 Excel 2019 / LTSC 2021）中打开运行全套测试用例，确认未误用仅限 Microsoft 365 的 `XLOOKUP`、`FILTER`、`LET` 等函数。