import type { CatalogBrandSpec } from "@/core/design-md";
import { reflectNotesScrapedData } from "./scraped";

export const reflectNotesSpec: CatalogBrandSpec = {
  id: "reflect-notes",
  slug: "reflect.app",
  siteUrl: "https://reflect.app",
  name: "Reflect",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/reflect-notes/cover.webp",
  logoUrl: "/catalog/reflect-notes/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["dark", "notes", "ai-assistant", "cosmic", "markdown"],
  shortTagsZh: ["桌面网站", "效率办公", "深空紫夜", "笔记工具"],
  shortTagsEn: ["Website", "Productivity", "Cosmic Dark", "Note Taking"],
  goodForZh: ["知识笔记", "创意工具", "暗色官网", "AI助手页"],
  goodForEn: ["Note App", "Creative Tool", "Dark Landing", "AI Assistant"],
  notForZh: ["政务门户", "生鲜电商", "纸媒长文"],
  notForEn: ["Gov Portal", "Grocery Shop", "Print Essay"],
  summaryZh:
    "以深空星夜紫黑画布（#030014）搭配电光鸢尾径向光环（#6D48FF / #5046E4）与 10% 透明白细线边框，用 72px AeonikPro 居中标题演绎安静克制的本地 Markdown 笔记与 AI 思考工具官网。",
  summaryEn:
    "Deep-space cosmic canvas (#030014) illuminated by radial #6D48FF violet eclipse halos, 10% white hairline borders, and centered 72px AeonikPro headlines for a calm local Markdown and AI note app.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "AeonikPro",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "12px", "16px", "20px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Download Reflect",
  light: {
    canvas: "#F7F6FC",
    surface: "#FFFFFF",
    elevated: "#EFEDFD",
    border: "#DBD6F5",
    ink: "#0B0622",
    muted: "#4E486B",
    accent: "#5046E4",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#030014",
    surface: "#0B0622",
    elevated: "#140E33",
    border: "#251F47",
    ink: "#FFFFFF",
    muted: "#C4BFE0",
    accent: "#6D48FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor >= 90% of viewport space on deep cosmic void (#030014) rather than neutral charcoal grey.",
    "Use soft, centered radial #6D48FF / #5046E4 eclipse halos behind hero and transition headings to pace scrolling.",
    "Frame editor mockups and AI prompt tiles with 1px rgba(255,255,255,0.10) or lavender-tinted 10% hairline borders.",
    "Pair centered geometric grotesk display titles (72px/56px medium) with high-contrast #EFEDFD Inter body copy."
  ],
  rulesZh: [
    "全页 90% 以上面积保持深空紫黑底色（#030014），避免退化为平淡深灰。",
    "在首屏与核心转场标题背后置入居中的 #6D48FF / #5046E4 径向日蚀光环，形成呼吸感节奏。",
    "编辑器预览与 AI 提示卡统一使用 1px 10% 白透明或淡紫细线描边，克制呈现层次。",
    "居中几何无衬线大标题（72px / 56px 中字重）搭配高可读 #EFEDFD Inter 正文，确保暗夜阅读舒适。"
  ],
  antiAiRulesEn: [
    "NEVER flood cards with harsh neon cyan or rainbow gradients; keep illumination strictly monochrome iris-violet.",
    "NEVER use thick opaque grey boxes over the starfield; preserve delicate 10% alpha hairline borders.",
    "NEVER drop below 4.5:1 contrast on muted captions or CTA labels inside dark violet buttons.",
    "NEVER overcrowd the hero with side-by-side stock art; keep one luminous ring and one crisp editor frame."
  ],
  antiAiRulesZh: [
    "严禁在卡片中混入刺眼青绿或彩虹渐变，光晕色相必须严格收敛于星夜鸢尾紫。",
    "严禁使用厚重不透明灰块盖住星空底纹，务必保持轻盈的 10% 透明细线边框。",
    "严禁降低暗紫底上辅助文字与按钮文案的对比度，确保正文与按钮满足 >= 4.5:1。",
    "严禁在首屏堆砌廉价插画，保持单一发光星环与清晰笔记界面的极致聚焦。"
  ],
  scraped: reflectNotesScrapedData
};
