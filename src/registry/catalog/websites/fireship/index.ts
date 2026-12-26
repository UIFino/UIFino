import type { CatalogBrandSpec } from "@/core/design-md";
import { fireshipScrapedData } from "./scraped";

export const fireshipSpec: CatalogBrandSpec = {
  id: "fireship",
  slug: "fireship.io",
  siteUrl: "https://fireship.io",
  name: "Fireship",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/fireship/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 301" fill="#FF6B2B"><path d="M115.44.64c-.53-.45-1.74-.43-2.75-.64-.53.78-1.21 1.4-1.38 2.08-.4 1.72-.69 3.47-.85 5.23-3.9 39.25-18.51 75.68-46.94 109.02-15.77 18.49-31.47 37.39-43.07 57.48-28.8 49.84-3.17 100.74 59.65 122.99 2.07.73 4.39 1.06 9.57 2.27-21.31-19.27-32.28-38.85-28.58-62.02 3.52-22.1 14.7-41.82 31.64-59.8 1.25 2.5 1.32 4.68 1.24 6.86-.83 19.72 5.7 37.12 25.86 50.86 9.32 6.35 17.69 13.54 26.12 20.61 8.56 7.2 11.04 15.85 8.61 25.28-1.17 4.58-2.88 9.09-4.73 14.74 14.35-1.42 27.62-3.4 36.53-11.33 8.52-7.57 14.82-16.55 23.91-27.01.64 8.85 1.88 15.74 1.4 22.56-.51 7.09-2.7 14.12-4.16 21.18 43.61-6.57 82.08-49.36 83.77-93.13 1.24-31.94-25.94-78.72-48.76-83.26 1.28 3 2.47 5.84 3.75 8.64 7.92 17.44 10.24 35.12 5.23 53.37-5.01 18.15-30.43 38.52-52.85 41.09.76-1.82 1.08-3.52 2.12-4.91 24.15-32.54 24.45-66.6 10.72-101.36C193.12 74.99 157.88 36.14 115.44.64Z"/></svg>',
  platformLabel: "Web · Fast-Paced Dev Courses",
  category: "Education",
  tags: ["education", "dark", "neobrutalism", "developer", "amber", "playful"],
  shortTagsZh: ["编程微课", "暗黑新粗", "琥珀明黄", "多巴胺色"],
  shortTagsEn: ["Dev Courses", "Dark Brutal", "Amber Gold", "Pop Tiles"],
  goodForZh: ["编程训练营", "技术专栏站", "极客社区网", "开发者课程"],
  goodForEn: ["Coding Courses", "Tech Newsletters", "Dev Communities", "Video Tutorials"],
  notForZh: ["金融合规台", "奢华时装店", "极简学术库"],
  notForEn: ["Banking Compliance", "Luxury Fashion", "Academic Archives"],
  summaryZh:
    "开发者新粗野主义教育站标杆：#0F0D0E 曜石暗底搭配 #F9F4DA 温暖奶油字色，以 72px 宽体大写标题、5px 0px 硬阴影琥珀黄（#FCBA28）按钮以及粉/绿/青/紫高饱和平涂课程方块，把枯燥编程学出街头游戏机质感。",
  summaryEn:
    "Playful dark neo-brutalist developer education hub pairing an obsidian #0F0D0E canvas and warm #F9F4DA cream ink with 72px uppercase display copy, hard-shadow #FCBA28 amber pill CTAs, and flat pop-color course tiles.",
  openFontAlt: "Space Grotesk + Outfit + JetBrains Mono",
  fonts: {
    display: "CubanoRegular",
    body: "Outfit",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 16, 24, 32, 48, 64, 96],
  archetype: "playful-dark-neobrutalist-dev-school",
  ctaLabel: "You had me at JavaScript",
  light: {
    canvas: "#F9F4DA",
    surface: "#FFFDF2",
    elevated: "#F2EBC9",
    border: "#231F20",
    ink: "#231F20",
    muted: "#5C544B",
    accent: "#FCBA28",
    accentFg: "#231F20"
  },
  dark: {
    canvas: "#0F0D0E",
    surface: "#231F20",
    elevated: "#302A2B",
    border: "#4A4344",
    ink: "#F9F4DA",
    muted: "#B8B09C",
    accent: "#FCBA28",
    accentFg: "#231F20"
  },
  rules: [
    "Anchor the dark stage on warm obsidian (#0F0D0E) and charcoal (#231F20) with warm cream (#F9F4DA) typography instead of sterile blue-white.",
    "Use hard-edged 0px-blur offset shadows (5px 5px 0 #231F20) and 1–2px ink outlines across primary #FCBA28 amber pill CTAs and course tiles.",
    "Color-code courses and 100-second micro-lessons with flat, un-gradiented arcade accents: amber (#FCBA28), green (#0BA95B), pink (#F38BA3), cyan (#12B5E5).",
    "Keep section headings bold, uppercase, and tight (72px / 60px, Space Grotesk fallback) paired with relaxed 24px Outfit body copy."
  ],
  rulesZh: [
    "以温暖曜石黑（#0F0D0E）与炭黑（#231F20）铺底，文字采用奶油白（#F9F4DA）而非刺眼冷白，形成鲜明复古街机氛围。",
    "主按钮（#FCBA28 琥珀黄）与课程卡严格使用无模糊硬偏移投影（5px 5px 0 #231F20）与实线描边，塑造新粗野手感。",
    "用纯平高饱和多巴胺色块（琥珀黄、翡翠绿 #0BA95B、糖果粉 #F38BA3、电光青 #12B5E5）区分课程矩阵与百秒微课图标。",
    "章节标题保持全大写紧排（72px / 60px，Space Grotesk 平替），正文采用圆润易读的 24px Outfit 形成张力。"
  ],
  antiAiRulesEn: [
    "NEVER swap Fireship's hard offset neo-brutalist shadows for soft blurred SaaS drop shadows.",
    "NEVER put white text on #FCBA28 amber pills; always use dark #231F20 ink for maximum comic-poster contrast.",
    "NEVER replace flat arcade pink/green/cyan course headers with muddy neon purple-to-blue gradients.",
    "NEVER bleach the warm #F9F4DA cream foreground into generic cold #E5E7EB gray."
  ],
  antiAiRulesZh: [
    "严禁把 0 模糊硬偏移投影替换成虚浮的弥散灰阴影。",
    "严禁在 #FCBA28 琥珀黄主按钮上放白字，必须配纯炭黑 #231F20 文字。",
    "严禁将纯平复古色块改成千篇一律的 AI 蓝紫渐变背景。",
    "严禁把暖奶油色（#F9F4DA）文字退化成冰冷死板的普通浅灰。"
  ],
  scraped: fireshipScrapedData
};
