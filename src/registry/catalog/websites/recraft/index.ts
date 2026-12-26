import type { CatalogBrandSpec } from "@/core/design-md";
import { recraftScrapedData } from "./scraped";

export const recraftSpec: CatalogBrandSpec = {
  id: "recraft",
  slug: "recraft.ai",
  siteUrl: "https://www.recraft.ai",
  name: "Recraft",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/recraft/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 40 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M29.642 24.721H21.662C26.475 23.2 29.682 19.951 29.682 15.014C29.682 8.928 24.829 4.733 19.072 4.733C14.67 4.733 11.256 8.682 11.256 15.015C11.256 17.03 11.668 19.211 12.203 20.938H9.077L6.033 34.018H17.573V25.047L22.85 34.017H34.783L29.643 24.721ZM18.207 20.427C17.035 20.427 15.907 18.169 15.907 14.913C15.907 11.831 17.035 9.661 18.207 9.661C19.379 9.661 20.507 11.831 20.507 14.913C20.507 18.169 19.379 20.427 18.207 20.427Z"/></svg>',
  platformLabel: "Web · AI Design & Image Studio",
  category: "AI & LLM",
  tags: ["ai", "dark", "bold", "yellow", "creative", "image"],
  shortTagsZh: ["桌面网站", "人工智能", "深黑主调", "电黄撞色"],
  shortTagsEn: ["Website", "AI & LLM", "Dark-First", "Acid Yellow"],
  goodForZh: ["图像生成站", "创意设计器", "品牌作品集", "风格化官网"],
  goodForEn: ["Image Gen Apps", "Design Studios", "Creative Tools", "Brand Showcase"],
  notForZh: ["财务报表页", "政企门户网", "极简阅读站"],
  notForEn: ["Finance Ledgers", "Gov Portals", "Text Readers"],
  summaryZh:
    "以纯黑画布（#000000）托起大片级时尚摄影与矢量插画，配斜体极粗几何大字、电黄（#FFFF00）与电紫（#6A3EFF）撞色块面，以及胶囊式悬浮黑底顶栏，展现设计师向 AI 图像平台的先锋艺术指导气质。",
  summaryEn:
    "Pure-black gallery canvas (#000000) framing art-directed editorial photography, ultra-heavy italic display type, acid yellow (#FFFF00) and electric violet (#6A3EFF) color blocks, and a floating pill navbar built for designers.",
  openFontAlt: "Archivo + Geist + JetBrains Mono",
  fonts: {
    display: "Gravity Variable",
    body: "Geist Static",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "9999px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "editorial-dark-creative-studio",
  ctaLabel: "Try Recraft",
  light: {
    canvas: "#F8F8F6",
    surface: "#FFFFFF",
    elevated: "#EFEFED",
    border: "#DCDCD8",
    ink: "#0A0A0A",
    muted: "#525252",
    accent: "#5B2EE6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0C0C0C",
    elevated: "#171717",
    border: "#2B2B2B",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#FFFF00",
    accentFg: "#000000"
  },
  rules: [
    "Anchor home showcase bands on pure #000000 black so high-chroma art-directed photography, crimson vectors, and cobalt portraits pop without chrome competition.",
    "Reserve electric acid yellow (#FFFF00) with crisp #000000 text strictly for primary conversion buttons, and electric violet (#6A3EFF) for full-bleed campaign callouts.",
    "Contrast ultra-bold tight-leading uppercase display headlines (74px / 0.85 line-height) against compact 15px–19px Geist body copy.",
    "Frame global navigation inside a floating black rounded capsule above the hero media, topped by a single slender announcement bar."
  ],
  rulesZh: [
    "首页作品陈列区坚定采用 #000000 纯黑画布，让高饱和时尚摄影、矢量插画与钴蓝人像成为绝对视觉主角。",
    "高纯度电黄（#FFFF00，配纯黑文字）仅克制用于主转化按钮，电紫（#6A3EFF）集中用于顶部公告条与底部 Studio 大转化区块。",
    "用极粗斜体紧凑行高全大写标题（74px / 0.85 行高）与轻盈 15px–19px Geist 正文拉开戏剧性字阶反差。",
    "全局导航收进悬浮黑底圆角胶囊内，直接浮于全幅摄影首屏之上，视觉现代且极具设计感。"
  ],
  antiAiRulesEn: [
    "NEVER swap pure #000000 ink-black galleries for muddy gray-blue gradient SaaS cards.",
    "NEVER place white text on #FFFF00 electric yellow buttons — always pair acid yellow with pure #000000 ink.",
    "NEVER scatter rainbow neon glow borders across every image card; keep media edges razor-sharp and shadow-free.",
    "NEVER use generic lightweight Inter for hero titles when Recraft demands poster-grade heavy condensed/italic display presence."
  ],
  antiAiRulesZh: [
    "严禁把纯黑画廊底色替换成浑浊的蓝灰渐变 SaaS 背景卡片。",
    "严禁在 #FFFF00 电黄按钮上配白字，电黄主按钮必须搭配纯黑 #000000 前景文字。",
    "严禁给每个作品图块叠加彩色发光描边或外阴影，保持裁切利落的平面画册质感。",
    "严禁用纤细平庸的常规体充当主标题，必须保留海报级极粗紧排标题的视觉张力。"
  ],
  scraped: recraftScrapedData
};
