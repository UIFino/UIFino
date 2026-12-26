import type { CatalogBrandSpec } from "@/core/design-md";
import { reclaimAiScrapedData } from "./scraped";

export const reclaimAiSpec: CatalogBrandSpec = {
  id: "reclaim-ai",
  slug: "reclaim.ai",
  siteUrl: "https://reclaim.ai",
  name: "Reclaim.ai",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/reclaim-ai/cover.webp",
  logoUrl: "/catalog/reclaim-ai/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "calendar", "ai-scheduling", "electric-blue", "metrics"],
  shortTagsZh: ["桌面网站", "效率办公", "极净白底", "电光蓝调"],
  shortTagsEn: ["Website", "Productivity", "Crisp White", "Electric Blue"],
  goodForZh: ["智能日历", "时间管理", "效能分析", "SaaS定价"],
  goodForEn: ["AI Calendar", "Time Tracking", "Team Stats", "SaaS Pricing"],
  notForZh: ["暗黑影院", "奢侈腕表", "潮牌电商"],
  notForEn: ["Dark Cinema", "Luxury Watch", "Streetwear"],
  summaryZh:
    "以近乎纯白的画布（#FFFFFF，99.6%）搭配 #0061FE 电光蓝焦点字与深炭黑（#181D25）高对比量化指标板块，通过 90px Sharp Grotesk 几何大字演绎理性高效的 AI 日历官网。",
  summaryEn:
    "Ultra-clean white canvas (#FFFFFF, 99.6%) punctuated by #0061FE electric-blue highlights, bold #181D25 dark analytics bands, and 90px geometric headlines for an AI team calendar.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Sharp Grotesk DB Book 23",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.022em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Get started free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F7FC",
    elevated: "#EBEFFF",
    border: "#B8C1D1",
    ink: "#181D25",
    muted: "#525B6B",
    accent: "#0052D6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F131A",
    surface: "#181D25",
    elevated: "#222936",
    border: "#313A4B",
    ink: "#F5F7FC",
    muted: "#A5B0C2",
    accent: "#4F8FFF",
    accentFg: "#0F131A"
  },
  rules: [
    "Keep >95% of viewport canvas pure white (#FFFFFF) punctuated deliberately by #181D25 dark KPI bands.",
    "Reserve electric blue (#0061FE highlight / #0052D6 AA-safe button) exclusively for hero focal words and primary CTAs.",
    "Pair expressive 90px geometric headlines with tabular numeric KPI tiles (7.6h / 49%) for immediate credibility.",
    "Frame calendar mockups cleanly with 8px–12px corners and light #B8C1D1 hairlines."
  ],
  rulesZh: [
    "全页 95% 以上保持纯净白画布（#FFFFFF），有节奏地插入深炭黑（#181D25）量化分析板块形成强反差。",
    "电光蓝（高亮 #0061FE、主按钮加深至 #0052D6 确保 AA）严格聚焦于核心关键词与行动按钮。",
    "用 90px 几何大标题配合醒目数值卡片（7.6h / 49%）建立高效直观的量化信任。",
    "日历演示窗口保持 8px–12px 克制圆角与 #B8C1D1 清晰细线边界。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Reclaim's crisp white-and-blue calendar language with purple AI neon gradients.",
    "NEVER overuse solid blue across full sections except the single intentional closing CTA card.",
    "NEVER soften dark metric blocks into muddy mid-grey cards; preserve crisp #181D25 contrast.",
    "NEVER swap authentic calendar timeline UI frames for decorative cartoon illustrations."
  ],
  antiAiRulesZh: [
    "严禁在极净白蓝日历体系中混入廉价粉紫 AI 霓虹渐变。",
    "严禁在非收尾区大面积铺满高饱和蓝底，仅保留单一电光蓝收尾 CTA 卡片。",
    "严禁将深色指标板块调浅成浑浊灰块，务必维持 #181D25 利落对比。",
    "严禁用装饰卡通插画替代真实的智能排程日历时间线界面。"
  ],
  scraped: reclaimAiScrapedData
};
