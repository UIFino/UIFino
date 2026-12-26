import type { CatalogBrandSpec } from "@/core/design-md";
import { clayScrapedData } from "./scraped";

export const claySpec: CatalogBrandSpec = {
  id: "clay",
  slug: "clay.com",
  siteUrl: "https://www.clay.com",
  name: "Clay",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/clay/cover.webp",
  logoUrl: "/catalog/clay/logo.png",
  platformLabel: "Web · GTM Data & Revenue Systems",
  category: "Enterprise",
  tags: ["enterprise", "light", "gtm", "sculptural", "warm-stone", "lime"],
  shortTagsZh: ["企业服务", "纯白暖石", "彩泥雕塑", "柠檬黄点"],
  shortTagsEn: ["Enterprise", "Warm Stone", "3D Clay", "Lime CTA"],
  goodForZh: ["数据增长台", "企业工作流", "多档定价页", "产品官网"],
  goodForEn: ["GTM Platforms", "Revenue Ops", "Tiered Pricing", "B2B Marketing"],
  notForZh: ["极暗终端站", "复古像素风", "重金融研报"],
  notForEn: ["Dark Terminals", "Retro Pixel UI", "Dense Equity Reports"],
  summaryZh:
    "纯白画布（#FFFFFF）与暖石容器（#F3F2ED）承托手工 3D 彩泥雕塑叙事，首屏以深墨绿坡地（#102B03）配柠檬黄按钮（#CBD810）与 88px 紧距几何无衬线，兼具温暖手感与强转化企业级秩序。",
  summaryEn:
    "Crisp white canvas (#FFFFFF) and warm-stone containers (#F3F2ED) framing handcrafted 3D clay sculptures, anchored by a deep forest hero (#102B03), lime CTA (#CBD810), and tight 88px geometric typography.",
  openFontAlt: "Space Grotesk + JetBrains Mono",
  fonts: {
    display: "Roobert Variable",
    body: "Roobert Variable",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["8px", "12px", "20px", "24px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 80],
  archetype: "sculptural-enterprise-saas",
  ctaLabel: "Start free trial",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F2ED",
    elevated: "#FEFDFB",
    border: "#E0DEDC",
    ink: "#000000",
    muted: "#57554F",
    accent: "#CBD810",
    accentFg: "#102B03"
  },
  dark: {
    canvas: "#0C140A",
    surface: "#102B03",
    elevated: "#1A3B0C",
    border: "#2B4D1C",
    ink: "#FEFDFB",
    muted: "#B4C2AA",
    accent: "#CBD810",
    accentFg: "#102B03"
  },
  rules: [
    "Keep the main page canvas pure #FFFFFF with warm stone #F3F2ED cards and #E0DEDC borders so vibrant 3D clay illustrations remain the chromatic hero.",
    "Pair the signature #CBD810 lime CTA exclusively with deep forest ink #102B03 (>= 9.5:1 contrast) rather than white text.",
    "Set hero and section headlines at tight 1.00 line-height with -0.03em to -0.04em tracking (88px H1, 72px H2) in geometric grotesk type.",
    "Differentiate multi-module narratives using large 24px-radius pastel split cards (ice blue, peach, sage, blush) rather than repetitive dark bento boxes."
  ],
  rulesZh: [
    "整站主画布维持纯白（#FFFFFF）配暖石次级面（#F3F2ED）与 #E0DEDC 暖灰边框，让高饱和 3D 彩泥雕塑自然成为焦点。",
    "标志性柠檬黄按钮（#CBD810）必须配深墨绿字色（#102B03，对比度 > 9.5:1），绝不配白字导致融底。",
    "主标题采用 1.00 紧凑行高与 -0.03em～-0.04em 负字距（H1 88px / H2 72px），营造厚实雕塑感节奏。",
    "多能力模块采用 24px 大圆角柔和浅彩（冰蓝、暖杏、浅绿、柔粉）双栏分镜，避免千篇一律的纯灰卡片堆砌。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on Clay's #CBD810 lime accent button; always anchor it with #102B03 forest ink.",
    "NEVER replace bespoke matte 3D clay visuals with generic neon purple glassmorphism or glowing wireframes.",
    "NEVER introduce cold blue-gray SaaS backgrounds (#F1F5F9); preserve the warm paper-stone #F3F2ED neutral ladder.",
    "NEVER stack thin 1px dark terminal borders everywhere; keep dividers subtle (#F4F3F0) and rely on generous white space."
  ],
  antiAiRulesZh: [
    "严禁在 #CBD810 柠檬黄按钮上使用白色文字，必须配 #102B03 深墨绿确保清晰可读。",
    "严禁用紫青霓虹毛玻璃或发光线条替代哑光手工质感的 3D 彩泥视觉叙事。",
    "严禁把暖石中性色（#F3F2ED）换成冷冰冰的蓝灰 SaaS 模板色，破坏温润纸泥气质。",
    "严禁满屏堆砌生硬深色细框，需依靠纯白留白与柔和浅彩大圆角分块建立层级。"
  ],
  scraped: clayScrapedData
};
