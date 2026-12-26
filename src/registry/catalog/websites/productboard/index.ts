import type { CatalogBrandSpec } from "@/core/design-md";
import { productboardScrapedData } from "./scraped";

export const productboardSpec: CatalogBrandSpec = {
  id: "productboard",
  slug: "productboard.com",
  siteUrl: "https://www.productboard.com",
  name: "Productboard",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/productboard/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><path d="M21.0003 7L30.0001 16L20.9998 25L12.0005 16L21.0003 7Z" fill="#0071E1"/><path d="M20.9996 7L11.9998 16L3 7H20.9996Z" fill="#FFC600"/><path d="M11.9998 16L20.9996 25H3L11.9998 16Z" fill="#F84136"/></svg>',
  platformLabel: "Web · Product Management",
  category: "Productivity",
  tags: ["productivity", "roadmap", "dark-saas", "ai", "violet"],
  shortTagsZh: ["桌面网站", "效率办公", "曜黑紫晶流", "路线图协作"],
  shortTagsEn: ["Website", "Productivity", "Dark Violet", "AI Roadmaps"],
  goodForZh: ["产品管理站", "企业SaaS", "路线图工具", "定价对比页"],
  goodForEn: ["Product Ops", "B2B SaaS", "Roadmap Tools", "Pricing Pages"],
  notForZh: ["文艺画册站", "儿童启蒙页", "极简纯文字"],
  notForEn: ["Art Zines", "Kids Apps", "Text Blogs"],
  summaryZh:
    "智能体时代产品管理平台 Productboard 的深邃曜黑官网：以午夜紫黑（#0B0A10）为底板，搭配 80px 紧排 Mona Sans 大标题、细腻 16% 透明度白线边框与标志性电紫（#8629D9 / #9C46F1）行动按钮。",
  summaryEn:
    "Agentic product management platform Productboard combines deep obsidian #0B0A10 surfaces, tight 80px Mona Sans headlines, subtle translucent ivory hairline borders, and electric #8629D9 violet actions with crisp telemetry mockups.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Mona Sans",
    body: "Geist",
    mono: "ui-monospace",
    tracking: "-0.035em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-violet-product-os",
  ctaLabel: "Request a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F5FA",
    elevated: "#FFFFFF",
    border: "#E2DFEE",
    ink: "#121117",
    muted: "#57536A",
    accent: "#721CC2",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0A10",
    surface: "#121117",
    elevated: "#1C1A24",
    border: "#2E2B3B",
    ink: "#FAF9F6",
    muted: "#B9B5CC",
    accent: "#8629D9",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor the dark SaaS canvas on deep violet-tinted obsidian (#0B0A10) paired with subtle #121117 / #1C1A24 elevation layers.",
    "Use crisp translucent ivory hairline borders (rgba(241,239,234,0.16)) to structure dark feature cards and comparison matrices.",
    "Reserve electric violet (#8629D9 / #9C46F1) for primary CTAs, active tier highlights, and controlled focal accents.",
    "Pair oversized tight display headlines (80px, -0.035em) with clean Geist body copy and subtle monospace API labels."
  ],
  rulesZh: [
    "采用带微紫倾向的午夜黑（#0B0A10）作为主画布，借助 #121117 / #1C1A24 层次构建细腻纵深。",
    "深色功能卡片与定价对比表统一使用 16% 透明度象牙白细线描边（rgba(241,239,234,0.16)）。",
    "电紫色（#8629D9 / #9C46F1）克制集中于核心转化按钮、推荐套餐高亮与少量焦点视觉。",
    "80px 超紧凑主标题（-0.035em）搭配清爽 Geist 正文与精致等宽接口标签。"
  ],
  antiAiRulesEn: [
    "NEVER drown the entire page in muddy blurred magenta fog; keep 75%+ grounded in dark #0B0A10 charcoal.",
    "NEVER swap subtle 1px translucent card rules for thick glowing neon outlines.",
    "NEVER flatten the crisp warm-ivory #FAF9F6 vs cool-slate #B9B5CC hierarchy.",
    "NEVER drop the authentic blue/gold/red geometric brand emblem when rendering navigation chrome."
  ],
  antiAiRulesZh: [
    "严禁用混浊发光紫雾铺满整页背景，保留 75% 以上沉稳 #0B0A10 曜黑呼吸面积。",
    "严禁用粗重荧光霓虹边框替代细腻的 1px 半透明象牙白细线。",
    "严禁抹平暖象牙白主标题（#FAF9F6）与冷灰副文（#B9B5CC）的清晰色阶。",
    "严禁在导航栏中随意替换原站蓝黄红三色几何折叠品牌徽标。"
  ],
  scraped: productboardScrapedData
};
