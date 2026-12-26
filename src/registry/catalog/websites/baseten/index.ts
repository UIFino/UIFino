import type { CatalogBrandSpec } from "@/core/design-md";
import { basetenScrapedData } from "./scraped";

export const basetenSpec: CatalogBrandSpec = {
  id: "baseten",
  slug: "baseten.co",
  siteUrl: "https://www.baseten.co",
  name: "Baseten",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/baseten/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 18 22" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M13.2584 22H8.79247V17.5997H13.2584V22Z"/><path d="M17.7276 17.5999H13.2615V13.1996H17.7276V17.5999Z"/><path d="M13.2584 13.2003H4.32671V8.79974H13.2584V13.2003Z"/><path d="M17.7276 8.79996H13.2615V4.39966H17.7276V8.79996Z"/><path d="M13.2582 4.4003H0V0H13.2582V4.4003Z"/></svg>',
  platformLabel: "Web · AI Inference Platform",
  category: "AI & LLM",
  tags: ["ai", "light", "brutalist", "mint", "sharp"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "薄荷直角格"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Mint Sharp Grid"],
  goodForZh: ["推理云官网", "算力费率页", "技术指南墙", "更新日志页"],
  goodForEn: ["Inference Clouds", "GPU Rate Tables", "Technical Guides", "Changelogs"],
  notForZh: ["圆润卡通站", "奢华复古风", "渐变霓虹页"],
  notForEn: ["Bubbly Consumer Apps", "Vintage Luxury", "Neon Gradient Sites"],
  summaryZh:
    "以 0px 绝对直角工业网格、104px 巨幅常规字重主标题、纯白画布（#FFFFFF）撞色淡薄荷绿（#D7FACE）与信号荧光绿（#19E76E 配纯黑字）等距几何体，并用通栏纯黑巨标页脚强势收尾，塑造鲜明犀利的推理基础设施品牌语言。",
  summaryEn:
    "Uncompromising 0px-radius industrial grid pairing monumental 104px regular-weight display type on #FFFFFF with #D7FACE mint surfaces, #19E76E signal-green accents (black ink), Geist Mono tables, and a towering black wordmark footer.",
  openFontAlt: "Plus Jakarta Sans + Geist Mono",
  fonts: {
    display: "beausite",
    body: "beausite",
    mono: "geistMono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "industrial-mint-inference-light",
  ctaLabel: "Start building",
  light: {
    canvas: "#FFFFFF",
    surface: "#F1F5F0",
    elevated: "#D7FACE",
    border: "#E3EAE1",
    ink: "#000000",
    muted: "#575D56",
    accent: "#19E76E",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#000000",
    surface: "#121412",
    elevated: "#1C1F1C",
    border: "#323432",
    ink: "#FFFFFF",
    muted: "#A2AE9D",
    accent: "#19E76E",
    accentFg: "#000000"
  },
  rules: [
    "Enforce razor-sharp 0px border-radius globally across buttons, cards, pricing tables, and guide thumbnails for industrial precision.",
    "Always pair #19E76E signal green and #D7FACE soft mint fills with pure #000000 black ink — never white text.",
    "Drive dramatic hierarchy with 104px regular-weight display headings (-0.03em tracking) contrasted against 12px Geist Mono kickers and tabular rate cells.",
    "Ground every light page with a monumental solid #000000 footer carrying the full-width white baseten wordmark."
  ],
  rulesZh: [
    "全局严格执行 0px 绝对直角（按钮、卡片、价目表与指南封面零圆角），强化硬核推理基础设施精密感。",
    "信号荧光绿（#19E76E）与淡薄荷绿（#D7FACE）底色一律搭配纯黑 #000000 前景字，确保极致可读对比度。",
    "用 104px 常规字重巨幅标题（-0.03em 紧字距）与 12px Geist Mono 等宽眉标及费率表形成震撼尺度反差。",
    "每个浅色长页底部均以纯黑通栏巨幅白色 baseten 字标页脚收束，打造标志性品牌记忆点。"
  ],
  antiAiRulesEn: [
    "NEVER round Baseten's crisp 0px architectural buttons or blocks into 12px–24px bubbly SaaS cards.",
    "NEVER use white text on #19E76E signal-green buttons or #D7FACE mint highlights.",
    "NEVER replace the flat isometric geometric workload blocks with blurry glowing 3D spheres.",
    "NEVER dilute the crisp #FFFFFF/#000000/#E3EAE1 palette with soft blue-purple AI aura gradients."
  ],
  antiAiRulesZh: [
    "严禁把 Baseten 标志性的 0px 锐利直角改成圆滚滚的 12px–24px 常规圆角卡片。",
    "严禁在 #19E76E 荧光绿或 #D7FACE 淡薄荷底色上叠放白字。",
    "严禁用模糊发光的 3D 球体替代利落的等距几何积木工作负载插画。",
    "严禁往纯净的黑白灰绿配色里掺杂廉价蓝紫 AI 氛围渐变。"
  ],
  scraped: basetenScrapedData
};
