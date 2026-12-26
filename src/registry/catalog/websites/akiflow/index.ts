import type { CatalogBrandSpec } from "@/core/design-md";
import { akiflowScrapedData } from "./scraped";

export const akiflowSpec: CatalogBrandSpec = {
  id: "akiflow",
  slug: "akiflow.com",
  siteUrl: "https://akiflow.com",
  name: "Akiflow",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/akiflow/cover.webp",
  logoUrl: "/catalog/akiflow/logo.svg",
  platformLabel: "Web · Time-Blocking Planner",
  category: "Productivity",
  tags: ["productivity", "calendar", "time-blocking", "ai-planner", "purple"],
  shortTagsZh: ["桌面网站", "效率办公", "浅灰紫韵风", "时间块日程"],
  shortTagsEn: ["Website", "Productivity", "Slate Purple", "Time Blocking"],
  goodForZh: ["日程规划站", "AI效率应用", "时间管理页", "定价对比页"],
  goodForEn: ["Planner Apps", "AI Workspaces", "Calendar SaaS", "Pricing Pages"],
  notForZh: ["重工业门户", "极暗霓虹站", "古典杂志风"],
  notForEn: ["Heavy Indus", "Neon Cyber", "Vintage Print"],
  summaryZh:
    "AI 时间块日程应用 Akiflow 官网：清透冰灰画布（#F8FAFC）占比超七成，搭配纯白模块卡面（#FFFFFF）、细锐冰蓝描边（#DFE7F0）与醒目电光紫品牌色（#7200CC / #6B00BF），呈现轻快利落的执行节奏。",
  summaryEn:
    "AI time-blocking planner Akiflow layers crisp #FFFFFF surfaces across a 70.2% cool #F8FAFC canvas, framed by #DFE7F0 hairline borders and focused #7200CC / #6B00BF electric-purple actions.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "slate-purple-time-blocker",
  ctaLabel: "Try for free",
  light: {
    canvas: "#F8FAFC",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#DFE7F0",
    ink: "#212833",
    muted: "#5E687B",
    accent: "#6B00BF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#12151C",
    surface: "#1B202B",
    elevated: "#252C3B",
    border: "#343D50",
    ink: "#F8FAFC",
    muted: "#A6B0C3",
    accent: "#B875FF",
    accentFg: "#12151C"
  },
  rules: [
    "Keep over 70% cool #F8FAFC canvas paired with pure #FFFFFF elevated cards and crisp #DFE7F0 hairline borders.",
    "Deploy electric purple (#6B00BF / #7200CC) sparingly for eyebrow labels, primary CTAs, and active calendar accents.",
    "Use tight -0.03em tracking on Inter Semibold display headings to mirror the brisk, keyboard-first planner identity.",
    "Contrast crisp UI workspace previews against one deep-toned methodology card before returning to airy reviews and a 4-column footer."
  ],
  rulesZh: [
    "保持超七成冰灰画布（#F8FAFC）衬托纯白浮卡（#FFFFFF）与 #DFE7F0 锐利细描边。",
    "电光紫（#6B00BF / #7200CC）严格限定于导语眉标、主行动按钮与高亮日程块。",
    "Inter 半粗大标题采用 -0.03em 紧凑字距，塑造利落的键盘优先效率感。",
    "用单张深色方法论卡片与浅粉米蓝卡片形成节奏对比，最后回归清爽口碑与四列页脚。"
  ],
  antiAiRulesEn: [
    "NEVER soak the entire white-and-slate interface in heavy purple gradients.",
    "NEVER soften Inter display headlines with loose tracking or bubbly rounded fonts.",
    "NEVER place low-contrast muted lavender text directly on #F8FAFC backgrounds.",
    "NEVER overload pricing comparison matrices with glowing borders or loud badges."
  ],
  antiAiRulesZh: [
    "严禁在清爽冰灰页面大面积铺满厚重紫色渐变。",
    "严禁给 Inter 展示标题使用松散字距或幼稚圆体。",
    "严禁在 #F8FAFC 浅底上使用低对比度淡紫文字。",
    "严禁给定价对比表格堆砌发光边框与浮夸促销徽章。"
  ],
  scraped: akiflowScrapedData
};
