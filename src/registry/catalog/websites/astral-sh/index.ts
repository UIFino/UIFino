import type { CatalogBrandSpec } from "@/core/design-md";
import { astralShScrapedData } from "./scraped";

export const astralShSpec: CatalogBrandSpec = {
  id: "astral-sh",
  slug: "astral.sh",
  siteUrl: "https://astral.sh",
  name: "Astral",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/astral-sh/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 154 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M103.68 2.396A2.396 2.396 0 0 1 106.076 0h19.207a2.397 2.397 0 0 1 2.397 2.396V24h-11.04v-7.2h-1.92V24h-11.04V2.396Zm14.88 8.644V9.12h-5.76v1.92h5.76ZM0 2.396A2.396 2.396 0 0 1 2.396 0h19.207A2.396 2.396 0 0 1 24 2.396V24H12.96v-7.2h-1.92V24H0V2.396Zm14.88 8.644V9.12H9.12v1.92h5.76Z" fill="currentColor"/><path d="M25.92 2.396A2.397 2.397 0 0 1 28.315 0h19.207a2.396 2.396 0 0 1 2.396 2.396V7.2H38.88V5.28h-1.92v3.84h10.564a2.396 2.396 0 0 1 2.396 2.397v10.087A2.396 2.396 0 0 1 47.523 24H28.316a2.397 2.397 0 0 1-2.397-2.396V16.8h11.04v1.92h1.92v-3.84H28.316a2.397 2.397 0 0 1-2.397-2.397V2.396ZM75.84 3.84H64.8V0H53.76v3.84h-1.92v9.12h1.92v8.643A2.396 2.396 0 0 0 56.155 24h19.683v-9.12H64.8v-1.92h8.644a2.397 2.397 0 0 0 2.396-2.397V3.84Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M101.76 2.396A2.397 2.397 0 0 0 99.363 0H77.76v24H88.8v-7.2h1.92V24h11.04v-9.12h-4.8v-1.92h2.403a2.397 2.397 0 0 0 2.397-2.397V2.396ZM92.64 9.12v1.92h-5.76V9.12h5.76Z" fill="currentColor"/><path d="M140.64 14.88h12.96V24h-24V0h11.04v14.88Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Python Toolchain",
  category: "DevTools",
  tags: ["devtools", "rust", "python", "chartreuse", "deep-plum"],
  shortTagsZh: ["桌面网站", "开发工具", "梅紫酸橙撞", "工业直角风"],
  shortTagsEn: ["Website", "DevTools", "Plum & Lime", "Sharp Blocks"],
  goodForZh: ["编程语言工具", "包管理器", "高性能CLI", "开发者品牌"],
  goodForEn: ["Language Tooling", "Package Managers", "Rust CLIs", "Dev Brands"],
  notForZh: ["母婴生活", "柔美美妆", "传统金融"],
  notForEn: ["Lifestyle Care", "Soft Beauty", "Legacy Banking"],
  summaryZh:
    "极具辨识度的工业撞色工具美学：暖灰纸白（#F4F4F1）上跃动锐利 #D7FF64 荧光酸橙直角块，深梅紫（#261230）与苔绿（#78876E）交替托起 100px 紧字距标题与等宽基准耗时条形图（0.16s），毫厘不拖沓。",
  summaryEn:
    "Distinctive industrial color-blocking for Rust-powered Python tooling: sharp #D7FF64 chartreuse pixel geometry over warm #F4F4F1 paper, alternating #78876E sage and deep #261230 plum bands with razor-crisp monospace benchmark bars.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Alliance Platt",
    body: "Alliance Text",
    mono: "Roboto Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "6px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "plum-chartreuse-devtools",
  ctaLabel: "Get Started",
  light: {
    canvas: "#F4F4F1",
    surface: "#FFFFFF",
    elevated: "#E6E7E1",
    border: "#D5D4D1",
    ink: "#261230",
    muted: "#5A485E",
    accent: "#261230",
    accentFg: "#D7FF64"
  },
  dark: {
    canvas: "#261230",
    surface: "#30173D",
    elevated: "#3B1E4A",
    border: "#523A5A",
    ink: "#F4F4F1",
    muted: "#C4B5C6",
    accent: "#D7FF64",
    accentFg: "#261230"
  },
  rules: [
    "Alternate warm #F4F4F1 paper sections with rich #261230 deep plum bands and restrained #78876E sage transitions.",
    "Reserve #D7FF64 chartreuse strictly for pixel-block geometry, benchmark bars, and high-contrast primary actions.",
    "Enforce razor-sharp 0px–2px architectural corners across cards, buttons, and data bars.",
    "Pair geometric 500-weight display type (Space Grotesk alt) with tracked uppercase JetBrains Mono timing metrics."
  ],
  rulesZh: [
    "在暖灰纸白 #F4F4F1、深梅紫 #261230 与克制苔绿 #78876E 之间建立鲜明工业节奏。",
    "仅将荧光酸橙 #D7FF64 用于直角像素装饰、性能基准条与高对比主按钮。",
    "所有卡片、按钮与图表柱体坚持 0px–2px 利落工业直角。",
    "几何感 500 字重标题（Space Grotesk 平替）搭配大字距等宽耗时数值（JetBrains Mono）。"
  ],
  antiAiRulesEn: [
    "NEVER swap the deep plum #261230 identity for generic slate-blue or pure-black SaaS defaults.",
    "NEVER round Astral's sharp 0px–2px pixel blocks into bubbly 24px capsules.",
    "NEVER place white text over #D7FF64 chartreuse—always pair it with #261230 dark plum ink.",
    "NEVER add soft glowing gradients behind benchmark charts."
  ],
  antiAiRulesZh: [
    "严禁把标志性深梅紫 #261230 视觉基因替换成千篇一律的深蓝灰 SaaS 模板。",
    "严禁将锐利的 0px–2px 像素块圆角化为圆润胶囊。",
    "严禁在荧光酸橙 #D7FF64 上使用浅色文字，必须保持 #261230 高对比深梅紫文字。",
    "严禁在基准耗时条形图后添加发光模糊渐变。"
  ],
  scraped: astralShScrapedData
};
