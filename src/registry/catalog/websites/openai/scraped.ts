import type { CatalogScrapedData } from "@/core/design-md";


export const openaiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "780px (desktop article); 350px at 390px",
  pages: [
    {
      id: "home",
      titleZh: "日期选择器",
      titleEn: "Date picker",
      path: "/apps-sdk-ui/iframe.html?id=components-datepicker--docs&viewMode=docs",
      url: "https://openai.github.io/apps-sdk-ui/iframe.html?id=components-datepicker--docs&viewMode=docs",
      desktopImg: "/catalog/openai/pages/home-desktop.jpg",
      mobileImg: "/catalog/openai/pages/home-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "日期文档首屏", "nameEn": "What this control does", "layoutZh": "标题引言", "layoutEn": "Heading and lead", "noteZh": "单句只说能选一个日期，不在标题上堆叠按钮。", "noteEn": "One line limits the control to a single date. The title has no actions.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 4.6452}, "mobile": {"topPct": 0.0, "heightPct": 3.0126}}},
        {"index": "02", "nameZh": "可操作示例", "nameEn": "Working example", "layoutZh": "纵向演示", "layoutEn": "Vertical demo", "noteZh": "实选 12 月 15 日，胶囊显示 12/15/26；代码紧随其后。", "noteEn": "The pill shows 12/15/26 after selecting December 15. Its usage snippet follows.", "bounds": {"desktop": {"topPct": 4.6452, "heightPct": 13.7032}, "mobile": {"topPct": 3.0126, "heightPct": 9.9981}}},
        {"index": "03", "nameZh": "属性对照", "nameEn": "Property reference", "layoutZh": "三列参数", "layoutEn": "Property table", "noteZh": "名称、说明、默认值分列；狭屏的类型和枚举值在单元格内换行。", "noteEn": "Names, descriptions and defaults stay in columns; narrow cells wrap type names and variants.", "bounds": {"desktop": {"topPct": 18.3484, "heightPct": 42.0645}, "mobile": {"topPct": 13.0107, "heightPct": 57.2021}}},
        {"index": "04", "nameZh": "边界与禁用", "nameEn": "Limits and disabled states", "layoutZh": "分例代码", "layoutEn": "Example stack", "noteZh": "同页依次对照日期上下限、不显示图标和禁用状态。", "noteEn": "The remaining examples compare date bounds, a text-only trigger and a disabled control.", "bounds": {"desktop": {"topPct": 60.4129, "heightPct": 39.5871}, "mobile": {"topPct": 70.2128, "heightPct": 29.7872}}},
      ],
    },
    {
      id: "segmented-control",
      titleZh: "分段选项",
      titleEn: "Segmented control",
      path: "/apps-sdk-ui/iframe.html?id=components-segmentedcontrol--docs&viewMode=docs",
      url: "https://openai.github.io/apps-sdk-ui/iframe.html?id=components-segmentedcontrol--docs&viewMode=docs",
      desktopImg: "/catalog/openai/pages/segmented-control-desktop.jpg",
      mobileImg: "/catalog/openai/pages/segmented-control-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "分段文档首屏", "nameEn": "Grouped options", "layoutZh": "标题引言", "layoutEn": "Heading and lead", "noteZh": "导语描述切换一组选项；桌面右侧目录与正文分栏。", "noteEn": "The lead defines grouped options. On desktop, a separate right-hand rail indexes the examples.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 5.0751}, "mobile": {"topPct": 0.0, "heightPct": 3.3643}}},
        {"index": "02", "nameZh": "状态切换", "nameEn": "Changing status", "layoutZh": "并排选项", "layoutEn": "Segmented choice", "noteZh": "第一组实际切至 Failed，和 All、Successful 共享同一底槽。", "noteEn": "The first live group is switched to Failed; All and Successful remain in the same track.", "bounds": {"desktop": {"topPct": 5.0751, "heightPct": 13.4795}, "mobile": {"topPct": 3.3643, "heightPct": 11.0043}}},
        {"index": "03", "nameZh": "属性与选项", "nameEn": "Group and option APIs", "layoutZh": "双段属性", "layoutEn": "Two API tables", "noteZh": "先列组合参数，再列单个选项参数，窄屏自然延长。", "noteEn": "The group API precedes the individual option API; wrapped cells increase mobile height.", "bounds": {"desktop": {"topPct": 18.5546, "heightPct": 26.2891}, "mobile": {"topPct": 14.3686, "heightPct": 35.416}}},
        {"index": "04", "nameZh": "尺寸与宽度", "nameEn": "Size and width", "layoutZh": "对照样例", "layoutEn": "Example stack", "noteZh": "圆角与尺寸变化后，Block 示例展示占满可用宽度的组合。", "noteEn": "Sizing and roundness precede the full-width Block example.", "bounds": {"desktop": {"topPct": 44.8437, "heightPct": 23.4876}, "mobile": {"topPct": 49.7846, "heightPct": 21.8263}}},
        {"index": "05", "nameZh": "禁用与滚动", "nameEn": "Disabled and scrollable", "layoutZh": "状态对照", "layoutEn": "State examples", "noteZh": "分别演示整组禁用、单项禁用，以及空间受限时的横向滚动。", "noteEn": "The final examples distinguish disabling a group, disabling one option and allowing scroll.", "bounds": {"desktop": {"topPct": 68.3313, "heightPct": 31.6687}, "mobile": {"topPct": 71.6109, "heightPct": 28.3891}}},
      ],
    },
  ],
  sections: [
    {"id": "date-choice", "index": "01", "nameZh": "日期实选", "nameEn": "Selected date", "selector": "Date picker document, CSS y=180–711", "bbox": "1440 × 531px", "img": "/catalog/openai/sections/01-date-choice.jpg", "noteZh": "实选 12 月 15 日，胶囊显示 12/15/26；代码紧随其后。", "noteEn": "The pill shows 12/15/26 after selecting December 15. Its usage snippet follows."},
    {"id": "date-properties", "index": "02", "nameZh": "参数样表", "nameEn": "Property table excerpt", "selector": "Date picker document, CSS y=711–1310", "bbox": "1440 × 599px", "img": "/catalog/openai/sections/02-date-properties.jpg", "noteZh": "名称、说明、默认值分列；狭屏的类型和枚举值在单元格内换行。", "noteEn": "Names, descriptions and defaults stay in columns; narrow cells wrap type names and variants."},
    {"id": "date-limits", "index": "03", "nameZh": "可选日期范围", "nameEn": "Bounded dates", "selector": "Date picker document, CSS y=2341–2965", "bbox": "1440 × 624px", "img": "/catalog/openai/sections/03-date-limits.jpg", "noteZh": "同页依次对照日期上下限、不显示图标和禁用状态。", "noteEn": "The remaining examples compare date bounds, a text-only trigger and a disabled control."},
    {"id": "status-switch", "index": "04", "nameZh": "已选状态", "nameEn": "Selected status", "selector": "Segmented control document, CSS y=250–914", "bbox": "1440 × 664px", "img": "/catalog/openai/sections/04-status-switch.jpg", "noteZh": "第一组实际切至 Failed，和 All、Successful 共享同一底槽。", "noteEn": "The first live group is switched to Failed; All and Successful remain in the same track."},
    {"id": "full-width", "index": "05", "nameZh": "满宽选项", "nameEn": "Full-width options", "selector": "Segmented control document, CSS y=2879–3366", "bbox": "1440 × 487px", "img": "/catalog/openai/sections/05-full-width.jpg", "noteZh": "圆角与尺寸变化后，Block 示例展示占满可用宽度的组合。", "noteEn": "Sizing and roundness precede the full-width Block example."},
    {"id": "scrollable", "index": "06", "nameZh": "横向滚动", "nameEn": "Scrollable options", "selector": "Segmented control document, CSS y=4340–4926", "bbox": "1440 × 586px", "img": "/catalog/openai/sections/06-scrollable.jpg", "noteZh": "分别演示整组禁用、单项禁用，以及空间受限时的横向滚动。", "noteEn": "The final examples distinguish disabling a group, disabling one option and allowing scroll."},
  ],
  measuredColors: [
    {"roleZh": "页面底色", "roleEn": "Canvas", "cssVar": "--reference-canvas", "hex": "#FFFFFF", "share": "88.47%"},
    {"roleZh": "浅灰底色", "roleEn": "Pale neutral", "cssVar": "--reference-pale-neutral", "hex": "#FCFCFC", "share": "6.26%"},
    {"roleZh": "墨黑文字", "roleEn": "Body ink", "cssVar": "--reference-body-ink", "hex": "#0D0D0D", "share": "0.54%"},
    {"roleZh": "次级文字", "roleEn": "Secondary type", "cssVar": "--reference-secondary-type", "hex": "#5D5D5D", "share": "0.09%"},
    {"roleZh": "示例按钮", "roleEn": "Story control", "cssVar": "--reference-story-control", "hex": "#EDEDED", "share": "0.29%"},
    {"roleZh": "悬停填色", "roleEn": "Hover fill", "cssVar": "--reference-hover-fill", "hex": "#DFDFDF", "share": "0.26%"},
  ],
  measuredTypography: [
    {"level": "Title", "detectedFamily": "ui-sans-serif", "freeAlternative": "Inter", "size": "36px", "weight": "700", "lineHeight": "42px", "tracking": "normal", "cssSnippet": "font: 700 36px/42px ui-sans-serif;"},
    {"level": "Subtitle", "detectedFamily": "ui-sans-serif", "freeAlternative": "Inter", "size": "20px", "weight": "400", "lineHeight": "30px", "tracking": "normal", "cssSnippet": "font: 400 20px/30px ui-sans-serif;"},
    {"level": "Property description", "detectedFamily": "ui-sans-serif", "freeAlternative": "Inter", "size": "14px", "weight": "400", "lineHeight": "20px", "tracking": "normal", "cssSnippet": "font: 400 14px/20px ui-sans-serif;"},
    {"level": "Code", "detectedFamily": "ui-monospace", "freeAlternative": "JetBrains Mono", "size": "16px", "weight": "400", "lineHeight": "18px", "tracking": "normal", "cssSnippet": "font: 400 16px/18px ui-monospace;"},
  ],
  measuredGeometry: [
    {"targetZh": "日期选择器", "targetEn": "Selected date trigger", "radius": "9999px", "border": "0px solid rgb(13, 13, 13)", "shadow": "none", "extra": "154 × 36px; padding 0px 15.96px", "cssSnippet": "height: 36px; padding: 0px 15.96px; border-radius: 9999px;"},
    {"targetZh": "分段选项", "targetEn": "Failed option", "radius": "9999px", "border": "0px solid rgb(13, 13, 13)", "shadow": "none", "extra": "74 × 28px; padding 0px 15.96px", "cssSnippet": "height: 28px; padding: 0px 15.96px; border-radius: 9999px;"},
    {"targetZh": "示例入口", "targetEn": "View story button", "radius": "6px", "border": "0px none rgb(13, 13, 13)", "shadow": "none", "extra": "83 × 24px; padding 4px 10px", "cssSnippet": "height: 24px; padding: 4px 10px; border-radius: 6px;"},
  ],
  hoverDiffs: [
    {"targetZh": "演示入口", "targetEn": "View story", "restBg": "rgb(237, 237, 237)", "restBorder": "rgb(13, 13, 13)", "restColor": "rgb(13, 13, 13)", "hoverBg": "rgb(223, 223, 223)", "hoverBorder": "rgb(13, 13, 13)", "hoverColor": "rgb(13, 13, 13)", "transition": "background-color 0.15s", "cssSnippet": "button:hover { background: rgb(223, 223, 223); color: rgb(13, 13, 13); }"},
    {"targetZh": "切换选项", "targetEn": "Status option", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(93, 93, 93)", "restColor": "rgb(93, 93, 93)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(13, 13, 13)", "hoverColor": "rgb(13, 13, 13)", "transition": "opacity 0.15s, background-color 0.15s, color 0.15s", "cssSnippet": "[role=radio]:hover { background: rgba(0, 0, 0, 0); color: rgb(13, 13, 13); }"},
  ],
};
