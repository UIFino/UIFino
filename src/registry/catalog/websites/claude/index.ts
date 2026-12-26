import type { CatalogBrandSpec } from "@/core/design-md";
import { claudeScrapedData } from "./scraped";

export const claudeSpec: CatalogBrandSpec = {
  id: "claude",
  slug: "claude.com",
  siteUrl: "https://claude.com",
  name: "Claude",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/claude/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 2.5V21.5M2.5 12H21.5M5.28 5.28L18.72 18.72M18.72 5.28L5.28 18.72M8.3 3.2L15.7 20.8M20.8 8.3L3.2 15.7\" stroke=\"#C6613F\" stroke-width=\"1.9\" stroke-linecap=\"round\"/></svg>",
  platformLabel: "Web · AI Thinking Partner",
  category: "AI & LLM",
  tags: [
    "ai",
    "light",
    "parchment",
    "serif",
    "terracotta"
  ],
  shortTagsZh: [
    "桌面网站",
    "人工智能",
    "羊皮纸暖",
    "人文衬线"
  ],
  shortTagsEn: [
    "Website",
    "AI & LLM",
    "Warm Parchment",
    "Editorial Serif"
  ],
  goodForZh: [
    "对话助手",
    "长文创作",
    "知识协作",
    "人文产品"
  ],
  goodForEn: [
    "AI Assistants",
    "Long-Form Writing",
    "Knowledge Tools",
    "Editorial SaaS"
  ],
  notForZh: [
    "硬核电竞",
    "荧光暗黑",
    "高密交易"
  ],
  notForEn: [
    "Dark Gaming",
    "Neon Dashboards",
    "Trading Desks"
  ],
  summaryZh: "温暖羊皮纸米白画布（#FAF9F5 占比 72.6%）配深炭墨（#141413）与赤陶暖橙火花标（#C6613F），以 56px anthropicSerif 人文衬线大标题、8px 温润墨黑主按钮与极简四档纯白定价卡彻底祛除冰冷科技感。",
  summaryEn: "Warm parchment canvas (#FAF9F5 at 72.6%) anchored by deep charcoal ink (#141413) and terracotta starburst (#C6613F), pairing 56px anthropicSerif editorial headlines with calm 8px buttons and airy 4-tier plan cards.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "anthropicSerif",
    body: "anthropicSerif",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: [
    "8px",
    "10px",
    "14px",
    "20px"
  ],
  defaultRadius: "8px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    64,
    84
  ],
  archetype: "prompt-editorial",
  ctaLabel: "Try Claude",
  light: {
    canvas: "#FAF9F5",
    surface: "#FFFFFF",
    elevated: "#F0EEE6",
    border: "#D1CFC5",
    ink: "#141413",
    muted: "#5E5D59",
    accent: "#C6613F",
    accentFg: "#FAF9F5"
  },
  dark: {
    canvas: "#141413",
    surface: "#262624",
    elevated: "#30302E",
    border: "#42413D",
    ink: "#FAF9F5",
    muted: "#A3A198",
    accent: "#D97757",
    accentFg: "#141413"
  },
  rules: [
    "Ground the entire interface in warm paper neutrals (#FAF9F5 canvas, #FFFFFF floating cards, #F0EEE6 tinted toggles, #D1CFC5 warm stone hairlines).",
    "Lead every hero and plan heading with regular-weight editorial serif (Newsreader fallback) set in deep #141413 charcoal ink.",
    "Use 8px-radius #141413 charcoal buttons for primary conversion (Try Claude / Continue with email) and reserve #C6613F terracotta exclusively for the brand starburst and subtle editorial accents.",
    "Pair photography of real human focus and line-drawn botanical/geometric tier icons with generous whitespace."
  ],
  rulesZh: [
    "全局坚持温润羊皮纸中性色系（#FAF9F5 画布、#FFFFFF 卡片、#F0EEE6 柔灰切换条与 #D1CFC5 暖石细线）。",
    "首屏与四档方案标题均采用常规字重人文衬线体（平替 Newsreader），墨色使用 #141413 深炭褐而非刺眼纯黑。",
    "核心行动按钮统一 8px 圆角 #141413 炭黑底色，赤陶暖橙 #C6613F 严格留给品牌星芒标与点睛语义。",
    "用真实自然光人文摄影与细线几何植物图标替代冷冰冰的 3D 科技渲染图。"
  ],
  antiAiRulesEn: [
    "NEVER introduce cold blue-gray backgrounds or purple AI glow gradients into Claude's warm parchment palette.",
    "NEVER replace editorial serif display headings with heavy geometric uppercase sans-serif.",
    "NEVER flood the layout with #C6613F terracotta fills—restraint makes the brand mark unmistakable."
  ],
  antiAiRulesZh: [
    "严禁在温暖羊皮纸色盘中混入冷青灰背景或科技紫蓝光晕。",
    "严禁用粗重全大写几何无衬线替代温润的人文衬线主标题。",
    "严禁把 #C6613F 赤陶橙铺满整排按钮，克制点缀才能保持出版级高级感。"
  ],
  scraped: claudeScrapedData
};
