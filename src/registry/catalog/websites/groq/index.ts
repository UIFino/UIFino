import type { CatalogBrandSpec } from "@/core/design-md";
import { groqScrapedData } from "./scraped";

export const groqSpec: CatalogBrandSpec = {
  id: "groq",
  slug: "groq.com",
  siteUrl: "https://groq.com",
  name: "Groq",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/groq/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="8.5" stroke="currentColor" stroke-width="2.6"/><path d="M14 14H22.5V22.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/></svg>',
  platformLabel: "Web · Ultra-Fast LPU AI Inference Cloud",
  category: "AI & LLM",
  tags: ["ai", "light", "industrial-print", "vermilion", "warm-stone"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "暖石朱橙工业"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Warm-Stone Vermilion Print"],
  goodForZh: ["硬件芯片与算力官网", "博朗工业美学科技站", "宣言式排版极简页", "朱橙暖石高辨识品牌"],
  goodForEn: ["AI Chip & Inference Sites", "Braun-Inspired Industrial Web", "Typographic Manifesto Pages", "Warm-Stone & Vermilion Brands"],
  notForZh: ["花哨多色电商页", "暗黑发光霓虹页", "密集仪表盘应用"],
  notForEn: ["Colorful Retail Promos", "Neon Dark Landers", "Dense Dashboard Apps"],
  summaryZh:
    "极具博朗工业设计（Dieter Rams）克制美学的 AI 算力官网典范：以 76% 哑光暖米石 #F3F3EE 为建筑纸面，摒弃炫目芯片特效，用沉静石灰色阶梯排布推理宣言长句，仅以锐利的高饱和 #F43E01 朱红橙几何折标与极细朱橙胶囊按钮点睛，冷峻高级且过目难忘。",
  summaryEn:
    "A Dieter Rams-inspired AI inference masterpiece: 76% matte warm stone (#F3F3EE) eschewing flashy GPU renders in favor of a calm stepped typographic manifesto punctuated strictly by razor-sharp #F43E01 vermilion coordinate marks and pill outlines.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "esBuild",
    body: "esBuild",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-stone-vermilion-industrial-light",
  ctaLabel: "START BUILDING",
  light: {
    canvas: "#F3F3EE",
    surface: "#EAEAE3",
    elevated: "#FFFFFF",
    border: "#D8D8CC",
    ink: "#302B28",
    muted: "#69695D",
    accent: "#F43E01",
    accentFg: "#F3F3EE"
  },
  dark: {
    canvas: "#191715",
    surface: "#24211E",
    elevated: "#302B28",
    border: "#443E3A",
    ink: "#F3F3EE",
    muted: "#A9A69A",
    accent: "#F43E01",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Embrace tactile Braun/Swiss print restraint with matte warm-stone #F3F3EE surfaces, #302B28 deep espresso ink, and zero drop shadows.",
    "Use #F43E01 high-visibility vermilion strictly as surgical hardware calibration accents: announcement text, geometric bracket ticks, and 1px outlined pill CTAs.",
    "Let scroll-paced typographic statements carry the hero narrative instead of generic 3D microchip illustrations.",
    "Keep borders whisper-thin (#D8D8CC / #CECEBF) and maintain vast asymmetric margins around manifesto copy."
  ],
  rulesZh: [
    "以哑光暖米石 #F3F3EE、深褐炭 #302B28 与零阴影印刷级平面语言建立博朗式工业设计克制感。",
    "高纯度 #F43E01 朱红橙严格充当精密仪器标尺点缀：顶部细条、对称像素坐标折标与 1px 描边胶囊按钮。",
    "用克制留白与分步阅读宣言传递极速推理价值，彻底拒绝陈词滥调的 3D 发光芯片渲染图。",
    "维持 #D8D8CC / #CECEBF 极细暖灰分隔线与宽阔不对称留白，让文字本身成为空间建筑。"
  ],
  antiAiRulesEn: [
    "NEVER invert Groq's iconic matte warm-stone #F3F3EE canvas into a generic dark-black glowing-chip AI site.",
    "NEVER flood the page with solid orange blocks—#F43E01 must remain surgical and sparse.",
    "NEVER replace the stark typographic manifesto with busy multi-card SaaS bento grids above the fold.",
    "NEVER apply glossy gradients or soft blurred shadows to the crisp industrial print surfaces."
  ],
  antiAiRulesZh: [
    "严禁把极具辨识度的哑光暖米石 #F3F3EE 倒置成千篇一律的黑底发光芯片 AI 模板。",
    "严禁大面积铺满实心橙色色块，#F43E01 必须如精密仪器的红色刻度般高度克制。",
    "严禁把极具气场的宣言式纯排版首屏替换成拥挤的 SaaS 多卡片网格。",
    "严禁给干脆利落的工业印刷表面加上油腻渐变或模糊投影。"
  ],
  scraped: groqScrapedData
};
