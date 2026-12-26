import type { CatalogBrandSpec } from "@/core/design-md";
import { bytebytegoScrapedData } from "./scraped";

export const bytebytegoSpec: CatalogBrandSpec = {
  id: "bytebytego",
  slug: "bytebytego.com",
  siteUrl: "https://bytebytego.com",
  name: "ByteByteGo",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bytebytego/cover.webp",
  logoUrl: "/catalog/bytebytego/logo.svg",
  platformLabel: "Web · Visual Tech Guides",
  category: "Media",
  tags: ["media", "system-design", "engineering", "visual-guides", "emerald"],
  shortTagsZh: ["桌面网站", "媒体出版", "翠绿知识风", "图解工程流"],
  shortTagsEn: ["Website", "Media", "Emerald Guides", "System Design"],
  goodForZh: ["技术专栏站", "图解知识库", "面试备考页", "课程目录站"],
  goodForEn: ["Tech Newsletters", "Visual Guides", "Prep Portals", "Course Hubs"],
  notForZh: ["暗黑赛博站", "奢侈品画册", "极简纯文字"],
  notForEn: ["Cyber Themes", "Luxury Print", "Text-Only Blogs"],
  summaryZh:
    "千万级工程师订阅的系统设计图解媒体 ByteByteGo 官网：明亮翠绿（#149F76）品牌首屏搭配清爽纯白（#FFFFFF）/ 浅灰（#F4F4F4）内容板块，以高密度可视化架构图卡片与黑底胶囊按钮形成鲜明识别度。",
  summaryEn:
    "Engineering publication ByteByteGo pairs an energetic #149F76 emerald hero band with bright #FFFFFF and #F4F4F4 curriculum sections, crisp visual architecture diagrams, and stark black pill action buttons.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "-apple-system",
    body: "-apple-system",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "emerald-visual-engineering-media",
  ctaLabel: "Explore Guides",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F4",
    elevated: "#FFFFFF",
    border: "#D4D4D4",
    ink: "#000000",
    muted: "#595959",
    accent: "#0D7A5B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1E1E1E",
    elevated: "#2A2A2A",
    border: "#404040",
    ink: "#FFFFFF",
    muted: "#B3B3B3",
    accent: "#35DDAC",
    accentFg: "#0A1A14"
  },
  rules: [
    "Anchor top navigation and hero urgency inside an energetic emerald band (#149F76) contrasting crisp white headlines with dark #000000 pill CTAs.",
    "Present technical diagrams and visual guide cards inside clean bordered white tiles so dense architecture art stays uncluttered.",
    "Alternate #FFFFFF editorial sections with soft #F4F4F4 showcase bands to pace long curriculum pages clearly.",
    "Close pages with a calm #404040 dark directory footer grouping newsletters, guides, and partner links."
  ],
  rulesZh: [
    "首屏与顶栏采用高识别度品牌翠绿（#149F76），搭配纯白粗体标题与纯黑胶囊按钮制造鲜明焦点。",
    "高密度系统架构图解统一装入清爽描边白卡，避免复杂信息互相挤压干扰。",
    "长页课程与专栏模块采用纯白（#FFFFFF）与浅灰（#F4F4F4）节奏交替，层次分明。",
    "底部以沉稳深灰（#404040）多列页脚收束，整齐收录指南、通讯与商务合作入口。"
  ],
  antiAiRulesEn: [
    "NEVER drown clean white visual guide cards in dark glowing neon gradients.",
    "NEVER swap approachable system-design diagram thumbnails for generic abstract stock art.",
    "NEVER place pale grey text over #149F76 emerald headers where pure white guarantees legibility.",
    "NEVER clutter curriculum indexes with flashy flashing popups."
  ],
  antiAiRulesZh: [
    "严禁在明亮图解卡片区铺满暗色发光霓虹渐变。",
    "严禁用抽象无意义图库背景替代清晰的系统设计架构图解。",
    "严禁在翠绿（#149F76）顶栏底上使用发灰低对比文字。",
    "严禁在知识指南索引页塞入闪烁营销弹窗。"
  ],
  scraped: bytebytegoScrapedData
};
