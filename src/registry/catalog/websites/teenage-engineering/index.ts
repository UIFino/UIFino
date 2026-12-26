import type { CatalogBrandSpec } from "@/core/design-md";
import { teenageEngineeringScrapedData } from "./scraped";

export const teenageEngineeringSpec: CatalogBrandSpec = {
  id: "teenage-engineering",
  slug: "teenage-engineering",
  siteUrl: "https://teenage.engineering",
  name: "Teenage Engineering",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/teenage-engineering/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M3 16.5L8.2 7.5h2.6l-3.1 5.4 3.4 3.6H3Zm10.5-9h4.6l2.9 4.5-2.9 4.5h-4.6L10.6 12l2.9-4.5Zm1.4 2.2-1.4 2.3 1.4 2.3h1.8l1.4-2.3-1.4-2.3h-1.8Z\" stroke=\"currentColor\" stroke-width=\"1.35\" stroke-linejoin=\"miter\"/></svg>",
  platformLabel: "Swedish Industrial Audio & Hardware Studio",
  category: "Consumer & Travel",
  tags: [
    "Industrial Design",
    "Wireframe",
    "Pure Black",
    "Hardware",
    "Swiss Grid"
  ],
  shortTagsZh: [
    "纯黑工业蓝图网格",
    "1px 等宽线框图标",
    "te-20 极细小写排版",
    "瑞典硬核硬件美学"
  ],
  shortTagsEn: [
    "Pure Black Blueprint",
    "1px Wireframe Icons",
    "Ultra-Light Lowercase",
    "Industrial Hardware"
  ],
  goodForZh: [
    "消费电子、声学硬件与合成器品牌官网",
    "工业设计工作室与先锋实体产品目录",
    "强调工程克制与精准结构美感的极客品牌"
  ],
  goodForEn: [
    "Audio hardware, synthesizer, and industrial design brands",
    "Avant-garde physical product catalogs & engineering studios",
    "Technical brands celebrating schematic precision over fluff"
  ],
  notForZh: [
    "面向大众消费者的促销型电商大促页",
    "需要亲切插画与暖色情绪包裹的社交应用"
  ],
  notForEn: [
    "Discount-heavy mass-market retail promos",
    "Playful illustrated social or family consumer apps"
  ],
  summaryZh: "Teenage Engineering 首页彻底摒弃传统营销 Hero，在 100% 纯黑 (#000000) 画布上以等宽瑞士网格横向展开 `products / store / latest / finder` 线框工程图标目录，辅以定制极细无衬线体 `te-20` (weight 100)、全小写文案、日文宣言块与工业安全橙 (#E1560D) 点缀。",
  summaryEn: "Teenage Engineering abandons conventional marketing heroes for a 100% pure black (#000000) schematic index: hairline wireframe product icons sit on a strict horizontal Swiss grid alongside ultra-light lowercase `te-20` (weight 100) typography, a Japanese colophon block, and industrial orange (#E1560D) accents.",
  openFontAlt: "Space Grotesk / IBM Plex Mono",
  fonts: {
    display: "Space Grotesk",
    body: "Space Grotesk",
    mono: "IBM Plex Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: [
    "0px"
  ],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 20, 24, 36, 64],
  archetype: "industrial-index",
  ctaLabel: "visit store",
  light: {
    canvas: "#F1F2F2",
    surface: "#E5E5E5",
    elevated: "#FFFFFF",
    border: "#D1D3D4",
    ink: "#000000",
    muted: "#525252",
    accent: "#E1560D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0B0B0B",
    elevated: "#141414",
    border: "#2E2E2E",
    ink: "#F1F2F2",
    muted: "#9A9B9C",
    accent: "#E1560D",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Enforce strict 0px corner radius across every frame, button, input, and wireframe schematic—zero rounded pills.",
    "Maintain 100% pure black (#000000) void canvas with crisp 1px #F1F2F2 / #D1D3D4 technical linework and generous negative space.",
    "Use all-lowercase ultra-light geometric sans (te-20 / Space Grotesk Light) paired with micro technical specs and mono identifiers.",
    "Reserve industrial safety orange (#E1560D) strictly for critical hardware states, active indicators, or store highlights."
  ],
  rulesZh: [
    "全局严格保持 0px 直角几何，所有按钮、线框图、产品框均禁止使用大圆角或胶囊形状。",
    "以 100% 纯黑 (#000000) 为真空底板，仅以 1px #F1F2F2 / #D1D3D4 精密工程线框和海量留白构成建筑级秩序。",
    "所有主导航与产品分类统一采用全小写极细无衬线体（te-20 / Space Grotesk Light），搭配微缩参数说明文字。",
    "仅在关键激活态、硬件标识或商店焦点处点亮工业安全橙 (#E1560D)，杜绝多余色块。"
  ],
  antiAiRulesEn: [
    "Never add soft glowing gradients, frosted glass cards, or drop shadows on top of the pure #000000 canvas.",
    "Do not capitalize headlines in marketing title-case or add generic 'Revolutionize your sound' copy.",
    "Avoid thick filled buttons; use bare hairline borders and sharp typographic alignment."
  ],
  antiAiRulesZh: [
    "禁止在纯黑画布上添加发光霓虹渐变、毛玻璃卡片或软投影。",
    "不要使用夸张的营销口号或首字母大写英文标题，保持全小写冷峻工程语调。",
    "避免厚重实心圆角按钮，优先使用裸文字链接与 1px 精密线框。"
  ],
  scraped: teenageEngineeringScrapedData
};
