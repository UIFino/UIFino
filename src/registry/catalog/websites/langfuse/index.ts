import type { CatalogBrandSpec } from "@/core/design-md";
import { langfuseScrapedData } from "./scraped";

export const langfuseSpec: CatalogBrandSpec = {
  id: "langfuse",
  slug: "langfuse.com",
  siteUrl: "https://langfuse.com",
  name: "Langfuse",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/langfuse/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 10.5C7.5 10.5 8.5 17.5 11.5 17.5C14.5 17.5 15.5 10.5 18.5 10.5C21.5 10.5 22.5 17.5 23.5 17.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M5 17.5C7.5 17.5 8.5 10.5 11.5 10.5C14.5 10.5 15.5 17.5 18.5 17.5C21.5 17.5 22.5 10.5 23.5 10.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/></svg>',
  platformLabel: "Web · Open-Source LLM Engineering & Evals",
  category: "Infra",
  tags: ["infra", "light", "stone", "highlighter", "workbench"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "暖石网格"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Warm Stone & Grid"],
  goodForZh: ["AI 可观测工作台", "文档型产品官网", "开源工程工具站", "知识密集型门户"],
  goodForEn: ["AI Observability Sites", "Docs-First Landings", "Open-Source DevTools", "Engineering Workbenches"],
  notForZh: ["暗黑炫光游戏站", "高圆角消费电商", "极少字画报官网"],
  notForEn: ["Dark Neon Gaming", "Bubbly Retail Stores", "Image-Only Portfolios"],
  summaryZh:
    "独树一帜的三栏建筑制图工作台官网：以 #EDEDE8 暖石灰底板与 #F6F6F3 纸白内框配 1px 十字角标细线，左栏常驻社区星标与发版日志、右栏常驻页内目录，中央 68px 中等字重大标题以 #F0F565 荧光笔明黄底衬点亮，搭配 2px 锐角炭黑快捷键按钮极具开源工匠格调。",
  summaryEn:
    "Distinctive three-column drafting-workbench landing on #EDEDE8 warm stone and #F6F6F3 paper panels with 1px crosshair hairlines, persistent live stats/changelog and TOC rails, #F0F565 highlighter-pen hero emphasis, and 2px charcoal keycap CTAs.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "f37Analog",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 60],
  archetype: "architectural-workbench-light",
  ctaLabel: "Start free",
  light: {
    canvas: "#EDEDE8",
    surface: "#F6F6F3",
    elevated: "#FFFFFF",
    border: "#D4D4CC",
    ink: "#141412",
    muted: "#5A5A53",
    accent: "#222220",
    accentFg: "#F6F6F3"
  },
  dark: {
    canvas: "#141412",
    surface: "#1D1D1A",
    elevated: "#262622",
    border: "#363630",
    ink: "#F6F6F3",
    muted: "#A3A398",
    accent: "#F0F565",
    accentFg: "#141412"
  },
  rules: [
    "Build the layout around an architectural three-column hairline grid (#D4D4CC) separating a live community/changelog left rail, a #F6F6F3 paper center canvas, and a sticky right TOC rail.",
    "Reserve #F0F565 highlighter yellow strictly as a tight inline text highlight behind the 68px hero headline, keeping buttons anchored in #222220 charcoal and #F6F6F3 paper.",
    "Use razor-crisp 2px corners on every CTA button and embed subtle keyboard-shortcut badges ([S], [D], [L], [G]) to celebrate power-user ergonomics.",
    "Maintain 500 medium display weight (f37Analog / Plus Jakarta Sans) rather than heavy 800 bold type so the drafting-paper precision stays calm and legible."
  ],
  rulesZh: [
    "采用标志性的三栏 1px #D4D4CC 建筑制图细线骨架：左栏常驻星标与更新日志，中央为 #F6F6F3 纸白叙事主框，右栏锚定页内目录。",
    "严格将 #F0F565 荧光笔明黄克制在 68px 主标文字底衬，所有主次行动键统一回归 #222220 炭黑与 #F6F6F3 纸白。",
    "所有交互按钮保持 2px 锐角并在右侧嵌入 [S]/[D]/[L]/[G] 键盘快捷键小徽章，强化工程师效率感。",
    "标题采用 500 中等字重取代粗重黑体，维持建筑图纸般的沉着克制与高阅读舒适度。"
  ],
  antiAiRulesEn: [
    "NEVER collapse Langfuse's signature three-column drafting layout into a generic centered single-column SaaS template with floating cards.",
    "NEVER turn the #EDEDE8 warm stone drafting canvas into stark #FFFFFF white with blurred drop shadows.",
    "NEVER round the 2px sharp keycap CTAs into 9999px glossy pills.",
    "NEVER overuse #F0F565 yellow as button fills or card backgrounds; it works purely as a hand-drawn text highlighter on the hero title."
  ],
  antiAiRulesZh: [
    "严禁把标志性的三栏建筑网格工作台结构坍缩成千篇一律的单栏居中 SaaS 落地页。",
    "严禁把 #EDEDE8 暖石灰图纸底板漂白成纯白并叠加软阴影悬浮卡片。",
    "严禁把 2px 锐角快捷键按钮改成 9999px 圆润大胶囊。",
    "严禁把 #F0F565 荧光笔黄铺满按钮或卡片背景，它仅作为主标行内高亮底衬使用。"
  ],
  scraped: langfuseScrapedData
};
