import type { CatalogBrandSpec } from "@/core/design-md";
import { lucideScrapedData } from "./scraped";

export const lucideSpec: CatalogBrandSpec = {
  id: "lucide",
  slug: "lucide.dev",
  siteUrl: "https://lucide.dev",
  name: "Lucide",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lucide/cover.jpg",
  logoSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" id=\"lucide-logo\" > <path d=\"M14 12C14 9.79086 12.2091 8 10 8C7.79086 8 6 9.79086 6 12C6 16.4183 9.58172 20 14 20C18.4183 20 22 16.4183 22 12C22 8.446 20.455 5.25285 18 3.05557\" stroke=\"#2D3748\" /> <path d=\"M10 12C10 14.2091 11.7909 16 14 16C16.2091 16 18 14.2091 18 12C18 7.58172 14.4183 4 10 4C5.58172 4 2 7.58172 2 12C2 15.5841 3.57127 18.8012 6.06253 21\" stroke=\"#F56565\" /> </svg>",
  platformLabel: "Web · Icon design",
  category: "Design",
  tags: [
    "icon library",
    "design system",
    "stroke editing",
    "vector specimen",
    "documentation"
  ],
  shortTagsZh: [
    "线性图标",
    "参数调节",
    "几何规范",
    "矢量预览"
  ],
  shortTagsEn: [
    "Line icons",
    "Live controls",
    "Shape rules",
    "SVG preview"
  ],
  goodForZh: [
    "资源图鉴",
    "图形规范",
    "矢量编辑"
  ],
  goodForEn: [
    "Asset catalog",
    "Drawing specs",
    "Vector editing"
  ],
  notForZh: [
    "摄影画廊",
    "商品货架",
    "金融行情"
  ],
  notForEn: [
    "Photo galleries",
    "Product shelves",
    "Market tickers"
  ],
  summaryZh: "把看清图标、调整图标与对照绘制规则分开。指南针详情和绘制规范是完整双端实拍，设计语言提供封面和分区图。来源与许可：https://uifino.com/catalog/lucide/ATTRIBUTION.txt。",
  summaryEn: "Separate inspecting an icon, adjusting it and looking up the shared drawing rules. Compass and Specification have full desktop and mobile captures; illustrated Design Language supplies the cover and slices. Sources and license: https://uifino.com/catalog/lucide/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "System UI monospace",
    tracking: "normal",
    serif: false
  },
  radiusScale: [
    "4px",
    "6px",
    "8px",
    "12px",
    "20px"
  ],
  defaultRadius: "8px",
  spacingScale: [
    4,
    8,
    12,
    16,
    20,
    24,
    32,
    48
  ],
  archetype: "vector-inspection-and-drawing-guide",
  ctaLabel: "Copy SVG",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F7",
    elevated: "#FFFFFF",
    border: "#E2E2E3",
    ink: "#3C3C43",
    muted: "#67676C",
    accent: "#F67373",
    accentFg: "#1B1B1F"
  },
  dark: {
    canvas: "#1B1B1F",
    surface: "#161618",
    elevated: "#202127",
    border: "#2E2E32",
    ink: "#DFDFD6",
    muted: "#98989F",
    accent: "#F67373",
    accentFg: "#1B1B1F"
  },
  rulesZh: [
    "在中性细网格中展示一个黑色图标，让轮廓足够清楚。",
    "桌面颜色、线宽与尺寸调节集中在左栏；手机先给预览。",
    "将 SVG 与 JSX 复制选项并排，目标高度 40px。",
    "规范按画布、描边、转角组织，章节树和页内提纲分开。"
  ],
  rules: [
    "Show one dark icon on a neutral grid so its outline can be inspected.",
    "Group color, stroke and size on the desktop rail; show the large specimen first on mobile.",
    "Place SVG and JSX copy actions side by side at the measured 40px height.",
    "Break rules into canvas, stroke and corner sections; keep the chapter tree separate from the outline."
  ],
  antiAiRulesZh: [
    "不要用彩色插画替代待检查的线性图标。",
    "不要将常用复制操作藏在文末。",
    "不要使用阴影来掩盖悬停反馈；浅灰底变化已足够。",
    "不要把示例、代码和实际用法混成营销卡片。"
  ],
  antiAiRulesEn: [
    "Do not replace the line specimen with decorative illustration.",
    "Do not hide high-frequency copying at the bottom.",
    "Do not use heavy shadows: a neutral background change is enough to signal hover.",
    "Do not mix related icons, source code and real-world uses into marketing cards."
  ],
  scraped: lucideScrapedData
};
