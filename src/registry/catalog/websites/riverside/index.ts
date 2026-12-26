import type { CatalogBrandSpec } from "@/core/design-md";
import { riversideScrapedData } from "./scraped";

export const riversideSpec: CatalogBrandSpec = {
  id: "riverside",
  slug: "riverside.fm",
  siteUrl: "https://riverside.fm",
  name: "Riverside",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/riverside/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="#9671FF" d="M7 10.242a3.242 3.242 0 1 0 0-6.484 3.242 3.242 0 0 0 0 6.484Z"/><path fill="#9671FF" d="M7 1.566A5.437 5.437 0 0 1 12.434 7 5.447 5.447 0 0 1 7 12.434 5.447 5.447 0 0 1 1.566 7 5.447 5.447 0 0 1 7 1.566ZM7 0C3.132 0 0 3.132 0 7s3.132 7 7 7 7-3.132 7-7-3.132-7-7-7Z"/></svg>',
  platformLabel: "Web · Video Studio",
  category: "Design",
  tags: ["light", "studio", "violet", "video", "editorial"],
  shortTagsZh: ["桌面网站", "设计创意", "黑白紫调", "播客录制"],
  shortTagsEn: ["Website", "Video Studio", "Violet", "Dual Rhythm"],
  goodForZh: ["音视频工具", "播客录制站", "剪辑工作台", "定价对比页"],
  goodForEn: ["Video Studios", "Podcast Apps", "Editing Suite", "Pricing Page"],
  notForZh: ["传统报纸", "银行账单", "低龄卡通"],
  notForEn: ["Print Blogs", "Bank Ledgers", "Kids Sites"],
  summaryZh:
    "以深炭黑录制舞台（#111111）与明净白灰（#FFFFFF / #F6F6F6）章节强对比推进叙事，搭配 Sharp Grotesk 锐利标题、实拍播客画面与标志性录音紫（#6B42E0 / #9671FF）操作色。",
  summaryEn:
    "High-contrast alternation between #111111 studio stages and crisp #FFFFFF / #F6F6F6 white bands, anchored by Sharp Grotesk headings, real podcast studio footage, and signature violet (#6B42E0 / #9671FF) accents.",
  openFontAlt: "Space Grotesk + Instrument Sans",
  fonts: {
    display: "Sharp Grotesk",
    body: "Instrument Sans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "10px", "12px", "16px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#F2EEFF",
    border: "#E5E7EB",
    ink: "#151C22",
    muted: "#555555",
    accent: "#6B42E0",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111111",
    surface: "#1D1D1D",
    elevated: "#28282A",
    border: "#383838",
    ink: "#FFFFFF",
    muted: "#A6A8AD",
    accent: "#A588FF",
    accentFg: "#160D33"
  },
  rules: [
    "Alternate stark studio charcoal (#111111) media chapters with clean white (#FFFFFF) and cool light grey (#F6F6F6) explanation bands.",
    "Pair angular Space Grotesk display headlines (50–60px) with calm, readable Instrument Sans body copy.",
    "Reserve studio violet (#6B42E0 in light mode, #A588FF in dark mode) strictly for primary record buttons, active tabs, and the concentric logo dot.",
    "Showcase authentic host video frames and multi-track editing timelines rather than abstract vector waves."
  ],
  rulesZh: [
    "交替铺设深炭黑（#111111）录制演示章与纯白/浅灰（#FFFFFF / #F6F6F6）说明板块，营造专业棚拍张力。",
    "大标题采用棱角利落的 Space Grotesk（开源平替 Sharp Grotesk），正文搭配清澈易读的 Instrument Sans。",
    "录音紫（浅色 #6B42E0 / 深色 #A588FF）严格用于主行动按钮、激活标签与同心圆标志。",
    "直接展现真实多机位视频录制窗与多轨剪辑时间线，杜绝空洞声波插画。"
  ],
  antiAiRulesEn: [
    "NEVER drown #111111 studio stages in blurry cyan-magenta rainbow glow.",
    "NEVER swap authentic creator studio photography for stock cartoon microphones.",
    "NEVER place low-contrast muted violet body text directly on white surfaces.",
    "NEVER hide pricing comparison rows behind collapsible multi-step popups."
  ],
  antiAiRulesZh: [
    "严禁在深炭黑演播室背景上叠满模糊青紫彩虹光晕。",
    "严禁用卡通麦克风剪贴画替换真实创作者录制画面。",
    "严禁在纯白背景上使用对比度不足的淡紫色正文。",
    "严禁把定价对比行隐藏进繁琐多层弹窗中。"
  ],
  scraped: riversideScrapedData
};
