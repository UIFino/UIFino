import type { CatalogBrandSpec } from "@/core/design-md";
import { homeboxScrapedData } from "./scraped";

export const homeboxSpec: CatalogBrandSpec = {
  "id": "homebox",
  "slug": "homebox.software",
  "name": "Homebox",
  "kind": "website",
  "siteUrl": "https://homebox.software/en/",
  "defaultTheme": "light",
  "coverImg": "/catalog/homebox/cover.jpg",
  "logoUrl": "/catalog/homebox/logo.svg",
  "platformLabel": "Web · Open-source home inventory documentation",
  "category": "Consumer & Travel",
  "tags": [
    "Home inventory product site",
    "Public entity type user guide",
    "Staggered feature cards",
    "Responsive documentation rails"
  ],
  "shortTagsZh": [
    "家庭库存",
    "产品官网",
    "特性卡片",
    "分类指南"
  ],
  "shortTagsEn": [
    "Home inventory",
    "Product site",
    "Feature cards",
    "Entity guide"
  ],
  "goodForZh": [
    "家用工具",
    "功能说明",
    "产品文档"
  ],
  "goodForEn": [
    "Household tools",
    "Feature explanations",
    "Product docs"
  ],
  "notForZh": [
    "私人物品",
    "真实操作",
    "登录账户"
  ],
  "notForEn": [
    "Private inventory",
    "Live operations",
    "Account login"
  ],
  "summaryZh": "Homebox 官方家庭库存软件的两个公开真实文档站页面：产品首页、实体类型指南（并非登录后的管理后台）。白底、深橄榄导航、绿色主按钮、原箱盒矢量和错落六卡；指南桌面三栏，手机侧栏自动收起。原站AGPLv3、主题MIT，原标作者@lakotelman，来源和第三方图标归属见：https://uifino.com/catalog/homebox/ATTRIBUTION.txt 。未进入共享演示、读取私人记录或执行管理操作；UIFino深色为适配建议，非原站暗色截图。",
  "summaryEn": "Two genuine public pages from Homebox, an open-source home inventory product: official home and entity types guide, not an authenticated inventory dashboard. White canvas, deep olive masthead, green CTAs, original box vector, six staggered cards; desktop guide rails collapse on phones. AGPLv3 source, MIT theme, original logo by @lakotelman. Source and third-party notices: https://uifino.com/catalog/homebox/ATTRIBUTION.txt . No shared demo, private inventory, or live management action. The UIFino dark recipe is an adaptation, not a native dark screenshot.",
  "openFontAlt": "IBM Plex Sans + IBM Plex Mono",
  "fonts": {
    "display": "Atkinson Hyperlegible Next Variable (original hero logotype is SVG)",
    "body": "Atkinson Hyperlegible Next Variable, sans-serif",
    "mono": "Atkinson Hyperlegible Mono Variable (declared, not loaded in these two pages)",
    "tracking": "normal in 24px section heading; hero h1 wrapper -1.2px",
    "serif": false
  },
  "radiusScale": [
    "0px",
    "4px",
    "8px"
  ],
  "defaultRadius": "8px",
  "spacingScale": [
    8,
    12,
    16,
    24,
    32,
    40,
    48
  ],
  "archetype": "home-inventory-product-docs",
  "ctaLabel": "Get Started",
  "light": {
    "canvas": "#FFFFFF",
    "surface": "#FFFFFF",
    "elevated": "#DBEAFE",
    "border": "#CFCFCF",
    "ink": "#161811",
    "muted": "#666666",
    "accent": "#5C7F67",
    "accentFg": "#C7FFD9"
  },
  "dark": {
    "canvas": "#161811",
    "surface": "#2D2F28",
    "elevated": "#383B30",
    "border": "#5C7F67",
    "ink": "#FFFFFF",
    "muted": "#CFCFCF",
    "accent": "#C7FFD9",
    "accentFg": "#26291F"
  },
  "rulesZh": [
    "1440px产品内容区宽1080px、两侧180px；手机390px左右16px边距、内容358px。原站箱盒SVG不重绘，桌面图文双列、手机文字在图上。",
    "原始64px深橄榄黑导航、手机56px；主CTA150×48px、8px圆角、16px横内边；绿底#5C7F67、浅绿文字#C7FFD9，原真实hover背景#51705B。",
    "六张原特性卡桌面528px宽、1px #CFCFCF边框、8px圆角、24px内边，两列40px错位；手机卡宽358px单列、16px纵间距。",
    "文档桌面300/840/300px三栏，实际文章760.31px，390px手机原生折叠边栏至358px正文及页内目录。64/56px头部后另保留手机49px页内目录。",
    "真实Atkinson Hyperlegible Next Variable 29px/34.8px指南标题、24px/28.8px二级标题和16px/28px正文；提醒区#DBEAFE、8px圆角、16px内边。"
  ],
  "rules": [
    "At a 1440px viewport preserve the 1080px home content width and 180px margins; phone uses 16px margins and 358px content. Preserve the original box SVG and native desktop split/phone text-above-image stack.",
    "Keep the actual 64px olive-dark masthead, 56px phone. Primary CTA 150×48px, 8px corners, 16px horizontal padding, green #5C7F67 with mint #C7FFD9; actual hover #51705B.",
    "Six actual feature cards: 528px desktop width, 1px #CFCFCF outlines, 8px radii, 24px padding, two columns staggered by 40px; phones are 358px single-column with 16px gaps.",
    "Guide desktop uses 300/840/300px rails, actual article 760.31px. Phone collapses rails to 358px body and a local contents bar, separate 49px control below the actual 56px header.",
    "Use the measured Atkinson Hyperlegible Next Variable guide title 29px/34.8px, secondary headings 24px/28.8px, body 16px/28px; native note #DBEAFE, 8px radius, 16px padding."
  ],
  "antiAiRulesZh": [
    "不得把真实文档站说成已登录的库存后台，也不得依据指南执行真实增删、账户或私人记录操作。",
    "不要把白底细框和朴素绿色变为宽大玻璃阴影、渐变卡片或AI绘制箱盒；实际原标来自原站不可篡改。",
    "不要将手机强撑为桌面三栏；原生边栏独立收起、卡片顺序单列。桌面长截图只展示首屏实际独立滚动边栏，不伪造额外导航。",
    "原始截图保留实际手机搜索图标偏低对比及按钮实测背景；重建设计应改善图标对比，不宣称UIFino暗色配方为原站实拍。"
  ],
  "antiAiRulesEn": [
    "Do not represent the public docs as an authenticated inventory dashboard, or execute the described live CRUD, account or private-record operations.",
    "Do not replace white thin outlines and restrained green with large glass gradients or an AI-generated box; use only the original source artwork without alteration.",
    "Do not force desktop three-column docs or masonry cards into phone width. Native rails collapse and cards stack; the original desktop rails scroll independently and show only their first native viewport.",
    "Keep the actual source weak contrast of the phone search glyph honest in the screenshots; improve icon contrast in derivatives. Do not claim the UIFino dark palette is a native dark capture."
  ],
  scraped: homeboxScrapedData
};
