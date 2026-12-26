import type { CatalogBrandSpec } from "@/core/design-md";
import { sardineScrapedData } from "./scraped";

export const sardineSpec: CatalogBrandSpec = {
  id: "sardine",
  slug: "sardine.ai",
  siteUrl: "https://www.sardine.ai",
  name: "Sardine",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/sardine/cover.webp",
  logoUrl: "/catalog/sardine/logo.svg",
  platformLabel: "Web · Fraud Prevention & AML AI",
  category: "Security",
  tags: ["security", "light", "fintech", "navy", "mint", "enterprise"],
  shortTagsZh: ["桌面网站", "安全合规", "深海青薄荷", "金融风控台"],
  shortTagsEn: ["Website", "Security", "Navy & Mint", "Risk Platform"],
  goodForZh: ["风控反欺诈", "合规AML", "金融科技站", "企业B2B"],
  goodForEn: ["Fraud Defense", "AML Platforms", "Fintech Risk", "Enterprise AI"],
  notForZh: ["娱乐社区站", "可爱消费品", "摄影作品集"],
  notForEn: ["Social Apps", "Cute Retail", "Photo Grids"],
  summaryZh:
    "以沉稳白底（#FFFFFF / 60.1%）和暖石灰（#F8F7F6 / #F4F2F1）承接深海午夜蓝（#042039 / #030F26）风险仪表盘与薄荷青（#7AE8D6）微光强调，展现机构级金融反欺诈与 AI 合规平台的精密威信。",
  summaryEn:
    "Combines crisp enterprise white (#FFFFFF, 60.1%) and warm stone neutrals (#F8F7F6) with deep midnight-navy (#042039/#030F26) risk consoles and #7AE8D6 mint telemetry accents for bank-grade fraud prevention.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "fkGroteskNeue",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "midnight-navy-fintech-risk-platform",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F7F6",
    elevated: "#F4F2F1",
    border: "#DCDAD6",
    ink: "#090C1B",
    muted: "#525D73",
    accent: "#042039",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#030F26",
    surface: "#042039",
    elevated: "#0B2E4F",
    border: "#23486E",
    ink: "#FFFFFF",
    muted: "#9BB0C7",
    accent: "#7AE8D6",
    accentFg: "#030F26"
  },
  rules: [
    "Pair crisp #FFFFFF and warm #F8F7F6 / #F4F2F1 architectural sections with authoritative deep-navy (#042039 / #030F26) platform chapters.",
    "Use tight-tracked 500-weight grotesque display headings (56px H1 / -2.8px tracking, Plus Jakarta Sans fallback) above neutral Inter copy.",
    "Reserve luminous aqua mint (#7AE8D6) strictly for dark-mode telemetry highlights, risk status tags, and active dashboard signals.",
    "Frame every editorial callout and risk card with whisper-soft #EDEBE8 warm hairlines rather than heavy drop-shadows."
  ],
  rulesZh: [
    "以纯净白（#FFFFFF）与暖石浅灰（#F8F7F6 / #F4F2F1）承接内容叙事，穿插权威深海午夜蓝（#042039 / #030F26）控制台章节。",
    "大标题采用紧凑负字距 500 字重新怪诞体（56px / -2.8px，开源平替 Plus Jakarta Sans），正文保持清爽 Inter。",
    "薄荷青荧光点缀（#7AE8D6）仅克制用于深海蓝背景上的风险状态标、数据曲线与高亮微标。",
    "卡片与功能区块依托柔和暖灰细边（#EDEBE8）区分层级，克制杜绝厚重悬浮投影。"
  ],
  antiAiRulesEn: [
    "NEVER flood light enterprise surfaces with harsh neon #7AE8D6 mint backgrounds — keep aqua strictly on dark #042039 panels.",
    "NEVER swap Sardine's disciplined warm-stone #EDEBE8 borders for loud glowing blue outlines.",
    "NEVER inflate financial telemetry numbers with playful cartoon badges or rainbow gradients.",
    "NEVER replace the authoritative deep-navy closing footer with bare unstyled links."
  ],
  antiAiRulesZh: [
    "严禁在浅白画布上大面积铺开刺眼薄荷青背景，#7AE8D6 仅适合在 #042039 深蓝暗底上微光提亮。",
    "严禁把温润细腻的 #EDEBE8 暖石细边框换成夸张的蓝色发光描边。",
    "严禁给金融反欺诈指标堆砌彩虹渐变或卡通装饰。",
    "严禁削弱深海蓝多栏页脚的权威品牌收束质感。"
  ],
  scraped: sardineScrapedData
};
