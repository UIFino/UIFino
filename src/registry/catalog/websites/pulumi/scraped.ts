import type { CatalogScrapedData } from "@/core/design-md";

export const pulumiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "768px",
  pages: [
    {
      id: "flow",
      path: "/docs/iac/guides/basics/how-pulumi-works/",
      url: "https://www.pulumi.com/docs/iac/guides/basics/how-pulumi-works/",
      titleZh: "工作原理",
      titleEn: "How IaC works",
      desktopImg: "/catalog/pulumi/pages/flow-desktop.jpg",
      mobileImg: "/catalog/pulumi/pages/flow-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "公告与导航", "nameEn": "Announcement and navigation", "layoutZh": "上下双层", "layoutEn": "Stacked bars", "noteZh": "顶部公告独立占一行；下方是横向产品导航。手机折叠主菜单。", "noteEn": "The announcement has its own line. Global links sit below it and collapse on a phone.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 1.1408}, "mobile": {"topPct": 0.0, "heightPct": 0.6354}}},
        {"index": "02", "nameZh": "阅读入口", "nameEn": "Reading entry", "layoutZh": "目录夹栏", "layoutEn": "Article with rails", "noteZh": "主标题与导语落在正文列；两侧分别承担文档树和页内目录。", "noteEn": "The intro occupies the central reading column. The document tree and on-page outline flank it.", "bounds": {"desktop": {"topPct": 1.1408, "heightPct": 4.1395}, "mobile": {"topPct": 0.6354, "heightPct": 3.8792}}},
        {"index": "03", "nameZh": "代码与预览", "nameEn": "Program and preview", "layoutZh": "标签代码", "layoutEn": "Tabbed examples", "noteZh": "从存储桶声明开始，以代码、命令输出和修改后的代码串出一个完整更新过程。", "noteEn": "A bucket declaration leads into terminal output and revised code, explaining a complete update.", "bounds": {"desktop": {"topPct": 5.2803, "heightPct": 31.1169}, "mobile": {"topPct": 4.5146, "heightPct": 27.3784}}},
        {"index": "04", "nameZh": "操作对照", "nameEn": "Operation reference", "layoutZh": "表格对读", "layoutEn": "Reference tables", "noteZh": "操作名、符号和意义保持逐行对齐；手机改为一条操作一个分组，在组内逐项列出字段名。", "noteEn": "Operations, symbols and descriptions align by row; on phones, each operation becomes a vertical group with explicit field labels.", "bounds": {"desktop": {"topPct": 36.3972, "heightPct": 16.7427}, "mobile": {"topPct": 31.893, "heightPct": 22.3191}}},
        {"index": "05", "nameZh": "依赖与故障", "nameEn": "Order and failure", "layoutZh": "段落分节", "layoutEn": "Sectioned prose", "noteZh": "先解释创建和删除顺序，再说明更新失败时如何处理。", "noteEn": "Creation/deletion order precedes the shorter explanation of a failed update.", "bounds": {"desktop": {"topPct": 53.1399, "heightPct": 8.279}, "mobile": {"topPct": 54.2121, "heightPct": 7.4255}}},
        {"index": "06", "nameZh": "架构与引擎", "nameEn": "Architecture and engine", "layoutZh": "流程图解", "layoutEn": "Flow diagram", "noteZh": "有向图把语言宿主、部署引擎和资源提供程序串起来；下方按角色解释。", "noteEn": "A directed graph connects the language host, deployment engine and providers. The following sections describe each role.", "bounds": {"desktop": {"topPct": 61.4189, "heightPct": 30.2369}, "mobile": {"topPct": 61.6376, "heightPct": 27.3058}}},
        {"index": "07", "nameZh": "网站页脚", "nameEn": "Site footer", "layoutZh": "分组页脚", "layoutEn": "Footer groups", "noteZh": "深色页脚归拢文档、产品和支持入口；窄屏分组纵向延伸。", "noteEn": "The dark footer groups documentation, product and support links; on a phone the groups extend vertically.", "bounds": {"desktop": {"topPct": 91.6558, "heightPct": 8.3442}, "mobile": {"topPct": 88.9434, "heightPct": 11.0566}}},
      ],
    },
    {
      id: "resource",
      path: "/docs/iac/concepts/resources/",
      url: "https://www.pulumi.com/docs/iac/concepts/resources/",
      titleZh: "资源构造",
      titleEn: "Resource anatomy",
      desktopImg: "/catalog/pulumi/pages/resource-desktop.jpg",
      mobileImg: "/catalog/pulumi/pages/resource-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "公告与导航", "nameEn": "Announcement and navigation", "layoutZh": "上下双层", "layoutEn": "Stacked bars", "noteZh": "顶部公告独立占一行；下方是横向产品导航。手机折叠主菜单。", "noteEn": "The announcement has its own line. Global links sit below it and collapse on a phone.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 4.2805}, "mobile": {"topPct": 0.0, "heightPct": 2.321}}},
        {"index": "02", "nameZh": "资源定义", "nameEn": "Resource definition", "layoutZh": "概念引言", "layoutEn": "Definition lead", "noteZh": "先区分自定义资源与组件资源，再进入构造示例，不混入运行日志。", "noteEn": "The opening distinguishes custom and component resources before showing a constructor, without a deployment log.", "bounds": {"desktop": {"topPct": 4.2805, "heightPct": 18.2226}, "mobile": {"topPct": 2.321, "heightPct": 16.4677}}},
        {"index": "03", "nameZh": "构造参数", "nameEn": "Constructor arguments", "layoutZh": "代码释义", "layoutEn": "Code and prose", "noteZh": "示例将名称、参数和可选项分开，随后逐项解释；窄屏仍沿用相同阅读顺序。", "noteEn": "The example separates the name, arguments and options, then explains them in order. The same order is preserved on mobile.", "bounds": {"desktop": {"topPct": 22.5031, "heightPct": 24.0521}, "mobile": {"topPct": 18.7887, "heightPct": 20.8444}}},
        {"index": "04", "nameZh": "关联概念", "nameEn": "Related topics", "layoutZh": "条目直列", "layoutEn": "Further reading", "noteZh": "链接列表接续正文，引导读者跳到资源命名等具体规则。", "noteEn": "A linked list at the end of the article leads into narrower concepts such as resource names.", "bounds": {"desktop": {"topPct": 46.5552, "heightPct": 22.1362}, "mobile": {"topPct": 39.6331, "heightPct": 19.9823}}},
        {"index": "05", "nameZh": "网站页脚", "nameEn": "Site footer", "layoutZh": "分组页脚", "layoutEn": "Footer groups", "noteZh": "深色页脚归拢文档、产品和支持入口；窄屏分组纵向延伸。", "noteEn": "The dark footer groups documentation, product and support links; on a phone the groups extend vertically.", "bounds": {"desktop": {"topPct": 68.6914, "heightPct": 31.3086}, "mobile": {"topPct": 59.6154, "heightPct": 40.3846}}},
      ],
    },
  ],
  sections: [
    {"id": "header", "index": "01", "selector": "header", "bbox": "x:0 y:0 w:1440 h:105", "nameZh": "公告与总导航", "nameEn": "Announcement and bar", "img": "/catalog/pulumi/sections/01-header.jpg", "noteZh": "40px 公告和下方 65px 主导航作为整体。", "noteEn": "The 40px announcement and 65px main bar form one header."},
    {"id": "language", "index": "02", "selector": "pulumi-chooser", "bbox": "x:0 y:470 w:1440 h:330", "nameZh": "多语言代码", "nameEn": "Language example", "img": "/catalog/pulumi/sections/02-language.jpg", "noteZh": "解释文字与首个标签代码框并列在同一阅读节奏内。", "noteEn": "A short lead introduces the first tabbed code example."},
    {"id": "operations", "index": "03", "selector": ".docs-content table", "bbox": "x:0 y:3335 w:1440 h:680", "nameZh": "操作表", "nameEn": "Operation table", "img": "/catalog/pulumi/sections/03-operations.jpg", "noteZh": "将操作名、符号和实际含义并排，不改成指标卡。", "noteEn": "Names, symbols and explanations share table rows rather than metric cards."},
    {"id": "architecture", "index": "04", "selector": ".docs-content .mermaid", "bbox": "x:0 y:5635 w:1440 h:665", "nameZh": "架构流程", "nameEn": "Architecture flow", "img": "/catalog/pulumi/sections/04-architecture.jpg", "noteZh": "图关系保留在章节、说明与分区标题之间，而非孤立插画。", "noteEn": "The diagram remains in context between the section introduction and the next subheading."},
    {"id": "topics", "index": "05", "selector": ".docs-content h2", "bbox": "x:0 y:1127 w:1440 h:455", "nameZh": "延伸阅读", "nameEn": "Related reading", "img": "/catalog/pulumi/sections/05-topics.jpg", "noteZh": "从正文切到关联主题；每项用链接引出一句解释。", "noteEn": "Article prose gives way to related topics, each paired with an explanation."},
  ],
  measuredColors: [
    {"roleZh": "纸面", "roleEn": "Canvas", "cssVar": "background-color", "hex": "#FFFFFF", "share": "74.50% (cover exact RGB)"},
    {"roleZh": "正文", "roleEn": "Article ink", "cssVar": "color", "hex": "#2E2932", "share": "0.06% (cover exact RGB)"},
    {"roleZh": "链接", "roleEn": "Article link", "cssVar": "color", "hex": "#5A30C5", "share": "0.06% (cover exact RGB)"},
    {"roleZh": "辅助文字", "roleEn": "Secondary copy", "cssVar": "color", "hex": "#56535A", "share": "0.01% (cover exact RGB)"},
    {"roleZh": "分隔线", "roleEn": "Rules", "cssVar": "border-color", "hex": "#E0DFE2", "share": "0.00% (cover exact RGB)"},
    {"roleZh": "代码文字", "roleEn": "Code ink", "cssVar": "color", "hex": "#212121", "share": "0.00% (cover exact RGB)"},
    {"roleZh": "页脚", "roleEn": "Footer", "cssVar": "background-color", "hex": "#1F1B21", "share": "0.00% (cover exact RGB)"},
  ],
  measuredTypography: [
    {"level": "H1", "detectedFamily": "Inter, ui-sans-serif, system-ui, sans-serif", "freeAlternative": "Inter", "size": "36px", "weight": "600", "lineHeight": "40px", "tracking": "-1.8px", "cssSnippet": "font-size:36px; font-weight:600; line-height:40px; letter-spacing:-1.8px;"},
    {"level": "H2", "detectedFamily": "Inter, ui-sans-serif, system-ui, sans-serif", "freeAlternative": "Inter", "size": "30px", "weight": "600", "lineHeight": "33px", "tracking": "-1.5px", "cssSnippet": "font-size:30px; font-weight:600; line-height:33px; letter-spacing:-1.5px;"},
    {"level": "P", "detectedFamily": "Inter, ui-sans-serif, system-ui, sans-serif", "freeAlternative": "Inter", "size": "16px", "weight": "400", "lineHeight": "28px", "tracking": "normal", "cssSnippet": "font-size:16px; font-weight:400; line-height:28px; letter-spacing:normal;"},
    {"level": "PRE", "detectedFamily": "\"Monaspace Neon Var\"", "freeAlternative": "JetBrains Mono", "size": "14px", "weight": "400", "lineHeight": "23.8px", "tracking": "normal", "cssSnippet": "font-size:14px; font-weight:400; line-height:23.8px; letter-spacing:normal;"},
  ],
  measuredGeometry: [
    {"targetZh": "主导航", "targetEn": "Main header", "radius": "0px", "border": "", "shadow": "none", "extra": "1440 × 65 CSS px; padding: 0px", "cssSnippet": "border-radius:0px; border:; box-shadow:none; padding:0px;"},
    {"targetZh": "代码块", "targetEn": "Code listing", "radius": "0px", "border": "0px solid rgb(224, 223, 226)", "shadow": "none", "extra": "766 × 127 CSS px; padding: 16px 44px 0px 20px", "cssSnippet": "border-radius:0px; border:0px solid rgb(224, 223, 226); box-shadow:none; padding:16px 44px 0px 20px;"},
    {"targetZh": "操作表", "targetEn": "Operation table", "radius": "0px", "border": "0px solid rgb(224, 223, 226)", "shadow": "none", "extra": "768 × 381 CSS px; padding: 0px", "cssSnippet": "border-radius:0px; border:0px solid rgb(224, 223, 226); box-shadow:none; padding:0px;"},
  ],
  hoverDiffs: [
    {"targetZh": "顶栏文档", "targetEn": "Docs in header", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgba(0, 0, 0, 0)", "restColor": "rgb(46, 41, 50)", "hoverBg": "rgb(245, 245, 255)", "hoverBorder": "rgba(0, 0, 0, 0)", "hoverColor": "rgb(90, 48, 197)", "transition": "0.15s cubic-bezier(0.4, 0, 0.2, 1)", "cssSnippet": "color:rgb(90, 48, 197); background-color:rgb(245, 245, 255); border-color:rgba(0, 0, 0, 0); opacity:1; /* rest opacity 1 */"},
    {"targetZh": "标题锚点", "targetEn": "Heading anchor", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(224, 223, 226)", "restColor": "rgb(46, 41, 50)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(224, 223, 226)", "hoverColor": "rgb(46, 41, 50)", "transition": "all", "cssSnippet": "color:rgb(46, 41, 50); background-color:rgba(0, 0, 0, 0); border-color:rgb(224, 223, 226); opacity:1; /* rest opacity 0 */"},
    {"targetZh": "复制代码", "targetEn": "Copy code", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(224, 223, 226)", "restColor": "rgb(86, 83, 90)", "hoverBg": "rgb(222, 219, 255)", "hoverBorder": "rgb(224, 223, 226)", "hoverColor": "rgb(46, 41, 50)", "transition": "color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1)", "cssSnippet": "color:rgb(46, 41, 50); background-color:rgb(222, 219, 255); border-color:rgb(224, 223, 226); opacity:1; /* rest opacity 1 */"},
  ],
};
