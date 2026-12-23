import type { CatalogBrandSpec } from "@/core/design-md";
import { penpotScrapedData } from "./scraped";

export const penpotSpec: CatalogBrandSpec = {
  id: "penpot",
  slug: "penpot.app",
  siteUrl: "https://help.penpot.app/",
  name: "Penpot Help Center",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/penpot/cover.jpg",
  logoSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-42 0 346 346\"> <path fill=\"currentColor\" transform=\"translate(136.64258,-280.3457)\" d=\"m -68.324219,280.3457 -36.376951,51.23633 0,28.96289 -31.65625,15.05664 -0.28516,-0.13476 0,11.90234 0,177.05078 123.417971,58.30664 7.5429684,3.56055 7.5410156,-3.56055 123.419925,-58.30664 0,-188.95312 -0.23242,0.10937 -31.666021,-15.06055 0,-28.93359 -1.107421,-1.55859 -35.271485,-49.67774 -36.378906,51.23633 0,0.0508 -26.4707032,-37.28125 -26.2656248,36.99414 -0.939453,-1.32226 -35.271485,-49.67774 z m 6.435547,29.76172 14.070313,19.81641 -41.011719,0 13.90625,-19.58399 13.035156,-0.23242 z m 125.326172,0 14.070312,19.81641 -41.011718,0 13.904297,-19.58399 13.037109,-0.23242 z m -62.84960938,14.00781 14.07031238,19.81446 -41.009765,0 13.904296,-19.58399 13.03515662,-0.23047 z m -93.30664062,15.79493 19.451172,0 0,65.49609 -19.451172,-9.18945 0,-56.30664 z m 29.4375,0 19.353516,0 -0.002,79.35546 -19.353515,-9.14257 0.002,-70.21289 z m 95.886719,0 19.453125,0 -0.002,70.14648 -19.449219,9.1875 -0.002,-79.33398 z m 29.4375,0 19.353515,0 0,56.28515 -19.353515,9.14258 0,-65.42773 z m -92.285157,14.00586 19.451172,0 0,81.0039 -19.451172,-9.18945 0,-71.81445 z m 29.4375005,0 19.3535155,0 -0.002,71.9707 -19.35351562,9.14453 0.001953,-81.11523 z m 94.1835935,21.52539 17.125004,7.00195 -17.125004,8.08984 0,-15.09179 z m -198.080076,0.0254 0,15.08984 -17.12305,-8.08984 17.12305,-7 z m -16.85938,23.80859 108.335941,51.17773 0,155.58985 -108.335941,-51.17774 0,-155.58984 z m 231.75586,0 0,155.58984 -108.335935,51.17774 0,-155.58985 108.335935,-51.17773 z\"/> </svg>",
  platformLabel: "Web · Design-tool help center",
  category: "Design",
  tags: ["design tool", "help center", "illustrated topics", "design systems", "open-source documentation", "user guide"],
  shortTagsZh: ["设计工具", "插画索引", "帮助中心", "主题导览"],
  shortTagsEn: ["Design tool", "Illustrated index", "Help center", "Topic guide"],
  goodForZh: ["帮助中心", "工具手册", "知识索引"],
  goodForEn: ["Help centers", "Product manuals", "Knowledge indexes"],
  notForZh: ["交易终端", "时装大片", "监控大屏"],
  notForEn: ["Trading terminals", "Fashion campaigns", "Live dashboards"],
  summaryZh: "这里不是 Penpot 编辑器或营销首页，而是它的帮助中心。桌面用粉色、薄荷色线描插画区分帮助入口，用户指南把图层、布局、组件和设计令牌等八个操作组织成主题索引；手机移除装饰插画，保留标题与用途。实拍为浅色，深色为图鉴适配。来源与许可：https://uifino.com/catalog/penpot/ATTRIBUTION.txt。",
  summaryEn: "This is the Penpot Help Center, not its editor or marketing site. Pink and mint line illustrations distinguish help topics; the User Guide indexes eight workflows from layers to design tokens. Small screens drop the decorative topic art but retain its labels. Light was captured; dark is an editorial adaptation. Sources and license: https://uifino.com/catalog/penpot/ATTRIBUTION.txt.",
  openFontAlt: "Work Sans + JetBrains Mono",
  fonts: { display: "Work Sans", body: "Work Sans", mono: "Consolas", tracking: "normal", serif: false },
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "8px",
  spacingScale: [8, 16, 24, 32, 48, 64, 80],
  archetype: "illustrated-design-help-index",
  ctaLabel: "Try Penpot - It's free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F8FB",
    elevated: "#FFFFFF",
    border: "#DDE3E9",
    ink: "#1C2022",
    muted: "#7B7D85",
    accent: "#31EFB8",
    accentFg: "#1F1F1F"
  },
  dark: {
    canvas: "#1C2022",
    surface: "#24292B",
    elevated: "#303638",
    border: "#50595C",
    ink: "#F5F8FB",
    muted: "#AEBAC0",
    accent: "#31EFB8",
    accentFg: "#1F1F1F"
  },
  rulesZh: [
    "把产品入口与查资料分开：先是 80px 高的深色品牌条，再是白底的主题和搜索区。",
    "桌面首页将专题放进 1280px 容器：两列 602px 卡片之间留出空档，8px 圆角加 1px 浅灰边框，左侧插图不与标题争宽。",
    "帮助中心标题用 72px、700 字重的 Work Sans；卡片标题降为 32px／38.4px，描述为 16px／25.6px。",
    "用户指南把章节树与 672px 正文列分开。390px 屏幕下章节变为折叠入口，功能卡片在 358px 可用宽度内纵向排列。"
  ],
  rules: [
    "Separate product entry from help: start with the 80px dark brand strip, followed by the light topic and search controls.",
    "At 1440px the 1280px home container fits two 602px topic cards; use 8px radii, 1px pale borders and room for each left-hand illustration.",
    "Set the help title in Work Sans 700 at 72px. Step down to 32px/38.4px for card headings and 16px/25.6px for descriptions.",
    "Separate the chapter tree from the 672px guide column. At 390px the tree becomes a disclosure and topic cards stack in the remaining 358px."
  ],
  antiAiRulesZh: [
    "不要把帮助首页改成促销首屏；品牌试用按钮只在黑色顶条出现，正文从分类开始。",
    "不要让每张手机卡片都保留桌面插画；原站收窄时省略装饰图，依靠标题、箭头和短说明。",
    "不要把薄荷绿变成整页背景；强调色留给试用按钮和浅色提示，主题卡片以白底细边承载内容。",
    "不要把外部协作链接伪装成第七个普通分类；GitHub 入口横跨两列，联系与编辑入口独立收尾。"
  ],
  antiAiRulesEn: [
    "Do not turn the help homepage into a promotional hero: the product trial stays in the dark strip while the main flow begins with categories.",
    "Do not force desktop illustrations into narrow cards. At phone width, descriptive labels, arrows and short summaries replace decorative art.",
    "Do not flood the page with mint. Use it for the trial CTA and pale notices; the topic cards stay white with fine borders.",
    "Do not disguise the external collaboration link as a seventh ordinary topic. Its band spans both columns before contact and edit links."
  ],
  scraped: penpotScrapedData
};
