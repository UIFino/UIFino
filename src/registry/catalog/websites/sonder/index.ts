import type { CatalogBrandSpec } from "@/core/design-md";
import { sonderScrapedData } from "./scraped";

export const sonderSpec: CatalogBrandSpec = {
  id: "sonder",
  slug: "sonder.com",
  siteUrl: "https://www.sonder.com",
  name: "Sonder",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/sonder/cover.webp",
  logoUrl: "/catalog/sonder/logo.png",
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["light", "hospitality", "boutique", "warm-linen", "navy", "editorial-serif"],
  shortTagsZh: ["桌面网站", "生活出行", "公寓酒店", "暖米深蓝"],
  shortTagsEn: ["Website", "Hospitality", "Warm Linen", "Deep Navy"],
  goodForZh: ["精品酒店网", "房源筛选页", "城市旅宿站", "杂志预订端"],
  goodForEn: ["Boutique Stays", "Property Grids", "City Guides", "Booking Flows"],
  notForZh: ["赛博暗黑盘", "快销促销页", "极客控制台"],
  notForEn: ["Neon Dark UI", "Flash-Sale Retail", "Dev Consoles"],
  summaryZh:
    "以逾 67% 温润亚麻米白（#F4EFE6）铺陈全站呼吸节奏，搭配古典 Prata 衬线大标题（58px）、深海军蓝（#14213D）主墨与 8px 精致筛选按钮，穿插高质感城市公寓实拍与 8% 透明度细框，展现杂志级精品旅宿格调。",
  summaryEn:
    "Anchors 67%+ of surfaces in warm linen (#F4EFE6), pairing classical 58px Prata serif headlines with deep navy (#14213D) ink, crisp 8px buttons, and 8%-opacity hairline property cards.",
  openFontAlt: "Playfair Display + Inter",
  fonts: {
    display: "Prata",
    body: "Inter",
    mono: "Inter",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: ["0px", "8px", "10px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-linen-navy-editorial-boutique-stays",
  ctaLabel: "Explore stays",
  light: {
    canvas: "#F4EFE6",
    surface: "#FFFFFF",
    elevated: "#FBF8F2",
    border: "#DDD5C7",
    ink: "#14213D",
    muted: "#475569",
    accent: "#14213D",
    accentFg: "#FBF8F2"
  },
  dark: {
    canvas: "#0F182D",
    surface: "#14213D",
    elevated: "#1E2F54",
    border: "#2E4370",
    ink: "#FBF8F2",
    muted: "#B4C2D9",
    accent: "#F4EFE6",
    accentFg: "#14213D"
  },
  rules: [
    "Ground 65%+ of viewport area in warm #F4EFE6 linen stone paired with #14213D deep navy typography and occasional full-bleed navy travel bands.",
    "Set hero (58px) and section headings (52px) in classical 400-weight editorial serif (Playfair Display fallback) with tight -0.015em tracking and subtle italic emphasis words.",
    "Keep property stay cards crisp on pure #FFFFFF white with 1px rgba(20, 33, 61, 0.08) hairlines, 10px corners, and zero heavy drop shadows.",
    "Style city tabs and booking buttons cleanly at 8px corner radius in solid #14213D navy paired with warm #FBF8F2 ivory text."
  ],
  rulesZh: [
    "全站三分之二以上画布采用温润亚麻米白（#F4EFE6）配深海军蓝（#14213D）墨色，穿插深蓝场景通栏形成稳重翻页感。",
    "主标题（58px）与章节标题（52px）采用 400 字重古典衬线（开源平替 Playfair Display），字距收紧至 -0.015em 并善用斜体点睛词。",
    "房源展示卡片采用纯白底板与 1px rgba(20,33,61,0.08) 轻透细框、10px 克制圆角，零厚重阴影。",
    "城市筛选标签与预约主钮统一采用 8px 圆角深海军蓝 #14213D 配暖白字 #FBF8F2，精致稳妥。"
  ],
  antiAiRulesEn: [
    "NEVER replace Sonder's warm #F4EFE6 linen and #14213D navy palette with bright coral OTA reds or cold pure-gray grids.",
    "NEVER plaster glowing discount badges, star-rating ribbons, or urgent countdown timers across architectural hotel photos.",
    "NEVER swap the classical 400-weight editorial serif headlines for heavy bold geometric sans-serif headings.",
    "NEVER inflate the restrained 8px navy city buttons into oversized neon-gradient pills."
  ],
  antiAiRulesZh: [
    "严禁用刺眼廉价的红橙促销 OTA 色或冰冷纯灰网格替代温润亚麻米白 #F4EFE6 加深海军蓝 #14213D。",
    "严禁在精品建筑实拍房源图上贴满限时降价标签、倒计时或花哨角标。",
    "严禁将优雅的 400 字重古典衬线大标换成粗笨千篇一律的几何黑体。",
    "严禁把克制的 8px 深蓝城市按钮改成臃肿发光的大圆角渐变胶囊。"
  ],
  scraped: sonderScrapedData
};
