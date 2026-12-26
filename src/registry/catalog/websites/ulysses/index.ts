import type { CatalogBrandSpec } from "@/core/design-md";
import { ulyssesScrapedData } from "./scraped";

export const ulyssesSpec: CatalogBrandSpec = {
  id: "ulysses",
  slug: "ulysses.app",
  siteUrl: "https://ulysses.app",
  name: "Ulysses",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/ulysses/cover.webp",
  logoUrl: "/catalog/ulysses/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["dark", "warm-charcoal", "amber-gold", "writing", "publishing"],
  shortTagsZh: ["桌面网站", "效率办公", "暖炭灰底", "琥珀金色"],
  shortTagsEn: ["Website", "Productivity", "Warm Charcoal", "Amber Gold"],
  goodForZh: ["长文写作", "出版工具", "原生软件", "创作者页"],
  goodForEn: ["Longform App", "Book Export", "Native Tool", "Creator Site"],
  notForZh: ["粉彩社交", "高频交易", "赛博霓虹"],
  notForEn: ["Pastel Social", "Trading Desk", "Cyber Neon"],
  summaryZh:
    "以温润暖炭灰（#3E3D3C / #373635 / #262626，占 60%）交替纯白纸面（#FFFFFF / #F7F7F5），点缀经典琥珀金（#FFCC00）蝴蝶标志与行动按钮，呈现沉稳典雅的苹果生态长文写作与出版工具官网。",
  summaryEn:
    "Warm editorial charcoal bands (#3E3D3C / #373635 / #262626, 60%) alternating with crisp white manuscript spreads, illuminated by signature amber gold (#FFCC00) butterfly accents.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "interstate",
    body: "interstate",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try Ulysses",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F5",
    elevated: "#EFEFED",
    border: "#E2DCDA",
    ink: "#27272B",
    muted: "#5E5A58",
    accent: "#8A6200",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#262626",
    surface: "#373635",
    elevated: "#3E3D3C",
    border: "#575452",
    ink: "#FFFFFF",
    muted: "#C4BEBD",
    accent: "#FFCC00",
    accentFg: "#262626"
  },
  rules: [
    "Favor warm espresso-tinted charcoal (#373635 / #3E3D3C / #262626) rather than cold blue-black greys.",
    "Pair amber gold (#FFCC00) strictly with dark charcoal (#262626) text for high legibility and literary elegance.",
    "Alternate dark storytelling bands with pure white (#FFFFFF) manuscript UI previews to keep scrolling calm.",
    "Use restrained 6px–8px corners matching focused desktop writing software."
  ],
  rulesZh: [
    "深色板块选用温润暖炭灰（#373635 / #3E3D3C / #262626），避免冷冰冰的蓝黑科技灰。",
    "琥珀金（#FFCC00）必须搭配深炭黑（#262626）文字，兼顾复古出版感与高对比可读。",
    "深炭灰叙事带与纯白（#FFFFFF）文稿预览交替出现，带来舒缓的长页阅读节奏。",
    "坚持克制的 6px–8px 几何圆角，契合专注桌面写作工具气质。"
  ],
  antiAiRulesEn: [
    "NEVER drown Ulysses's warm literary charcoal in flashy purple or cyan AI gradients.",
    "NEVER place white text over bright amber gold (#FFCC00); use #262626 dark ink on gold fills.",
    "NEVER add glowing outer borders around manuscript frames.",
    "NEVER swap authentic book-export covers and editor previews for generic vector art."
  ],
  antiAiRulesZh: [
    "严禁在暖炭灰文学气质底色上铺设浮夸紫青 AI 渐变。",
    "严禁在亮琥珀金（#FFCC00）按钮上强写白字，须搭配 #262626 深炭字。",
    "严禁为文稿窗口添加廉价霓虹发光外描边。",
    "严禁用泛化矢量插画替代真实的图书封面排版与编辑器预览。"
  ],
  scraped: ulyssesScrapedData
};
