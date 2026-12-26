import type { CatalogBrandSpec } from "@/core/design-md";
import { threeBlueOneBrownScrapedData } from "./scraped";

export const threeBlueOneBrownSpec: CatalogBrandSpec = {
  id: "3blue1brown",
  slug: "3blue1brown.com",
  siteUrl: "https://www.3blue1brown.com",
  name: "3Blue1Brown",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/3blue1brown/cover.webp",
  logoUrl: "/catalog/3blue1brown/logo.svg",
  platformLabel: "Web · Visual Mathematics Studio",
  category: "Education",
  tags: ["education", "math", "visualization", "serif", "minimal", "theater"],
  shortTagsZh: ["数学可视化", "暗黑剧场屏", "宽松衬线文", "虹膜蓝褐标"],
  shortTagsEn: ["Visual Math", "Dark Theater", "Airy Serif", "Iris Emblem"],
  goodForZh: ["数理科普站", "互动课程网", "论文解释页", "学术博客站"],
  goodForEn: ["Math Essays", "Course Hubs", "Paper Explainers", "Science Blogs"],
  notForZh: ["重型电商站", "喧闹社交网", "闪促广告页"],
  notForEn: ["Dense Shops", "Loud Social", "Flash Promos"],
  summaryZh:
    "知名视觉数学教育品牌 3Blue1Brown 的标志性美学：首屏采用纯黑（#000000）剧场画布突出蓝褐虹膜徽标与几何动画，正文无缝切换至清爽 #FAFAFA 纸感底板，配合 2.0 倍行高的宽松衬线阅读与 #006CA8 数学蓝按钮，兼具学术诗意与极致克制。",
  summaryEn:
    "Signature visual-mathematics aesthetic pairing a pure #000000 theater hero and blue-brown iris emblem with a calm #FAFAFA reading canvas, generous 2.0 line-height Source Serif 4 prose, and crisp #006CA8 blue supporter actions.",
  openFontAlt: "Source Serif 4 + Inter + JetBrains Mono",
  fonts: {
    display: "Figtree Variable",
    body: "Source Serif 4 Variable",
    mono: "JetBrains Mono",
    tracking: "0.05em",
    serif: true
  },
  radiusScale: ["8px", "10px", "999px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "dark-theater-visual-math-journal",
  ctaLabel: "Become a Supporter",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#EFF6FB",
    border: "#DCDCE0",
    ink: "#111114",
    muted: "#57575F",
    accent: "#006CA8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0E1116",
    elevated: "#171C24",
    border: "#2D3542",
    ink: "#FFFFFF",
    muted: "#A9B4C2",
    accent: "#74C0E3",
    accentFg: "#000000"
  },
  rules: [
    "Open with a stark #000000 theater stage so colorful mathematical animations glow cleanly without UI clutter.",
    "Transition to airy #FAFAFA alabaster surfaces below the fold for calm, distraction-free essay and lesson browsing.",
    "Pair light, slightly tracked sans headings (Inter) with generous 2.0 line-height Source Serif 4 prose for textbook readability.",
    "Reserve #006CA8 light-mode blue (and #74C0E3 iris sky blue in dark mode) strictly for links and primary support buttons."
  ],
  rulesZh: [
    "首屏坚持纯黑（#000000）剧场画布，让几何动画与公式可视化成为唯一视觉焦点。",
    "滚过首屏后无缝切换至清爽 #FAFAFA 纸感底板，确保长篇数学阅读与课程检索零压迫。",
    "微宽字距无衬线小标（Inter）搭配 2.0 倍行高的宽松衬线正文（Source Serif 4），呈现出版级质感。",
    "亮模式克制使用高对比数学蓝（#006CA8），暗模式对应虹膜天蓝（#74C0E3）搭配纯黑文字。"
  ],
  antiAiRulesEn: [
    "NEVER flood clean math surfaces with glowing neon purple, cyan haze, or generic sci-fi grids.",
    "NEVER tighten serif essay prose below 1.7 line-height; breathing room defines the journal mood.",
    "NEVER layer heavy drop shadows or rounded glass pills over black mathematical animation frames.",
    "NEVER place white text on bright #74C0E3 dark-mode iris blue buttons; always use #000000 ink."
  ],
  antiAiRulesZh: [
    "严禁在纯净数学画布上堆砌霓虹紫光、赛博雾气或廉价科幻网格。",
    "严禁将衬线正文行高压缩至 1.7 以下，舒朗留白是学术杂志感的核心。",
    "严禁给黑底数学视频帧叠加厚重投影或浮夸玻璃拟态胶囊。",
    "严禁在暗模式天蓝 #74C0E3 按钮上放白字，必须配高对比纯黑 #000000。"
  ],
  scraped: threeBlueOneBrownScrapedData
};
