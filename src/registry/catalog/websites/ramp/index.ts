import type { CatalogBrandSpec } from "@/core/design-md";
import { rampScrapedData } from "./scraped";

export const rampSpec: CatalogBrandSpec = {
  id: "ramp",
  slug: "ramp.com",
  siteUrl: "https://ramp.com",
  name: "Ramp",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ramp/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 17.5C11.5 17.5 16.5 12.5 17.5 6H20C19.2 14.2 13.5 19.5 5 19.5V17.5Z\" fill=\"currentColor\"/><path d=\"M13 19.5L19.5 19.5V17.5L15.2 17.5\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · Corporate Spend & Finance AI",
  category: "Fintech",
  tags: [
    "fintech",
    "light",
    "chartreuse",
    "dot-grid",
    "corporate-spend"
  ],
  shortTagsZh: [
    "桌面网站",
    "金融支付",
    "柠檬黄绿",
    "财务中枢"
  ],
  shortTagsEn: [
    "Website",
    "Fintech",
    "Chartreuse CTA",
    "Finance Ops"
  ],
  goodForZh: [
    "费控报销",
    "企业商旅卡",
    "财务自动化",
    "B2B 效率"
  ],
  goodForEn: [
    "Spend Management",
    "Corporate Cards",
    "AP Automation",
    "CFO Suites"
  ],
  notForZh: [
    "深夜娱乐",
    "渐变艺术站",
    "浪漫电商"
  ],
  notForEn: [
    "Nightlife Brands",
    "Gradient Art",
    "Lifestyle Retail"
  ],
  summaryZh: "极简微点阵纯白画布（#FFFFFF 占 72.1%）配暖浅石面（#F4F2EF）、标志性柠檬黄绿行动按钮（#E4F222 配黑字）与 Lausanne 64px 常规字重干练大标题，把繁复的发票比对与报销审批化作轻盈直观的实时看板。",
  summaryEn: "Micro-dot pure white canvas (#FFFFFF at 72.1%) paired with warm stone surfaces (#F4F2EF), signature chartreuse CTAs (#E4F222 with obsidian ink), and crisp 64px Lausanne display typography turning invoice matching into effortless clarity.",
  openFontAlt: "Inter + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Lausanne",
    body: "Lausanne",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: [
    "6px",
    "8px",
    "12px",
    "16px"
  ],
  defaultRadius: "6px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    56,
    72
  ],
  archetype: "enterprise-fintech",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F2EF",
    elevated: "#FAF9F7",
    border: "#E5E3DD",
    ink: "#1F1F1D",
    muted: "#666560",
    accent: "#E4F222",
    accentFg: "#1F1F1D"
  },
  dark: {
    canvas: "#1F1F1D",
    surface: "#262624",
    elevated: "#32322F",
    border: "#42423E",
    ink: "#FFFFFF",
    muted: "#A8A7A0",
    accent: "#E4F222",
    accentFg: "#1F1F1D"
  },
  rules: [
    "Pair #FFFFFF micro-dot grid backgrounds and warm stone #F4F2EF UI stages with high-energy #E4F222 chartreuse primary buttons using dark #1F1F1D ink.",
    "Keep button radius sharp at 6px–8px across top announcement bars, inline email capture inputs, and primary CTAs.",
    "Set Lausanne (or Inter) headlines at regular 400 weight (64px H1 / 48px H2) for Swiss editorial restraint rather than heavy bold.",
    "Anchor live telemetry strips (US Corporate Payments %, Receipts Processed) in compact tabular monospace chips along the hero baseline."
  ],
  rulesZh: [
    "纯白微点阵底板（#FFFFFF）与暖浅石画板（#F4F2EF）上，用高饱和柠檬黄绿（#E4F222）配炭黑墨字作为唯一视觉焦点。",
    "全站按钮与首屏邮箱组合框统一采用干练 6px–8px 圆角，与顶部深炭黑公告条呼应。",
    "大标题采用 400 常规字重瑞士无衬线（H1 64px / H2 48px），拒绝粗黑堆砌，保持轻盈高雅的 CFO 级质感。",
    "首屏底边以等宽数字实时指标条（发票处理量、AI 审批计数）建立强可信度数据氛围。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on #E4F222 chartreuse—always pair chartreuse with #1F1F1D charcoal ink for WCAG AAA contrast.",
    "NEVER swap Ramp's warm stone #F4F2EF cards for cold blue-gray SaaS backgrounds.",
    "NEVER hide real invoice/PO matching previews behind abstract vector icons."
  ],
  antiAiRulesZh: [
    "严禁在柠檬黄绿（#E4F222）按钮上放白字，必须配深炭黑（#1F1F1D）以确保高对比可读性。",
    "严禁把暖石浅灰（#F4F2EF）卡片替换成冰冷蓝灰。",
    "严禁用抽象矢量图标代替真实票据匹配与报销工作流界面。"
  ],
  scraped: rampScrapedData
};
