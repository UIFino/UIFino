import type { CatalogBrandSpec } from "@/core/design-md";
import { typewolfScrapedData } from "./scraped";

export const typewolfSpec: CatalogBrandSpec = {
  id: "typewolf",
  slug: "typewolf.com",
  siteUrl: "https://www.typewolf.com",
  name: "Typewolf",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/typewolf/cover.webp",
  logoUrl: "/catalog/typewolf/logo.svg",
  platformLabel: "Web · Typography Magazine",
  category: "Media",
  tags: ["media", "typography", "editorial", "serif", "dusty-rose"],
  shortTagsZh: ["桌面网站", "媒体出版", "藕粉纸感风", "字体编辑流"],
  shortTagsEn: ["Website", "Media", "Dusty Rose", "Type Journal"],
  goodForZh: ["出版杂志站", "字体评论页", "设计指南站", "独立刊物页"],
  goodForEn: ["Magazines", "Type Blogs", "Design Guides", "Indie Journals"],
  notForZh: ["暗黑监控台", "金融对账端", "游戏营销页"],
  notForEn: ["Ops Consoles", "Ledger Admin", "Game Promos"],
  summaryZh:
    "设计圈权威字体杂志 Typewolf 的温润复古官网：全站以低饱和藕粉纸感（#E6DDDE）与象牙白（#F8F5F5）为基调，搭配浓缩高对比衬线 Domaine Display Narrow、深可可墨色（#443235）与灰梅紫（#916A70 / #654A4E），极具印刷期刊气息。",
  summaryEn:
    "Editorial typography journal Typewolf pairs dusty-rose paper (#E6DDDE) and warm #F8F5F5 alabaster framing with espresso #443235 ink, muted plum #916A70 rules, and Domaine Display Narrow serif sophistication.",
  openFontAlt: "Cormorant Garamond + Source Serif 4 + JetBrains Mono",
  fonts: {
    display: "DomaineDisplayNarrow",
    body: "DomaineText",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: true
  },
  radiusScale: ["0px", "2px", "4px", "6px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "dusty-rose-editorial-journal",
  ctaLabel: "Read Guides",
  light: {
    canvas: "#E6DDDE",
    surface: "#F8F5F5",
    elevated: "#FFFFFF",
    border: "#BFAEB1",
    ink: "#443235",
    muted: "#654A4E",
    accent: "#654A4E",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1E1618",
    surface: "#2A2022",
    elevated: "#382A2D",
    border: "#523D41",
    ink: "#F8F5F5",
    muted: "#C8B6B9",
    accent: "#D9B4B9",
    accentFg: "#1E1618"
  },
  rules: [
    "Wrap every page in warm dusty-rose archival paper (#E6DDDE) framing crisp alabaster (#F8F5F5) reading sheets.",
    "Use high-contrast condensed editorial serif display headings (Cormorant Garamond alt) paired with classic book-text serifs.",
    "Apply restrained 0px rectangular frames and muted plum #916A70 / #654A4E hairline borders reminiscent of print specimens.",
    "Let full-bleed website-of-the-day screenshots shine inside clean centered columns with concise font-pairing captions below."
  ],
  rulesZh: [
    "全站采用低饱和藕粉档案纸底色（#E6DDDE）衬托象牙白（#F8F5F5）阅读卡面。",
    "高对比窄体编辑衬线大标题搭配舒适古典正文衬线，营造纸质期刊阅读质感。",
    "严格保留 0px 直角版式与灰梅紫（#916A70 / #654A4E）细线分隔，致敬印刷标本。",
    "居中宽幅展示每日精选网页截图，底部配以精简克制的字体搭配说明。"
  ],
  antiAiRulesEn: [
    "NEVER swap warm dusty-rose paper neutrals for sterile cold #F3F4F6 Tailwind greys.",
    "NEVER round specimen gallery cards or add blurred SaaS floating shadows.",
    "NEVER replace classic editorial serifs with generic Inter headings.",
    "NEVER inject bright neon accent buttons that break the quiet archival magazine mood."
  ],
  antiAiRulesZh: [
    "严禁用冰冷常见灰白底色替换温润有辨识度的藕粉档案纸色调。",
    "严禁给直角画廊图框加上大圆角或模糊悬浮阴影。",
    "严禁用千篇一律的无衬线体替代富有出版气质的高对比衬线字体。",
    "严禁随意插入高饱和荧光按钮破坏沉静复古的杂志氛围。"
  ],
  scraped: typewolfScrapedData
};
