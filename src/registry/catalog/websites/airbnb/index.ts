import type { CatalogBrandSpec } from "@/core/design-md";
import { airbnbScrapedData } from "./scraped";

export const airbnbSpec: CatalogBrandSpec = {
  id: "airbnb",
  slug: "airbnb",
  siteUrl: "https://www.airbnb.com",
  name: "Airbnb",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/airbnb/cover.jpg",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 2.2c-1.4 0-2.6.8-3.4 2.3L3.7 14c-.6 1.2-.9 2.2-.9 3.1 0 2.6 2 4.7 4.7 4.7 1.8 0 3.3-.9 4.5-2.3 1.2 1.4 2.7 2.3 4.5 2.3 2.7 0 4.7-2.1 4.7-4.7 0-.9-.3-1.9-.9-3.1L15.4 4.5C14.6 3 13.4 2.2 12 2.2Zm0 14.3c-1.4-1.6-2.5-3.6-2.5-5.1 0-1.4 1-2.4 2.5-2.4s2.5 1 2.5 2.4c0 1.5-1.1 3.5-2.5 5.1Zm4.5 3.3c-1.3 0-2.4-.7-3.4-1.8 1.5-1.8 2.9-4.3 2.9-6.6 0-2.4-1.8-4.2-4-4.2s-4 1.8-4 4.2c0 2.3 1.4 4.8 2.9 6.6-1 1.1-2.1 1.8-3.4 1.8-1.6 0-2.8-1.2-2.8-2.8 0-.6.2-1.4.7-2.3l4.9-9.5c.5-1 1.1-1.5 1.7-1.5s1.2.5 1.7 1.5l4.9 9.5c.5.9.7 1.7.7 2.3 0 1.6-1.2 2.8-2.8 2.8Z\" fill=\"#FF385C\"/></svg>",
  platformLabel: "Global Travel & Stays Marketplace",
  category: "Consumer & Travel",
  tags: [
    "Travel",
    "Marketplace",
    "Warm Light",
    "Photo Grid",
    "Consumer"
  ],
  shortTagsZh: [
    "纯净暖白画布",
    "Rausch 珊瑚红",
    "高密摄影卡片墙",
    "胶囊搜索栏"
  ],
  shortTagsEn: [
    "Pure White Canvas",
    "Rausch Coral",
    "Photo Card Wall",
    "Pill Search Bar"
  ],
  goodForZh: [
    "住宿与本地体验双边市场",
    "摄影主导型高频检索电商与出行平台",
    "需要极高信任感与温和留白的生活消费产品"
  ],
  goodForEn: [
    "Two-sided hospitality & local experience marketplaces",
    "Photo-first high-frequency discovery platforms",
    "Consumer lifestyle products prioritizing trust and airy legibility"
  ],
  notForZh: [
    "需要高密度数据表格与暗黑终端体验的开发者后台",
    "重工业赛博朋克或高饱和霓虹风格品牌"
  ],
  notForEn: [
    "Dense developer consoles or dark-mode trading terminals",
    "Cyberpunk or neon-heavy experimental sites"
  ],
  summaryZh: "Airbnb 官网以 60% 纯白画布 (#FFFFFF) 与 30.6% 浅暖灰分隔面 (#F7F7F7) 搭建高信任摄影卡片网格，配合极具辨识度的胶囊聚合搜索栏与 Airbnb Cereal VF 柔和无衬线字体，仅在品牌徽标与核心检索按钮处点亮 Rausch 珊瑚红 (#DA1249 / #FF385C)。",
  summaryEn: "Airbnb pairs a 60% pure white canvas (#FFFFFF) and 30.6% soft warm gray surface (#F7F7F7) with dense photographic listing carousels, its signature pill search bar, and Airbnb Cereal VF typography—reserving Rausch coral (#DA1249 / #FF385C) strictly for the mark and primary search action.",
  openFontAlt: "Plus Jakarta Sans / DM Sans",
  fonts: {
    display: "Plus Jakarta Sans",
    body: "DM Sans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "16px",
    "9999px"
  ],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 20, 24, 36, 64],
  archetype: "marketplace-grid",
  ctaLabel: "Search Stays",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#FFFFFF",
    border: "#DDDDDD",
    ink: "#222222",
    muted: "#6C6C6C",
    accent: "#DA1249",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1E1E1E",
    elevated: "#262626",
    border: "#333333",
    ink: "#F7F7F7",
    muted: "#A3A3A3",
    accent: "#FF385C",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Keep 90%+ of the viewport pure white (#FFFFFF) and soft gray (#F7F7F7) so listing photography carries all color energy.",
    "Reserve Rausch crimson/coral (#DA1249 / #FF385C) strictly for the brand mark and primary search/booking CTAs—never flood banners with coral.",
    "Use 16px–20px rounded image thumbnails with floating frosted 'Guest favorite' badges and clean 2-line metadata (#222222 title, #6C6C6C price/rating).",
    "Anchor top navigation with a centered pill-shaped multi-segment search bar separated by 1px #DDDDDD dividers."
  ],
  rulesZh: [
    "90% 以上视口保持纯白 (#FFFFFF) 与浅灰 (#F7F7F7)，让实拍房源与目的地摄影承担全部色彩张力。",
    "Rausch 珊瑚红 (#DA1249 / #FF385C) 严格克制地用于品牌标识与核心搜索/预订按钮，禁止大面积铺底。",
    "房源与体验卡片统一 16px–20px 大圆角实拍图，叠放半透明胶囊徽章，下方保持 #222222 主标题 + #6C6C6C 价格评分双行极简排版。",
    "顶部导航以居中三段式大胶囊搜索框为视觉重心，段间用 1px #DDDDDD 细线分隔并配精致轻投影。"
  ],
  antiAiRulesEn: [
    "Avoid purple/blue SaaS gradients or generic stock 3D blobs behind the search bar.",
    "Do not wrap every photographic listing card in heavy drop shadows or bordered boxes—let rounded photos sit directly on #FFFFFF.",
    "Avoid tiny multi-badge clutter below listing photos; limit metadata to title, price/nights, and star rating."
  ],
  antiAiRulesZh: [
    "禁止在搜索区背景添加紫蓝 SaaS 渐变或通用 3D 装饰球。",
    "不要给每张实拍房源卡片叠加厚重投影或粗边框，直接让大圆角照片干净落在 #FFFFFF 画布上。",
    "避免在照片下方堆砌五颜六色的促销标签，仅保留标题、价格晚数与星级评分三项核心信息。"
  ],
  scraped: airbnbScrapedData
};
