import type { CatalogBrandSpec } from "@/core/design-md";
import { odinProjectScrapedData } from "./scraped";

export const odinProjectSpec: CatalogBrandSpec = {
  id: "odin-project",
  slug: "theodinproject.com",
  siteUrl: "https://www.theodinproject.com",
  name: "The Odin Project",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/odin-project/cover.webp",
  logoUrl: "/catalog/odin-project/logo.svg",
  platformLabel: "Web · Open-Source Coding Curriculum",
  category: "Education",
  tags: ["education", "open-source", "curriculum", "teal", "warm-gold", "clean"],
  shortTagsZh: ["开源编程课", "青绿主色系", "等距插画头", "徽章课程网"],
  shortTagsEn: ["Coding Path", "Teal Accent", "Iso Hero", "Course Grid"],
  goodForZh: ["编程教育站", "开源学习网", "文档课程页", "社区教程站"],
  goodForEn: ["Code Schools", "OSS Learning", "Course Hubs", "Study Guides"],
  notForZh: ["暗黑朋克风", "奢侈品画册", "高频交易台"],
  notForEn: ["Dark Punk", "Luxury Look", "Trading Desk"],
  summaryZh:
    "全球知名免费开源全栈编程教育平台 The Odin Project：以柔和纸灰（#F9FAFB）与纯白卡片构建清爽学习空间，沉稳深青（#00786F）按钮呼应暖金棕（#A9792B）品牌标题与全幅等距建筑插画，平易近人且秩序感十足。",
  summaryEn:
    "Open-source full-stack learning platform The Odin Project pairs an airy alabaster (#F9FAFB) canvas and crisp white cards with calm teal (#00786F) primary actions, warm ochre-gold (#A9792B) headline accents, and custom isometric art.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-academic-opensource-curriculum",
  ctaLabel: "View Full Curriculum",
  light: {
    canvas: "#F9FAFB",
    surface: "#FFFFFF",
    elevated: "#F3F4F6",
    border: "#D1D5DC",
    ink: "#1E2939",
    muted: "#4A5565",
    accent: "#00786F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111827",
    surface: "#1F2937",
    elevated: "#273244",
    border: "#374151",
    ink: "#F9FAFB",
    muted: "#D1D5DC",
    accent: "#2DD4BF",
    accentFg: "#0D1A18"
  },
  rules: [
    "Anchor learning layouts on calm alabaster (#F9FAFB) and crisp white (#FFFFFF) cards separated by 1px #D1D5DC hairlines.",
    "Reserve deep teal (#00786F) strictly for primary actions and progress cues, paired with warm gold-ochre (#A9792B) headline emphasis.",
    "Frame curriculum tracks inside symmetrical 3x3 circular-badge cards using 6px–8px border radii and subtle 1px elevation.",
    "Set oversized hero titles tight in Inter 500 (-0.05em tracking) with approachable 20px body copy at 1.4x line height."
  ],
  rulesZh: [
    "以宁静浅灰白（#F9FAFB）与纯白卡片（#FFFFFF）构建低干扰学习界面，依赖 1px #D1D5DC 细线分层。",
    "深青绿（#00786F）仅用于核心行动按钮与学习进度反馈，辅以暖金棕（#A9792B）提亮首屏主标题重点词。",
    "课程模块采用对称三列圆形徽章卡片矩阵，保持 6px–8px 柔和圆角与克制轻阴影。",
    "大号首屏标题采用紧字距 Inter 500（-0.05em），搭配亲和易读的 20px 正文说明。"
  ],
  antiAiRulesEn: [
    "NEVER drown a calm open-source curriculum page in neon cyberpunk gradients or glowing cards.",
    "NEVER inflate subtle 6px Tailwind buttons into oversized pill banners or heavy drop shadows.",
    "NEVER mix bright white text onto light #2DD4BF dark-mode teal buttons; always use deep #0D1A18 ink.",
    "NEVER clutter the 3x3 course grid with dense marketing countdowns or floating popups."
  ],
  antiAiRulesZh: [
    "严禁给温和的开源课程站堆砌霓虹赛博渐变或发光卡片。",
    "严禁将克制的 6px 矩形按钮放大成浮夸大胶囊或重投影块。",
    "严禁在暗模式亮青 #2DD4BF 按钮上放白字，必须配深色 #0D1A18 文字。",
    "严禁在三列课程网格里塞入营销倒计时或悬浮干扰弹窗。"
  ],
  scraped: odinProjectScrapedData
};
