// Central registry of external links used across the browser toolkit.
//
// UTM taxonomy (per-placement attribution):
//   utm_source=github&utm_medium=<placement>
//   - web_header_cta    : sticky top nav "Get Excel Version (.xlsx)" button
//   - web_app_result_cta: ExcelToolkitCallout result bar (Dashboard & Forecast views)
//   - web_footer_cta    : footer "Downloadable Excel Toolkit" link
//   - web_handoff_cta   : export/save handoff strip "Get the .xlsx Toolkit" (DataToolsBar)
export const EXTERNAL_LINKS = {
  githubReadme: 'https://github.com/HyVoid/EPC-Project-Controls-Financial-Forecasting#readme',
  excelToolkitHeader: 'https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=web_header_cta',
  excelToolkitResultCta: 'https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=web_app_result_cta',
  excelToolkitFooter: 'https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=web_footer_cta',
  excelToolkitHandoff: 'https://theseusworkshop.com/l/luakp?utm_source=github&utm_medium=web_handoff_cta',
  moreTools: 'https://theseusworkshop.com',
} as const;
