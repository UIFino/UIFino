import type { CatalogBrandSpec } from "@/core/design-md";
import { hexScrapedData } from "./scraped";

export const hexSpec: CatalogBrandSpec = {
  id: "hex",
  slug: "hex.tech",
  siteUrl: "https://hex.tech",
  name: "Hex",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/hex/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="280" rx="20" fill="#01011B"/><path fill-rule="evenodd" clip-rule="evenodd" d="M61.5382 86V118.184H52.3075V86H20V112.092V112.184V142.892V178.307H52.3075V132.154H61.5382V178.307H93.8456V86H61.5382ZM103.075 178.307H176.921V141.384H144.613V164.461H135.383V132.154H176.921V86H103.075V178.307ZM135.383 118.307V99.8461H144.613V118.307H135.383ZM227.693 118.307V86H260V109.077L246.154 125.23L260 141.384V178.307H227.693V132.03H218.462V178.307H186.154V141.384L200 125.23L186.154 109.077V86H218.462V118.307H227.693Z" fill="#F5C0C0"/></svg>',
  platformLabel: "Web · Agentic Analytics",
  category: "Infra",
  tags: ["infra", "light", "analytics", "rose-plum", "editorial-grid"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "玫瑰深紫"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Rose & Plum"],
  goodForZh: ["数据分析台", "BI智能体", "SQL笔记本", "企业数据云"],
  goodForEn: ["Analytics Platforms", "Agentic BI Workspaces", "SQL & Python Notebooks", "Enterprise Data Clouds"],
  notForZh: ["促销电商", "少儿互动", "极繁海报"],
  notForEn: ["Flash-Sale E-Commerce", "Kids Consumer Apps", "Maximalist Posters"],
  summaryZh:
    "微粉象牙纸画布（#FFFCFC）与贯穿全页的 1px 建筑标尺网格线，融合 74px PP Formula 宽体展示标题、深茄紫（#31263B）编辑级排版与定价频道深李紫（#14141C）× 腮红玫瑰粉（#F5C0C0）反差美学。",
  summaryEn:
    "Warm ivory paper canvas (#FFFCFC) ruled by full-height 1px architectural margin grids, pairing 74px PP Formula extended display type and deep eggplant ink (#31263B) with dark plum (#14141C) & blush rose (#F5C0C0) pricing contrast.",
  openFontAlt: "Space Grotesk + DM Sans + JetBrains Mono",
  fonts: {
    display: "PP Formula SemiExtended",
    body: "Cinetype",
    mono: "Cinetype Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "analytics-notebook",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FFFCFC",
    surface: "#FFFFFF",
    elevated: "#F0EDEE",
    border: "#DBD7DA",
    ink: "#14141C",
    muted: "#43394C",
    accent: "#9E3E58",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14141C",
    surface: "#1C1B24",
    elevated: "#262432",
    border: "#363344",
    ink: "#F8F5F7",
    muted: "#A79EB0",
    accent: "#F5C0C0",
    accentFg: "#14141C"
  },
  rules: [
    "Anchor light marketing routes on warm ivory paper (#FFFCFC) framed by continuous 1px vertical margin guidelines (#DBD7DA) and deep eggplant ink (#31263B / #14141C).",
    "Switch high-focus pricing and workspace views to deep midnight plum (#14141C / #1C1B24) accented exclusively with crisp blush-rose (#F5C0C0) top rules and CTAs.",
    "Pair wide geometric display headings (PP Formula SemiExtended / Space Grotesk alt, 700 weight, -0.025em tracking) with 10px tracked uppercase monospace eyebrows.",
    "Keep UI containers crisp at 4px–8px radii with zero blurred drop-shadows so SQL notebooks, charts, and agent threads read with print-like precision."
  ],
  rulesZh: [
    "浅色营销路由坚持微粉象牙纸画布（#FFFCFC）配贯穿页面的 1px 竖向建筑标尺线（#DBD7DA），文本用深李紫（#14141C / #31263B）替代冷硬纯黑。",
    "定价页等高专注视图可反转为深李紫暗底（#14141C / #1C1B24），以腮红玫瑰粉（#F5C0C0）描边与按钮制造优雅克制的品牌识别。",
    "大标题采用宽体几何展示字（PP Formula SemiExtended，开源平替 Space Grotesk，700 字重、-0.025em 紧字距），搭配 10px 宽字距大写等宽眉标。",
    "容器与仪表盘框体保持 4px–8px 利落小圆角与零弥散阴影，让 SQL 单元格、统计图表与对话流具备出版物级清晰度。"
  ],
  antiAiRulesEn: [
    "NEVER swap Hex's signature #FFFCFC ivory paper and #14141C plum / #F5C0C0 rose duality for generic cyan-blue BI dashboards.",
    "NEVER round the architectural 4px hairline grid cards into soft 24px consumer bubbles with floating shadows.",
    "NEVER place low-contrast pastel pink text directly on #FFFCFC light paper; reserve #F5C0C0 blush rose for dark #14141C surfaces and use deep berry #9E3E58 on light.",
    "NEVER replace concrete SQL/notebook cells and data-stack integration diagrams with generic decorative pie-chart clipart."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的科技蓝渐变仪表盘替代 Hex 标志性的微粉象牙纸（#FFFCFC）与深李紫（#14141C）× 玫瑰粉（#F5C0C0）双色体系。",
    "严禁把 4px 利落建筑网格卡改成 24px 臃肿大圆角气泡或叠加厚重外阴影。",
    "严禁在浅色 #FFFCFC 画布上直接写浅粉 #F5C0C0 文字，腮红玫瑰粉仅作暗底高反差前景，浅底强调统一用深莓红 #9E3E58。",
    "严禁用空洞的卡通饼图插画替代真实 SQL 笔记本单元格、Agent 问答界面与现代数据栈生态拓扑。"
  ],
  scraped: hexScrapedData
};
