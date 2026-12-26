import type { CatalogBrandSpec } from "@/core/design-md";
import { perplexityScrapedData } from "./scraped";

export const perplexitySpec: CatalogBrandSpec = {
  id: "perplexity",
  slug: "perplexity.ai",
  siteUrl: "https://www.perplexity.ai",
  name: "Perplexity",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/perplexity/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 2V22M5 6L12 12L19 6M5 18L12 12L19 18M4 12H20M7 4V12M17 4V12M7 12V20M17 12V20\" stroke=\"#0B2833\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  platformLabel: "Web · AI Answer Engine",
  category: "AI & LLM",
  tags: [
    "ai",
    "light",
    "search",
    "teal",
    "minimal"
  ],
  shortTagsZh: [
    "桌面网站",
    "人工智能",
    "纸白深青",
    "答案引擎"
  ],
  shortTagsEn: [
    "Website",
    "AI & LLM",
    "Teal Paper",
    "Answer Engine"
  ],
  goodForZh: [
    "搜索问答",
    "研究助手",
    "知识引擎",
    "极简工具"
  ],
  goodForEn: [
    "AI Search",
    "Research Tools",
    "Knowledge Engines",
    "Minimal Apps"
  ],
  notForZh: [
    "电商促销",
    "重彩插画",
    "游戏社区"
  ],
  notForEn: [
    "Promo Stores",
    "Loud Art",
    "Gaming Portals"
  ],
  summaryZh: "高度克制的暖纸白底板（#FCFCF9 / #FFFFFF）配深海青墨（#0B2833）与标志性知性松石青（#016A71），以居中的圆角对话提问框、Search/Computer 双模胶囊与零干扰单屏结构呈现极致搜索专注感。",
  summaryEn: "Ultra-focused warm-paper canvas (#FCFCF9 / #FFFFFF) anchored by deep ocean-ink (#0B2833) and signature intellectual teal (#016A71), centering a generous search composer and Search/Computer mode toggles.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "pplxSans",
    body: "pplxSans",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: [
    "8px",
    "12px",
    "16px",
    "9999px"
  ],
  defaultRadius: "12px",
  spacingScale: [
    4,
    8,
    12,
    16,
    20,
    28,
    48,
    64
  ],
  archetype: "ai-search-stage",
  ctaLabel: "Ask anything...",
  light: {
    canvas: "#FCFCF9",
    surface: "#F3F3EE",
    elevated: "#FFFFFF",
    border: "#E3E4E0",
    ink: "#0B2833",
    muted: "#5B6A70",
    accent: "#016A71",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191A1A",
    surface: "#202222",
    elevated: "#2B2D2D",
    border: "#343737",
    ink: "#FBFBFB",
    muted: "#939B9D",
    accent: "#20B8CD",
    accentFg: "#0B2833"
  },
  rules: [
    "Keep the entry viewport serene and distraction-free on warm paper #FCFCF9 with the centered prompt composer as the undisputed focal point.",
    "Anchor all headings and icons in deep petroleum ink #0B2833 instead of harsh pure black, pairing with restrained #016A71 teal for active mode states and citations.",
    "Use soft 16px rounded borders for the main query box and 9999px inner segmented pills (Search / Computer) with subtle #F3F3EE backgrounds.",
    "Surface at most two concise capability starter cards directly beneath the composer to guide first-time queries without marketing clutter."
  ],
  rulesZh: [
    "首屏保持极致静谧的 #FCFCF9 暖纸留白，以中央大圆角提问输入框作为绝对视觉焦点。",
    "全站标题与线框图标使用深海青墨 #0B2833 替代纯黑，松石青 #016A71 严格用于激活态与引用锚点。",
    "核心输入容器采用 16px 圆角与柔和细边框，内部 Search / Computer 模式切换使用 #F3F3EE 分段胶囊。",
    "输入框下方仅摆放两组精简能力引导卡片，彻底杜绝冗长营销文案干扰提问动线。"
  ],
  antiAiRulesEn: [
    "NEVER clutter the search homepage with multi-column hero banners, floating badges, or glowing AI gradients.",
    "NEVER replace #0B2833 deep teal-ink with generic #000000 or bright saturated neon cyan.",
    "NEVER surround cards with heavy drop shadows; rely on crisp 1px #E3E4E0 borders."
  ],
  antiAiRulesZh: [
    "严禁在搜索首屏堆砌营销横幅、浮夸渐变或冗余导航栏。",
    "严禁用刺眼霓虹青或纯黑替代 #0B2833 深青墨与 #016A71 知性松石青。",
    "严禁给功能引导卡片叠加厚重弥散阴影，保持 1px #E3E4E0 纸面细框质感。"
  ],
  scraped: perplexityScrapedData
};
