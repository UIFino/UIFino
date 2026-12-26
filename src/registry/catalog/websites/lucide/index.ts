import type { CatalogBrandSpec } from "@/core/design-md";
import { lucideScrapedData } from "./scraped";

export const lucideSpec: CatalogBrandSpec = {
  id: "lucide",
  slug: "lucide.dev",
  siteUrl: "https://lucide.dev",
  name: "Lucide",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lucide/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 12C14 9.79086 12.2091 8 10 8C7.79086 8 6 9.79086 6 12C6 16.4183 9.58172 20 14 20C18.4183 20 22 16.4183 22 12C22 8.446 20.455 5.25285 18 3.05557" stroke="currentColor"/><path d="M10 12C10 14.2091 11.7909 16 14 16C16.2091 16 18 14.2091 18 12C18 7.58172 14.4183 4 10 4C5.58172 4 2 7.58172 2 12C2 15.5841 3.57127 18.8012 6.06253 21" stroke="#F56565"/></svg>',
  platformLabel: "Web · Icon System",
  category: "Design",
  tags: ["design", "icons", "open-source", "vitepress", "docs"],
  shortTagsZh: ["桌面网站", "设计创意", "极简文档风", "开源图标库"],
  shortTagsEn: ["Website", "Design", "Clean Docs", "Icon Library"],
  goodForZh: ["图标资产站", "开源文档站", "组件库官网", "设计规范页"],
  goodForEn: ["Icon Systems", "OSS Docs", "UI Libraries", "Spec Sites"],
  notForZh: ["重度营销页", "暗黑赛博站", "奢侈品画册"],
  notForEn: ["Loud Promos", "Cyber Themes", "Luxury Editorial"],
  summaryZh:
    "开源图标库 Lucide 的清爽 VitePress 文档风官网：纯白画布（#FFFFFF）搭配冷灰功能卡面（#F6F6F7）与细腻 1px 描边（#E2E2E3），仅用一抹珊瑚红（#F56565）点亮主按钮与双环标志，内嵌实时描边与尺寸调试器。",
  summaryEn:
    "Open-source icon toolkit Lucide built on crisp VitePress minimalism: pure #FFFFFF canvas, cool #F6F6F7 feature cards, hairline #E2E2E3 borders, one restrained #F56565 coral accent, and an embedded live stroke-width playground.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "vitepress-icon-toolkit",
  ctaLabel: "View all icons",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F7",
    elevated: "#EBEBEF",
    border: "#E2E2E3",
    ink: "#3C3C43",
    muted: "#67676C",
    accent: "#C93B3B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1B1B1F",
    surface: "#202127",
    elevated: "#2B2F36",
    border: "#3C3F44",
    ink: "#DFDFD6",
    muted: "#98989F",
    accent: "#F56565",
    accentFg: "#1B1B1F"
  },
  rules: [
    "Keep surfaces strictly neutral (#FFFFFF canvas with #F6F6F7 flat cards and 1px #E2E2E3 borders) with zero heavy drop shadows.",
    "Reserve coral red (#F56565 / #C93B3B) exclusively for the brand ring, primary hero CTA pill, sponsor button, and active playground toggles.",
    "Embed interactive utility controls directly inside the landing page (live icon color, stroke width, and size sliders) alongside a clean grid preview.",
    "Use a compact 64px top bar integrating global Ctrl+K search directly beside concise navigation links."
  ],
  rulesZh: [
    "画布严格保持极简中性（纯白底 #FFFFFF + 冷灰平卡 #F6F6F7 + 1px 细线 #E2E2E3），全程零厚重投影。",
    "珊瑚红（#F56565 / #C93B3B）仅用于品牌双环、首屏主胶囊按钮、赞助按钮与调试器激活态。",
    "把核心实用工具直接嵌入首页（颜色、描边粗细与尺寸实时滑块），配以整齐图标网格即时预览。",
    "采用紧凑 64px 顶栏，将全局 Ctrl+K 搜索框自然并入精简主导航右侧。"
  ],
  antiAiRulesEn: [
    "NEVER flood this clean documentation layout with purple gradients or glowing SaaS hero orbs.",
    "NEVER replace the crisp 1px #E2E2E3 card borders with heavy blurred shadows.",
    "NEVER mix decorative display serifs into an engineering icon system grounded in Inter.",
    "NEVER use pure #000000 ink where soft VitePress charcoal #3C3C43 gives gentler reading contrast."
  ],
  antiAiRulesZh: [
    "严禁在清爽文档式布局里堆砌紫粉渐变或发光 SaaS 球体。",
    "严禁用厚重模糊投影替代利落的 1px #E2E2E3 卡片细描边。",
    "严禁在以 Inter 为骨架的工程图标库里混入花哨衬线大字。",
    "严禁粗暴使用死黑 #000000 正文，保留柔和石墨灰 #3C3C43 阅读层级。"
  ],
  scraped: lucideScrapedData
};
