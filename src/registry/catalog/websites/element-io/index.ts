import type { CatalogBrandSpec } from "@/core/design-md";
import { elementIoScrapedData } from "./scraped";

export const elementIoSpec: CatalogBrandSpec = {
  id: "element-io",
  slug: "element.io",
  siteUrl: "https://element.io",
  name: "Element",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/element-io/cover.webp",
  logoUrl: "/catalog/element-io/logo.svg",
  platformLabel: "Web · Sovereign Messenger",
  category: "Content & Community",
  tags: ["community", "matrix", "encrypted", "sovereign", "emerald"],
  shortTagsZh: ["桌面网站", "内容社区", "翡翠主权风", "加密协作流"],
  shortTagsEn: ["Website", "Community", "Emerald Trust", "Matrix Chat"],
  goodForZh: ["安全通讯站", "政企协作页", "开源协议站", "定价对比页"],
  goodForEn: ["Secure Chat", "Gov & Enterprise", "Open Protocol", "Plan Matrices"],
  notForZh: ["潮流潮牌站", "游戏宣传页", "杂志画册风"],
  notForEn: ["Streetwear", "Game Promos", "Print Zines"],
  summaryZh:
    "基于 Matrix 开放协议的加密协作平台 Element 官网：沉稳深炭黑（#101317）首屏与创始团队深色带包夹清爽纯白（#FFFFFF）正文，以克制翡翠绿（#0DBD8B / #087D5B）彰显数字主权与可信安全。",
  summaryEn:
    "Matrix-based sovereign messenger Element pairs deep #101317 charcoal hero and founder bands with bright #FFFFFF enterprise sections, disciplined #0DBD8B / #087D5B emerald accents, and clean comparison tables.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Extratype eina02",
    body: "InterHosted",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "sovereign-emerald-messenger",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F9FA",
    elevated: "#FFFFFF",
    border: "#E1E6EC",
    ink: "#1B1D22",
    muted: "#656D77",
    accent: "#087D5B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101317",
    surface: "#181A1F",
    elevated: "#23272E",
    border: "#343942",
    ink: "#F6F9FE",
    muted: "#B2BAC5",
    accent: "#0DBD8B",
    accentFg: "#101317"
  },
  rules: [
    "Anchor high-trust security messaging with alternating dark #101317 statement bands and expansive #FFFFFF content sections.",
    "Use emerald green precisely: deep #087D5B for legible text/CTAs on light surfaces and vibrant #0DBD8B on dark charcoal backdrops.",
    "Illustrate cross-organization federation cleanly with minimalist node diagrams and real desktop/mobile client photography.",
    "Present multi-tier server and cloud plans in structured hairline comparison tables with clear WCAG-compliant checkmarks."
  ],
  rulesZh: [
    "采用深炭黑（#101317）关键声明带与大面积纯白（#FFFFFF）产品区交替，传递稳重可靠的数字主权形象。",
    "翡翠绿精准分层：亮底采用深翡翠 #087D5B 确保文字与按钮清晰可读，暗底切换至鲜活 #0DBD8B。",
    "通过简洁节点连线图与真机桌面/移动端照片直观阐释跨组织联邦互通机制。",
    "云端与自托管方案对比采用疏朗细线矩阵表格，清晰易读零压迫。"
  ],
  antiAiRulesEn: [
    "NEVER flood entire light pages with glowing neon green gradients or matrix-rain clichés.",
    "NEVER place white text directly over bright #0DBD8B fills; deepen to #087D5B or switch ink to #101317.",
    "NEVER crowd public-sector trust badges and client mockups inside heavy drop-shadow boxes.",
    "NEVER substitute generic padlock icons for Element's iconic interlocking emerald arc emblem."
  ],
  antiAiRulesZh: [
    "严禁在亮底页面铺满荧光绿渐变或俗套代码雨特效。",
    "严禁在亮翡翠 #0DBD8B 背景上直接放置白字，必须加深至 #087D5B 或配深色字。",
    "严禁给政企信任徽标与界面截图套用厚重模糊投影卡片。",
    "严禁用普通小锁图标替代标志性四弧交织翡翠圆徽。"
  ],
  scraped: elementIoScrapedData
};
