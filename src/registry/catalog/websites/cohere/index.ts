import type { CatalogBrandSpec } from "@/core/design-md";
import { cohereScrapedData } from "./scraped";

export const cohereSpec: CatalogBrandSpec = {
  id: "cohere",
  slug: "cohere.com",
  siteUrl: "https://cohere.com",
  name: "Cohere",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cohere/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11.5" r="5" fill="currentColor"/><circle cx="19" cy="12" r="3" fill="currentColor" opacity="0.65"/><rect x="8.5" y="18" width="12" height="4.5" rx="2.25" fill="currentColor"/></svg>',
  platformLabel: "Web · Enterprise AI Models & Agentic Workspace",
  category: "AI & LLM",
  tags: ["ai", "light", "editorial-serif", "organic", "enterprise"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "人文衬线自然"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Organic Editorial Serif"],
  goodForZh: ["企业级大模型官网", "人文衬线杂志风 AI", "自然摄影画框 UI 站", "高端可控 B2B 平台"],
  goodForEn: ["Enterprise AI Platforms", "Editorial Serif AI Sites", "Nature-Framed UI Showcases", "Sovereign B2B Products"],
  notForZh: ["赛博霓虹极客站", "高密度交易大盘", "粗犷街头潮牌站"],
  notForEn: ["Neon Cyberpunk Sites", "Dense Trading Terminals", "Brutalist Streetwear"],
  summaryZh:
    "以出版杂志般的从容气度重塑企业 AI 审美：极净 #FFFFFF 纯白画布居中 96px 纤雅人文衬线 CohereText（Your AI. / Your rules.），以温润自然橄榄金散景摄影画框托起清爽白底 North 智能体界面，并辅以森林绿 #39594D 与深炭 #17171C 细节，彻底跳脱冰冷科幻陈词滥调。",
  summaryEn:
    "Magazine-grade enterprise AI poise: a crisp #FFFFFF canvas centering 96px regular-weight CohereText serif typography above a warm olive-amber nature backdrop framing the clean white North workspace, accented in #39594D forest green and #17171C charcoal.",
  openFontAlt: "Newsreader + Inter + IBM Plex Mono",
  fonts: {
    display: "CohereText",
    body: "Unica77 Cohere Web",
    mono: "IBM Plex Mono",
    tracking: "-0.03em",
    serif: true
  },
  radiusScale: ["0px", "8px", "12px", "16px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "organic-editorial-serif-ai-light",
  ctaLabel: "Request a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F2F2",
    elevated: "#E8E8EC",
    border: "#DFDFE5",
    ink: "#000000",
    muted: "#73738A",
    accent: "#39594D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#17171C",
    surface: "#212128",
    elevated: "#2A2A33",
    border: "#3A3A46",
    ink: "#FAFAFA",
    muted: "#A2A2B5",
    accent: "#6B9988",
    accentFg: "#0E1210"
  },
  rules: [
    "Lead with generous #FFFFFF whitespace and oversized 96px regular-weight editorial serif statements (CohereText / Newsreader) that feel authored rather than hyped.",
    "Frame bright white enterprise software previews inside warm, tactile nature-toned photographic backdrops (olive, amber, forest green) instead of synthetic neon meshes.",
    "Pair quiet Swiss neo-grotesque body copy (Unica77 / Inter) with #17171C charcoal and #39594D forest green accents.",
    "Keep surfaces flat (#FFFFFF / #F2F2F2) and rely on scale contrast and photography to create depth."
  ],
  rulesZh: [
    "以大留白纯净 #FFFFFF 画布配合 96px 纤雅常规体人文衬线大标（CohereText / Newsreader），塑造出版级智识权威。",
    "用充满生命力的暖橄榄金、森林绿自然光影摄影作为产品界面衬底，取代冰冷廉价的赛博蓝紫网格。",
    "正文采用瑞士新无衬线体（Unica77 / Inter）搭配深炭 #17171C 与森林绿 #39594D 节制点缀。",
    "坚持扁平无多余阴影的 #FFFFFF / #F2F2F2 表面层级，以巨大字号反差与自然摄影构筑空间层次。"
  ],
  antiAiRulesEn: [
    "NEVER swap Cohere's organic 96px editorial serif aesthetic for generic dark-mode glowing purple AI gradients.",
    "NEVER replace warm nature-bokeh UI backdrops with neon cyan wireframes or robotic brains.",
    "NEVER shout with 800-weight condensed all-caps marketing headlines.",
    "NEVER clutter the serene white hero with floating stat pills or busy SaaS checklists."
  ],
  antiAiRulesZh: [
    "严禁把优雅温暖的 96px 衬线自然画幅风改成俗套的暗黑发光紫光 AI 模板。",
    "严禁把温润的橄榄自然散景衬底换成霓虹青色线框或科幻发光大脑插画。",
    "严禁使用 800 特粗全大写压迫感营销大字破坏从容杂志气度。",
    "严禁在纯净首屏标题周边堆砌花哨的悬浮徽章或冗长卖点列表。"
  ],
  scraped: cohereScrapedData
};
