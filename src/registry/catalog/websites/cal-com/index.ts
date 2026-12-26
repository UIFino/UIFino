import type { CatalogBrandSpec } from "@/core/design-md";
import { calComScrapedData } from "./scraped";

export const calComSpec: CatalogBrandSpec = {
  id: "cal-com",
  slug: "cal.com",
  siteUrl: "https://cal.com",
  name: "Cal.com",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cal-com/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"4.5\" width=\"18\" height=\"16.5\" rx=\"3.5\" stroke=\"currentColor\" stroke-width=\"1.9\"/><path d=\"M3 9.5H21M8 2.5V6M16 2.5V6\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"15\" r=\"2.2\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · Open Scheduling Infrastructure",
  category: "Productivity",
  tags: [
    "productivity",
    "light",
    "calendar",
    "monochrome",
    "bento"
  ],
  shortTagsZh: [
    "桌面网站",
    "效率办公",
    "黑白日程",
    "内联微件"
  ],
  shortTagsEn: [
    "Website",
    "Productivity",
    "Monochrome",
    "Scheduling"
  ],
  goodForZh: [
    "日程预约",
    "效率工具",
    "开源产品",
    "黑白极简"
  ],
  goodForEn: [
    "Scheduling Apps",
    "Booking Flows",
    "Open-Source SaaS",
    "Minimal Tools"
  ],
  notForZh: [
    "重彩海报",
    "暗黑游戏",
    "情感杂志"
  ],
  notForEn: [
    "Loud Posters",
    "Dark Gaming",
    "Lifestyle Zines"
  ],
  summaryZh: "高反差纯白工程画布（#FFFFFF / #F3F4F6）配 80px Cal Sans 700 醒目几何标题，将实体模拟表盘（UTC）、实拍小图与微交互组件直接嵌入大字行间，配合 14px 大圆角黑白双轨 OAuth 按钮打造极具识别度的开源日程美学。",
  summaryEn: "High-contrast monochrome #FFFFFF / #F3F4F6 canvas featuring 80px Cal Sans 700 headlines with inline analog UTC clocks and interactive chips embedded directly between words, anchored by oversized 14px dual OAuth CTAs.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "calSans",
    body: "calSans",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: [
    "8px",
    "12px",
    "14px",
    "18px"
  ],
  defaultRadius: "14px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    64,
    80
  ],
  archetype: "scheduling-monochrome-bento",
  ctaLabel: "Sign up with Google",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F4F6",
    elevated: "#FBFAF7",
    border: "#E5E7EB",
    ink: "#242424",
    muted: "#5F6570",
    accent: "#111111",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F0F10",
    surface: "#18181B",
    elevated: "#242428",
    border: "#303136",
    ink: "#FFFFFF",
    muted: "#9CA3AF",
    accent: "#FFFFFF",
    accentFg: "#111111"
  },
  rules: [
    "Build on stark monochrome contrast (#FFFFFF canvas, #F3F4F6 soft gray panels, #242424 charcoal ink, #E5E7EB 1px borders).",
    "Elevate 80px bold Cal Sans display typography by embedding real inline UI widgets (analog UTC clock pill, live booking tag, candid photo tile) right inside the headline baseline.",
    "Give primary authentication CTAs confident, generous proportions (64px height, 14px radius): solid #242424 Google button beside crisp 1px #E5E7EB white Microsoft button.",
    "Keep agent/developer instructions accessible directly below CTAs as compact bordered mono snippets (Read cal.com/auth.md)."
  ],
  rulesZh: [
    "坚持高反差黑白灰视觉纪律（#FFFFFF 主底、#F3F4F6 柔灰卡、#242424 深炭墨与 1px #E5E7EB 细边）。",
    "80px 粗体 Cal Sans 大标题行间直接嵌入真实微组件（UTC 实体时钟胶囊、预约状态徽标与实拍圆角插图），打破传统纯文字首屏。",
    "主注册按钮采用大气 64px 高、14px 圆角双轨布局：左深炭黑 Google 登录、右纯白细框 Microsoft 登录。",
    "按钮下方紧接极简开发者/AI Agent 接入命令条，兼顾终端用户与开发者群体。"
  ],
  antiAiRulesEn: [
    "NEVER dilute Cal.com's crisp monochrome #242424/#FFFFFF authority with pastel gradient fills.",
    "NEVER shrink the hero OAuth buttons into tiny cramped inputs; their generous 64px presence drives immediate conversion.",
    "NEVER add heavy drop shadows around the bordered #E5E7EB cards.",
    "NEVER strip away the inline UTC clock and booking micro-chips that give Cal Sans headlines tactile scheduling context."
  ],
  antiAiRulesZh: [
    "严禁用粉彩渐变破坏 Cal.com 干脆利落的 #242424 / #FFFFFF 黑白秩序。",
    "严禁把首屏 64px 大气双轨注册按钮压缩成局促小按钮。",
    "严禁给 1px #E5E7EB 细框卡片叠加厚重弥散阴影。",
    "严禁抽空大标题行间的内联实体时钟与预约状态微件，避免退化为平庸纯文字横幅。"
  ],
  scraped: calComScrapedData
};
