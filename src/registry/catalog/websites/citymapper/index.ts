import type { CatalogBrandSpec } from "@/core/design-md";
import { citymapperScrapedData } from "./scraped";

export const citymapperSpec: CatalogBrandSpec = {
  id: "citymapper",
  slug: "citymapper.com",
  siteUrl: "https://citymapper.com",
  name: "Citymapper",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/citymapper/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="6.45" y="6.45" width="45.09" height="45.09" rx="10.8" fill="#37AB2F"/><path d="M17.47 31.15C18.66 31.15 19.62 30.18 19.62 29C19.62 27.82 18.66 26.85 17.47 26.85C16.28 26.85 15.32 27.82 15.32 29C15.32 30.18 16.28 31.15 17.47 31.15Z" fill="#FFFFFF"/><path d="M40.53 31.15C41.72 31.15 42.68 30.18 42.68 29C42.68 27.82 41.72 26.85 40.53 26.85C39.34 26.85 38.38 27.82 38.38 29C38.38 30.18 39.34 31.15 40.53 31.15Z" fill="#FFFFFF"/><path d="M30.35 30.64H23.89C23 30.64 22.29 29.9 22.29 29C22.29 28.1 23 27.36 23.89 27.36L30.35 27.37L28.36 25.31C27.74 24.67 27.74 23.64 28.36 23C28.98 22.35 30.01 22.35 30.63 23L35.32 27.84C35.62 28.15 35.78 28.57 35.78 29C35.78 29.43 35.62 29.85 35.32 30.16L30.63 35C30.33 35.32 29.92 35.49 29.5 35.49C29.07 35.49 28.67 35.32 28.36 35C27.74 34.36 27.74 33.33 28.36 32.69L30.35 30.64Z" fill="#FFFFFF"/></svg>',
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["light", "transit", "wayfinding", "green", "steel-blue", "clean-bands"],
  shortTagsZh: ["桌面网站", "生活出行", "地铁换乘", "信号绿调"],
  shortTagsEn: ["Website", "Wayfinding", "Transit Green", "Flat Bands"],
  goodForZh: ["城市交通网", "地图导航页", "出行工具端", "更新资讯流"],
  goodForEn: ["Transit Utilities", "City Maps", "Commuter Apps", "Product News"],
  notForZh: ["奢华杂志站", "极客黑终端", "重阴影电商"],
  notForEn: ["Luxury Print", "Dark Dev Consoles", "Heavy Drop Shadows"],
  summaryZh:
    "以极具辨识度的交通信号绿（#37AB2F）与钢青蓝（#417193）满幅色带串联路线规划器、App 展示与全球城市地图，搭配 940px 居中窄栏与柔和圆角 Proxima Soft 字体，清爽高效零多余装饰。",
  summaryEn:
    "Stacks unmistakable transit-green (#37AB2F) and steel-blue (#417193) full-bleed bands over pure white (#FFFFFF) and a tight 940px editorial column, anchored by friendly Proxima Soft typography and flat utility UI.",
  openFontAlt: "Plus Jakarta Sans + DM Sans",
  fonts: {
    display: "proxima-soft",
    body: "proxima-soft",
    mono: "DM Sans",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "signal-green-stacked-civic-wayfinding",
  ctaLabel: "GO",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#EDF7EC",
    border: "#E5E5E5",
    ink: "#383838",
    muted: "#595959",
    accent: "#267B20",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121814",
    surface: "#1B241E",
    elevated: "#243128",
    border: "#324438",
    ink: "#F6F6F6",
    muted: "#B5C2B8",
    accent: "#4CD442",
    accentFg: "#121814"
  },
  rules: [
    "Structure marketing pages as stacked flat full-bleed color bands (#417193 steel blue for planning, #37AB2F green for mobile apps, #FFFFFF for world maps, #F6F6F6 for news).",
    "Constrain text and card grids to a compact 940px centered column for crisp commuter scan speed across desktop and mobile.",
    "Pair rounded geometric sans-serif type (Plus Jakarta Sans / DM Sans) with zero drop shadows and simple 1px #E5E5E5 news card borders.",
    "Use deepened #267B20 green with white text for light-mode buttons (or bright #4CD442 with #121814 ink in dark mode) to exceed 5:1 WCAG contrast."
  ],
  rulesZh: [
    "采用无阴影满幅平铺色带划分功能层级：钢青蓝（#417193）承接路线查询，交通绿（#37AB2F）聚焦客户端下载，浅雾灰（#F6F6F6）承接新闻流。",
    "内容宽度严格收敛至 940px 居中窄栏，确保通勤场景下桌面端与移动端皆能一秒抓重点。",
    "字体选用圆润亲和的几何无衬线（开源平替 Plus Jakarta Sans / DM Sans），新闻卡片仅用 1px #E5E5E5 细框与零投影。",
    "浅底交互按钮将绿色加深至 #267B20 配白字（暗底则用 #4CD442 配深松黑 #121814），保证对比度稳超 5:1。"
  ],
  antiAiRulesEn: [
    "NEVER drown Citymapper's clean civic green wayfinding aesthetic in dark glassmorphic blur cards or neon gradients.",
    "NEVER add heavy drop shadows around stacked full-width color bands or news thumbnails.",
    "NEVER place low-contrast white micro-text over bright #37AB2F light-green buttons.",
    "NEVER inflate the compact 940px editorial rhythm into sprawling edge-to-edge bento dashboards."
  ],
  antiAiRulesZh: [
    "严禁用暗色毛玻璃渐变卡片破坏 Citymapper 清爽可靠的城市交通导视美学。",
    "严禁给满幅色带或新闻缩略图附加厚重黑灰投影。",
    "严禁在明亮草绿按钮上使用对比度不足的小号纯白文字。",
    "严禁把克制紧凑的 940px 居中栏拉成松散杂乱的全屏数据看板。"
  ],
  scraped: citymapperScrapedData
};
