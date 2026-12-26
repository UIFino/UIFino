import type { CatalogBrandSpec } from "@/core/design-md";
import { mem0ScrapedData } from "./scraped";

export const mem0Spec: CatalogBrandSpec = {
  id: "mem0",
  slug: "mem0.ai",
  siteUrl: "https://mem0.ai",
  name: "Mem0",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/mem0/cover.webp",
  logoUrl: "/catalog/mem0/logo.svg",
  platformLabel: "Web · AI Memory",
  category: "AI & LLM",
  tags: ["light", "lavender", "ai", "developer", "minimal"],
  shortTagsZh: ["记忆引擎", "冷白细线", "薰衣草紫", "开发基建"],
  shortTagsEn: ["AI Memory", "Hairline Grid", "Lavender", "Dev Infra"],
  goodForZh: ["代理基建", "开源工具", "开发文档", "模型评测"],
  goodForEn: ["Agent Infra", "Open Source", "Dev Docs", "Benchmarks"],
  notForZh: ["儿童乐园", "餐饮外卖", "暖色家居", "婚纱摄影"],
  notForEn: ["Kids Parks", "Food Apps", "Warm Decor", "Weddings"],
  summaryZh:
    "采用克制的纯白（#FFFFFF）与极浅冷雾（#F9F8FA）单像素细线网格，搭配 Geist 几何无衬线、深炭黑（#1D1D20）痛点对比章节与标志性淡薰衣草紫（#CBB2FF）高亮节点，展现极高工程清晰度。",
  summaryEn:
    "Built on a restrained pure-white (#FFFFFF) and soft-mist (#F9F8FA) 1px hairline grid with Geist typography, deep charcoal (#1D1D20) contrast chapters, and signature lavender (#CBB2FF) memory accents.",
  openFontAlt: "Geist + Inter + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "4px", "12px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "hairline-lavender-memory-layer",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9F8FA",
    elevated: "#F2F0F6",
    border: "#EDEDF1",
    ink: "#0B0A1B",
    muted: "#53535E",
    accent: "#5A33CC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141418",
    surface: "#1D1D22",
    elevated: "#26262E",
    border: "#2E2E36",
    ink: "#F3F3F8",
    muted: "#A5A5B2",
    accent: "#CBB2FF",
    accentFg: "#141418"
  },
  rules: [
    "Structure sections with crisp 1px #EDEDF1 hairline dividers and 0px sharp corners for technical precision.",
    "Reserve soft lavender (#CBB2FF) for the brand mark, memory diagrams, and dark-mode highlights paired with dark ink (#141418).",
    "Use full-bleed charcoal (#1D1D20) bands to isolate high-impact contrast points such as problem statements and benchmark readouts.",
    "Set headlines in Geist 500 with -0.03em tracking and pair them directly with real SDK snippets and quantitative metrics."
  ],
  rulesZh: [
    "以 1px #EDEDF1 极浅细线与 0px 锐利直角划分页面结构，体现严谨的开发者工具秩序。",
    "将淡薰衣草紫（#CBB2FF）克制地用于品牌图标、记忆节点图示与暗色模式高亮，并严格配深黑文字（#141418）。",
    "利用全幅深炭黑（#1D1D20）板块隔离痛点剖析与基准评测榜单，形成张弛有度的视觉重心。",
    "主标题采用 Geist 500 字重配 -0.03em 紧凑字距，直连真实 SDK 代码片段与量化指标。"
  ],
  antiAiRulesEn: [
    "Never pair white text with soft lavender (#CBB2FF) buttons — always anchor light pastel accents with near-black ink.",
    "Never replace crisp 0px hairline architecture boxes with bulbous shadowed glassmorphism cards.",
    "Never drown the white canvas in noisy multi-hue gradients; keep color share dominated by white, mist, charcoal, and one lavender hue.",
    "Never fabricate vague benchmark bars; ground dark data sections in explicit numeric readouts and axis labels."
  ],
  antiAiRulesZh: [
    "严禁在浅薰衣草紫（#CBB2FF）底色上使用白色文字，高明度粉紫必须搭配深墨黑前景字。",
    "严禁将标志性的 0px 细线工程网格替换成圆滚滚的重阴影毛玻璃卡片。",
    "严禁在纯白画布上堆砌多色霓虹渐变，保持白、冷雾、炭黑与单一薰衣草紫的克制配比。",
    "严禁使用模糊无数值的占位图表，暗色基准区应直接呈现清晰可核验的量化数字。"
  ],
  scraped: mem0ScrapedData
};
