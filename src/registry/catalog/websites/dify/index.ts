import type { CatalogBrandSpec } from "@/core/design-md";
import { difyScrapedData } from "./scraped";

export const difySpec: CatalogBrandSpec = {
  id: "dify",
  slug: "dify.ai",
  siteUrl: "https://dify.ai",
  name: "Dify",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/dify/cover.webp",
  logoUrl: "/catalog/dify/logo.svg",
  platformLabel: "Web · AI Agents",
  category: "AI & LLM",
  tags: ["light", "cobalt", "architectural", "agents", "editorial"],
  shortTagsZh: ["桌面网站", "人工智能", "纯正钴蓝", "建筑感框"],
  shortTagsEn: ["Website", "AI Agents", "Cobalt Blue", "Architectural"],
  goodForZh: ["智能体平台", "企业应用", "开源部署页", "五档定价页"],
  goodForEn: ["Agent Platform", "Enterprise AI", "Open Source", "Pricing Grid"],
  notForZh: ["卡通玩具", "复古手绘", "节日促销"],
  notForEn: ["Kids Apps", "Retro Zines", "Holiday Sales"],
  summaryZh:
    "以冷峻建筑石材切面摄影与 96px Söhne 紧凑大标题塑立权威感，纯白与浅石灰（#F8F7F7 / #F6F5F2）画布上精准点缀高饱和纯正钴蓝（#0033FF），克制犀利的 AI 智能体平台官网。",
  summaryEn:
    "Architectural stone photography and tight 96px Söhne headlines over pure-white and warm-stone surfaces (#F8F7F7 / #F6F5F2), sharpened by decisive #0033FF cobalt blue accents.",
  openFontAlt: "Plus Jakarta Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "Söhne",
    body: "Söhne",
    mono: "Söhne Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "kanban-saas",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F7F7",
    elevated: "#F6F5F2",
    border: "#D8DADD",
    ink: "#010916",
    muted: "#505D72",
    accent: "#0033FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#070C1A",
    surface: "#0E162B",
    elevated: "#162240",
    border: "#253459",
    ink: "#F5F7FC",
    muted: "#9EA9BF",
    accent: "#6B8AFF",
    accentFg: "#050A1F"
  },
  rules: [
    "Keep 85%+ of structural surfaces in crisp white (#FFFFFF) and pale stone neutrals (#F8F7F7 / #F6F5F2), reserving #0033FF cobalt strictly for CTAs, announcement strips, and key highlight phrases.",
    "Set oversized editorial headlines (64–96px) in medium 500-weight Plus Jakarta Sans with ultra-tight -0.03em tracking and 0.9–1.0 line-height.",
    "Use sharp 8px radii and 1px #D8DADD borders for deployment options and pricing tiers rather than bubbly shadows.",
    "Render monospace capability tags and labels in 12px IBM Plex Mono with generous +0.08em uppercase tracking."
  ],
  rulesZh: [
    "85% 以上面积维持纯白（#FFFFFF）与浅石灰（#F8F7F7 / #F6F5F2），纯正钴蓝（#0033FF）严格用于主按钮、公告栏与关键强调词。",
    "超大标题（64–96px）采用 500 中粗字重 Plus Jakarta Sans，行高紧收至 0.9–1.0，字距 -0.03em。",
    "部署方案与五档定价卡片坚持 8px 利落圆角与 1px #D8DADD 细框，摒弃臃肿投影。",
    "分类眉标与技术标签统一使用 12px IBM Plex Mono 大写等宽字体并拉开字距。"
  ],
  antiAiRulesEn: [
    "NEVER apply multi-stop purple-pink neon gradients across the clean cobalt enterprise palette.",
    "NEVER replace crisp brutalist architectural imagery with generic 3D floating robot mascots.",
    "NEVER soften 8px buttons into oversized rounded bubbles.",
    "NEVER overcrowd pricing columns with flashy flashing discount ribbons."
  ],
  antiAiRulesZh: [
    "严禁在纯净钴蓝企业风中混入蓝紫粉彩虹霓虹渐变。",
    "严禁用千篇一律的 3D 卡通机器人替代建筑感硬朗摄影。",
    "严禁把利落 8px 矩形主按钮膨胀成臃肿胶囊。",
    "严禁在清爽定价矩阵中堆砌闪烁促销角标。"
  ],
  scraped: difyScrapedData
};
