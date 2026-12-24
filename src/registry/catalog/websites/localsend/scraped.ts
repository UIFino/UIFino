import type { CatalogScrapedData } from "@/core/design-md";

export const localSendScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth: "1100px (1060px content); article body 740px desktop and 254px phone",
  pages: [
    {
      id: "changelog",
      path: "/changelog",
      url: "https://localsend.org/changelog",
      titleZh: "版本记录与真实搜索",
      titleEn: "Release records with live search",
      desktopImg: "/catalog/localsend/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/localsend/pages/changelog-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "网站导航栏", "nameEn": "Site navbar", "layoutZh": "全站路线", "layoutEn": "Site routes", "noteZh": "浅绿色顶部标志、导航、主题与语言入口；手机隐藏横排路线，保留菜单。", "noteEn": "A mint top bar contains the mark, routes, theme and language. The phone condenses routes into a menu.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 3.1323}, "mobile": {"topPct": 0.0, "heightPct": 2.139}}},
        {"index": "02", "nameZh": "标题引导", "nameEn": "Page introduction", "layoutZh": "居中大标题", "layoutEn": "Centered title", "noteZh": "56px 的页面标题和短说明先于搜索。", "noteEn": "A 56px page title and short explanation precede search.", "bounds": {"desktop": {"topPct": 3.1323, "heightPct": 10.8812}, "mobile": {"topPct": 2.139, "heightPct": 8.7989}}},
        {"index": "03", "nameZh": "搜索与分类", "nameEn": "Search and filters", "layoutZh": "输入与分类", "layoutEn": "Input and pills", "noteZh": "输入 clipboard 后保留 All 默认类；类别数字表示原始总量，不是当前筛选结果。", "noteEn": "The clipboard query keeps All selected. Category counts are totals, not filtered results.", "bounds": {"desktop": {"topPct": 14.0135, "heightPct": 5.9638}, "mobile": {"topPct": 10.9379, "heightPct": 6.8622}}},
        {"index": "04", "nameZh": "版本变更列表", "nameEn": "Release entries", "layoutZh": "日期分组", "layoutEn": "Dated groups", "noteZh": "v1.16.0 与 v1.12.0 两组日期、三条原生更新；手机标签及说明自然换行。", "noteEn": "Two dated groups, v1.16.0 and v1.12.0, and three real changes. Tags and descriptions reflow on mobile.", "bounds": {"desktop": {"topPct": 19.9773, "heightPct": 22.7009}, "mobile": {"topPct": 17.8001, "heightPct": 20.0552}}},
        {"index": "05", "nameZh": "支持入口", "nameEn": "Support options", "layoutZh": "并排联系卡", "layoutEn": "Support cards", "noteZh": "先放完整更新日志外链，再放并排支持卡；手机竖排两卡。没有联系开发者。", "noteEn": "The full changelog link precedes support cards. Cards stack on phones. No contact was initiated.", "bounds": {"desktop": {"topPct": 42.6782, "heightPct": 37.4663}, "mobile": {"topPct": 37.8553, "heightPct": 30.8256}}},
        {"index": "06", "nameZh": "项目页脚", "nameEn": "Project footer", "layoutZh": "链接组列", "layoutEn": "Link columns", "noteZh": "产品、社区和法律三组外链，含项目 Apache 2.0 与设计者署名。", "noteEn": "Product, community and legal link groups include Apache 2.0 and designer credit.", "bounds": {"desktop": {"topPct": 80.1445, "heightPct": 19.8555}, "mobile": {"topPct": 68.6809, "heightPct": 31.3191}}},
      ],
    },
    {
      id: "privacy",
      path: "/privacy",
      url: "https://localsend.org/privacy",
      titleZh: "项目隐私说明长文",
      titleEn: "Privacy policy reading page",
      desktopImg: "/catalog/localsend/pages/privacy-desktop.jpg",
      mobileImg: "/catalog/localsend/pages/privacy-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "网站导航栏", "nameEn": "Site navbar", "layoutZh": "全站路线", "layoutEn": "Site routes", "noteZh": "导航沿用同一套组件与原始青绿项目标志。", "noteEn": "Navigation retains the same shared shell and original teal mark.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 3.1287}, "mobile": {"topPct": 0.0, "heightPct": 1.5673}}},
        {"index": "02", "nameZh": "隐私声明标题", "nameEn": "Privacy title", "layoutZh": "标题更新时间", "layoutEn": "Title and date", "noteZh": "居中标题和上次更新日期清楚说明文档用途。", "noteEn": "The centered title and updated date identify the document.", "bounds": {"desktop": {"topPct": 3.1287, "heightPct": 10.8684}, "mobile": {"topPct": 1.5673, "heightPct": 7.1993}}},
        {"index": "03", "nameZh": "开场说明", "nameEn": "Opening explanation", "layoutZh": "单卡正文", "layoutEn": "Article start", "noteZh": "正文集中在一个淡色圆角大卡片内，不是仪表盘。", "noteEn": "A single rounded pale article surface holds the prose, not dashboard widgets.", "bounds": {"desktop": {"topPct": 13.9971, "heightPct": 13.4074}, "mobile": {"topPct": 8.7666, "heightPct": 12.9457}}},
        {"index": "04", "nameZh": "资料与安全", "nameEn": "Data and safety", "layoutZh": "章节段落", "layoutEn": "Reading sections", "noteZh": "资料和安全章节维持相同标题层级、段落行高。", "noteEn": "Data and safety use the same heading level and paragraph leading.", "bounds": {"desktop": {"topPct": 27.4045, "heightPct": 20.5576}, "mobile": {"topPct": 21.7123, "heightPct": 24.6694}}},
        {"index": "05", "nameZh": "第三方与更新", "nameEn": "Third parties and changes", "layoutZh": "说明续读", "layoutEn": "Continued reading", "noteZh": "说明第三方以及政策变化的章节延续长文结构；最后是项目公开联系地址。", "noteEn": "Third-party and policy-change sections continue the same article, ending with the project’s public contact address.", "bounds": {"desktop": {"topPct": 47.9621, "heightPct": 32.2063}, "mobile": {"topPct": 46.3817, "heightPct": 30.6741}}},
        {"index": "06", "nameZh": "项目页脚", "nameEn": "Project footer", "layoutZh": "链接组列", "layoutEn": "Link columns", "noteZh": "保持原站页脚，展示项目源码许可及官方设计署名。", "noteEn": "The site’s original footer retains its source license and design credit.", "bounds": {"desktop": {"topPct": 80.1684, "heightPct": 19.8316}, "mobile": {"topPct": 77.0558, "heightPct": 22.9442}}},
      ],
    },
  ],
  sections: [
    {"id": "navbar", "index": "01", "nameZh": "网站导航栏", "nameEn": "Site navbar", "selector": "<header>", "bbox": "1440 × 80px", "img": "/catalog/localsend/sections/01-navbar.jpg", "noteZh": "浅绿色顶部标志、导航、主题与语言入口；手机隐藏横排路线，保留菜单。", "noteEn": "A mint top bar contains the mark, routes, theme and language. The phone condenses routes into a menu."},
    {"id": "filters", "index": "02", "nameZh": "搜索与分类", "nameEn": "Search and filters", "selector": "changelog page y=354..454", "bbox": "1440 × 100px", "img": "/catalog/localsend/sections/02-filters.jpg", "noteZh": "输入 clipboard 后保留 All 默认类；类别数字表示原始总量，不是当前筛选结果。", "noteEn": "The clipboard query keeps All selected. Category counts are totals, not filtered results."},
    {"id": "releases", "index": "03", "nameZh": "版本变更列表", "nameEn": "Release entries", "selector": "changelog page y=503..1069", "bbox": "1440 × 566px", "img": "/catalog/localsend/sections/03-releases.jpg", "noteZh": "v1.16.0 与 v1.12.0 两组日期、三条原生更新；手机标签及说明自然换行。", "noteEn": "Two dated groups, v1.16.0 and v1.12.0, and three real changes. Tags and descriptions reflow on mobile."},
    {"id": "support", "index": "04", "nameZh": "支持入口", "nameEn": "Support options", "selector": "changelog page y=1475..1916", "bbox": "1440 × 441px", "img": "/catalog/localsend/sections/04-support.jpg", "noteZh": "先放完整更新日志外链，再放并排支持卡；手机竖排两卡。没有联系开发者。", "noteEn": "The full changelog link precedes support cards. Cards stack on phones. No contact was initiated."},
    {"id": "opening", "index": "05", "nameZh": "开场说明", "nameEn": "Opening explanation", "selector": "privacy page y=360..683", "bbox": "1440 × 323px", "img": "/catalog/localsend/sections/05-opening.jpg", "noteZh": "正文集中在一个淡色圆角大卡片内，不是仪表盘。", "noteEn": "A single rounded pale article surface holds the prose, not dashboard widgets."},
    {"id": "safety", "index": "06", "nameZh": "资料与安全", "nameEn": "Data and safety", "selector": "privacy page y=687..1205", "bbox": "1440 × 518px", "img": "/catalog/localsend/sections/06-safety.jpg", "noteZh": "资料和安全章节维持相同标题层级、段落行高。", "noteEn": "Data and safety use the same heading level and paragraph leading."},
  ],
  measuredColors: [
    {"roleZh": "画布", "roleEn": "Canvas", "cssVar": "--bg-dark", "hex": "#F4FBF8", "share": "78.4520%"},
    {"roleZh": "卡片", "roleEn": "Card", "cssVar": "--bg-card", "hex": "#EFF5F2", "share": "14.8116%"},
    {"roleZh": "导航底", "roleEn": "Navigation", "cssVar": "--bg-sidebar", "hex": "#E7F3F0", "share": "0.0002%"},
    {"roleZh": "标题", "roleEn": "Heading", "cssVar": "--text-main", "hex": "#05201C", "share": "0.4513%"},
    {"roleZh": "正文", "roleEn": "Body", "cssVar": "--text-muted", "hex": "#3F4947", "share": "0.2096%"},
    {"roleZh": "墨绿主色", "roleEn": "Primary", "cssVar": "--accent-primary", "hex": "#006A60", "share": "0.1446%"},
    {"roleZh": "浅绿层次", "roleEn": "Secondary", "cssVar": "--accent-secondary", "hex": "#CCE8E2", "share": "0.0989%"},
  ],
  measuredTypography: [
    {"level": "Page title", "detectedFamily": "Inter", "freeAlternative": "Inter", "size": "56px", "weight": "700", "lineHeight": "67.2px", "tracking": "-1px", "cssSnippet": "font-family: Inter, sans-serif; font-size: 56px; font-weight: 700; line-height: 67.2px;"},
    {"level": "Article heading", "detectedFamily": "Inter", "freeAlternative": "Inter", "size": "28.8px", "weight": "700", "lineHeight": "34.56px", "tracking": "normal", "cssSnippet": "font-family: Inter, sans-serif; font-size: 28.8px; font-weight: 700; line-height: 34.56px;"},
    {"level": "Article paragraph", "detectedFamily": "Inter", "freeAlternative": "Inter", "size": "17.6px", "weight": "400", "lineHeight": "31.68px", "tracking": "normal", "cssSnippet": "font-family: Inter, sans-serif; font-size: 17.6px; font-weight: 400; line-height: 31.68px;"},
    {"level": "Change type", "detectedFamily": "Inter", "freeAlternative": "Inter", "size": "11.2px", "weight": "800", "lineHeight": "17.92px", "tracking": "normal", "cssSnippet": "font-family: Inter, sans-serif; font-size: 11.2px; font-weight: 800; line-height: 17.92px;"},
  ],
  measuredGeometry: [
    {"targetZh": "筛选胶囊", "targetEn": "Filter pill", "radius": "50px", "border": "1px solid rgb(0, 106, 96)", "shadow": "none", "extra": "92 × 39.75 CSS px; padding 8px 16px", "cssSnippet": "height: 39.75px; padding: 8px 16px; border-radius: 50px;"},
    {"targetZh": "支持卡", "targetEn": "Support card", "radius": "20px", "border": "0px none rgb(5, 32, 28)", "shadow": "none", "extra": "515 × 254.42 CSS px; padding 30px", "cssSnippet": "height: 254.42px; padding: 30px; border-radius: 20px;"},
    {"targetZh": "完整日志入口", "targetEn": "Full log link", "radius": "50px", "border": "0px none rgb(0, 106, 96)", "shadow": "none", "extra": "314 × 79.19 CSS px; padding 14px 28px", "cssSnippet": "height: 79.19px; padding: 14px 28px; border-radius: 50px;"},
  ],
  hoverDiffs: [
    {"targetZh": "未选分类", "targetEn": "Inactive filter", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgba(63, 73, 71, 0.16)", "restColor": "rgb(63, 73, 71)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(0, 106, 96)", "hoverColor": "rgb(0, 106, 96)", "transition": "0.2s", "cssSnippet": ".filter-btn:not(.active):hover { background-color: rgba(0, 0, 0, 0); color: rgb(0, 106, 96); border-color: rgb(0, 106, 96); }"},
    {"targetZh": "网站下载链接", "targetEn": "Nav download link", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(229, 231, 235)", "restColor": "rgb(63, 73, 71)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(229, 231, 235)", "hoverColor": "rgb(0, 106, 96)", "transition": "0.2s", "cssSnippet": "a[href=\"/download\"]:hover { background-color: rgba(0, 0, 0, 0); color: rgb(0, 106, 96); border-color: rgb(229, 231, 235); }"},
  ],
};
