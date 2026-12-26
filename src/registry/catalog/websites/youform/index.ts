import type { CatalogBrandSpec } from "@/core/design-md";
import { youformScrapedData } from "./scraped";

export const youformSpec: CatalogBrandSpec = {
  id: "youform",
  slug: "youform.com",
  siteUrl: "https://youform.com",
  name: "Youform",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/youform/cover.webp",
  logoUrl: "/catalog/youform/logo.png",
  platformLabel: "Web · Forms",
  category: "Content & Community",
  tags: ["light", "warm", "sage", "forms", "tactile"],
  shortTagsZh: ["桌面网站", "内容社区", "暖纸鼠尾", "金黄触感"],
  shortTagsEn: ["Website", "Warm Cream", "Sage Green", "Gold CTA"],
  goodForZh: ["问卷表单站", "独立产品页", "定价对比页", "互动收集站"],
  goodForEn: ["Form Builders", "Indie SaaS", "Pricing Matrix", "Survey Tools"],
  notForZh: ["冷峻终端", "加密看板", "霓虹游戏"],
  notForEn: ["CLI Tools", "Crypto Desks", "Neon Games"],
  summaryZh:
    "以温暖奶油纸感（#FBF9F4）为基底，穿插鼠尾草绿（#E6EED9）与燕麦灰板块，搭配 Bricolage Grotesque 标题、森林绿等宽链接与带底阴影向日葵金（#F6CE6A）触感按钮。",
  summaryEn:
    "Warm cream paper canvas (#FBF9F4) accented by sage-green (#E6EED9) bands, tight Bricolage Grotesque headings, forest-green monospace URLs, and tactile sunflower-gold (#F6CE6A) buttons.",
  openFontAlt: "Bricolage Grotesque + DM Sans + JetBrains Mono",
  fonts: {
    display: "Bricolage Grotesque",
    body: "DM Sans",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Sign up free",
  light: {
    canvas: "#FBF9F4",
    surface: "#FFFFFF",
    elevated: "#E6EED9",
    border: "#DEDFD5",
    ink: "#252720",
    muted: "#5A5E54",
    accent: "#294B3E",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1B1A18",
    surface: "#252421",
    elevated: "#302F2B",
    border: "#48443E",
    ink: "#F3F0EA",
    muted: "#B8B3A9",
    accent: "#F5D77F",
    accentFg: "#252720"
  },
  rules: [
    "Layer warm paper neutrals (#FBF9F4 / #F2EFE7 / #FFFFFF) with quiet sage-green (#E6EED9) bands, reserving #1B1A18 charcoal strictly for proof strips and the footer.",
    "Pair expressive Bricolage Grotesque headings (-0.03em tracking, 600 weight) with relaxed DM Sans body copy (1.65 line-height).",
    "Give primary CTAs tactile charm via sunflower-gold fills (#F6CE6A), #D8B354 borders, and a crisp 3px bottom offset shadow.",
    "Display live form links and quotas in crisp forest-green (#294B3E) monospace text."
  ],
  rulesZh: [
    "画布以暖奶油与燕麦色（#FBF9F4 / #F2EFE7 / #FFFFFF）为主，穿插低饱和鼠尾草绿（#E6EED9）分区，深炭黑仅用于高对比证明带与页脚。",
    "标题采用紧凑 600 字重 Bricolage Grotesque（字距 -0.03em），正文搭配 1.65 行高的 DM Sans 保证阅读温润舒适。",
    "主按钮使用向日葵金（#F6CE6A）配 #D8B354 描边及 3px 硬底阴影，塑造实体纸卡片触感。",
    "实时表单链接与配额指标使用森林绿（#294B3E）等宽字体清晰呈现。"
  ],
  antiAiRulesEn: [
    "NEVER swap the warm botanical palette for generic cold-blue SaaS gradients.",
    "NEVER place white text over #F6CE6A sunflower-gold buttons; keep deep #252720 olive-black ink.",
    "NEVER replace crisp 3px tactile button shadows with blurry neon halos.",
    "NEVER crowd pricing columns with flashy flashing discount ribbons."
  ],
  antiAiRulesZh: [
    "严禁把温润植物系暖纸配色改成千篇一律的冷蓝科技渐变。",
    "严禁在向日葵金（#F6CE6A）按钮上叠加低对比白字，必须配深墨色（#252720）。",
    "严禁用发散模糊的霓虹光晕替代 3px 干脆硬底按压阴影。",
    "严禁在简洁定价矩阵上堆叠闪烁促销标签。"
  ],
  scraped: youformScrapedData
};
