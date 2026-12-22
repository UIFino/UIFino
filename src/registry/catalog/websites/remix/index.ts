import type { CatalogBrandSpec } from "@/core/design-md";
import { remixScrapedData } from "./scraped";

export const remixSpec: CatalogBrandSpec = {
  id: "remix",
  slug: "remix.run",
  siteUrl: "https://docs.remix.run/",
  name: "Remix 3 Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/remix/cover.jpg",
  logoSvg: "<svg width=\"144\" height=\"144\" viewBox=\"0 0 144 144\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"144\" height=\"144\" rx=\"72\" fill=\"black\"/>\n<g clip-path=\"url(#clip0_2008_2428)\">\n<path d=\"M102.763 51.2382L102.762 51.2391V51.2401C113.767 51.2402 121.369 56.1787 119.744 62.2714L118.643 66.3973C117.017 72.4901 106.778 77.4286 95.7734 77.4286H94.6475L117.765 92.5868H80.6504L61.9629 78.163C61.2148 77.6833 60.3465 77.4286 59.459 77.4286H28.2197L31.1631 66.3954H85.8799C87.9367 66.3954 89.8519 65.4721 90.1562 64.3329H90.1572C90.4613 63.1935 89.0394 62.2694 86.9814 62.2694H32.2646L35.207 51.2382H102.763ZM54.1865 81.2362C55.2231 81.2363 55.9785 82.2245 55.71 83.2303L53.2139 92.5858H24.1768L27.2041 81.2362H54.1865Z\" fill=\"white\"/>\n</g>\n<defs>\n<clipPath id=\"clip0_2008_2428\">\n<rect width=\"96\" height=\"41.5862\" fill=\"white\" transform=\"translate(24 51.2069)\"/>\n</clipPath>\n</defs>\n</svg>",
  platformLabel: "Web · Developer documentation",
  category: "DevTools",
  tags: [
    "framework documentation",
    "remix v3.5.0",
    "code examples",
    "motion guide",
    "chapter navigation"
  ],
  shortTagsZh: [
    "框架文档",
    "浅灰书页",
    "折叠索引",
    "代码示例"
  ],
  shortTagsEn: [
    "Framework docs",
    "Paper tone",
    "Reading rails",
    "Code examples"
  ],
  goodForZh: [
    "开发文档",
    "动效指南",
    "路由说明"
  ],
  goodForEn: [
    "Developer docs",
    "Motion guides",
    "Routing examples"
  ],
  notForZh: [
    "促销落地",
    "实时监控",
    "商品陈列"
  ],
  notForEn: [
    "Sales pages",
    "Live dashboards",
    "Product grids"
  ],
  summaryZh: "现行 Remix v3.5.0 官文入门、动效与路由三页。浅灰导航围住纸白正文，手机折叠索引。浅色实拍，深色为适配。署名：/catalog/remix/ATTRIBUTION.txt。",
  summaryEn: "Current Remix v3.5.0 docs: introduction, motion, and routing. A cool gray shell surrounds white reading areas; mobile collapses the rails. Light is captured; dark is adapted. Attribution: /catalog/remix/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Noto Sans",
    mono: "Liberation Mono",
    tracking: "-0.66px",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px",
    "8px",
    "16px"
  ],
  defaultRadius: "8px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    32,
    48,
    52
  ],
  archetype: "quiet-framework-docs",
  ctaLabel: "Search",
  light: {
    canvas: "#F3F5F7",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#D9DEE5",
    ink: "#1B1B1F",
    muted: "#555D69",
    accent: "#0074C0",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#181C22",
    surface: "#22272E",
    elevated: "#2B323A",
    border: "#495461",
    ink: "#F0F4F9",
    muted: "#B0BFCC",
    accent: "#92B6FF",
    accentFg: "#121B2C"
  },
  rulesZh: [
    "桌面使用 88px 全局顶栏，手机降为 64px，再放章节与提纲控制。",
    "正文标题 44px/50.6px，在约 708px 的桌面阅读列保留明显层级。",
    "复制代码动作保持小型，位置贴近代码块，不占用独立段落。",
    "桌面搜索框独立在章节栏顶部，手机收为图标入口。"
  ],
  rules: [
    "Use an 88px global desktop bar and 64px on phones, followed by contextual controls.",
    "Give the 44px/50.6px title room in the roughly 708px desktop reading column.",
    "Keep a small copy action inside the code surface rather than in a separate band.",
    "Give desktop search its own field above the chapters; use a compact icon control on mobile."
  ],
  antiAiRulesZh: [
    "不要使用营销大图打断正文；标题、导航和示例就足够分层。",
    "不要把侧边两列缩进手机；使用原生折叠章节与页内提纲。",
    "不要把所有交互染成高饱和色，保持安静的阅读底色。",
    "不要堆叠几个重投影代码卡；用位置和浅底区分它们。"
  ],
  antiAiRulesEn: [
    "Do not interrupt reference prose with hero marketing; title, navigation and examples provide structure.",
    "Do not squeeze both side rails onto phones; use native chapter and outline disclosure.",
    "Do not saturate every action; keep the reading surface quiet.",
    "Do not stack heavily shadowed code cards; use position and pale surfaces instead."
  ],
  scraped: remixScrapedData
};
