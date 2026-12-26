import type { CatalogBrandSpec } from "@/core/design-md";
import { codaScrapedData } from "./scraped";

export const codaSpec: CatalogBrandSpec = {
  id: "coda",
  slug: "coda.io",
  siteUrl: "https://coda.io",
  name: "Coda",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/coda/cover.webp",
  logoUrl: "/catalog/coda/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "warm-cream", "docs", "tables", "vermilion"],
  shortTagsZh: ["桌面网站", "效率办公", "暖杏画布", "珊瑚朱橙"],
  shortTagsEn: ["Website", "Productivity", "Warm Apricot", "Vermilion"],
  goodForZh: ["协同文档", "项目表格", "内部应用", "定价对比"],
  goodForEn: ["Collab Docs", "Smart Tables", "Team Apps", "Pricing Page"],
  notForZh: ["暗黑电竞", "加密行情", "工业大屏"],
  notForEn: ["Dark Gaming", "Crypto Desk", "Industrial"],
  summaryZh:
    "以纯净白（#FFFFFF）与暖杏奶油底（#FFF6EC）为基底，点缀高辨识度珊瑚朱橙（#EE5A29）、琥珀金（#F8AD40）与柔薰衣草色（#BEA1F5），搭配 72px 紧负字距标题呈现友好灵活的多合一文档协作平台。",
  summaryEn:
    "Bright white (#FFFFFF) and warm apricot cream (#FFF6EC) surfaces energized by vermilion (#EE5A29), amber (#F8AD40), and soft lavender (#BEA1F5) for a flexible all-in-one docs workspace.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Calibre-R",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.045em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FFF6EC",
    elevated: "#FCFAF7",
    border: "#DEDBD5",
    ink: "#141413",
    muted: "#595753",
    accent: "#C43D12",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141413",
    surface: "#1E1D1B",
    elevated: "#292827",
    border: "#3C3A37",
    ink: "#FFF6EC",
    muted: "#B8B4AC",
    accent: "#F8AD40",
    accentFg: "#141413"
  },
  rules: [
    "Build ~96% of layout area on clean white (#FFFFFF) and warm apricot cream (#FFF6EC) neutrals.",
    "Use punchy vermilion (#EE5A29 graphic / #C43D12 accessible button), amber (#F8AD40), and lavender (#BEA1F5) only as focal chips.",
    "Set hero H1 at expressive 72px bold with tight -0.045em tracking and warm obsidian (#141413 / #292827) ink.",
    "Frame interactive doc mockups with 1px #DEDBD5 warm-stone hairlines and airy vertical spacing."
  ],
  rulesZh: [
    "全页约 96% 面积保持纯净白（#FFFFFF）与暖杏奶油底（#FFF6EC），确保多色组件不显凌乱。",
    "珊瑚朱橙（视觉 #EE5A29、按钮加深至 #C43D12 满足 AA）、琥珀金与薰衣草紫仅用于焦点徽章与交互强调。",
    "首屏标题采用 72px 粗体配 -0.045em 紧凑负字距，并选用深暖黑墨色（#141413）避免生硬。",
    "协作文档实景窗统一用 1px #DEDBD5 暖石细线描边并保持充裕留白节奏。"
  ],
  antiAiRulesEn: [
    "NEVER drown Coda's joyful apricot-and-white canvas in cold blue-purple AI mesh gradients.",
    "NEVER place white text over bright #EE5A29 below AA contrast; darken solid CTAs to #C43D12.",
    "NEVER clutter feature blocks with thick dark shadows; rely on #DEDBD5 warm hairline separation.",
    "NEVER swap authentic doc-plus-table product previews for abstract geometric stock art."
  ],
  antiAiRulesZh: [
    "严禁用冰冷的蓝紫 AI 弥散渐变取代明快温暖的杏白画布语言。",
    "严禁在未加深的 #EE5A29 橙底上直写白字，主按钮须收敛至 #C43D12 确保 >= 4.5:1。",
    "严禁为功能模块堆砌厚重暗影，务必维持 #DEDBD5 暖石细线秩序。",
    "严禁用抽象几何装饰画替代真实的文档与数据表融合界面预览。"
  ],
  scraped: codaScrapedData
};
