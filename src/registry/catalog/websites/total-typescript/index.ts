import type { CatalogBrandSpec } from "@/core/design-md";
import { totalTypescriptScrapedData } from "./scraped";

export const totalTypescriptSpec: CatalogBrandSpec = {
  id: "total-typescript",
  slug: "totaltypescript.com",
  siteUrl: "https://www.totaltypescript.com",
  name: "Total TypeScript",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/total-typescript/cover.webp",
  logoUrl: "/catalog/total-typescript/logo.png",
  platformLabel: "Web · TypeScript Mastery Workshops",
  category: "Education",
  tags: ["education", "dark", "typescript", "editorial", "cyan", "developer"],
  shortTagsZh: ["类型进阶", "暗海冰青", "长文叙事", "等宽徽标"],
  shortTagsEn: ["TS Mastery", "Ice Cyan", "Longform", "Mono Badges"],
  goodForZh: ["编程进阶课", "专家独立站", "开源教程网", "开发者书籍"],
  goodForEn: ["Pro Dev Courses", "Expert Academies", "Type Guides", "Tech Books"],
  notForZh: ["生鲜零售站", "儿童益智网", "大众资讯门"],
  notForEn: ["Grocery Retail", "Kids Apps", "Mass News Portals"],
  summaryZh:
    "个人技术大师课独立站标杆：以 #0F1624 深海夜蓝与冰蓝银灰正文（#C1D1E6）铺陈极佳长文阅读体验，穿插 #88F7F1 荧光冰青强调小标与高对比度深墨按钮，并以红蜡 TS 火漆印章页脚收束品牌记忆点。",
  summaryEn:
    "Independent masterclass flagship anchored on #0F1624 midnight navy and calm #C1D1E6 silver prose, illuminated by razor-sharp #88F7F1 electric-cyan subheads/buttons and a signature crimson TS wax-seal footer.",
  openFontAlt: "Space Grotesk + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "magnatHead",
    body: "larsseit",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "12px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "midnight-cyan-typescript-masterclass",
  ctaLabel: "Buy Total TypeScript",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F7FA",
    elevated: "#E3EFF5",
    border: "#CBD5E1",
    ink: "#0F1624",
    muted: "#475569",
    accent: "#0D7D78",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F1624",
    surface: "#141B2A",
    elevated: "#1C263B",
    border: "#28354E",
    ink: "#E2E8F0",
    muted: "#94A3B8",
    accent: "#88F7F1",
    accentFg: "#0F1624"
  },
  rules: [
    "Maintain a rich dark-slate reading environment (#0F1624 canvas, #141B2A cards, #C1D1E6 cool silver ink) rather than harsh #000000 black.",
    "Pair luminous #88F7F1 electric-cyan buttons strictly with dark #0F1624 text so every action clears WCAG AAA legibility.",
    "Constrain manifesto prose to a focused 1024px container with generous 20px / 1.8 line-height rhythm for technical credibility.",
    "Contrast crisp Space Grotesk display headings with JetBrains Mono shortcuts (⌘K) and subtle 1px #1F2B41 hairline dividers."
  ],
  rulesZh: [
    "全站以温润深海蓝灰（#0F1624 / #141B2A）搭配冰蓝银灰正文（#C1D1E6），避免刺眼纯黑纯白硬对比。",
    "高亮度荧光冰青（#88F7F1）主按钮必须配深海蓝 #0F1624 深色文字，轻松达到 WCAG AAA 级清晰度。",
    "长文叙事严守 1024px 舒适栏宽与 20px / 1.8 宽舒行高，强化资深作者精讲质感。",
    "标题选用锋利 Space Grotesk，配合等宽快捷键徽章（⌘K）与 1px #1F2B41 细线维持工程精密感。"
  ],
  antiAiRulesEn: [
    "NEVER place white text over #88F7F1 bright cyan buttons; always use deep #0F1624 dark ink.",
    "NEVER replace the refined #0F1624 navy manifesto with loud rainbow purple-pink AI gradients.",
    "NEVER squeeze longform technical copy into narrow 4-column marketing blurb boxes.",
    "NEVER drop the bespoke editorial artwork and crimson TS wax-seal anchor in favor of generic clipart."
  ],
  antiAiRulesZh: [
    "严禁在 #88F7F1 冰青亮色按钮上使用白字，必须配深蓝 #0F1624 墨色字。",
    "严禁把沉稳深海夜蓝长文氛围改造成廉价霓虹蓝紫渐变。",
    "严禁把深度技术导语压扁成局促的 4 列营销短句格。",
    "严禁舍弃极具辨识度的定制插画与红蜡火漆印页脚锚点。"
  ],
  scraped: totalTypescriptScrapedData
};
