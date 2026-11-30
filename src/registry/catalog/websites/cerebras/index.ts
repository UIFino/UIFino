import type { CatalogBrandSpec } from "@/core/design-md";
import { cerebrasScrapedData } from "./scraped";

export const cerebrasSpec: CatalogBrandSpec = {
  id: "cerebras",
  slug: "cerebras.ai",
  siteUrl: "https://www.cerebras.ai",
  name: "Cerebras",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/cerebras/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="20" height="20" rx="2" stroke="currentColor" stroke-width="2"/><path d="M9 10H19M9 14H15M9 18H19" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg>',
  platformLabel: "Web · Wafer-Scale AI Silicon & Instant Inference",
  category: "AI & LLM",
  tags: ["ai", "dark", "hardware", "silicon", "industrial"],
  shortTagsZh: ["桌面网站", "人工智能", "深色主调", "炽焰硅晶硬件"],
  shortTagsEn: ["Website", "AI & LLM", "Dark-First", "Fiery Silicon Hardware"],
  goodForZh: ["AI 芯片与超算官网", "极速推理算力平台", "硬核工业科技品牌", "半导体基础设施站"],
  goodForEn: ["AI Silicon & Supercomputers", "Ultra-Fast Inference Clouds", "Hard-Tech Hardware Brands", "Semiconductor Infrastructure"],
  notForZh: ["柔和马卡龙消费品", "轻松手绘插画社区", "轻盈生活电商站"],
  notForEn: ["Pastel Consumer Brands", "Playful Illustrated Apps", "Casual Lifestyle Shops"],
  summaryZh:
    "将晶圆级超算的工业威严转化为极具张力的炽焰视觉：#1A1A1A 深炭焦黑首屏背后升起炽热朱橙 #F15A27 与琥珀 #FF985C 硅晶地平线光晕，以极其克制的 64px Manrope 300 细体全大写标题（THE WORLD'S FASTEST AI）和 2px 锐角机械感按钮确立硬核芯片霸气，下段以 #F7F5F2 暖石白明暗交替呈现 20x 推理实测。",
  summaryEn:
    "Wafer-scale silicon authority: a deep #1A1A1A obsidian stage lit by a radiant #F15A27/#FF985C thermal horizon, contrasting ultra-light 64px 300-weight all-caps Manrope and sharp 2px hardware buttons against alternating #F7F5F2 warm stone benchmark bands.",
  openFontAlt: "Manrope + JetBrains Mono",
  fonts: {
    display: "Manrope",
    body: "Manrope",
    mono: "JetBrains Mono",
    tracking: "0.04em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "8px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "fiery-silicon-wafer-dark-industrial",
  ctaLabel: "GET STARTED",
  light: {
    canvas: "#F7F5F2",
    surface: "#FFFFFF",
    elevated: "#ECE8E4",
    border: "#DEDFE0",
    ink: "#1A1A1A",
    muted: "#575552",
    accent: "#F15A27",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1A1A1A",
    surface: "#262626",
    elevated: "#2E2E2E",
    border: "#3D3D3D",
    ink: "#ECE8E4",
    muted: "#A6A29E",
    accent: "#F15A27",
    accentFg: "#1A1A1A"
  },
  rules: [
    "Pair ultra-thin 300-weight all-caps Manrope headlines (64px, wide tracking) with intense #F15A27/#FF985C thermal horizon lighting for unmistakable hardware sophistication.",
    "Enforce razor-sharp 2px button and card radii across every CTA so the UI feels precision-milled like silicon wafers rather than bubbly consumer SaaS.",
    "Alternate deep #1A1A1A charcoal sections with warm #F7F5F2 architectural stone bands to sustain readability across long benchmark pages.",
    "Use #ECE8E4 warm sand ink instead of harsh blue-tinted white on dark charcoal surfaces."
  ],
  rulesZh: [
    "以极克制的 64px Manrope 300 细体全大写宽字距标题碰撞炽热 #F15A27 / #FF985C 熔岩硅晶地平线，营造冷峻精密的硬科技张力。",
    "全站按钮与工业卡片严格收紧至 2px 锐利微圆角，传递半导体晶圆切割般的机械精度。",
    "在 #1A1A1A 深炭与 #F7F5F2 暖石白之间做大块面明暗交替，让超长性能基准与架构拆解张弛有度。",
    "深色面上统一采用 #ECE8E4 暖砂白正文字色，与朱红橙光源保持温润和谐的色温统一。"
  ],
  antiAiRulesEn: [
    "NEVER soften Cerebras's sharp 2px hardware buttons into bouncy 9999px consumer pills.",
    "NEVER swap the fiery #F15A27 silicon ember horizon for generic cyan-purple AI neon blobs.",
    "NEVER switch the 300-weight architectural all-caps display headline to heavy bubbly rounded sans.",
    "NEVER use cold blue-gray SaaS backgrounds where warm #1A1A1A charcoal and #F7F5F2 stone belong."
  ],
  antiAiRulesZh: [
    "严禁把硬朗精密的 2px 锐角硬件按钮改成圆滚滚的 9999px 消费级大胶囊。",
    "严禁把极具辨识度的 #F15A27 炽焰硅晶热辐射光效换成廉价的蓝紫赛博光斑。",
    "严禁把 300 细体建筑感全大写标题改成粗笨圆润的普通营销无衬线。",
    "严禁在暖炭黑 #1A1A1A 与暖石白 #F7F5F2 体系中混入冰冷泛蓝的普通 SaaS 灰底。"
  ],
  scraped: cerebrasScrapedData
};
