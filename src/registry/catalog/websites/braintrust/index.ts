import type { CatalogBrandSpec } from "@/core/design-md";
import { braintrustScrapedData } from "./scraped";

export const braintrustSpec: CatalogBrandSpec = {
  id: "braintrust",
  slug: "braintrust.dev",
  siteUrl: "https://www.braintrust.dev",
  name: "Braintrust",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/braintrust/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="2.2" fill="currentColor"/><circle cx="14" cy="9" r="2.2" fill="currentColor"/><circle cx="19" cy="9" r="2.2" fill="currentColor"/><circle cx="9" cy="14" r="2.2" fill="currentColor"/><circle cx="14" cy="14" r="2.2" fill="currentColor"/><circle cx="19" cy="14" r="2.2" fill="currentColor"/><circle cx="9" cy="19" r="2.2" fill="currentColor"/><circle cx="14" cy="19" r="2.2" fill="currentColor"/></svg>',
  platformLabel: "Web · AI Observability & Evals Platform",
  category: "Infra",
  tags: ["infra", "light", "swiss", "cobalt", "minimal"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "钴蓝瑞士风"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Swiss Cobalt Editorial"],
  goodForZh: ["AI 评测与追踪平台", "极简瑞士风技术站", "高留白编辑型 SaaS", "开发者基准测试页"],
  goodForEn: ["AI Eval & Tracing Platforms", "Swiss Editorial DevTools", "Minimalist Light SaaS", "Observability Agents"],
  notForZh: ["厚重暗黑霓虹站", "拟物 3D 展示页", "高饱和电商促销页"],
  notForEn: ["Heavy Dark Neon Sites", "3D Skeuomorphic Showcases", "High-Density Retail Promos"],
  summaryZh:
    "采用极具瑞士平面克制感的 #FFFFFF 纯白编辑画布，以 60px 常规字重左对齐主标题（The observability agent）、高纯度 #2C1FEA 电光钴蓝 24px 胶囊主按钮与标志性全宽垂直条形追踪波纹视觉，跳脱千篇一律的暗黑 AI 模版，树立冷静、精准且高辨识度的 AI 可观测与评测品牌形象。",
  summaryEn:
    "Swiss-editorial #FFFFFF white canvas led by a 60px regular-weight btSans left-aligned headline, electric cobalt #2C1FEA 24px pill CTAs, and a signature full-width vertical trace barcode—setting a razor-sharp benchmark for minimalist AI observability.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "btSans",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "24px", "9999px"],
  defaultRadius: "24px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "swiss-cobalt-observability-light",
  ctaLabel: "Start tracing",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F4F4F5",
    border: "#E4E4E7",
    ink: "#000000",
    muted: "#71717B",
    accent: "#2C1FEA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#09090B",
    surface: "#121215",
    elevated: "#18181B",
    border: "#27272A",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#638CF3",
    accentFg: "#09090B"
  },
  rules: [
    "Anchor the editorial voice in pure #FFFFFF whitespace, flat #FAFAFA surfaces, and razor-thin 1px #E4E4E7 zinc hairlines without drop-shadow clutter.",
    "Use regular-weight (400) 60px geometric display typography in pure #000000 rather than heavy 800-weight shouting headlines.",
    "Reserve electric cobalt #2C1FEA strictly for 24px pill primary CTAs, brand dots, and signature vertical trace-bar density graphics.",
    "Pair monochrome #18181B/#3F3F46 product UI with sparse, gallery-like editorial accents (#638CF3 periwinkle, #F5AFD1 rose, #651D31 burgundy)."
  ],
  rulesZh: [
    "以纯净 #FFFFFF 大留白、扁平 #FAFAFA 浅灰面与 1px #E4E4E7 极细边框建立瑞士编辑级秩序，克制阴影堆叠。",
    "主标题刻意使用 60px 常规字重（400）纯黑 #000000 几何无衬线体，以克制冷静的版式张力取代粗重嘶吼式营销字体。",
    "高纯度电光钴蓝 #2C1FEA 严格聚焦于 24px 胶囊主按钮、点阵标志与全宽垂直条形追踪波纹主视觉。",
    "主体界面以中性灰阶 #18181B / #3F3F46 为骨，仅在数据可视化与案例卡片中点缀 #638CF3 矢车菊蓝、#F5AFD1 柔粉与 #651D31 深酒红。"
  ],
  antiAiRulesEn: [
    "NEVER invert Braintrust's pure Swiss #FFFFFF white editorial canvas into a dark cyber-purple AI dashboard.",
    "NEVER add glowing neon shadows or multi-stop gradients to the flat #2C1FEA cobalt pill CTA.",
    "NEVER replace the regular-weight 60px btSans left-aligned hero with centered 800-weight gradient text.",
    "NEVER clutter the full-width vertical trace barcode with generic floating SaaS stat bubbles."
  ],
  antiAiRulesZh: [
    "严禁把纯白瑞士编辑风画布倒置成廉价暗黑赛博紫光 AI 页面。",
    "严禁给扁平干净的 #2C1FEA 电光钴蓝胶囊按钮加霓虹发光或多彩渐变。",
    "严禁把常规字重左对齐的 60px 编辑主标改成居中特粗渐变营销体。",
    "严禁在全宽垂直条形追踪波纹图形上胡乱叠加浮夸的 3D 统计气泡。"
  ],
  scraped: braintrustScrapedData
};
