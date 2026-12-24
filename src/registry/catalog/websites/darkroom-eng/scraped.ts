import type { CatalogScrapedData } from "@/core/design-md";

export const darkroomEngScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "Studio main 1408px; OSS module inner column 1002px at 1440px",
  pages: [
    {
      id: "dev",
      titleZh: "工作室开发资源",
      titleEn: "Studio developer resources",
      path: "/developers",
      url: "https://darkroom.engineering/developers",
      desktopImg: "/catalog/darkroom-eng/pages/dev-desktop.jpg",
      mobileImg: "/catalog/darkroom-eng/pages/dev-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "资源首屏", "nameEn": "Resource hero", "layoutZh": "窄字大题", "layoutEn": "Condensed title", "noteZh": "极薄的控制条和大段黑底之后才出现标题。桌面标题一行，手机分成四行；说明让出左列。", "noteEn": "A thin control strip precedes a large black interval. The headline occupies one line on desktop and four on mobile, with copy inset.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 22.213}, "mobile": {"topPct": 0.0, "heightPct": 24.9836}}},
        {"index": "02", "nameZh": "开源项目清单", "nameEn": "Open-source projects", "layoutZh": "项目对照", "layoutEn": "Project matrix", "noteZh": "项目名与一句简介左右对齐，以细线分行；手机按项目名、缩进简介的次序阅读。", "noteEn": "Each line pairs a name with its description; on mobile the indented description follows its name.", "bounds": {"desktop": {"topPct": 22.213, "heightPct": 16.9517}, "mobile": {"topPct": 24.9836, "heightPct": 17.8012}}},
        {"index": "03", "nameZh": "公开接口", "nameEn": "Public interfaces", "layoutZh": "双列索引", "layoutEn": "Interface index", "noteZh": "第二张清单介绍官网的数据接口和文档格式，下接认证说明，不是交互式调试器。", "noteEn": "A second table indexes the studio’s public data and documentation formats, followed by a note on authentication. It is not an API console.", "bounds": {"desktop": {"topPct": 39.1647, "heightPct": 28.4961}, "mobile": {"topPct": 42.7848, "heightPct": 28.7113}}},
        {"index": "04", "nameZh": "工作室页尾", "nameEn": "Studio footer", "layoutZh": "链接矩阵", "layoutEn": "Link grid", "noteZh": "滚动到底才完整露出联系入口、各时区时间、链接组与扫描线工作室字标。", "noteEn": "Scrolling to the end reveals the contact link, clocks, grouped links and the studio’s scan-line wordmark.", "bounds": {"desktop": {"topPct": 67.6608, "heightPct": 32.3392}, "mobile": {"topPct": 71.4961, "heightPct": 28.5039}}},
      ]
    },
    {
      id: "lenis",
      titleZh: "Lenis 模块工具台",
      titleEn: "Lenis module console",
      path: "/lenis",
      url: "https://oss.darkroom.engineering/lenis",
      desktopImg: "/catalog/darkroom-eng/pages/lenis-desktop.jpg",
      mobileImg: "/catalog/darkroom-eng/pages/lenis-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "模块首屏", "nameEn": "Module hero", "layoutZh": "参数抬头", "layoutEn": "Module masthead", "noteZh": "左侧索引在桌面保持可见，右侧列出模块、类型、指标和外链。手机将目录折入菜单，把指标排到标题下。", "noteEn": "A persistent rail sits beside the module name, metrics and links. On mobile the index becomes a menu and the metrics move below the title.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 33.1111}, "mobile": {"topPct": 0.0, "heightPct": 55.9424}}},
        {"index": "02", "nameZh": "安装操作", "nameEn": "Install command", "layoutZh": "命令操作", "layoutEn": "Command row", "noteZh": "单行命令和复制按钮共享边框。命令区比下面展开列表窄。", "noteEn": "A command and its copy button share a border and take less width than the disclosure list below.", "bounds": {"desktop": {"topPct": 33.1111, "heightPct": 10.2222}, "mobile": {"topPct": 55.9424, "heightPct": 9.8899}}},
        {"index": "03", "nameZh": "能力说明", "nameEn": "Feature disclosures", "layoutZh": "折叠条目", "layoutEn": "Disclosure list", "noteZh": "六行原生折叠项沿细横线排列，默认第一项展开。手机没有并排目录，六行自然接在命令下面。", "noteEn": "Six disclosures sit on horizontal rules. The first is expanded initially; mobile places all six after the install command.", "bounds": {"desktop": {"topPct": 43.3333, "heightPct": 56.6667}, "mobile": {"topPct": 65.8323, "heightPct": 34.1677}}},
      ]
    },
  ],
  sections: [
    {"id": "studio-opening", "index": "01", "nameZh": "资源开场", "nameEn": "Resource opening", "selector": "main > section:first-child", "bbox": "1440 × 275px · y=182px", "img": "/catalog/darkroom-eng/sections/studio-opening.jpg", "noteZh": "大写压缩标题跨越网格，解释文字从后半列起排。", "noteEn": "A condensed uppercase title spans the grid; its explanation begins in the second half."},
    {"id": "project-index", "index": "02", "nameZh": "开源项目表", "nameEn": "Project index", "selector": "main > section:nth-child(2)", "bbox": "1440 × 335px · y=598px", "img": "/catalog/darkroom-eng/sections/project-index.jpg", "noteZh": "用同色细字、水平分线和两栏建立项目对照，不用卡片。", "noteEn": "Hairlines and two text columns build the inventory without cards."},
    {"id": "interface-index", "index": "03", "nameZh": "接口与认证", "nameEn": "Interfaces and authentication", "selector": "main > section:nth-child(3)", "bbox": "1440 × 635px · y=1070px", "img": "/catalog/darkroom-eng/sections/interface-index.jpg", "noteZh": "索引与认证说明属于不同层级：标题占满行，辅助文字对齐描述列。", "noteEn": "The inventory and authentication notes live at different levels: headings span the grid and helper text aligns to descriptions."},
    {"id": "module-console", "index": "04", "nameZh": "模块指标与命令", "nameEn": "Metrics and installation", "selector": "main", "bbox": "1440 × 378px · y=0px", "img": "/catalog/darkroom-eng/sections/module-console.jpg", "noteZh": "模块名称、三项统计、外链和命令框共用单一操作面，左侧保留模块编号。", "noteEn": "The module name, metrics, links and command share a surface; module numbers remain visible at the left."},
    {"id": "module-features", "index": "05", "nameZh": "功能披露行", "nameEn": "Feature disclosures", "selector": "main details", "bbox": "1440 × 280px · y=385px", "img": "/catalog/darkroom-eng/sections/module-features.jpg", "noteZh": "前三角、标题、描述构成折叠项；第一项保持原站展开状态。", "noteEn": "A triangle, title and description form each disclosure; the first preserves its initially expanded state."},
  ],
  measuredColors: [
    {"roleZh": "工作室背景", "roleEn": "Studio canvas", "cssVar": "UIFino: Studio canvas", "hex": "#000000", "share": "99.5% sampled studio background area"},
    {"roleZh": "控制条暗红", "roleEn": "Control surface", "cssVar": "UIFino: Control surface", "hex": "#390205", "share": "0.5% sampled studio background area"},
    {"roleZh": "工作室字色", "roleEn": "Studio ink", "cssVar": "UIFino: Studio ink", "hex": "#F8312C", "share": "79 sampled studio text nodes"},
    {"roleZh": "工具台亮字", "roleEn": "Console ink", "cssVar": "UIFino: Console ink", "hex": "#FFFFFF", "share": "59 sampled console text nodes"},
    {"roleZh": "选中模块", "roleEn": "Selected module", "cssVar": "UIFino: Selected module", "hex": "#E30613", "share": "2 sampled console text nodes"},
    {"roleZh": "模块边框", "roleEn": "Console border", "cssVar": "UIFino: Console border", "hex": "#4D4D4D", "share": "White at 30% on black; 3 sampled borders"},
  ],
  measuredTypography: [
    {"level": "Studio display", "detectedFamily": "AS Therma", "freeAlternative": "Archivo", "size": "120px", "weight": "700", "lineHeight": "96px", "tracking": "-6px", "cssSnippet": "font: 700 120px/96px 'AS Therma'; letter-spacing: -6px;"},
    {"level": "Studio description", "detectedFamily": "Replica Mono", "freeAlternative": "IBM Plex Mono", "size": "14px", "weight": "200", "lineHeight": "16.8px", "tracking": "-0.14px", "cssSnippet": "font: 200 14px/16.8px 'Replica Mono'; letter-spacing: -0.14px;"},
    {"level": "Module display", "detectedFamily": "therma", "freeAlternative": "Archivo", "size": "120px", "weight": "400", "lineHeight": "96px", "tracking": "-4.8px", "cssSnippet": "font: 400 120px/96px 'therma'; letter-spacing: -4.8px;"},
  ],
  measuredGeometry: [
    {"targetZh": "工作室控制条", "targetEn": "Studio control strip", "radius": "0px", "border": "0px none oklch(0.635 0.2334 27.96)", "shadow": "none", "extra": "1440 × 22 CSS px; padding 0px 16px.", "cssSnippet": "border-radius: 0px; padding: 0px 16px;"},
    {"targetZh": "模块目录", "targetEn": "Module rail", "radius": "0px", "border": "0px none oklab(0.999994 0.0000455678 0.0000200868 / 0.15)", "shadow": "none", "extra": "300 × 900 CSS px; padding 0px.", "cssSnippet": "border-radius: 0px; padding: 0px;"},
    {"targetZh": "外链按钮", "targetEn": "External action", "radius": "0px", "border": "1px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.3)", "shadow": "none", "extra": "140.41 × 36 CSS px; padding 10px 20px.", "cssSnippet": "border-radius: 0px; padding: 10px 20px;"},
    {"targetZh": "功能行", "targetEn": "Disclosure summary", "radius": "0px", "border": "0px none rgb(255, 255, 255)", "shadow": "none", "extra": "1002 × 33 CSS px; padding 9px 0px.", "cssSnippet": "border-radius: 0px; padding: 9px 0px;"},
  ],
  hoverDiffs: [
    {"targetZh": "清单外链", "targetEn": "Index link", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "oklch(0.635 0.2334 27.96)", "restColor": "oklch(0.635 0.2334 27.96)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "oklch(0.635 0.2334 27.96)", "hoverColor": "oklch(0.635 0.2334 27.96)", "transition": "all", "cssSnippet": "main a:hover { text-decoration: underline; }"},
    {"targetZh": "闲置模块行", "targetEn": "Inactive module link", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "oklab(0.999994 0.0000455678 0.0000200868 / 0.55)", "restColor": "oklab(0.999994 0.0000455678 0.0000200868 / 0.55)", "hoverBg": "oklab(0.999994 0.0000455678 0.0000200868 / 0.03)", "hoverBorder": "rgb(255, 255, 255)", "hoverColor": "rgb(255, 255, 255)", "transition": "color 0.15s, background-color 0.15s, border-color 0.15s, outline-color 0.15s, text-decoration-color 0.15s, fill 0.15s, stroke 0.15s, --tw-gradient-from 0.15s, --tw-gradient-via 0.15s, --tw-gradient-to 0.15s", "cssSnippet": "nav a:hover { color: rgb(255, 255, 255); }"},
    {"targetZh": "模块外链", "targetEn": "Module external link", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "oklab(0.999994 0.0000455678 0.0000200868 / 0.3)", "restColor": "rgb(255, 255, 255)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(227, 6, 19)", "hoverColor": "rgb(227, 6, 19)", "transition": "color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to", "cssSnippet": "main a:hover { color: rgb(227, 6, 19); }"},
    {"targetZh": "复制命令", "targetEn": "Copy command", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "oklab(0.999994 0.0000455678 0.0000200868 / 0.55)", "restColor": "oklab(0.999994 0.0000455678 0.0000200868 / 0.55)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(227, 6, 19)", "hoverColor": "rgb(227, 6, 19)", "transition": "color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to", "cssSnippet": "button:hover { color: rgb(227, 6, 19); }"},
  ],
};
