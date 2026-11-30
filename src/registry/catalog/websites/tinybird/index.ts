import type { CatalogBrandSpec } from "@/core/design-md";
import { tinybirdScrapedData } from "./scraped";

export const tinybirdSpec: CatalogBrandSpec = {
  id: "tinybird",
  slug: "tinybird.co",
  siteUrl: "https://www.tinybird.co",
  name: "Tinybird",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/tinybird/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12L23 6L15 22L12.5 14.5L5 12Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Real-Time ClickHouse Data APIs",
  category: "Infra",
  tags: ["infra", "dark", "mint", "terminal", "sharp"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "炭黑薄荷"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Carbon & Neon Mint"],
  goodForZh: ["实时分析 API 官网", "流式数据平台", "极客终端风产品站", "低延迟基准展示"],
  goodForEn: ["Real-Time API Sites", "Streaming Analytics", "Terminal-First DevTools", "Latency Showcases"],
  notForZh: ["柔粉生活方式站", "高圆角卡通应用", "暖纸长文出版站"],
  notForEn: ["Soft Lifestyle Sites", "Bubbly Consumer Apps", "Warm Editorial Blogs"],
  summaryZh:
    "贯彻凌厉极致的 0px 绝对直角与 #0A0A0A 极炭黑终端美学，以高能 #27F795 荧光薄荷绿点亮直角等宽按钮、165M+ / 54ms 延迟大指标与 [SaaS / Dashboards] 方括号标签条，配合 64px 常规字重清冷主标题，塑造零废话的实时数据引擎形象。",
  summaryEn:
    "Uncompromising 0px sharp-cornered #0A0A0A carbon terminal aesthetic lit by electric #27F795 neon-mint CTAs, monospace bracket tabs, 54ms P99 KPIs, and crisp 64px regular-weight display typography.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Roboto",
    body: "Roboto",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "realtime-api-terminal-dark",
  ctaLabel: "Try for free",
  light: {
    canvas: "#F7F8F7",
    surface: "#FFFFFF",
    elevated: "#EDEFEE",
    border: "#D5D9D7",
    ink: "#0A0A0A",
    muted: "#575B59",
    accent: "#0E9F5D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#151515",
    elevated: "#1E1E1E",
    border: "#262626",
    ink: "#FFFFFF",
    muted: "#8D8D8D",
    accent: "#27F795",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Enforce strict 0px square geometry on every button, tab container, proof box, and code block to preserve Tinybird's razor-sharp command-line discipline.",
    "Use #27F795 neon mint exclusively with #0A0A0A pure-carbon ink on solid CTAs and as high-contrast highlight color for P99 latency numbers and active bracket tabs.",
    "Style navigation dropdowns and use-case switchers with literal monospace brackets (Product [+], [Observability], [AI Analytics]) rather than rounded pill chips.",
    "Keep large display headlines at 400 regular weight with tight -0.02em tracking so the #27F795 numeric metrics command visual dominance."
  ],
  rulesZh: [
    "全站按钮、场景切换框、案例卡片与代码块一律坚持 0px 绝对直角，塑造凌厉的命令行工程纪律。",
    "#27F795 荧光薄荷绿作实心按钮时必配 #0A0A0A 深炭黑字色，其余场景精准聚焦在毫秒级延迟数字与激活态方括号标签。",
    "导航下拉与场景切换采用等宽字面方括号（Product [+]、[Observability]）替代传统圆角药丸胶囊。",
    "64px 巨幅标题保持 400 常规字重与 -0.02em 紧凑字距，把视觉冲击力让位给荧光绿性能数字。"
  ],
  antiAiRulesEn: [
    "NEVER round Tinybird's 0px razor-sharp buttons or terminal tabs into 12px–9999px pill shapes.",
    "NEVER place white text over #27F795 neon mint; high-luminance mint always requires #0A0A0A ink.",
    "NEVER add ambient purple glows or glassmorphism blur cards over the #0A0A0A carbon grid.",
    "NEVER swap the monospace bracket syntax ([+], [AI Analytics]) for generic soft icon pills."
  ],
  antiAiRulesZh: [
    "严禁将 Tinybird 的 0px 锐利直角按钮与终端标签圆角化为药丸或大圆角卡片。",
    "严禁在 #27F795 荧光薄荷绿底上使用白色文字，高亮薄荷绿必须搭配 #0A0A0A 极炭黑字色。",
    "严禁在 #0A0A0A 炭黑界面上叠加紫光弥散背景或毛玻璃卡片。",
    "严禁把等宽方括号语法（[+]、[AI Analytics]）替换成平庸的彩色圆角小标签。"
  ],
  scraped: tinybirdScrapedData
};
