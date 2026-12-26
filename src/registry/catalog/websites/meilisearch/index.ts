import type { CatalogBrandSpec } from "@/core/design-md";
import { meilisearchScrapedData } from "./scraped";

export const meilisearchSpec: CatalogBrandSpec = {
  id: "meilisearch",
  slug: "meilisearch.com",
  siteUrl: "https://www.meilisearch.com",
  name: "Meilisearch",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/meilisearch/cover.webp",
  logoUrl: "/catalog/meilisearch/logo.svg",
  platformLabel: "Web · Search & AI Retrieval Engine",
  category: "Infra",
  tags: ["infra", "dark", "search", "magenta", "violet", "open-source"],
  shortTagsZh: ["桌面网站", "数据基建", "暗紫洋红光", "搜索引擎"],
  shortTagsEn: ["Website", "Infra", "Violet & Pink", "Search Engine"],
  goodForZh: ["搜索基础设施", "AI检索平台", "开源数据库站", "云定价方案页"],
  goodForEn: ["Search Infra", "AI Retrieval", "OSS Engines", "Cloud Pricing"],
  notForZh: ["母婴零售站", "严肃政务网", "报纸资讯页"],
  notForEn: ["Family Retail", "Gov Portals", "Newsprint"],
  summaryZh:
    "以深邃午夜紫（#0E0021 / 72.5%）与纯黑（#000000 / 27.5%）构筑高辨识度搜索与 AI 检索官网，搭配标志性霓虹洋红（#FF5CAA）微标、10% 透明白玻璃细线卡片与清晰的 Poppins + Inter 排版体系。",
  summaryEn:
    "Signature deep midnight-violet (#0E0021, 72.5%) and pure black (#000000, 27.5%) canvas electrified by #FF5CAA magenta accents, 10%-white hairline glass cards, and crisp Poppins + Inter typography across home and pricing.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Poppins",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "midnight-violet-magenta-search-ai-infra",
  ctaLabel: "Get started",
  light: {
    canvas: "#F9F6FC",
    surface: "#FFFFFF",
    elevated: "#F0E8F9",
    border: "#D8C8EC",
    ink: "#21004B",
    muted: "#5A4478",
    accent: "#B80066",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0021",
    surface: "#180833",
    elevated: "#241145",
    border: "#3B2264",
    ink: "#FFFFFF",
    muted: "#B8A6D6",
    accent: "#FF5CAA",
    accentFg: "#210022"
  },
  rules: [
    "Anchor marketing and pricing pages on rich midnight violet (#0E0021) fading cleanly to pure black (#000000) rather than generic flat grey.",
    "Frame feature bento cards and pricing tiers with crisp 1px rgba(255,255,255,0.10) translucent hairlines and subtle blur.",
    "Deploy vibrant magenta (#FF5CAA on dark, #B80066 on light for AA contrast) cleanly on primary brand highlights and CTA accents.",
    "Pair confident 600-weight geometric display headings (48px H1, Plus Jakarta Sans fallback) with clean 18px Inter body copy."
  ],
  rulesZh: [
    "营销主站与定价页统一沉潜于午夜暗紫（#0E0021）向纯黑（#000000）的柔润渐变底板，彻底脱离平庸冷灰。",
    "所有特性 Bento 卡与套餐框均采用 1px 10% 透明白细描边配轻微毛玻璃层次。",
    "亮洋红强调色（暗底 #FF5CAA / 浅底合规深洋红 #B80066）克制用于品牌视觉焦点与核心按钮。",
    "搭配 600 字重几何大标题（48px，开源平替 Plus Jakarta Sans）与通透 18px Inter 正文。"
  ],
  antiAiRulesEn: [
    "NEVER pair bright #FF5CAA magenta buttons with white text on dark surfaces — use deep #210022 ink for high contrast.",
    "NEVER flatten Meilisearch's rich #0E0021 violet identity into lifeless neutral #111111 black.",
    "NEVER clutter frosted feature cards with heavy white drop shadows or loud rainbow borders.",
    "NEVER omit the multi-language SDK integration cards and live scale KPI strip (10M+/45K+/60.3K+)."
  ],
  antiAiRulesZh: [
    "严禁在暗色高亮洋红（#FF5CAA）按钮上配白字，须严格搭配深墨 #210022。",
    "严禁把标志性 #0E0021 午夜暗紫退化成毫无记忆点的纯灰黑底。",
    "严禁给精致毛玻璃卡片叠加刺眼彩虹描边或厚重白光投影。",
    "严禁省略多语言 SDK 集成展示与核心开源生态指标墙。"
  ],
  scraped: meilisearchScrapedData
};
