import type { CatalogBrandSpec } from "@/core/design-md";
import { granolaScrapedData } from "./scraped";

export const granolaSpec: CatalogBrandSpec = {
  id: "granola",
  slug: "granola.ai",
  siteUrl: "https://www.granola.ai",
  name: "Granola",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/granola/cover.webp",
  logoUrl: "/catalog/granola/logo.png",
  platformLabel: "Web · AI Meeting Notepad",
  category: "Productivity",
  tags: ["productivity", "editorial-serif", "olive-lime", "warm-paper", "ai-notes"],
  shortTagsZh: ["桌面网站", "效率办公", "暖纸衬线风", "橄榄黄绿"],
  shortTagsEn: ["Website", "Productivity", "Warm Serif", "Olive Lime"],
  goodForZh: ["会议纪要", "AI笔记本", "个人效率", "桌面应用"],
  goodForEn: ["Meeting Notes", "AI Notepads", "Personal Tools", "Desktop Apps"],
  notForZh: ["金融终端", "暗黑赛博", "高密表格"],
  notForEn: ["Trading Desks", "Cyber Dark", "Dense Grids"],
  summaryZh:
    "以温润纸白（#FFFFFF / #F7F7F2）承载紧字距 86px 优雅人文衬线大标题（Newsreader 平替），中段切入鲜明橄榄黄绿（#B2C248）与深炭灰（#292929）引语带，打造极具松弛感与书卷气的 AI 会议记事本美学。",
  summaryEn:
    "Warm paper (#FFFFFF / #F7F7F2) paired with tight 86px editorial serif headlines (Newsreader alt), full-bleed #B2C248 olive-lime chapters, and #292929 charcoal contrast bands for a calm AI meeting notepad.",
  openFontAlt: "Newsreader + DM Sans + JetBrains Mono",
  fonts: {
    display: "quadrant",
    body: "melange",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-paper-editorial-notes",
  ctaLabel: "Download",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F2",
    elevated: "#EFEEE6",
    border: "#D5D5D2",
    ink: "#0E0F0C",
    muted: "#585854",
    accent: "#4E6100",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1E1E1B",
    surface: "#292929",
    elevated: "#343430",
    border: "#4A4A43",
    ink: "#FCFCF8",
    muted: "#B4B4AD",
    accent: "#B2C248",
    accentFg: "#0E0F0C"
  },
  rules: [
    "Pair warm paper surfaces (#FFFFFF / #F7F7F2) with tight 400-weight editorial serif display titles (86px / 48px Newsreader alt).",
    "Use #B2C248 olive-lime boldly as full-bleed editorial feature bands paired with #0E0F0C dark ink for accessible warmth.",
    "Anchor primary navigation actions with soft full-pill buttons in deep olive moss (#4E6100 / #5B6F00) paired with crisp white labels.",
    "Keep product notepad previews grounded in natural paper cards with fine #D5D5D2 hairlines rather than glowing glassmorphism."
  ],
  rulesZh: [
    "在温润纸白画布（#FFFFFF / #F7F7F2）上搭配紧凑 400 细重人文衬线大标题（86px / 48px Newsreader 平替）。",
    "在重点章节大胆铺设 #B2C248 橄榄黄绿全幅色块，并搭配深墨黑（#0E0F0C）文字保证清晰对比度。",
    "主下载与行动按钮采用全圆角胶囊配深橄榄苔绿（#4E6100 / #5B6F00）与纯白字。",
    "笔记本演示界面保持自然纸张质感与 #D5D5D2 细线边框，避免浮夸玻璃拟态发光。"
  ],
  antiAiRulesEn: [
    "NEVER swap Granola's calm olive-and-paper palette for generic purple-blue AI gradients.",
    "NEVER render light #B2C248 lime text directly over #FFFFFF white backgrounds.",
    "NEVER replace the gentle 400-weight serif display titles with shouty heavy uppercase sans.",
    "NEVER hide the authentic notepad UI behind abstract swirling 3D robot art."
  ],
  antiAiRulesZh: [
    "严禁用泛滥的紫蓝 AI 发光渐变取代温润橄榄绿与暖米纸张配色。",
    "严禁在白底上直接使用浅橄榄黄绿（#B2C248）正文文字。",
    "严禁用厚重全大写无衬线体替换柔和优雅的 400 细重衬线主标题。",
    "严禁用抽象 3D 机器人插画掩盖真实的会议记事本界面。"
  ],
  scraped: granolaScrapedData
};
