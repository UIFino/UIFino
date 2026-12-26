import type { CatalogBrandSpec } from "@/core/design-md";
import { taplioScrapedData } from "./scraped";

export const taplioSpec: CatalogBrandSpec = {
  id: "taplio",
  slug: "taplio.com",
  siteUrl: "https://taplio.com",
  name: "Taplio",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/taplio/cover.webp",
  logoUrl: "/catalog/taplio/logo.png",
  platformLabel: "Web · Social AI",
  category: "Content & Community",
  tags: ["light", "blue", "creator", "saas", "clean"],
  shortTagsZh: ["桌面网站", "内容社区", "皇家蓝白", "社媒增长"],
  shortTagsEn: ["Website", "Social AI", "Royal Blue", "Clean Light"],
  goodForZh: ["领英增长页", "创作者工具", "三档定价页", "内容工作台"],
  goodForEn: ["Growth SaaS", "Creator Tools", "3-Tier Pricing", "Writing Hub"],
  notForZh: ["暗黑游戏", "奢品画册", "传统政务"],
  notForEn: ["Dark Gaming", "Luxury Print", "Gov Portals"],
  summaryZh:
    "纯白画布（#FFFFFF）搭配浅冰蓝（#F0F5FF）与暖米灰（#F0EEE6）过渡带，以饱和皇家蓝（#3556E6）聚焦关键标题词、AI 演示块与转化按钮，明亮直爽的社媒增长 SaaS 范本。",
  summaryEn:
    "Pure white canvas (#FFFFFF) balanced by ice-blue (#F0F5FF) and warm oat (#F0EEE6) bands, using saturated royal blue (#3556E6) to spotlight headlines, AI demos, and primary CTAs.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Lemfont",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "20px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "kanban-saas",
  ctaLabel: "Start free trial",
  light: {
    canvas: "#FFFFFF",
    surface: "#F0F5FF",
    elevated: "#F0EEE6",
    border: "#E5E5E5",
    ink: "#121212",
    muted: "#595D66",
    accent: "#3556E6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E1324",
    surface: "#161D36",
    elevated: "#202A4D",
    border: "#2E3B68",
    ink: "#F5F7FF",
    muted: "#A3ADC7",
    accent: "#7691FF",
    accentFg: "#0A0E1F"
  },
  rules: [
    "Keep 80%+ of sections in pure white (#FFFFFF) and pale ice blue (#F0F5FF), deploying #3556E6 royal blue decisively on CTAs, KPI bars, and the closing card.",
    "Set hero and showcase headings in confident 700-weight Plus Jakarta Sans paired with crisp Inter body prose in #121212 / #595D66.",
    "Frame feature comparisons and pricing tiers with clean 1px #E5E5E5 hairlines and calm 16px radii.",
    "Showcase live post drafts, creator analytics, and scheduling cards directly inside the hero and mid-page sections."
  ],
  rulesZh: [
    "80% 以上区域维持纯白（#FFFFFF）与浅冰蓝（#F0F5FF），皇家蓝（#3556E6）果断聚焦于主按钮、指标带与收尾转化块。",
    "主标题采用 700 字重 Plus Jakarta Sans，搭配清晰耐读的 Inter 正文（#121212 / #595D66）。",
    "功能对比与三档定价统一使用 1px #E5E5E5 细线框与 16px 克制圆角。",
    "首屏与中段直接展示真实 AI 写作草稿与涨粉分析卡片，增强实用信任感。"
  ],
  antiAiRulesEn: [
    "NEVER swap the clean royal-blue LinkedIn tone for generic neon purple gradients.",
    "NEVER wrap pricing cards in blurry outer glow shadows.",
    "NEVER obscure creator metrics behind decorative floating stickers.",
    "NEVER use thin low-contrast gray body copy over #F0F5FF ice-blue bands."
  ],
  antiAiRulesZh: [
    "严禁把清爽皇家蓝基调替换成千篇一律的紫粉霓虹渐变。",
    "严禁给三档定价卡片叠加模糊发散的发光外阴影。",
    "严禁堆砌无意义漂浮贴纸遮挡真实涨粉数据。",
    "严禁在浅冰蓝底板上使用低对比度浅灰正文。"
  ],
  scraped: taplioScrapedData
};
