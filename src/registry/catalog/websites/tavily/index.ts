import type { CatalogBrandSpec } from "@/core/design-md";
import { tavilyScrapedData } from "./scraped";

export const tavilySpec: CatalogBrandSpec = {
  id: "tavily",
  slug: "tavily.com",
  siteUrl: "https://www.tavily.com",
  name: "Tavily",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tavily/cover.webp",
  logoUrl: "/catalog/tavily/logo.svg",
  platformLabel: "Web · AI & LLM",
  category: "AI & LLM",
  tags: ["light", "ai-llm", "search-api", "warm-cream", "editorial", "photography"],
  shortTagsZh: ["智能体搜索", "暖米纸质底", "风光首屏图", "极简细线风"],
  shortTagsEn: ["Agent Search", "Warm Cream", "Scenic Hero", "Hairline UI"],
  goodForZh: ["AI搜索平台", "研发API站", "技术文档页", "企业产品页"],
  goodForEn: ["AI Search", "API Platforms", "Tech Docs", "Enterprise AI"],
  notForZh: ["暗黑霓虹风", "重投影卡片", "花哨电商页"],
  notForEn: ["Dark Neon", "Heavy Shadows", "Loud Retail"],
  summaryZh:
    "摆脱千篇一律暗黑紫蓝的 AI 搜索 API 标杆官网：全站采用温润米白纸质画布（#FFFCF6 / #FEFCF5）搭配 10% 透明度细线边框，首屏与底部转化区嵌入写实自然风光摄影，以克制的 Suisse Intl 排版呈现智能体搜索基础设施。",
  summaryEn:
    "Refined AI search infrastructure site breaking away from generic dark purple clichés: 92% warm-cream canvas (#FFFCF6 / #FEFCF5) with 10% hairline borders, grounded by calm scenic photography across hero and footer CTAs and disciplined Suisse Intl typography.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Suisse Intl",
    body: "Suisse Intl",
    mono: "Suisse Intl Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "warm-cream-scenic-ai-search-infrastructure",
  ctaLabel: "Contact",
  light: {
    canvas: "#FFFCF6",
    surface: "#F7F7F5",
    elevated: "#FFFFFF",
    border: "#E2DED5",
    ink: "#0B0907",
    muted: "#4C4946",
    accent: "#1F1E1E",
    accentFg: "#FFFCF6"
  },
  dark: {
    canvas: "#141311",
    surface: "#1F1E1B",
    elevated: "#2B2926",
    border: "#3A3733",
    ink: "#F8F4EC",
    muted: "#B2ABA0",
    accent: "#EDE6D8",
    accentFg: "#141311"
  },
  rules: [
    "Anchor the entire experience on warm cream (#FFFCF6 / #FEFCF5) rather than stark #FFFFFF or cliché dark purple.",
    "Frame major conversion bands with wide natural landscape photography overlaid with crisp white 80px tight-tracked display type.",
    "Divide developer grids, partner showcases, and pricing cards solely with subtle 10% opacity #0B0907 hairlines.",
    "Keep CTAs grounded in charcoal (#1F1E1E) with cream text on light surfaces, inverting cleanly to #EDE6D8 / #141311 on dark."
  ],
  rulesZh: [
    "以温润米白（#FFFCF6 / #FEFCF5）贯穿全站画布，主动规避刺眼纯白与泛滥暗黑紫蓝。",
    "在首屏与底部转化区铺设开阔自然风光摄影，叠加纯白紧字距 80px 无衬线主标题。",
    "所有开发者网格、合作生态与定价卡片仅以约 10% 透明度的 #0B0907 细线切分，不叠加投影。",
    "主按钮采用炭黑底（#1F1E1E）配米白字，暗色模式反转为暖沙底（#EDE6D8）配深棕黑字。"
  ],
  antiAiRulesEn: [
    "NEVER paint AI search pages with glowing neon-purple gradients or floating glass orbs.",
    "NEVER substitute crisp 10% #0B0907 borders with heavy blurred shadows on cards.",
    "NEVER drop white text directly onto bright sunlit sky photos without soft dark scrim overlays.",
    "NEVER crowd hero sections with multiple competing bright CTA buttons; stick to one calm charcoal action."
  ],
  antiAiRulesZh: [
    "严禁把 AI 搜索基础设施页做成泛滥的霓虹紫蓝渐变与悬浮玻璃球。",
    "严禁用沉重模糊投影替代精致克制的 10% 细线边框。",
    "严禁在明亮天空摄影上直接放白字，必须衬以柔和暗色遮罩保证可读性。",
    "严禁在首屏堆砌多个高饱和抢眼按钮，坚持单枚沉稳炭黑主操作。"
  ],
  scraped: tavilyScrapedData
};
