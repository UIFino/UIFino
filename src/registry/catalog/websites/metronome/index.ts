import type { CatalogBrandSpec } from "@/core/design-md";
import { metronomeScrapedData } from "./scraped";

export const metronomeSpec: CatalogBrandSpec = {
  id: "metronome",
  slug: "metronome.com",
  siteUrl: "https://metronome.com",
  name: "Metronome",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/metronome/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 40 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M31.25 8.98113H26.25V27.2642H31.25V8.98113Z" fill="#AEE671"/><path d="M22.5 15.717H17.5V34H22.5V15.717Z" fill="#AEE671"/><path d="M13.75 5.13208H8.75V23.4151H13.75V5.13208Z" fill="#AEE671"/><path d="M5 0H0V34H5V0Z" fill="#AEE671"/><path d="M40 0H35V34H40V0Z" fill="#AEE671"/></svg>',
  platformLabel: "Web · Billing Infra",
  category: "Fintech",
  tags: ["fintech", "light", "chartreuse", "forest", "billing", "minimal"],
  shortTagsZh: ["桌面网站", "金融支付", "青柠森绿", "计量计费"],
  shortTagsEn: ["Website", "Fintech", "Lime Forest", "Billing Infra"],
  goodForZh: ["计费基建站", "企业定价页", "开发者财务", "现代金融网"],
  goodForEn: ["Billing Infrastructure", "Enterprise Pricing", "Developer Fintech", "AI Monetization"],
  notForZh: ["奢品杂志", "娱乐社交", "重彩电商"],
  notForEn: ["Luxury Editorials", "Social Apps", "Flash-Sale Retail"],
  summaryZh:
    "以温润雪花石白（#FAFBF8）与浅米灰（#F1F2ED）打底，用 #0D171A 深墨森绿暗段与 #C3EE8F 电光青柠五柱律动标志精确切分视觉重心，展现新一代实时用量计费与商业化基础设施的克制律动。",
  summaryEn:
    "Anchors warm #FAFBF8 alabaster and #F1F2ED muted-stone bands with #0D171A deep-forest dark sections and electric #C3EE8F chartreuse framing to express crisp, real-time billing infrastructure.",
  openFontAlt: "Plus Jakarta Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "Saans",
    body: "Saans",
    mono: "monospace",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "alabaster-forest-chartreuse-billing",
  ctaLabel: "Get started",
  light: {
    canvas: "#FAFBF8",
    surface: "#F1F2ED",
    elevated: "#E6E8E0",
    border: "#D2D6CC",
    ink: "#0D171A",
    muted: "#525C5D",
    accent: "#0D171A",
    accentFg: "#FAFBF8"
  },
  dark: {
    canvas: "#0D171A",
    surface: "#162327",
    elevated: "#213136",
    border: "#2E3B3F",
    ink: "#FAFBF8",
    muted: "#A4B0AD",
    accent: "#C3EE8F",
    accentFg: "#0D171A"
  },
  rules: [
    "Keep light canvases warm (#FAFBF8 / #F1F2ED) rather than clinical pure white, pairing crisp #0D171A deep-forest ink with sharp 6px controls.",
    "Always pair #C3EE8F chartreuse lime surfaces and buttons with #0D171A dark forest ink (13.8:1 contrast), never white text.",
    "Break long scrolling light-mode narratives with one decisive full-bleed #0D171A deep-forest customer proof band and matching footer.",
    "Highlight live usage metrics and code APIs inside flat hairline-bordered containers with tabular-nums formatting."
  ],
  rulesZh: [
    "浅色画布坚持温润的 #FAFBF8 雪花石白与 #F1F2ED 浅米灰，搭配 #0D171A 深墨森绿文字与 6px 利落圆角按钮。",
    "所有 #C3EE8F 电光青柠底块与高亮按钮一律配 #0D171A 深色文字（对比度 13.8:1），确保极致可读。",
    "在长页浅色叙事中段切入通栏 #0D171A 深森绿客户证言暗段，并与底部暗色页脚形成首尾呼应。",
    "用量统计界面与 API 代码示例采用扁平细线框包裹，严格开启等宽数字对齐以体现财务严谨。"
  ],
  antiAiRulesEn: [
    "NEVER render white text on #C3EE8F chartreuse lime fills; dark #0D171A forest ink is mandatory.",
    "NEVER swap Metronome's restrained earthy greens for neon cyberpunk purple-cyan gradients.",
    "NEVER add heavy rounded bubble cards (24px+) or blurry drop-shadows across billing workflow panels.",
    "NEVER replace concrete billing telemetry dashboards and developer API snippets with abstract glowing orbs."
  ],
  antiAiRulesZh: [
    "严禁在 #C3EE8F 青柠按钮或底板上使用白色文字，必须配 #0D171A 深森绿墨色。",
    "严禁用俗套蓝紫青赛博渐变替代 Metronome 克制的深森绿与青柠大地配色。",
    "严禁使用 24px 以上臃肿大圆角气泡或厚重悬浮阴影，保持精密工程秩序。",
    "严禁用抽象发光球体替代真实的实时计费仪表界面与开发者 API 代码片段。"
  ],
  scraped: metronomeScrapedData
};
