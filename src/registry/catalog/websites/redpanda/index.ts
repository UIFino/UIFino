import type { CatalogBrandSpec } from "@/core/design-md";
import { redpandaScrapedData } from "./scraped";

export const redpandaSpec: CatalogBrandSpec = {
  id: "redpanda",
  slug: "redpanda.com",
  siteUrl: "https://www.redpanda.com",
  name: "Redpanda",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/redpanda/cover.webp",
  logoUrl: "/catalog/redpanda/logo.png",
  platformLabel: "Web · Infra",
  category: "Infra",
  tags: ["light", "infra", "streaming", "ai-agents", "editorial-serif", "vermilion"],
  shortTagsZh: ["实时流数据", "人文衬线标", "朱红点睛色", "深浅撞色带"],
  shortTagsEn: ["Streaming Infra", "Editorial Serif", "Vermilion CTA", "Contrast Bands"],
  goodForZh: ["数据基建站", "企业AI平台", "架构产品页", "技术官网"],
  goodForEn: ["Data Infra", "AI Platforms", "Arch Products", "Tech Sites"],
  notForZh: ["霓虹赛博风", "卡通社交站", "极简纯白页"],
  notForEn: ["Neon Cyber", "Cartoon Social", "Bare White"],
  summaryZh:
    "将人文衬线标题（Items 86px 细体）与工程无衬线（Space Grotesk）融合的实时流数据基建官网：以冰蓝灰（#F2F5F9）与纯白区块为基底，穿插深海午夜（#121827）高对比章节与朱红（#E2401B）胶囊按钮，兼具编辑出版质感与企业级可信度。",
  summaryEn:
    "Streaming data infrastructure site pairing wispy 86px editorial serif headlines (Items) with Space Grotesk UI copy across crisp #F2F5F9 ice-grey and #121827 midnight bands, anchored by pill-shaped #E2401B vermilion CTAs.",
  openFontAlt: "Fraunces + Space Grotesk + Space Mono",
  fonts: {
    display: "Items",
    body: "Space Grotesk",
    mono: "Space Mono",
    tracking: "tight",
    serif: true
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "editorial-serif-vermilion-streaming-infra",
  ctaLabel: "Book demo",
  light: {
    canvas: "#F2F5F9",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#D6DDE7",
    ink: "#121827",
    muted: "#4B5565",
    accent: "#D43814",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121827",
    surface: "#1C2538",
    elevated: "#253047",
    border: "#34425E",
    ink: "#F2F5F9",
    muted: "#A8B3C7",
    accent: "#F06445",
    accentFg: "#121827"
  },
  rules: [
    "Alternate cool ice-grey (#F2F5F9) editorial bands with full-bleed midnight navy (#121827) authority blocks to pace long technical narratives.",
    "Pair ultra-light tight-tracked serif display titles (86px, weight 300) with crisp geometric sans body text (Space Grotesk) and Space Mono stats.",
    "Reserve vermilion (#E2401B on light, #F06445 with #121827 dark ink on dark) strictly for pill CTAs (radius 9999px) and key data connectors.",
    "Keep containers restrained near 1234px width with sharp 1px #D6DDE7 hairlines instead of heavy drop shadows."
  ],
  rulesZh: [
    "用冷灰蓝（#F2F5F9）与纯白编辑带穿插全宽深海蓝（#121827）高对比章节，为长篇架构叙事定节奏。",
    "采用细字重紧字距人文衬线大标题（86px / 300），搭配利落的 Space Grotesk 正文与 Space Mono 指标数字。",
    "朱红色（浅色 #E2401B 配白字，暗色 #F06445 配深海黑字 #121827）仅用于胶囊主按钮与关键拓扑连线。",
    "主体内容控制在 1234px 宽，卡片边界优先用 1px #D6DDE7 细线切割，不堆砌重阴影。"
  ],
  antiAiRulesEn: [
    "NEVER swap the delicate editorial serif hero for generic bold Inter headings — contrast between light serif and crisp sans defines the brand.",
    "NEVER plaster bright vermilion (#E2401B) as massive full-width card backgrounds; confine it to buttons, connectors, and quote marks.",
    "NEVER drop white text on brightened #F06445 dark-mode CTAs — use #121827 ink for strong legibility.",
    "NEVER blend #F2F5F9 and #121827 using muddy CSS gradients; enforce crisp horizontal section edges."
  ],
  antiAiRulesZh: [
    "严禁把细体衬线首屏标题替换成千篇一律的加粗无衬线，轻盈衬线与硬朗无衬线的张力正是品牌辨识度核心。",
    "严禁把朱红（#E2401B）大面积铺成整块卡片底色，仅限用于主按钮、连接线与引号点睛。",
    "严禁在暗色模式亮朱红（#F06445）按钮上使用白字，必须配深海黑字 #121827。",
    "严禁用浑浊渐变模糊冰灰蓝与深海蓝的分界，必须保持利落的水平区块硬切。"
  ],
  scraped: redpandaScrapedData
};
