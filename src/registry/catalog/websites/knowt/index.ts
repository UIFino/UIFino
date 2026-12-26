import type { CatalogBrandSpec } from "@/core/design-md";
import { knowtScrapedData } from "./scraped";

export const knowtSpec: CatalogBrandSpec = {
  id: "knowt",
  slug: "knowt.com",
  siteUrl: "https://knowt.com",
  name: "Knowt",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/knowt/cover.webp",
  logoUrl: "/catalog/knowt/logo.png",
  platformLabel: "Web · AI Flashcards & Study Tools",
  category: "Education",
  tags: ["education", "study", "flashcards", "ai-tools", "pine", "light"],
  shortTagsZh: ["AI闪卡学习", "深松绿主色", "校园短视频", "圆润亲和风"],
  shortTagsEn: ["AI Study App", "Deep Pine", "Campus Reels", "Friendly UI"],
  goodForZh: ["刷题学习网", "闪卡复习站", "高校工具页", "AI助教平台"],
  goodForEn: ["Flashcard Apps", "Exam Prep", "Campus Tools", "AI Tutors"],
  notForZh: ["机构金融台", "冷峻云平台", "暗黑影院页"],
  notForEn: ["Bank Consoles", "Cold Infra", "Dark Cinema"],
  summaryZh:
    "新一代 AI 闪卡与备考平台典范：轻快 #FFFFFF / #F7F8FA 亮色基底搭配友好几何粗标与深松绿（#15504A）高对比备考色块，点缀矢车菊蓝（#4F79E5）与校园竖版体验短视频，兼具亲和学生气质与清晰功能分层。",
  summaryEn:
    "Friendly AI flashcard and exam-prep platform balancing airy #FFFFFF / #F7F8FA surfaces with rich deep-pine (#15504A) showcase blocks, crisp cornflower-blue (#4F79E5) accents, bold geometric display type, and authentic campus story reels.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "bwModellica",
    body: "bwModellica",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["12px", "16px", "20px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "deep-pine-friendly-ai-study-hub",
  ctaLabel: "Try for free",
  light: {
    canvas: "#F7F8FA",
    surface: "#FFFFFF",
    elevated: "#E7EBF2",
    border: "#D8DCE3",
    ink: "#0D0D0D",
    muted: "#555A64",
    accent: "#15504A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D1112",
    surface: "#151C1D",
    elevated: "#1E2829",
    border: "#314042",
    ink: "#F7F8FA",
    muted: "#A5B2B4",
    accent: "#6BD1C3",
    accentFg: "#0D1112"
  },
  rules: [
    "Keep study dashboards and pricing tiers crisp on #F7F8FA and #FFFFFF light planes trimmed with 1px #E7E7E7 hairlines.",
    "Anchor flagship exam-prep sections in rich deep pine (#15504A) paired with pure white ink (9.2:1 AAA) to break up white scrolls.",
    "Use friendly bold geometric sans headings (Plus Jakarta Sans fallback for bwModellica) paired with compact 14px Inter body copy.",
    "Balance playful mascot warmth with restrained 12–20px radii and real mobile UI mockups."
  ],
  rulesZh: [
    "主体学习卡片与定价方案保持在 #F7F8FA 与 #FFFFFF 轻快浅底，配以 1px #E7E7E7 细边框维持清爽阅读。",
    "在重点备考板块切入深松绿（#15504A）配纯白字（9.2:1 AAA），节奏明快而富学术信任感。",
    "采用亲和粗体几何无衬线标题（Plus Jakarta Sans 平替 bwModellica）搭配利落 14px Inter 说明文字。",
    "在活泼吉祥物亲和感与真实移动端学习界面截图之间保持 12–20px 克制圆角平衡。"
  ],
  antiAiRulesEn: [
    "NEVER swap grounded #15504A deep pine for harsh electric neon green or purple SaaS gradients.",
    "NEVER overload friendly student layouts with dense enterprise tables on the homepage.",
    "NEVER place dark text directly on #15504A pine cards without high-contrast light ink.",
    "NEVER omit authentic student proof videos in favor of generic stock illustrations."
  ],
  antiAiRulesZh: [
    "严禁用刺眼荧光绿或泛滥紫青渐变替换稳重的深松绿（#15504A）。",
    "严禁在面向学生的轻量首页堆砌冗长复杂的 B2B 报表。",
    "严禁在 #15504A 深松绿底面上使用低对比深色文字。",
    "严禁用千篇一律的通用插画取代真实的校园学习反馈。"
  ],
  scraped: knowtScrapedData
};
