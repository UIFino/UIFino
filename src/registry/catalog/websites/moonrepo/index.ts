import type { CatalogBrandSpec } from "@/core/design-md";
import { moonrepoScrapedData } from "./scraped";

export const moonrepoSpec: CatalogBrandSpec = {
  id: "moonrepo",
  slug: "moonrepo.dev",
  siteUrl: "https://moonrepo.dev",
  name: "moonrepo",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/moonrepo/cover.webp",
  logoUrl: "/catalog/moonrepo/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "monorepo", "violet", "docusaurus", "rust"],
  shortTagsZh: ["研发效能台", "黑底皇家紫", "双产品结构", "清晰文档站"],
  shortTagsEn: ["Dev Platform", "Royal Violet", "Dual Suite", "Clear Docs"],
  goodForZh: ["开源工具站", "技术文档页", "构建平台网", "多产品门户"],
  goodForEn: ["OSS Tooling", "Tech Docs", "Build Suite", "Product Hub"],
  notForZh: ["暖调生活站", "食品零售页", "极简白纸风"],
  notForEn: ["Warm Life", "Food Retail", "Plain Paper"],
  summaryZh:
    "干练清晰的黑紫双拼开源工具美学：首屏 43.8% 纯黑（#000000）搭配纯白与冷雾蓝灰（#E5E9F1）产品功能带，全局采用 Plus Jakarta Sans 字体与标志性皇家紫（#4A2EC6）主按钮，文档页清爽易读。",
  summaryEn:
    "Clean black-and-violet open-source tooling suite pitting a stark #000000 hero against crisp #FFFFFF and #E5E9F1 cool-mist product bands, unified by Plus Jakarta Sans typography and surgical #4A2EC6 royal-violet actions.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Plus Jakarta Sans",
    body: "Plus Jakarta Sans",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "black-mist-royal-violet-monorepo-platform",
  ctaLabel: "Learn more",
  light: {
    canvas: "#FFFFFF",
    surface: "#E5E9F1",
    elevated: "#FFFFFF",
    border: "#D6D6E7",
    ink: "#1C1E21",
    muted: "#565B64",
    accent: "#4A2EC6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090A10",
    surface: "#141622",
    elevated: "#1E2133",
    border: "#2E324D",
    ink: "#F1EEFE",
    muted: "#A6A3C4",
    accent: "#9F8FFF",
    accentFg: "#090A10"
  },
  rules: [
    "Frame the opening brand statement on pure #000000 black, transitioning immediately to crisp #FFFFFF and cool-mist #E5E9F1 sections for readability.",
    "Reserve royal violet (#4A2EC6 with white text on light, #9F8FFF with #090A10 ink on dark) strictly for primary CTAs and inline links.",
    "Use Plus Jakarta Sans cleanly across display headings and body prose paired with JetBrains Mono for CLI examples.",
    "Keep card corners crisp at 6px–8px with faint #D6D6E7 borders and zero heavy drop shadows."
  ],
  rulesZh: [
    "首屏以纯黑（#000000）定调品牌，随后迅速切回纯白与冷雾蓝灰（#E5E9F1）保障高可读阅读。",
    "皇家紫（浅色 #4A2EC6 配白字，暗色 #9F8FFF 配深黑字 #090A10）仅用于主按钮与关键链接。",
    "全站标题与正文统一采用 Plus Jakarta Sans，命令行示例统一使用 JetBrains Mono。",
    "卡片严格维持 6px–8px 圆角配 #D6D6E7 细边，杜绝厚重阴影干扰。"
  ],
  antiAiRulesEn: [
    "NEVER drown entire documentation matrices in loud neon purple glows — keep docs serene and light.",
    "NEVER put white labels directly on pale #9F8FFF lavender dark-mode buttons — pair dark #090A10 ink.",
    "NEVER inflate crisp 6px–8px radii into oversized rounded bubbles.",
    "NEVER clutter compact landing pages with excessive marketing carousels or popups."
  ],
  antiAiRulesZh: [
    "严禁在文档矩阵区大面积铺满紫霓虹光晕，保持文档页面清爽易读。",
    "严禁在暗色模式浅紫（#9F8FFF）按钮上放白字，必须用深黑 #090A10 前景字。",
    "严禁用臃肿大圆角气泡削弱 6px–8px 的清爽工程感。",
    "严禁在精悍首页堆砌冗余轮播图或广告弹窗。"
  ],
  scraped: moonrepoScrapedData
};
