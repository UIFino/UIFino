import type { CatalogBrandSpec } from "@/core/design-md";
import { heliusScrapedData } from "./scraped";

export const heliusSpec: CatalogBrandSpec = {
  id: "helius",
  slug: "helius.dev",
  siteUrl: "https://www.helius.dev",
  name: "Helius",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/helius/cover.webp",
  logoUrl: "/catalog/helius/logo.svg",
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["dark", "solana", "rpc-infra", "solar-orange", "obsidian", "developer-api"],
  shortTagsZh: ["链上基建", "纯黑暗房", "烈橙主色", "极客工程"],
  shortTagsEn: ["Solana Infra", "Obsidian", "Solar Orange", "API Platform"],
  goodForZh: ["节点服务站", "api平台页", "暗调定价页", "开发者文档"],
  goodForEn: ["RPC Platforms", "API Products", "Dark Pricing", "Dev Docs"],
  notForZh: ["童趣早教站", "田园民宿网", "极简纸媒站"],
  notForEn: ["Kids Learning", "Rustic Stays", "Print Zines"],
  summaryZh:
    "以纯粹 #000000 黑曜石画布与 #0E0E11 深炭面板承托 Solana 高频节点基建叙事，借助极度克制的 #FF664D / #E84326 日芒烈橙流光与 Geist Mono 等宽元标签营造极速工程感。",
  summaryEn:
    "Frames Solana's high-frequency RPC and gRPC stack inside pure #000000 obsidian chrome, energized by surgical #FF664D / #E84326 solar-orange streaks and crisp `Geist Mono` telemetry tags.",
  openFontAlt: "Plus Jakarta Sans + Geist + Geist Mono",
  fonts: {
    display: "TWK Lausanne Pan",
    body: "Geist Sans",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "10px", "12px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "obsidian-solar-flare-solana-infra",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F0F0F2",
    border: "#DCDCE0",
    ink: "#121216",
    muted: "#5C5C68",
    accent: "#C93318",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0E0E11",
    elevated: "#1B1B22",
    border: "#3E3E47",
    ink: "#FAFAFA",
    muted: "#9F9FAC",
    accent: "#FF664D",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the dark stage on pure #000000 canvas with #0E0E11 elevated panels separated by razor-thin `1px solid #3E3E47` hairlines.",
    "Deploy solar orange (#E84326 / #FF664D) surgically for the sunburst mark, directional light streaks, active borders, and primary CTA triggers—always pairing dark-mode `#FF664D` buttons with `#000000` ink.",
    "Set oversized headlines in medium-weight geometric sans (`Plus Jakarta Sans` 500, 48px–56px, `-0.025em`) while routing SLA labels and code metadata through `Geist Mono`.",
    "Present pricing plans and RPC benchmark matrices in dense, calm tabular rows without flashy glassmorphism or bouncing animations."
  ],
  rulesZh: [
    "全站暗房以 #000000 纯黑铺底、#0E0E11 深炭灰承载卡片，仅靠 1px #3E3E47 极细边框区隔层级。",
    "日芒烈橙（#E84326 / #FF664D）严格限用于品牌徽标、速度光轨与主行动按钮，暗色 #FF664D 按钮必须搭配 #000000 黑字保证锐利对比度。",
    "超大标题采用 500 字重几何无衬线体（开源平替 Plus Jakarta Sans，48px～56px，-0.025em 紧字距），参数与分类小标统一使用 Geist Mono。",
    "定价对比矩阵与性能基准表保持冷静克制的暗格排版，拒绝浮夸毛玻璃与喧闹动效。"
  ],
  antiAiRulesEn: [
    "NEVER swap the signature solar-orange velocity aesthetic for generic crypto purple-cyan neon gradients.",
    "NEVER drown data tables or pricing matrices in heavy glow shadows or frosted blur cards.",
    "NEVER place white body text over #FF664D light-orange dark-mode CTAs; black ink preserves razor-sharp readability.",
    "NEVER clutter the dark hero with floating cartoon coins or fake ticker spam."
  ],
  antiAiRulesZh: [
    "严禁把标志性的黑底烈橙速度感替换成千篇一律的紫青赛博霓虹渐变。",
    "严禁给高密度定价表与性能对比矩阵叠加强烈霓虹外发光与模糊毛玻璃。",
    "严禁在暗色 #FF664D 亮橙按钮上放置白字，必须用 #000000 黑字确保清晰可读。",
    "严禁在硬核基建首屏堆砌卡通金币或虚假滚动价格条。"
  ],
  scraped: heliusScrapedData
};
