import type { CatalogBrandSpec } from "@/core/design-md";
import { baseUiScrapedData } from "./scraped";

export const baseUiSpec: CatalogBrandSpec = {
  id: "base-ui",
  slug: "base-ui.com",
  siteUrl: "https://base-ui.com",
  name: "Base UI",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/base-ui/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 24" fill="currentColor"><path d="M9.5001 7.01537C9.2245 6.99837 9 7.22385 9 7.49999V23C13.4183 23 17 19.4183 17 15C17 10.7497 13.6854 7.27351 9.5001 7.01537Z"/><path d="M8 9.8V12V23C3.58172 23 0 19.0601 0 14.2V12V1C4.41828 1 8 4.93989 8 9.8Z"/></svg>',
  platformLabel: "Web · Headless UI Library",
  category: "Design",
  tags: ["design", "design-system", "headless-ui", "swiss", "minimal"],
  shortTagsZh: ["桌面网站", "设计创意", "瑞士极简风", "无样式组件"],
  shortTagsEn: ["Website", "Design", "Swiss Minimal", "Unstyled UI"],
  goodForZh: ["设计系统站", "组件库官网", "开源文档页", "排印作品集"],
  goodForEn: ["Design Systems", "UI Libraries", "OSS Docs", "Type Sites"],
  notForZh: ["游戏营销页", "重度电商站", "赛博风海报"],
  notForEn: ["Game Promos", "Heavy Retail", "Cyber Posters"],
  summaryZh:
    "由 Radix、Floating UI 与 Material UI 作者联手打造的 Base UI 瑞士极简官网：97.1% 温润浅纸白（#FCFCFC）画布、克制炭墨（#2E2E2E）与单像素横线表格，零多余装饰与色彩干扰，展现极致无样式组件气质。",
  summaryEn:
    "Crafted by the creators of Radix, Floating UI, and Material UI, Base UI exemplifies Swiss restraint: 97.1% #FCFCFC paper canvas, #2E2E2E ink, hairline horizontal tables, and zero decorative color or shadows.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "die grotesk b",
    body: "die grotesk a",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "6px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "swiss-editorial-design-system",
  ctaLabel: "Documentation",
  light: {
    canvas: "#FCFCFC",
    surface: "#F3F3F3",
    elevated: "#FFFFFF",
    border: "#D4D4D4",
    ink: "#2E2E2E",
    muted: "#666666",
    accent: "#171717",
    accentFg: "#FCFCFC"
  },
  dark: {
    canvas: "#111111",
    surface: "#1B1B1B",
    elevated: "#242424",
    border: "#383838",
    ink: "#F0F0F0",
    muted: "#A3A3A3",
    accent: "#F5F5F5",
    accentFg: "#111111"
  },
  rules: [
    "Reserve over 95% of the page for warm paper #FCFCFC canvas and crisp #2E2E2E typography with zero gradients or accent rainbows.",
    "Structure team rosters, partner logos, and FAQ disclosures using pure single-pixel horizontal rules instead of boxed cards.",
    "Maintain disciplined asymmetric editorial columns (left label / heading, right narrative or directory list) with generous vertical air.",
    "Keep the geometric Base UI B-mark rendered strictly in currentColor so it transitions cleanly across light and dark modes."
  ],
  rulesZh: [
    "95% 以上面积留给温润浅纸白（#FCFCFC）画布与克制炭墨（#2E2E2E）文字，彻底杜绝渐变与杂色干扰。",
    "团队名录、合作品牌与 FAQ 均使用单像素水平细线分隔，严禁套用圆角阴影卡片。",
    "遵循严谨的不对称编辑双栏秩序（左侧标题/标签、右侧叙事正文与列表），保持充裕纵向呼吸感。",
    "几何双叶 B 标严格使用 currentColor 渲染，确保深浅双模下均锐利清晰。"
  ],
  antiAiRulesEn: [
    "NEVER inject purple SaaS glow gradients, hero badges, or rounded glassmorphism cards into this Swiss grid.",
    "NEVER inflate button sizes into chunky bright pills; plain underlined links carry the entire navigation.",
    "NEVER crowd horizontal FAQ tables with filled zebra stripes or heavy boxed borders.",
    "NEVER use pure harsh #000000 when soft charcoal #2E2E2E establishes gentler editorial hierarchy."
  ],
  antiAiRulesZh: [
    "严禁在该瑞士极简网格中塞入紫蓝发光渐变、浮夸徽章或毛玻璃卡片。",
    "严禁把朴素文本箭头链接改成笨重高饱和度彩色胶囊按钮。",
    "严禁给水平细线表格添加厚重外框或花哨斑马纹底色。",
    "严禁粗暴使用死黑 #000000 替代柔和克制的 #2E2E2E 炭墨正文。"
  ],
  scraped: baseUiScrapedData
};
