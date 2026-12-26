import type { CatalogBrandSpec } from "@/core/design-md";
import { resyScrapedData } from "./scraped";

export const resySpec: CatalogBrandSpec = {
  id: "resy",
  slug: "resy.com",
  siteUrl: "https://resy.com",
  name: "Resy",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/resy/cover.webp",
  logoUrl: "/catalog/resy/logo.png",
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["light", "dining", "editorial", "minimal", "signal-red", "city-guide"],
  shortTagsZh: ["桌面网站", "生活出行", "极简留白", "番茄红点睛"],
  shortTagsEn: ["Website", "Dining Guide", "Editorial", "Signal Red"],
  goodForZh: ["餐厅预订网", "城市指南页", "美食杂志站", "本地生活页"],
  goodForEn: ["Dining Guides", "Booking Apps", "City Discovery", "Food Magazines"],
  notForZh: ["暗黑开发者", "加密仪表盘", "科技硬件站"],
  notForEn: ["Dark Dev Tools", "Crypto Dash", "Tech Hardware"],
  summaryZh:
    "以高达 90.8% 纯白画布与 1px #EAEAEA 极细灰框打造如精品城市美食杂志般的清爽订座体验，主标题采用紧凑粗体无衬线，全站克制使用招牌番茄红（#EB1700）徽标/通栏与钴蓝（#336DDE）预订操作。",
  summaryEn:
    "Lets high-appetite dining photography breathe across a 90.8% pure-white gallery framed by 1px #EAEAEA hairlines, punctuated sparingly by signature Resy red (#EB1700) and cobalt-blue (#336DDE) booking cues.",
  openFontAlt: "Plus Jakarta Sans + Public Sans",
  fonts: {
    display: "Beatrice",
    body: "GT America",
    mono: "Public Sans",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "gallery-white-editorial-dining-signal-red",
  ctaLabel: "Log in",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#FFFFFF",
    border: "#EAEAEA",
    ink: "#2A2A2A",
    muted: "#666666",
    accent: "#D91500",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1C1C1C",
    elevated: "#262626",
    border: "#3A3A3A",
    ink: "#F5F5F5",
    muted: "#A6A6A6",
    accent: "#FF6352",
    accentFg: "#121212"
  },
  rules: [
    "Reserve 90%+ of page area for pure #FFFFFF gallery whitespace so colorful plated restaurant photography carries the emotional warmth.",
    "Use crisp 1px #EAEAEA hairlines and compact 4px–8px corners instead of drop shadows to organize curated rankings and search controls.",
    "Deploy signature Resy red (#EB1700 / #D91500) selectively for the brand badge, login outline, and mobile app promo band, paired with #336DDE cobalt links for booking slots.",
    "Keep typography compact and editorial (14px bold titles paired with calm 14px muted metadata) so dense city lists scan effortlessly."
  ],
  rulesZh: [
    "保留逾九成纯白画廊背景（#FFFFFF），让色泽鲜活的精品菜品摄影自然成为视觉主角。",
    "列表排行与搜索框统一依赖 1px #EAEAEA 极细发丝框与 4px–8px 克制圆角，零多余阴影。",
    "招牌番茄红（#EB1700 / #D91500）严格限定于标志、登录描边及推广通栏，钴蓝（#336DDE）专门承载预订与提醒动作。",
    "采用精致紧凑的编辑级字阶（14px 粗体标题 + 中性灰副信息），让多列城市餐厅榜单高效易扫读。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Resy's quiet magazine-white canvas with saturated orange food-delivery gradients or cluttered coupon stickers.",
    "NEVER inflate restaurant list rows into giant puffy 24px-radius drop-shadowed SaaS cards.",
    "NEVER dilute signature red (#D91500) with random competing pink, purple, or neon badge colors.",
    "NEVER fill restaurant slots with synthetic stock illustrations instead of crisp natural-light plated photography."
  ],
  antiAiRulesZh: [
    "严禁用外卖平台的高饱和橙色渐变或杂乱优惠券贴纸淹没杂志级留白。",
    "严禁把精致的餐厅榜单卡片膨胀成带厚重阴影的 24px 大圆角 SaaS 卡片。",
    "严禁在招牌番茄红 #D91500 之外随意混入紫粉霓虹角标稀释品牌辨识度。",
    "严禁用廉价合成插画替代自然光质感的高级菜品与餐厅实拍。"
  ],
  scraped: resyScrapedData
};
