import type { CatalogBrandSpec } from "@/core/design-md";
import { stanStoreScrapedData } from "./scraped";

export const stanStoreSpec: CatalogBrandSpec = {
  id: "stan-store",
  slug: "stan.store",
  siteUrl: "https://www.stan.store",
  name: "Stan Store",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/stan-store/cover.webp",
  logoUrl: "/catalog/stan-store/logo.png",
  platformLabel: "Web · Creator",
  category: "Content & Community",
  tags: ["light", "indigo", "creator", "storefront", "vibrant"],
  shortTagsZh: ["桌面网站", "内容社区", "电光靛蓝", "变现商店"],
  shortTagsEn: ["Website", "Creator", "Indigo Hero", "Storefront"],
  goodForZh: ["创作者商店", "个人落地页", "课程售卖页", "数字商品站"],
  goodForEn: ["Creator Stores", "Link-in-Bio", "Course Sales", "Digital Goods"],
  notForZh: ["极客终端", "法律政务", "冷峻报表"],
  notForEn: ["Dev Terminals", "Legal Portals", "Dense Ledgers"],
  summaryZh:
    "以饱和电光靛蓝（#6355FF）首屏搭配薄荷绿（#30FFB4）胶囊行动按钮打开视觉张力，正文切换回清爽纯白与浅紫灰底板，主打创作者手机商店与收益见证。",
  summaryEn:
    "Opens with a bold saturated indigo hero (#6355FF) and mint-green pill CTA (#30FFB4), then settles onto crisp white and soft lavender surfaces showcasing mobile creator storefronts.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Plus Jakarta Sans",
    body: "Plus Jakarta Sans",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["12px", "16px", "24px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Continue",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F7FA",
    elevated: "#EEEEF9",
    border: "#E1E2EA",
    ink: "#131F60",
    muted: "#4F5776",
    accent: "#4F40EE",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F1229",
    surface: "#171B3A",
    elevated: "#20254D",
    border: "#2E3568",
    ink: "#F5F6FF",
    muted: "#9DA3C7",
    accent: "#8B80FF",
    accentFg: "#0E0C24"
  },
  rules: [
    "Pair one high-energy #6355FF indigo hero framed by a crisp #30FFB4 mint pill CTA with predominantly white (#FFFFFF) and soft lavender (#EEEEF9) body sections.",
    "Set oversized headlines (72px) and bold section labels in Plus Jakarta Sans 800 weight with deep navy ink (#131F60) for confident readability.",
    "Spotlight mobile storefront previews and authentic creator portraits inside generous 16–24px rounded frames with light #E1E2EA borders.",
    "Present cost savings and tool consolidation as a single scannable matrix directly above a clean 14-day trial callout."
  ],
  rulesZh: [
    "首屏以饱和电光靛蓝（#6355FF）配薄荷绿（#30FFB4）胶囊主按钮建立视觉记忆，正文大面积回归纯白与浅紫灰（#EEEEF9）。",
    "主标题（72px）与关键数字统一采用 Plus Jakarta Sans 800 粗体配深海军蓝文字（#131F60），确保明亮底板高对比阅读。",
    "真实手机商店样机与创作者收益案例统一置入 16–24px 圆角容器及浅灰细框中。",
    "用一张简洁清晰的工具替换对比表直观量化节省金额，并紧接 14 天试用按钮形成闭环。"
  ],
  antiAiRulesEn: [
    "NEVER apply #6355FF indigo across every consecutive section and exhaust visual contrast.",
    "NEVER render white text on #30FFB4 mint buttons; pair mint fills strictly with #131F60 deep navy ink.",
    "NEVER replace real creator storefront phone mockups with generic abstract wireframe icons.",
    "NEVER stack dense drop-shadows beneath masonry testimonial cards."
  ],
  antiAiRulesZh: [
    "严禁在全站每一屏连续铺满高饱和靛紫背景，破坏阅读呼吸感。",
    "严禁在薄荷绿（#30FFB4）按钮上放置白字，必须使用深海军蓝（#131F60）保证高对比度。",
    "严禁用抽象线框图标取代真实的创作者手机商店界面样机。",
    "严禁给瀑布流收益口碑卡片叠加厚重发黑的悬浮阴影。"
  ],
  scraped: stanStoreScrapedData
};
