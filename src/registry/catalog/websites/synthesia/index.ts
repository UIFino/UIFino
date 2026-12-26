import type { CatalogBrandSpec } from "@/core/design-md";
import { synthesiaScrapedData } from "./scraped";

export const synthesiaSpec: CatalogBrandSpec = {
  id: "synthesia",
  slug: "synthesia.io",
  siteUrl: "https://www.synthesia.io",
  name: "Synthesia",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/synthesia/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 139 118" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24.0923 105.117H101.299C120.319 105.117 132.435 93.4233 134.408 75.53L138.353 38.4764H111.724L108.061 72.2902C107.638 76.7992 104.821 79.3342 100.171 79.3342H26.6284L24.0923 105.117ZM26.6284 79.3342L30.2913 45.5204C30.7143 41.0115 33.5321 38.4764 38.1814 38.4764H111.724L114.261 12.6941H37.0536C18.0336 12.6941 5.91731 24.3884 3.94453 42.2806L0 79.3342H26.6284Z" fill="#3E57DA"/></svg>',
  platformLabel: "Web · Enterprise AI Video Platform",
  category: "AI & LLM",
  tags: ["ai", "light", "enterprise", "indigo", "video", "saas"],
  shortTagsZh: ["桌面网站", "人工智能", "企业明快风", "靛蓝深海色"],
  shortTagsEn: ["Website", "AI & LLM", "Enterprise Light", "Royal Indigo"],
  goodForZh: ["视频SaaS", "企业培训站", "多页官网", "更新日志页"],
  goodForEn: ["Video SaaS", "Enterprise AI", "B2B Pricing", "Release Logs"],
  notForZh: ["暗黑赛博风", "个人作品集", "极简阅读站"],
  notForEn: ["Cyberpunk Dark", "Art Portfolios", "Text Readers"],
  summaryZh:
    "以高信任感纯白内容区（#FFFFFF / 74%）结合深午夜蓝（#090B22 / 25.6%）首屏与页脚形成权威的企业级明暗锚定，搭配紧密负字距 Basier Square 标题（-3.08px）与克制的皇家靛蓝（#3E57DA）品牌标。",
  summaryEn:
    "High-trust enterprise layout pairing crisp white content chapters (#FFFFFF, 74%) with deep midnight-navy (#090B22, 25.6%) hero and footer anchors, tight-tracked Basier Square headings (-3.08px), and royal indigo (#3E57DA) accents.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Basiersquare Webfont",
    body: "Basiersquare Webfont",
    mono: "ui-monospace",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "20px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "enterprise-indigo-ai-video-saas",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F9",
    elevated: "#EFEFF3",
    border: "#DCDCE2",
    ink: "#090B22",
    muted: "#5A5A60",
    accent: "#3E57DA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090B22",
    surface: "#111432",
    elevated: "#191D45",
    border: "#2A2F5E",
    ink: "#F5F6FA",
    muted: "#A5A9C4",
    accent: "#7C92FF",
    accentFg: "#090B22"
  },
  rules: [
    "Bookend pure #FFFFFF enterprise content grids with deep midnight-navy (#090B22) hero and footer stages for authoritative B2B pacing.",
    "Apply aggressive tight tracking (-3.08px on 56px H1, -2.2px on 44px H2) in medium 500-weight geometric sans (DM Sans fallback).",
    "Reserve royal indigo (#3E57DA) strictly for the geometric ribbon emblem, interactive links, and subtle active indicator states.",
    "Keep pricing feature matrices, release feeds, and FAQ rows grounded on 1px #E9E9EB hairline rules with minimal 10px button radii."
  ],
  rulesZh: [
    "用深邃午夜蓝（#090B22）首屏与页脚稳稳夹住大面积纯净白底（#FFFFFF）内容矩阵，建立 Fortune 100 级 B2B 信任感。",
    "56px 与 44px 标题采用 500 字重几何无衬线体（开源平替 DM Sans），施以 -3.08px / -2.2px 紧凑负字距提升锐利度。",
    "皇家靛蓝（#3E57DA）严格限定于品牌几何丝带标、文字链接与关键选中态，不污染大面积背景。",
    "定价对比矩阵、更新日志时间线与 FAQ 均依托 1px #E9E9EB 细线维持秩序，主按钮保持克制 10px 圆角。"
  ],
  antiAiRulesEn: [
    "NEVER swap Synthesia's authoritative #090B22 midnight navy hero/footer for generic purple-pink SaaS gradients.",
    "NEVER use overly soft 30px bubble corners on enterprise comparison cards or pricing tables.",
    "NEVER leave pricing comparison rows unaligned or cluttered with floating drop-shadow boxes.",
    "NEVER flood light text surfaces with bright #3E57DA indigo body copy; keep prose grounded in #363636 and #68686A."
  ],
  antiAiRulesZh: [
    "严禁把沉稳权威的 #090B22 午夜蓝首尾章节改成俗套紫粉渐变背景。",
    "严禁给企业定价表或对比卡片使用夸张的大泡泡圆角。",
    "严禁破坏定价对账矩阵的细线对齐秩序，不要堆叠浮夸立体阴影卡片。",
    "严禁大段使用高饱和靛蓝正文，常规文字须稳压在 #363636 与 #68686A 中性灰。"
  ],
  scraped: synthesiaScrapedData
};
