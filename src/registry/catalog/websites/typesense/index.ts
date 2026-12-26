import type { CatalogBrandSpec } from "@/core/design-md";
import { typesenseScrapedData } from "./scraped";

export const typesenseSpec: CatalogBrandSpec = {
  id: "typesense",
  slug: "typesense.org",
  siteUrl: "https://typesense.org",
  name: "Typesense",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/typesense/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none"><g fill="currentColor" clip-path="url(#typesense-clip)"><path d="M6.633 9.488c-1.044 0-1.89.847-1.89 1.891v4.73a1.891 1.891 0 0 0 3.78 0v-4.73c0-1.044-.847-1.89-1.89-1.89M.014 11.379a1.893 1.893 0 0 0 3.784 0V9.486H1.906A1.893 1.893 0 0 0 .014 11.38M6.635 0h-.003a1.893 1.893 0 0 0 0 3.785h1.891V1.889A1.89 1.89 0 0 0 6.635 0M1.894 8.527h4.739a1.893 1.893 0 0 0 0-3.785H1.894a1.893 1.893 0 0 0 0 3.785M16.092 4.742a1.89 1.89 0 0 0-1.889 1.889v1.896h1.89a1.893 1.893 0 0 0 0-3.785zM9.48 1.89v4.745a1.891 1.891 0 0 0 3.782 0V1.89a1.891 1.891 0 0 0-3.782 0M13.262 16.106c0-1.044-.847-1.891-1.89-1.891H9.48v1.892a1.89 1.89 0 0 0 3.782-.001M16.11 9.486h-4.74a1.893 1.893 0 0 0 0 3.785h4.74a1.893 1.893 0 0 0 0-3.785"/></g><defs><clipPath id="typesense-clip"><path fill="#fff" d="M0 0h18v18H0z"/></clipPath></defs></svg>',
  platformLabel: "Web · Open-Source Search",
  category: "Infra",
  tags: ["infra", "open-source", "acid-lime", "neobrutalism", "search"],
  shortTagsZh: ["桌面网站", "数据基建", "酸橙撞色风", "新粗野胶囊"],
  shortTagsEn: ["Website", "Infra", "Acid Lime", "Hard Shadow"],
  goodForZh: ["搜索引擎", "开源工具", "开发平台", "技术文档"],
  goodForEn: ["Search Engines", "Open-Source SaaS", "Dev Platforms", "Tech Docs"],
  notForZh: ["高端奢牌", "医疗金融", "暗黑游戏"],
  notForEn: ["Luxury Retail", "Medical Finance", "Dark Gaming"],
  summaryZh:
    "以高能量荧光酸橙（#CFFC75/#C0FF58）撕开开发者工具千篇一律的灰黑滤镜：纯黑（#000000）硬偏移阴影胶囊按钮、皇家靛蓝（#353FD7）重点锚点与 #FAFAFA 浅灰文档带形成鲜明节奏，纯白四栏页脚以一抹酸橙 Slack 徽章利落收口。",
  summaryEn:
    "Breaks dark-mode dev-tool uniformity with punchy #CFFC75/#C0FF58 acid-lime bands, hard -4px 4px #000000 offset pill buttons, royal indigo #353FD7 highlights, calm #FAFAFA docs, and a crisp #FFFFFF four-column footer.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Oddval",
    body: "Inter",
    mono: "Consolas",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "bold-lime-search-infra",
  ctaLabel: "Quick Start",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#CFFC75",
    border: "#E5E7EB",
    ink: "#000000",
    muted: "#4D4D4D",
    accent: "#353FD7",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111216",
    surface: "#181A20",
    elevated: "#22252D",
    border: "#2E3340",
    ink: "#F4F6FA",
    muted: "#A1A9B8",
    accent: "#C0FF58",
    accentFg: "#000000"
  },
  rules: [
    "Alternate vibrant #CFFC75 acid-lime storytelling bands with calm #FAFAFA and #FFFFFF technical reading zones.",
    "Style primary pill CTAs in #C0FF58 with crisp #000000 text and a tactile -4px 4px 0px #000000 offset shadow.",
    "Reserve royal indigo #353FD7 for high-contrast highlights, integration titles, and active interactive states.",
    "Pair geometric display headlines (Space Grotesk alt) with neutral Inter body copy and JetBrains Mono Docker snippets."
  ],
  rulesZh: [
    "在活力荧光酸橙（#CFFC75）品牌叙事带与清爽 #FAFAFA/#FFFFFF 技术阅读带之间建立清晰切换。",
    "主按钮采用 #C0FF58 胶囊配纯黑文字与 -4px 4px 0px #000000 硬偏移阴影，增强触觉辨识度。",
    "仅将皇家靛蓝（#353FD7）用于高对比度强调文字、集成标题与激活状态锚点。",
    "以几何感展示标题（Space Grotesk 平替）搭配中性 Inter 正文及 JetBrains Mono Docker 示例。"
  ],
  antiAiRulesEn: [
    "NEVER swap the sharp -4px 4px solid #000000 button shadow for blurred SaaS drop shadows.",
    "NEVER paint white text over #CFFC75 or #C0FF58 lime backgrounds—always enforce pure #000000 ink.",
    "NEVER turn the crisp #FFFFFF 4-column footer into a dark band that breaks the airy documentation close.",
    "NEVER drown interactive search demos in purple-blue glowing AI gradients."
  ],
  antiAiRulesZh: [
    "严禁把利落 -4px 4px 纯黑硬偏移阴影替换为模糊软阴影。",
    "严禁在 #CFFC75 或 #C0FF58 荧光酸橙底色上使用浅色文字，必须保持 #000000 高对比纯黑字色。",
    "严禁将清爽的 #FFFFFF 四栏纯白页脚擅自改为暗黑底色。",
    "严禁在实时搜索演示区叠涂浮夸紫蓝发光 AI 渐变。"
  ],
  scraped: typesenseScrapedData
};
