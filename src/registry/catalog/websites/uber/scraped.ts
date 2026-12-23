import type { CatalogScrapedData } from "@/core/design-md";

export const uberScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "640px article · 592px content",
  pages: [
    {
      id: "time-picker",
      titleZh: "时间选择",
      titleEn: "Time Picker",
      path: "/components/time-picker/",
      url: "https://baseweb.design/components/time-picker/",
      desktopImg: "/catalog/uber/pages/time-picker-desktop.jpg",
      mobileImg: "/catalog/uber/pages/time-picker-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "品牌与检索", "nameEn": "Brand and search strip", "layoutZh": "分行检索", "layoutEn": "Search strip", "noteZh": "桌面标志与搜索共用一行，手机把搜索移到第二行。", "noteEn": "The desktop toolbar keeps the mark and search on one line. Mobile gives search its own second strip.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 1.4712}, "mobile": {"topPct": 0.0, "heightPct": 3.4936}}},
        {"index": "02", "nameZh": "交互调试台", "nameEn": "Interactive playground", "layoutZh": "双栏属性", "layoutEn": "Prop controls", "noteZh": "先给可用控件，再把属性开关、源代码和覆盖选项归在演示下面。手机将属性堆成单列。", "noteEn": "A live control comes first, with props and source beneath. Property inputs stack on narrow screens.", "bounds": {"desktop": {"topPct": 1.4712, "heightPct": 26.277}, "mobile": {"topPct": 3.4936, "heightPct": 52.8712}}},
        {"index": "03", "nameZh": "普通与限时选择", "nameEn": "Time field examples", "layoutZh": "纵列实例", "layoutEn": "Example stack", "noteZh": "两段可操作的时间字段比较普通选时和限制起止时间；下面分别有代码与沙盒按钮。", "noteEn": "Two working controls contrast general time selection with minimum/maximum limits. Each keeps code and sandbox actions below.", "bounds": {"desktop": {"topPct": 27.7483, "heightPct": 20.729}, "mobile": {"topPct": 56.3648, "heightPct": 28.1875}}},
        {"index": "04", "nameZh": "模块导出", "nameEn": "Module exports", "layoutZh": "导出列表", "layoutEn": "Export list", "noteZh": "包导入示例与命名导出项结束此页正文。", "noteEn": "The package import and named exports close the article.", "bounds": {"desktop": {"topPct": 48.4773, "heightPct": 4.3993}, "mobile": {"topPct": 84.5523, "heightPct": 6.6988}}},
        {"index": "05", "nameZh": "目录延续与留白", "nameEn": "Article-to-footer gap", "layoutZh": "目录延续", "layoutEn": "Rail and gap", "noteZh": "桌面最后一行止于 y=2408px，左侧章节索引继续，到 y=4333px 才是页脚；手机收起目录，正文与页脚之间只留 72px。", "noteEn": "The desktop article ends at y=2408px. Only the left index continues before the footer starts at y=4333px. On mobile, the index is collapsed and this gap is 72px.", "bounds": {"desktop": {"topPct": 52.8766, "heightPct": 42.2705}, "mobile": {"topPct": 91.2511, "heightPct": 2.1396}}},
        {"index": "06", "nameZh": "项目出口", "nameEn": "Project links", "layoutZh": "横排链接", "layoutEn": "Footer links", "noteZh": "浅灰底上集中放置代码仓库、更新与博客链接。", "noteEn": "GitHub, changelog and blog links sit together on a pale-gray footer.", "bounds": {"desktop": {"topPct": 95.1471, "heightPct": 4.8529}, "mobile": {"topPct": 93.3908, "heightPct": 6.6092}}},
      ]
    },
    {
      id: "pagination",
      titleZh: "分页控制",
      titleEn: "Pagination",
      path: "/components/pagination/",
      url: "https://baseweb.design/components/pagination/",
      desktopImg: "/catalog/uber/pages/pagination-desktop.jpg",
      mobileImg: "/catalog/uber/pages/pagination-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "品牌与检索", "nameEn": "Brand and search strip", "layoutZh": "分行检索", "layoutEn": "Search strip", "noteZh": "桌面标志与搜索共用一行，手机把搜索移到第二行。", "noteEn": "The desktop toolbar keeps the mark and search on one line. Mobile gives search its own second strip.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 1.4712}, "mobile": {"topPct": 0.0, "heightPct": 3.3467}}},
        {"index": "02", "nameZh": "交互调试台", "nameEn": "Interactive playground", "layoutZh": "双栏属性", "layoutEn": "Prop controls", "noteZh": "先给可用控件，再把属性开关、源代码和覆盖选项归在演示下面。手机将属性堆成单列。", "noteEn": "A live control comes first, with props and source beneath. Property inputs stack on narrow screens.", "bounds": {"desktop": {"topPct": 1.4712, "heightPct": 25.0693}, "mobile": {"topPct": 3.3467, "heightPct": 42.3243}}},
        {"index": "03", "nameZh": "使用与键盘", "nameEn": "Usage and keyboard", "layoutZh": "短句清单", "layoutEn": "Keyboard list", "noteZh": "指南把查找定位和键盘操作分开写，不与示例混排。", "noteEn": "Separate notes explain positional navigation, focus movement, Escape and arrow keys.", "bounds": {"desktop": {"topPct": 26.5405, "heightPct": 6.1443}, "mobile": {"topPct": 45.6709, "heightPct": 11.4363}}},
        {"index": "04", "nameZh": "分页实例", "nameEn": "Pagination variants", "layoutZh": "纵列实例", "layoutEn": "Example stack", "noteZh": "在受控、非受控、自定义标签及覆盖样式实例之间保留各自的标题与工具按钮。", "noteEn": "Controlled and uncontrolled examples precede changed labels and appearance; each owns its own controls.", "bounds": {"desktop": {"topPct": 32.6849, "heightPct": 17.6987}, "mobile": {"topPct": 57.1072, "heightPct": 23.2838}}},
        {"index": "05", "nameZh": "模块导出", "nameEn": "Module exports", "layoutZh": "导出列表", "layoutEn": "Export list", "noteZh": "包导入示例与命名导出项结束此页正文。", "noteEn": "The package import and named exports close the article.", "bounds": {"desktop": {"topPct": 50.3836, "heightPct": 8.0705}, "mobile": {"topPct": 80.391, "heightPct": 11.1994}}},
        {"index": "06", "nameZh": "目录延续与留白", "nameEn": "Article-to-footer gap", "layoutZh": "目录延续", "layoutEn": "Rail and gap", "noteZh": "桌面最后一行止于 y=2662px，左侧章节索引继续，到 y=4333px 才是页脚；手机收起目录，正文与页脚之间只留 72px。", "noteEn": "The desktop article ends at y=2662px. Only the left index continues before the footer starts at y=4333px. On mobile, the index is collapsed and this gap is 72px.", "bounds": {"desktop": {"topPct": 58.4541, "heightPct": 36.693}, "mobile": {"topPct": 91.5904, "heightPct": 2.0729}}},
        {"index": "07", "nameZh": "项目出口", "nameEn": "Project links", "layoutZh": "横排链接", "layoutEn": "Footer links", "noteZh": "浅灰底上集中放置代码仓库、更新与博客链接。", "noteEn": "GitHub, changelog and blog links sit together on a pale-gray footer.", "bounds": {"desktop": {"topPct": 95.1471, "heightPct": 4.8529}, "mobile": {"topPct": 93.6633, "heightPct": 6.3367}}},
      ]
    },
  ],
  sections: [
    {"id": "01-time-playground", "index": "01", "nameZh": "选时配置台", "nameEn": "Time playground", "selector": "#time-picker", "bbox": "1440 × 1167px · y=85px", "img": "/catalog/uber/sections/01-time-playground.jpg", "noteZh": "字段、属性标签和交互选项共享白色配置区。", "noteEn": "The time field and property controls share a white playground."},
    {"id": "02-time-examples", "index": "02", "nameZh": "范围限制对照", "nameEn": "Time constraints", "selector": "#examples", "bbox": "1440 × 944px · y=1252px", "img": "/catalog/uber/sections/02-time-examples.jpg", "noteZh": "上下对照普通选时与限定起止时段的示例。", "noteEn": "Read two vertically stacked examples together: a time field and a bounded version."},
    {"id": "03-keyboard", "index": "03", "nameZh": "键盘操作说明", "nameEn": "Keyboard guidance", "selector": "#when-to-use", "bbox": "1440 × 279px · y=1197px", "img": "/catalog/uber/sections/03-keyboard.jpg", "noteZh": "无障碍说明紧接使用场景，用独立短行给出按键用途。", "noteEn": "Two short sections place keyboard operation immediately after use cases."},
    {"id": "04-pagination", "index": "04", "nameZh": "分页变体", "nameEn": "Pagination variants", "selector": "#examples", "bbox": "1440 × 806px · y=1476px", "img": "/catalog/uber/sections/04-pagination.jpg", "noteZh": "受控与非受控分页、文字标签与覆盖样式按顺序展开。", "noteEn": "A vertical sequence compares control state, custom labels and overrides."},
  ],
  measuredColors: [
    {"roleZh": "画布", "roleEn": "Canvas", "cssVar": "UIFino: canvas", "hex": "#FFFFFF", "share": "88.2% sampled background area"},
    {"roleZh": "控件底色", "roleEn": "Control surface", "cssVar": "UIFino: surface", "hex": "#F3F3F3", "share": "11.3% sampled background area"},
    {"roleZh": "导出示例", "roleEn": "Export snippet", "cssVar": "UIFino: example", "hex": "#FDFDFD", "share": "0.5% sampled background area"},
    {"roleZh": "墨色", "roleEn": "Ink", "cssVar": "UIFino: ink", "hex": "#000000", "share": "376 sampled text nodes"},
    {"roleZh": "代码文本", "roleEn": "Code text", "cssVar": "UIFino: code", "hex": "#333333", "share": "27 sampled text nodes"},
    {"roleZh": "禁用控件", "roleEn": "Disabled label", "cssVar": "UIFino: disabled", "hex": "#A6A6A6", "share": "4 sampled text nodes"},
  ],
  measuredTypography: [
    {"level": "H1 Hero", "detectedFamily": "UberMove", "size": "28px", "weight": "700", "lineHeight": "36px", "tracking": "normal", "freeAlternative": "Inter", "cssSnippet": "font: 700 28px/36px UberMove;"},
    {"level": "H2 Section", "detectedFamily": "UberMove", "size": "24px", "weight": "700", "lineHeight": "32px", "tracking": "normal", "freeAlternative": "Inter", "cssSnippet": "font: 700 24px/32px UberMove;"},
    {"level": "H3 Card Title", "detectedFamily": "UberMove", "size": "20px", "weight": "700", "lineHeight": "28px", "tracking": "normal", "freeAlternative": "Inter", "cssSnippet": "font: 700 20px/28px UberMove;"},
    {"level": "Body Copy", "detectedFamily": "UberMoveText", "size": "16px", "weight": "400", "lineHeight": "24px", "tracking": "normal", "freeAlternative": "Inter", "cssSnippet": "font: 400 16px/24px UberMoveText;"},
    {"level": "Keyboard command", "detectedFamily": "UberMoveMono", "freeAlternative": "JetBrains Mono", "size": "13.6px", "weight": "400", "lineHeight": "24px", "tracking": "normal", "cssSnippet": "font: 400 13.6px/24px UberMoveMono;"},
  ],
  measuredGeometry: [
    {"targetZh": "检索字段", "targetEn": "Toolbar search", "radius": "0px", "border": "2px solid rgb(243, 243, 243)", "shadow": "none", "extra": "230 × 42 CSS px; padding 9px 9px 9px 36px.", "cssSnippet": "border-radius: 0px; padding: 9px 9px 9px 36px;"},
    {"targetZh": "分页前进", "targetEn": "Next-page button", "radius": "8px", "border": "0px none rgb(0, 0, 0)", "shadow": "none", "extra": "100 × 52 CSS px; padding 14px 16px.", "cssSnippet": "border-radius: 8px; padding: 14px 16px;"},
    {"targetZh": "属性标签", "targetEn": "Props tab", "radius": "0px", "border": "0px none rgb(0, 0, 0)", "shadow": "none", "extra": "71 × 48 CSS px; padding 16px.", "cssSnippet": "border-radius: 0px; padding: 16px;"},
  ],
  hoverDiffs: [
    {"targetZh": "博客入口", "targetEn": "Blog link", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "0px none rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "0px none rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "background 0.2s cubic-bezier(0, 0, 1, 1)", "cssSnippet": "header a:hover { box-shadow: rgba(0, 0, 0, 0.04) 999px 999px 0px 0px inset; }"},
    {"targetZh": "版本选择", "targetEn": "Version selector", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "0px none rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "0px none rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "background 0.2s cubic-bezier(0, 0, 1, 1)", "cssSnippet": "button:hover { box-shadow: rgba(0, 0, 0, 0.04) 999px 999px 0px 0px inset; }"},
    {"targetZh": "配置标签", "targetEn": "Props tab", "restBg": "rgb(255, 255, 255)", "restBorder": "0px none rgb(0, 0, 0)", "restColor": "rgb(0, 0, 0)", "hoverBg": "rgb(243, 243, 243)", "hoverBorder": "0px none rgb(0, 0, 0)", "hoverColor": "rgb(0, 0, 0)", "transition": "background 0.2s cubic-bezier(0, 0, 1, 1)", "cssSnippet": "[role=tab]:hover { background-color: rgb(243, 243, 243); }"},
  ],
};
