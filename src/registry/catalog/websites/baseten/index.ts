import type { CatalogBrandSpec } from "@/core/design-md";
import { basetenScrapedData } from "./scraped";

export const basetenSpec: CatalogBrandSpec = {
  id: "baseten",
  slug: "baseten.co",
  siteUrl: "https://www.baseten.co",
  name: "Baseten",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/baseten/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="6" width="8" height="16" rx="1.5" fill="currentColor"/><rect x="14" y="6" width="10" height="7" rx="1.5" fill="currentColor" opacity="0.75"/><rect x="14" y="15" width="10" height="7" rx="1.5" fill="currentColor"/></svg>',
  platformLabel: "Web · Production Model Inference & GPU Infrastructure",
  category: "AI & LLM",
  tags: ["ai", "light", "mint-grid", "oversized-type", "isometric"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "薄荷等距巨标"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Monumental Mint Isometric"],
  goodForZh: ["模型推理基础设施站", "超巨幅海报排版官网", "薄荷绿等距网格风", "清爽硬核 AI 云平台"],
  goodForEn: ["AI Inference Clouds", "Oversized Poster Typography", "Isometric Mint-Grid Web", "Clean High-Scale GPU Platforms"],
  notForZh: ["沉重暗黑赛博页", "复古暖色出版站", "花哨消费电商页"],
  notForEn: ["Heavy Dark Cyber Pages", "Warm Vintage Print Sites", "Flashy Retail Stores"],
  summaryZh:
    "以罕见的 104px 常规字重 Beausite 巨幅海报级左对齐标题（The open frontier is / built on Baseten）统治纯白 #FFFFFF 画布，配锐利 4px 纯黑按钮，右下方铺展清透柔和的薄荷绿 #D7FACE、淡薰衣草与冰蓝等距算力地块矩阵，并由 #19E76E 电光薄荷精准提亮工业工程锐度。",
  summaryEn:
    "Poster-scale 104px regular-weight Beausite typography commanding a pure #FFFFFF canvas above crisp 4px black CTAs and an architectural isometric compute mosaic in soft mint (#D7FACE), lavender, and sky tones accented by #19E76E electric mint.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "beausite",
    body: "beausite",
    mono: "JetBrains Mono",
    tracking: "-0.035em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px", "9999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "monumental-mint-isometric-ai-light",
  ctaLabel: "Start building",
  light: {
    canvas: "#FFFFFF",
    surface: "#F1F5F0",
    elevated: "#E3EAE1",
    border: "#D2DBD0",
    ink: "#000000",
    muted: "#575D56",
    accent: "#19E76E",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#090D0A",
    surface: "#121813",
    elevated: "#1A231C",
    border: "#2B382D",
    ink: "#FFFFFF",
    muted: "#A2AE9D",
    accent: "#19E76E",
    accentFg: "#000000"
  },
  rules: [
    "Command immediate authority through oversized 104px regular-weight (400) display headlines set tight (-0.035em) in pure #000000 on crisp #FFFFFF.",
    "Use subtle sage-tinted neutrals (#F1F5F0 / #E3EAE1 / #575D56) rather than generic cold slate grays so the brand feels cohesive with #19E76E electric mint.",
    "Represent GPU cluster scale with flat, architectural isometric pastel grids (#D7FACE mint, soft lavender, sky) instead of dark glowing server racks.",
    "Keep buttons compact and razor-sharp (4px pure #000000 primary) to let monumental type and geometry lead."
  ],
  rulesZh: [
    "以极具海报张力的 104px 常规字重（400）、-0.035em 紧字距纯黑大标开篇，用建筑级尺度反差建立顶级基础设施气场。",
    "次级背景与灰字刻意融入清浅鼠尾草绿调（#F1F5F0 / #E3EAE1 / #575D56），与标志性 #19E76E 电光薄荷浑然一体。",
    "用扁平高级的薄荷/薰衣草/浅蓝等距几何地块矩阵抽象表达多云 GPU 算力调度，摒弃老土的发光机柜插画。",
    "行动键克制在 4px 锐角纯黑实心小按钮，绝不抢夺巨幅大标与等距网格的视觉中心。"
  ],
  antiAiRulesEn: [
    "NEVER invert Baseten's crisp white 104px poster aesthetic into a dark neon-green Matrix hacker page.",
    "NEVER shrink the monumental 104px Beausite headline down to a timid 42px SaaS subhead.",
    "NEVER replace the pastel isometric compute mosaic with glossy dark 3D GPU box renders.",
    "NEVER turn the sharp 4px solid black CTA into a huge glowing green gradient pill."
  ],
  antiAiRulesZh: [
    "严禁把极具建筑感的纯白 104px 海报风倒置成黑客帝国式的黑底绿字代码雨页面。",
    "严禁把气势磅礴的 104px 巨幅左对齐大标缩水成平庸的 42px 居中标题。",
    "严禁把清雅柔和的等距算力几何网格替换成俗气的暗底发光显卡 3D 渲染图。",
    "严禁把锋利克制的 4px 纯黑小主钮改成发荧光的硕大绿渐变胶囊。"
  ],
  scraped: basetenScrapedData
};
