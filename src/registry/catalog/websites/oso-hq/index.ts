import type { CatalogBrandSpec } from "@/core/design-md";
import { osoHqScrapedData } from "./scraped";

export const osoHqSpec: CatalogBrandSpec = {
  id: "oso-hq",
  slug: "osohq.com",
  siteUrl: "https://www.osohq.com",
  name: "Oso",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/oso-hq/cover.webp",
  logoUrl: "/catalog/oso-hq/logo.png",
  platformLabel: "Web · AI Agent AuthZ",
  category: "Security",
  tags: ["security", "authorization", "indigo", "yellow-accent", "docs"],
  shortTagsZh: ["安全合规", "授权引擎", "皇室靛紫", "亮黄点缀"],
  shortTagsEn: ["Security", "Agent AuthZ", "Royal Indigo", "Signal Yellow"],
  goodForZh: ["智能体权限站", "安全策略文档", "开发产品官网", "暗紫定价方案"],
  goodForEn: ["AI Agent Security", "Authorization Docs", "Developer Products", "Indigo Pricing"],
  notForZh: ["极简黑白杂志", "奢侈品画册", "美食博客站"],
  notForEn: ["Minimal Print Zines", "Luxury Lookbooks", "Food Recipe Blogs"],
  summaryZh:
    "以高识别度皇室靛紫（#392396）首屏与亮黄（#FFD803）焦点带打破传统灰暗安全感，正文回归纯净白（#FFFFFF）与浅薰衣草（#EDF1FE）呈现智能体最小权限控制台与 Polar 策略文档，辅以可爱小熊品牌标更具亲和力。",
  summaryEn:
    "Pairs a royal-indigo (#392396) hero and signal-yellow (#FFD803) highlights with calm white (#FFFFFF) and lavender (#EDF1FE) workspaces, Polar policy docs, and a friendly bear mascot for approachable AI agent authorization.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Poppins",
    body: "Roboto",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "indigo-yellow-agent-authz",
  ctaLabel: "Try Oso Cloud",
  light: {
    canvas: "#FFFFFF",
    surface: "#EDF1FE",
    elevated: "#F5F3FC",
    border: "#C9D4FA",
    ink: "#1B1049",
    muted: "#514A70",
    accent: "#392396",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#120A33",
    surface: "#1B1049",
    elevated: "#2A1A6E",
    border: "#4A369C",
    ink: "#FFFFFF",
    muted: "#C4BBE8",
    accent: "#FFD803",
    accentFg: "#1B1049"
  },
  rules: [
    "Balance saturated royal-indigo (#392396) hero, pricing, and footer bands against generous #FFFFFF and #EDF1FE lavender content stages.",
    "Reserve punchy signal-yellow (#FFD803) exclusively for key highlight strips and dark-mode CTAs, always pairing it with #1B1049 deep indigo ink (> 12:1 contrast).",
    "Frame technical integrations and agent permission tables with crisp 1px #A6BDFE periwinkle or #8E75FF violet borders rather than heavy shadows.",
    "Combine poised 56px display titles with approachable Polar policy code blocks in JetBrains Mono to serve both CISOs and developers."
  ],
  rulesZh: [
    "以皇室靛紫（#392396）定调首屏、定价与页脚，正文保留充沛纯白（#FFFFFF）与浅薰衣草（#EDF1FE）维持技术可读性。",
    "亮黄色（#FFD803）仅用于重点转化横幅与暗色主按钮，且必须配深靛黑字（#1B1049）确保 12:1 以上超高对比度。",
    "权限控制台与集成卡片统一使用 1px #A6BDFE 天青或 #8E75FF 电紫细框，克制避免厚重黑投影。",
    "56px 醒目展示标题搭配 JetBrains Mono 策略代码示例，同时兼顾安全决策者与开发者视角。"
  ],
  antiAiRulesEn: [
    "NEVER set white text over bright #FFD803 signal yellow; always keep #1B1049 deep indigo ink.",
    "NEVER dilute Oso's crisp bear mascot and Polar policy walkthroughs with generic glowing 3D cyber locks.",
    "NEVER bleed #392396 dark indigo across documentation prose; keep /docs ultra-clean pure white.",
    "NEVER wrap hairline #A6BDFE feature cards in loud fuzzy neon box-shadows."
  ],
  antiAiRulesZh: [
    "严禁在亮黄色（#FFD803）按钮或横幅上放白色文字，必须使用 #1B1049 深靛黑前景字。",
    "严禁用浮夸 3D 发光挂锁插画替换小熊吉祥物与真实的 Polar 策略代码示例。",
    "严禁把深靛紫铺满技术文档正文，/docs 保持清爽纯净白底高可读排版。",
    "严禁给细线卡片叠加模糊刺眼的霓虹外发光投影。"
  ],
  scraped: osoHqScrapedData
};
