import type { CatalogBrandSpec } from "@/core/design-md";
import { hexScrapedData } from "./scraped";

export const hexSpec: CatalogBrandSpec = {
  id: "hex",
  slug: "hex.tech",
  siteUrl: "https://hex.tech",
  name: "Hex",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/hex/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 2.5L24 8.25V19.75L14 25.5L4 19.75V8.25L14 2.5Z" stroke="currentColor" stroke-width="2.4"/><path d="M14 7.5L19.6 10.75V17.25L14 20.5L8.4 17.25V10.75L14 7.5Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Agentic Analytics",
  category: "Infra",
  tags: ["infra", "light", "graph-paper", "editorial-serif", "blush"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "方格纸刊物风"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Graph-Paper Editorial"],
  goodForZh: ["数据分析平台", "协作 Notebook", "BI 叙事官网", "知识治理工具"],
  goodForEn: ["Analytics Platforms", "Collaborative Notebooks", "BI Storytelling", "Context Governance"],
  notForZh: ["纯暗黑终端风", "重 3D 霓虹页", "强促销落地页"],
  notForEn: ["Pure Dark Terminal", "3D Neon Showcases", "Flash-Sale Landers"],
  summaryZh:
    "淡粉白方格草图纸画布（#FFFCFC）结合深梅黑（#14141C）宽体几何无衬线与优雅斜体衬线混排，配十字准星角标浅粉细框按钮（#FCEFF2）与 10px 大写等宽眉标，打造独树一帜的工程刊物分析美学。",
  summaryEn:
    "Blush-white graph-paper canvas (#FFFCFC) pairing wide geometric sans with italic editorial serif in #14141C deep eggplant ink, crosshair-bracketed #FCEFF2 rose buttons, and 10px monospace kickers.",
  openFontAlt: "Instrument Serif + Space Grotesk + JetBrains Mono",
  fonts: {
    display: "PP Formula SemiExtended",
    body: "Cinetype",
    mono: "Cinetype Mono",
    tracking: "-0.025em",
    serif: true
  },
  radiusScale: ["2px", "4px", "8px", "9999px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "drafting-editorial",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FFFCFC",
    surface: "#FFFFFF",
    elevated: "#F0EDEE",
    border: "#DBD7DA",
    ink: "#14141C",
    muted: "#43394C",
    accent: "#C95278",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14141C",
    surface: "#1E1B28",
    elevated: "#2A2436",
    border: "#3D344C",
    ink: "#FFFCFC",
    muted: "#B6ACB9",
    accent: "#F2A1BA",
    accentFg: "#14141C"
  },
  rules: [
    "Anchor the light canvas in blush-tinted off-white (#FFFCFC) layered with a subtle architectural graph-paper grid and #DBD7DA hairline rules.",
    "Pair wide geometric sans (PP Formula / Space Grotesk alt) with high-contrast italic editorial serif (Instrument Serif alt) in #14141C deep eggplant ink.",
    "Frame primary CTAs with sharp 2px radii, #FCEFF2 rose wash fills, 1px #31263B borders, and subtle drafting corner crosshairs.",
    "Use tracked uppercase 10px monospace (Cinetype Mono / JetBrains Mono alt) with horizontal tick marks for section kickers and trust strips."
  ],
  rulesZh: [
    "浅色画布坚持极淡粉白（#FFFCFC）配细密工程方格纸底纹与 #DBD7DA 细框线，在温暖与精密之间取得平衡。",
    "主标题以宽体几何无衬线（开源平替 Space Grotesk）混排高对比斜体衬线（Instrument Serif），字色统一为 #14141C 深梅黑。",
    "主行动按钮采用 2px 锐利微圆角、#FCEFF2 浅樱花粉底与 1px #31263B 深框，并点缀制图十字角标。",
    "章节眉标与客户背书条统一使用 10px 全大写等宽字（开源平替 JetBrains Mono）加宽字距与技术刻度短线。"
  ],
  antiAiRulesEn: [
    "NEVER swap the delicate #FFFCFC graph-paper drafting aesthetic for generic dark SaaS bento cards with glowing blue borders.",
    "NEVER drop the editorial serif italic contrast in the hero headline; the tension between bold geometric sans and italic serif is Hex's signature.",
    "NEVER use heavy saturated hot-pink gradients; keep rose accents whisper-soft (#FCEFF2 washes with #31263B crisp ink borders).",
    "NEVER bloat CTAs with drop shadows or bouncy 3D pills; preserve the flat 2px architectural blueprint button geometry."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的暗黑蓝紫发光 Bento 卡片取代淡粉白 #FFFCFC 方格草图纸画布。",
    "严禁省略主标题中的斜体衬线混排，宽体无衬线与斜体衬线的视觉张力是 Hex 最核心的刊物气质。",
    "严禁大面积铺高饱和芭比粉渐变，粉色仅作为 #FCEFF2 极浅底色配 #31263B 锐利描边出现。",
    "严禁给按钮添加厚重投影或大圆角胶囊，坚持扁平 2px 建筑蓝图制图几何感。"
  ],
  scraped: hexScrapedData
};
