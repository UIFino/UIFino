import type { CatalogScrapedData } from "@/core/design-md";

export const openFoodFactsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "1280px outer navigation at 1440px; article starts x=92px on the classification page",
  pages: [
    {
      id: "nova",
      titleZh: "食品加工分类指南",
      titleEn: "Food processing classification",
      path: "/nova",
      url: "https://world.openfoodfacts.org/nova",
      desktopImg: "/catalog/open-food-facts/pages/nova-desktop.jpg",
      mobileImg: "/catalog/open-food-facts/pages/nova-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "地区与账户栏", "nameEn": "Region and account bar", "layoutZh": "双端细栏", "layoutEn": "Utility strip", "noteZh": "首行保留地区、语言和登录入口，目录从下一层进入。", "noteEn": "The first strip keeps region, language and sign-in controls above the brand and search.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 0.8791}, "mobile": {"topPct": 0.0, "heightPct": 0.5632}}},
        {"index": "02", "nameZh": "品牌与搜索", "nameEn": "Brand and search", "layoutZh": "分层检索", "layoutEn": "Search row", "noteZh": "桌面把品牌、搜索、项目入口横排；手机搜索换行，不挤小字段。", "noteEn": "Brand, search and project links run across desktop; on mobile the search field receives a separate row.", "bounds": {"desktop": {"topPct": 0.8791, "heightPct": 1.6019}, "mobile": {"topPct": 0.5632, "heightPct": 1.5519}}},
        {"index": "03", "nameZh": "分类导读与图例", "nameEn": "Classification and key", "layoutZh": "编号图例", "layoutEn": "Numbered key", "noteZh": "先介绍分类来源，再用连续的四块颜色、数字和文本清单组成检索线索。", "noteEn": "A source introduction leads into four numbered color tiles and a plain-language list.", "bounds": {"desktop": {"topPct": 2.481, "heightPct": 15.1018}, "mobile": {"topPct": 2.1151, "heightPct": 14.5205}}},
        {"index": "04", "nameZh": "四组说明与演示", "nameEn": "Four groups and illustration", "layoutZh": "分级条目", "layoutEn": "Group entries", "noteZh": "四级按相同标题和正文重复排版，随后以项目自己的通用手机示意收束；不是对具体商品打分。", "noteEn": "The same heading and paragraph pattern repeats across four classes, followed by a generic project illustration rather than any actual product rating.", "bounds": {"desktop": {"topPct": 17.5828, "heightPct": 30.3138}, "mobile": {"topPct": 16.6356, "heightPct": 36.9493}}},
        {"index": "05", "nameZh": "数据分类规则", "nameEn": "Classification rules", "layoutZh": "规则清单", "layoutEn": "Rule lists", "noteZh": "单独引出分类方法，用逐级标题和缩进条目解释规则的组织方式。", "noteEn": "A separate methodology section uses successive headings and indented lists to organize classification rules.", "bounds": {"desktop": {"topPct": 47.8966, "heightPct": 28.9058}, "mobile": {"topPct": 53.5849, "heightPct": 20.5438}}},
        {"index": "06", "nameZh": "问答入口", "nameEn": "Questions and contact", "layoutZh": "帮助出口", "layoutEn": "Help exit", "noteZh": "指向帮助中心及问题反馈，再进入全站页尾。", "noteEn": "The last section links to help and feedback before the shared site footer.", "bounds": {"desktop": {"topPct": 76.8024, "heightPct": 2.8988}, "mobile": {"topPct": 74.1288, "heightPct": 2.1341}}},
        {"index": "07", "nameZh": "项目页尾", "nameEn": "Project footer", "layoutZh": "应用与链接", "layoutEn": "App and links", "noteZh": "公共页尾放应用入口、社区链接和项目署名；募捐板属于原站页尾，在完整上下文中保留。", "noteEn": "The shared footer carries app access, community links and the project signature, with its own contextual fundraising panel.", "bounds": {"desktop": {"topPct": 79.7012, "heightPct": 20.2988}, "mobile": {"topPct": 76.2629, "heightPct": 23.7371}}},
      ]
    },
    {
      id: "data",
      titleZh: "开放数据导出",
      titleEn: "Open data exports",
      path: "/data",
      url: "https://world.openfoodfacts.org/data",
      desktopImg: "/catalog/open-food-facts/pages/data-desktop.jpg",
      mobileImg: "/catalog/open-food-facts/pages/data-mobile.jpg",
      anatomy: [
        {"index": "01", "nameZh": "地区与账户栏", "nameEn": "Region and account bar", "layoutZh": "双端细栏", "layoutEn": "Utility strip", "noteZh": "首行保留地区、语言和登录入口，目录从下一层进入。", "noteEn": "The first strip keeps region, language and sign-in controls above the brand and search.", "bounds": {"desktop": {"topPct": 0.0, "heightPct": 0.6099}, "mobile": {"topPct": 0.0, "heightPct": 0.3735}}},
        {"index": "02", "nameZh": "品牌与搜索", "nameEn": "Brand and search", "layoutZh": "分层检索", "layoutEn": "Search row", "noteZh": "桌面把品牌、搜索、项目入口横排；手机搜索换行，不挤小字段。", "noteEn": "Brand, search and project links run across desktop; on mobile the search field receives a separate row.", "bounds": {"desktop": {"topPct": 0.6099, "heightPct": 1.1114}, "mobile": {"topPct": 0.3735, "heightPct": 1.0293}}},
        {"index": "03", "nameZh": "数据与复用说明", "nameEn": "Data and reuse overview", "layoutZh": "文档导言", "layoutEn": "Data introduction", "noteZh": "用层级标题、正文内链接与列表划分复用条件；先讲读者能做什么，再进入下载。", "noteEn": "Headings, inline links and lists explain reuse conditions before any dataset format is introduced.", "bounds": {"desktop": {"topPct": 1.7213, "heightPct": 18.2655}, "mobile": {"topPct": 1.4028, "heightPct": 18.8833}}},
        {"index": "04", "nameZh": "文件格式目录", "nameEn": "Export formats", "layoutZh": "格式索引", "layoutEn": "Format index", "noteZh": "MongoDB、JSONL、Parquet、CSV 等按小标题分段，在上下文中放示例和下载说明。", "noteEn": "MongoDB, JSONL, Parquet and CSV get their own subheadings with nearby examples and download notes.", "bounds": {"desktop": {"topPct": 19.9868, "heightPct": 24.7908}, "mobile": {"topPct": 20.2862, "heightPct": 23.725}}},
        {"index": "05", "nameZh": "实时接口说明", "nameEn": "Live API guide", "layoutZh": "调用说明", "layoutEn": "API guide", "noteZh": "实时接口、支持入口与说明分开出现，不与文件导出列表挤在一起。", "noteEn": "Live interface notes and support resources follow the export formats in a separate section.", "bounds": {"desktop": {"topPct": 44.7775, "heightPct": 17.5448}, "mobile": {"topPct": 44.0112, "heightPct": 18.5165}}},
        {"index": "06", "nameZh": "工具与应用索引", "nameEn": "Libraries and applications", "layoutZh": "工具清单", "layoutEn": "Library directory", "noteZh": "先解释使用方式，再给不同语言的工具表；手机保留同一数据结构，但表格和文字自然变高。", "noteEn": "Usage guidance precedes the language-by-language library table. Its structure is retained as rows grow taller on a narrow screen.", "bounds": {"desktop": {"topPct": 62.3223, "heightPct": 21.0302}, "mobile": {"topPct": 62.5278, "heightPct": 19.2624}}},
        {"index": "07", "nameZh": "社区讨论入口", "nameEn": "Discussion links", "layoutZh": "社区出口", "layoutEn": "Community exit", "noteZh": "正文末尾给出数据与 API 的讨论入口，然后回到公用页尾。", "noteEn": "Discussion links close the article before the project footer.", "bounds": {"desktop": {"topPct": 83.3525, "heightPct": 3.0896}, "mobile": {"topPct": 81.7902, "heightPct": 2.4707}}},
        {"index": "08", "nameZh": "项目页尾", "nameEn": "Project footer", "layoutZh": "应用与链接", "layoutEn": "App and links", "noteZh": "公共页尾放应用入口、社区链接和项目署名；募捐板属于原站页尾，在完整上下文中保留。", "noteEn": "The shared footer carries app access, community links and the project signature, with its own contextual fundraising panel.", "bounds": {"desktop": {"topPct": 86.4422, "heightPct": 13.5578}, "mobile": {"topPct": 84.2609, "heightPct": 15.7391}}},
      ]
    },
  ],
  sections: [
    {"id": "access-and-intro", "index": "01", "nameZh": "检索与分类导言", "nameEn": "Search and introduction", "selector": "nav, #main_column h1", "bbox": "1440 × 500px · y=0px", "img": "/catalog/open-food-facts/sections/access-and-intro.jpg", "noteZh": "细控制栏和通栏检索之下，有一片暖灰留白承接分类标题与参考来源。", "noteEn": "Two utility layers give way to a warm neutral editorial surface, a classification title and source references."},
    {"id": "numeric-legend", "index": "02", "nameZh": "四级图例与释义", "nameEn": "Four-level key in context", "selector": "#main_column p, #main_column ul", "bbox": "1440 × 380px · y=610px", "img": "/catalog/open-food-facts/sections/numeric-legend.jpg", "noteZh": "四个彩色数字旁边仍有文字顺序与分组说明。这是完整分类语境，不是可单独使用的评级贴标。", "noteEn": "The colored numbers are accompanied by an ordered verbal key and the first group description, not distributed as rating badges for reuse."},
    {"id": "classification-rules", "index": "03", "nameZh": "分类规则的层次", "nameEn": "Classification rule hierarchy", "selector": "#main_column h2, #main_column h3, #main_column h4", "bbox": "1440 × 632px · y=2441px", "img": "/catalog/open-food-facts/sections/classification-rules.jpg", "noteZh": "从方法标题到规则小标题再到缩进条目，可以顺次扫读；图鉴只讨论信息层次。", "noteEn": "Method, subrule and indented items form a scannable hierarchy; the study concerns presentation, not nutrition advice."},
    {"id": "export-index", "index": "04", "nameZh": "文件导出目录", "nameEn": "Export format directory", "selector": "#content h2, #content h3", "bbox": "1440 × 627px · y=1463px", "img": "/catalog/open-food-facts/sections/export-index.jpg", "noteZh": "导出方式按小标题组织；用途、体量和命令示例紧靠具体格式。", "noteEn": "Each export format has a small heading, with its purpose and examples close to the format they describe."},
  ],
  measuredColors: [
    {"roleZh": "文档画布", "roleEn": "Document canvas", "cssVar": "UIFino: Document canvas", "hex": "#F6F3F0", "share": "71.2% sampled background area"},
    {"roleZh": "白色字段", "roleEn": "White surface", "cssVar": "UIFino: White surface", "hex": "#FFFFFF", "share": "18.2% sampled background area"},
    {"roleZh": "工具深底", "roleEn": "Utility surface", "cssVar": "UIFino: Utility surface", "hex": "#201A17", "share": "4.5% sampled background area"},
    {"roleZh": "柔色控件", "roleEn": "Control fill", "cssVar": "UIFino: Control fill", "hex": "#EDE0DB", "share": "4.0% sampled background area"},
    {"roleZh": "品牌导航", "roleEn": "Brand strip", "cssVar": "UIFino: Brand strip", "hex": "#F2E9E4", "share": "1.2% sampled background area"},
    {"roleZh": "交互墨色", "roleEn": "Interactive ink", "cssVar": "UIFino: Interactive ink", "hex": "#341100", "share": "86 sampled text nodes"},
  ],
  measuredTypography: [
    {"level": "Document title", "detectedFamily": "Plus Jakarta Sans", "freeAlternative": "Plus Jakarta Sans", "size": "37px", "weight": "700", "lineHeight": "51.8px", "tracking": "normal", "cssSnippet": "font: 700 37px/51.8px 'Plus Jakarta Sans';"},
    {"level": "Section heading", "detectedFamily": "Plus Jakarta Sans", "freeAlternative": "Plus Jakarta Sans", "size": "31px", "weight": "700", "lineHeight": "43.4px", "tracking": "normal", "cssSnippet": "font: 700 31px/43.4px 'Plus Jakarta Sans';"},
    {"level": "Subheading", "detectedFamily": "Public Sans", "freeAlternative": "Public Sans", "size": "19px", "weight": "400", "lineHeight": "26.6px", "tracking": "normal", "cssSnippet": "font: 400 19px/26.6px 'Public Sans';"},
    {"level": "Body copy", "detectedFamily": "Public Sans", "freeAlternative": "Public Sans", "size": "14px", "weight": "400", "lineHeight": "22.4px", "tracking": "normal", "cssSnippet": "font: 400 14px/22.4px 'Public Sans';"},
  ],
  measuredGeometry: [
    {"targetZh": "地区控制条", "targetEn": "Region strip", "radius": "0px", "border": "0px none rgb(34, 34, 34)", "shadow": "none", "extra": "1280 × 45 CSS px; padding 0px.", "cssSnippet": "border-radius: 0px; padding: 0px;"},
    {"targetZh": "检索框", "targetEn": "Search input", "radius": "1000px 0px 0px 1000px", "border": "1px solid rgb(204, 204, 204)", "shadow": "none", "extra": "323.3 × 32.9 CSS px; padding 4.9px 8px.", "cssSnippet": "border-radius: 1000px 0px 0px 1000px; padding: 4.9px 8px;"},
    {"targetZh": "应用入口", "targetEn": "App link", "radius": "8px", "border": "0px solid rgb(42, 14, 0)", "shadow": "none", "extra": "143.5 × 36 CSS px; padding 2.8px 15px.", "cssSnippet": "border-radius: 8px; padding: 2.8px 15px;"},
    {"targetZh": "开发工具索引", "targetEn": "SDK table", "radius": "0px", "border": "1px solid rgb(221, 221, 221)", "shadow": "none", "extra": "504 × 688 CSS px; padding 0px.", "cssSnippet": "border-radius: 0px; padding: 0px;"},
  ],
  hoverDiffs: [
    {"targetZh": "说明链接", "targetEn": "Inline source link", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(52, 17, 0)", "restColor": "rgb(52, 17, 0)", "hoverBg": "rgba(0, 0, 0, 0)", "hoverBorder": "rgb(45, 15, 0)", "hoverColor": "rgb(45, 15, 0)", "transition": "all", "cssSnippet": "h2~p a:hover { color: rgb(45, 15, 0); background-color: rgba(0, 0, 0, 0); }"},
    {"targetZh": "菜单入口", "targetEn": "Menu link", "restBg": "rgba(0, 0, 0, 0)", "restBorder": "rgb(255, 255, 255)", "restColor": "rgb(255, 255, 255)", "hoverBg": "rgb(82, 68, 61)", "hoverBorder": "rgb(255, 255, 255)", "hoverColor": "rgb(255, 255, 255)", "transition": "all", "cssSnippet": "nav a:hover { color: rgb(255, 255, 255); background-color: rgb(82, 68, 61); }"},
    {"targetZh": "登录入口", "targetEn": "Sign-in link", "restBg": "rgb(237, 224, 219)", "restBorder": "rgb(207, 172, 158)", "restColor": "rgb(51, 51, 51)", "hoverBg": "rgb(207, 172, 158)", "hoverBorder": "rgb(207, 172, 158)", "hoverColor": "rgb(51, 51, 51)", "transition": "background-color 0.3s ease-out", "cssSnippet": ".button:hover { color: rgb(51, 51, 51); background-color: rgb(207, 172, 158); }"},
  ],
};
