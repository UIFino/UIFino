import type { CatalogBrandSpec } from "@/core/design-md";
import { hasuraScrapedData } from "./scraped";

export const hasuraSpec: CatalogBrandSpec = {
  id: "hasura",
  slug: "hasura.io",
  siteUrl: "https://hasura.io",
  name: "Hasura",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/hasura/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 6.5V21.5M19.5 6.5V21.5M8.5 14H19.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="14" cy="14" r="9.5" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/></svg>',
  platformLabel: "Web · Instant GraphQL APIs & PromptQL Data Layer",
  category: "Infra",
  tags: ["infra", "light", "dual-portal", "minimal", "graphql"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "极简双卡门户"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Minimal Dual-Card Portal"],
  goodForZh: ["双产品线分流首页", "极简建筑画廊官网", "数据访问层门户", "低噪音清爽科技站"],
  goodForEn: ["Dual-Product Gateways", "Minimal Gallery Portals", "Data Access Infrastructure", "Calm Light Tech Sites"],
  notForZh: ["重度长卷营销页", "高密度仪表盘首页", "霓虹暗黑炫技站"],
  notForEn: ["Long-Scroll Promo Pages", "Dense Telemetry Landers", "Neon Dark Showcase Sites"],
  summaryZh:
    "以极其克制的单屏纯白 #FFFFFF 画廊式布局告别冗长 SaaS 营销噪音：顶部 40px Archivo 居中陈述品牌使命，下方左右对称排布两张 16px 大圆角柔光渐变卡片——清透薄荷青白 PromptQL for AI 与冷静雾蓝银灰 Hasura for APIs & GraphQL，一秒完成多产品线优雅分流。",
  summaryEn:
    "Ultra-calm single-viewport #FFFFFF gallery replacing long-scroll SaaS clutter: a centered 40px Archivo mission line above two symmetrical 16px luminous gradient cards separating mint-wash PromptQL for AI and cool periwinkle Hasura GraphQL.",
  openFontAlt: "Archivo + Inter + JetBrains Mono",
  fonts: {
    display: "Archivo",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "24px", "40px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "minimal-dual-portal-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EDEDED",
    border: "#D0D0D0",
    ink: "#0A0A0A",
    muted: "#4B5563",
    accent: "#1863DC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090B12",
    surface: "#121622",
    elevated: "#1A2032",
    border: "#2A3248",
    ink: "#F8FAFC",
    muted: "#9AA5B8",
    accent: "#4E8CF5",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Embrace radical single-viewport restraint on pure #FFFFFF white when routing users between two distinct flagship products.",
    "Distinguish sibling product tracks through subtle, refined pastel washes (#B7F5C7 luminous mint vs #ACB7D4 cool periwinkle) inside symmetrical 16px cards.",
    "Keep typography measured and quiet—40px Archivo 500 rather than oversized shouting billboards, anchored by a tiny #1863DC uppercase eyebrow.",
    "Leave generous whitespace below and around the two portal cards so clicking into either track feels effortless."
  ],
  rulesZh: [
    "面对双旗舰产品线时，用纯白 #FFFFFF 单屏极简画廊布局取代冗长堆砌，第一眼完成清晰分流。",
    "用高级克制的柔和浅色渐变区分两条产品线：清透薄荷青白（#B7F5C7）代表 AI 引擎，冷静雾蓝灰（#ACB7D4）代表 API/GraphQL 底座。",
    "字阶克制内敛（40px Archivo 500 + 微小 #1863DC 大写眉标），以建筑级比例与留白取代喧闹促销大字。",
    "在双大卡片四周保留充分呼吸感，保持卡片内部仅呈现产品名、一句核心价值与清晰箭头引导。"
  ],
  antiAiRulesEn: [
    "NEVER bloat Hasura's serene two-card single-viewport portal with ten stacked marketing feature grids.",
    "NEVER replace the subtle mint and periwinkle card washes with harsh neon saturated gradients.",
    "NEVER cram dense bullet lists or pricing tables inside the minimalist product gateway cards.",
    "NEVER invert the sunlit #FFFFFF gallery canvas into a dark cyber-glow dashboard."
  ],
  antiAiRulesZh: [
    "严禁把优雅克制的单屏双卡门户堆砌成十屏冗长的传统营销长页。",
    "严禁把清透高级的薄荷与雾蓝浅渐变替换成刺眼的高饱和霓虹渐变。",
    "严禁在极简双产品入口大卡内部塞满冗长功能清单与价格数字。",
    "严禁把干净通透的纯白画廊风格改造成暗黑发光科技页。"
  ],
  scraped: hasuraScrapedData
};
