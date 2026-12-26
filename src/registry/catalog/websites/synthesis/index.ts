import type { CatalogBrandSpec } from "@/core/design-md";
import { synthesisScrapedData } from "./scraped";

export const synthesisSpec: CatalogBrandSpec = {
  id: "synthesis",
  slug: "synthesis.com",
  siteUrl: "https://www.synthesis.com",
  name: "Synthesis",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/synthesis/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 237 33" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><polygon points="9.5 16.5 19 33 0 33"/><polygon points="9.5 0 19 16.5 0 16.5"/><g transform="translate(32,9)"><path d="M11.2 0c2.18 0 4.1.34 5.76 1.02 1.68.66 3.14 1.64 4.37 2.93l-2.95 3.92c-1.02-1.06-2.12-1.85-3.31-2.36C13.91 4.96 12.58 4.69 11.09 4.69c-.88 0-1.59.09-2.13.28-.55.19-.94.45-1.18.78-.24.33-.35.71-.35 1.13 0 .49.23.92.68 1.27.47.33 1.23.61 2.27.85l3.95.88c2.35.54 4.06 1.33 5.15 2.37 1.09 1.04 1.64 2.41 1.64 4.13 0 1.65-.43 3.05-1.28 4.2-.85 1.13-2.03 1.99-3.52 2.58-1.49.56-3.2.85-5.12.85-1.56 0-3.06-.16-4.48-.49-1.42-.35-2.7-.85-3.84-1.48C1.74 21.39.78 20.66 0 19.84l2.95-4.06c.59.68 1.32 1.29 2.17 1.84.88.52 1.82.93 2.84 1.24 1.04.31 2.1.46 3.16.46.83 0 1.52-.08 2.06-.25.57-.16.98-.41 1.24-.74.26-.33.39-.72.39-1.16 0-.49-.18-.91-.53-1.24-.36-.35-1.03-.65-2.03-.88l-4.34-.95c-1.33-.31-2.51-.71-3.55-1.2-1.02-.52-1.83-1.2-2.42-2.05-.59-.87-.89-1.95-.89-3.25 0-1.46.4-2.75 1.21-3.88.81-1.15 1.97-2.06 3.48-2.72C7.28.33 9.09 0 11.2 0ZM45.43.35l-8.28 14.79v8.51h-6.11v-8.51L22.75.35h6.33l3.31 6.39 1.74 3.88 1.78-3.88L39.21.35h6.22ZM69.97.35v23.29h-6.79l-7.29-12.6-1.78-3.46h-.04l.14 4.31v11.75h-5.4V.35h6.79l7.29 12.6 1.78 3.46h.04l-.14-4.31V.35h5.4ZM95.61.35v4.69h-7.64v18.6h-6.11V5.05h-7.68V.35h21.44ZM121 .35v23.29h-6.11V.35H121ZM105.93.35v23.29h-6.11V.35h6.11Zm12.23 9.21v4.69H102.8V9.56h15.36ZM126.91 23.65V.35h18.27v4.69h-12.16v4.73h9.67v4.41h-9.67v4.76h12.62v4.69h-18.73ZM159.22 0c2.18 0 4.1.34 5.76 1.02 1.68.66 3.14 1.64 4.37 2.93l-2.95 3.92c-1.02-1.06-2.12-1.85-3.31-2.36-1.16-.54-2.49-.81-3.98-.81-.88 0-1.59.09-2.13.28-.55.19-.94.45-1.18.78-.24.33-.35.71-.35 1.13 0 .49.23.92.68 1.27.47.33 1.23.61 2.27.85l3.95.88c2.35.54 4.06 1.33 5.15 2.37 1.09 1.04 1.64 2.41 1.64 4.13 0 1.65-.43 3.05-1.28 4.2-.85 1.13-2.03 1.99-3.52 2.58-1.49.56-3.2.85-5.12.85-1.56 0-3.06-.16-4.48-.49-1.42-.35-2.7-.85-3.84-1.48-1.14-.64-2.1-1.36-2.88-2.19l2.95-4.06c.59.68 1.32 1.29 2.17 1.84.88.52 1.82.93 2.84 1.24 1.04.31 2.1.46 3.16.46.83 0 1.52-.08 2.06-.25.57-.16.98-.41 1.24-.74.26-.33.39-.72.39-1.16 0-.49-.18-.91-.53-1.24-.36-.35-1.03-.65-2.03-.88l-4.34-.95c-1.33-.31-2.51-.71-3.55-1.2-1.02-.52-1.83-1.2-2.42-2.05-.59-.87-.89-1.95-.89-3.25 0-1.46.4-2.75 1.21-3.88.81-1.15 1.97-2.06 3.48-2.72C155.3.33 157.11 0 159.22 0ZM179.78.35v23.29h-6.11V.35h6.11ZM194.87 0c2.18 0 4.1.34 5.76 1.02 1.68.66 3.14 1.64 4.37 2.93l-2.95 3.92c-1.02-1.06-2.12-1.85-3.31-2.36-1.16-.54-2.49-.81-3.98-.81-.88 0-1.59.09-2.13.28-.55.19-.94.45-1.18.78-.24.33-.35.71-.35 1.13 0 .49.23.92.68 1.27.47.33 1.23.61 2.27.85l3.95.88c2.35.54 4.06 1.33 5.15 2.37 1.09 1.04 1.64 2.41 1.64 4.13 0 1.65-.43 3.05-1.28 4.2-.85 1.13-2.03 1.99-3.52 2.58-1.49.56-3.2.85-5.12.85-1.56 0-3.06-.16-4.48-.49-1.42-.35-2.7-.85-3.84-1.48-1.14-.64-2.1-1.36-2.88-2.19l2.95-4.06c.59.68 1.32 1.29 2.17 1.84.88.52 1.82.93 2.84 1.24 1.04.31 2.1.46 3.16.46.83 0 1.52-.08 2.06-.25.57-.16.98-.41 1.24-.74.26-.33.39-.72.39-1.16 0-.49-.18-.91-.53-1.24-.36-.35-1.03-.65-2.03-.88l-4.34-.95c-1.33-.31-2.51-.71-3.55-1.2-1.02-.52-1.83-1.2-2.42-2.05-.59-.87-.89-1.95-.89-3.25 0-1.46.4-2.75 1.21-3.88.81-1.15 1.97-2.06 3.48-2.72C190.95.33 192.76 0 194.87 0Z"/></g></svg>',
  platformLabel: "Web · AI Math Tutor",
  category: "Education",
  tags: ["education", "dark", "edtech", "space", "amber", "interactive"],
  shortTagsZh: ["数学导师", "星夜深蓝", "琥珀金钮", "互动课堂"],
  shortTagsEn: ["Math Tutor", "Deep Space", "Amber CTA", "Interactive"],
  goodForZh: ["智能教育站", "少儿启蒙课", "互动练习台", "订阅课程页"],
  goodForEn: ["AI Tutoring", "STEM Learning", "Interactive EdTech", "Course Pricing"],
  notForZh: ["学术论文库", "极简纸媒站", "企业管理台"],
  notForEn: ["Academic Archives", "Print Magazines", "Dense Admin ERP"],
  summaryZh:
    "源自 SpaceX 校园的互动数学导师官网：深邃星夜海蓝（#010D29 / #0A1097）铺就太空舱舞台，Work Sans 700 粗体大标配高对比度琥珀金（#FFD000）行动按钮、iPad 实景算术模块与尾屏高反差纯白折叠问答。",
  summaryEn:
    "Interactive AI math tutor born from the SpaceX school: deep-space navy (#010D29 / #0A1097) stages paired with bold Work Sans 700 display copy, high-contrast #FFD000 amber actions, live iPad lesson mockups, and a crisp white FAQ contrast panel.",
  openFontAlt: "Work Sans + IBM Plex Mono",
  fonts: {
    display: "Work Sans",
    body: "Work Sans",
    mono: "IBM Plex Mono",
    tracking: "0.014em",
    serif: false
  },
  radiusScale: ["8px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "cosmic-ai-math-tutor-landing",
  ctaLabel: "Try it for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F5FC",
    elevated: "#E6EBF9",
    border: "#CDD6EE",
    ink: "#020718",
    muted: "#4B5578",
    accent: "#463CC9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#010D29",
    surface: "#081742",
    elevated: "#132264",
    border: "#263B7A",
    ink: "#FFFFFF",
    muted: "#A6B5E8",
    accent: "#FFD000",
    accentFg: "#010D29"
  },
  rules: [
    "Anchor primary marketing bands in deep cosmic navy (#010D29 / #001E64 / #0A1097) with 1px rgba(255,255,255,0.2) hairline card frames.",
    "Reserve signal amber gold (#FFD000) paired strictly with deep navy (#010D29) ink for primary conversion CTAs so every trial button pops unmistakably.",
    "Use Work Sans 700 (58px / 50px) for commanding hero and chapter headlines paired with wide-tracked uppercase kickers (0.14em) and #B2A9FF lavender tints.",
    "Break long dark narrative flows with dedicated high-contrast surfaces: #6259DF indigo for the featured Annual tier and pure #FFFFFF for dense FAQ accordions."
  ],
  rulesZh: [
    "主叙事长卷以深空星夜蓝（#010D29 / #001E64 / #0A1097）分级铺底，内容卡片统一采用 1px 20% 透明白细线与 16px 圆角框定。",
    "高饱和琥珀金（#FFD000）仅用于免费试用主按钮，且文字严守深蓝 #010D29 确保极高可读对比度。",
    "章节标题统一采用 58px / 50px Work Sans 700 粗体，上方配 0.14em 宽字距浅薰衣草紫（#B2A9FF）眉标建立清晰节奏。",
    "在暗色长卷中段与末尾精准穿插 #6259DF 靛紫推荐定价卡与纯白 #FFFFFF 常见问题手风琴，兼顾沉浸感与细则可读性。"
  ],
  antiAiRulesEn: [
    "NEVER place white text on #FFD000 amber buttons; always pair amber CTA fills with dark #010D29 ink.",
    "NEVER swap the deep-space #010D29 cosmic palette for generic pure #000000 black and neon-green matrix gradients.",
    "NEVER clutter Synthesis's serene 2-element header with mega-menus, search bars, or multi-row promotional banners.",
    "NEVER replace real iPad interactive math screens with generic stock photos of children pointing at laptops."
  ],
  antiAiRulesZh: [
    "严禁在 #FFD000 琥珀金按钮上放置白色文字，必须严格配深海蓝 #010D29 深色文字。",
    "严禁把深海星夜蓝（#010D29 / #0A1097）替换成廉价纯黑底配霓虹青紫 AI 渐变。",
    "严禁在极简双元素顶栏内塞入复杂多级下拉菜单、搜索栏或红蓝促销条。",
    "严禁拿摆拍儿童看电脑的图库照替代真实 iPad 互动算术解题界面演示。"
  ],
  scraped: synthesisScrapedData
};
