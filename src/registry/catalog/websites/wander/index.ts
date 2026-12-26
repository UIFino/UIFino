import type { CatalogBrandSpec } from "@/core/design-md";
import { wanderScrapedData } from "./scraped";

export const wanderSpec: CatalogBrandSpec = {
  id: "wander",
  slug: "wander.com",
  siteUrl: "https://www.wander.com",
  name: "Wander",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/wander/cover.webp",
  logoUrl: "/catalog/wander/logo.png",
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["light", "travel", "architecture", "monochrome", "luxury-stays", "pill-search"],
  shortTagsZh: ["桌面网站", "度假预订", "黑白画册", "直订绿点睛"],
  shortTagsEn: ["Website", "Luxury Stays", "Monochrome", "Savings Green"],
  goodForZh: ["酒店预订网", "精品民宿站", "建筑画册页", "直订旅行页"],
  goodForEn: ["Stay Booking", "Luxury Rentals", "Photo Grids", "Travel Brands"],
  notForZh: ["霓虹电竞站", "重表格后台", "卡通促销页"],
  notForEn: ["Neon Gaming", "Dense Tables", "Coupon Clutter"],
  summaryZh:
    "以 75.9% 纯白建筑画册画布搭配高质感五列实景度假屋图墙，穿插 23.8% 纯黑（#000000）直订保障通栏制造强烈黑白对比，全站以 Instrument Sans 与极少量森林绿（#008433）省钱提示收束奢华克制美学。",
  summaryEn:
    "Frames architectural vacation home photography across a 75.9% pure-white gallery punctuated by a stark 23.8% pure-black (#000000) direct-booking promise band, Instrument Sans typography, and subtle #008433 savings highlights.",
  openFontAlt: "Instrument Sans + Inter",
  fonts: {
    display: "instrumentSans",
    body: "instrumentSans",
    mono: "Inter",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "monochrome-architectural-luxury-stay-gallery",
  ctaLabel: "Search",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#FFFFFF",
    border: "#E6E6E6",
    ink: "#202020",
    muted: "#636363",
    accent: "#007A30",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0B0B",
    surface: "#181818",
    elevated: "#242424",
    border: "#333333",
    ink: "#F7F7F7",
    muted: "#A3A3A3",
    accent: "#29C966",
    accentFg: "#0B0B0B"
  },
  rules: [
    "Reserve 75%+ of the layout for pure #FFFFFF gallery whitespace so dusk-lit architectural photography drives emotional desire.",
    "Anchor top navigation with a clean full-pill Where/When/Who search capsule ending in a solid #000000 Search button.",
    "Break up photo rows with one stark full-bleed #000000 direct-booking promise band rather than colorful gradient banners.",
    "Use forest green (#007A30 / #008433) sparingly only for verified direct-price savings indicators and tabular availability states."
  ],
  rulesZh: [
    "保留逾七成五纯白画册留白（#FFFFFF），让暮色建筑与泳池实拍成为绝对视觉主角。",
    "顶部悬浮导航居中嵌入全圆角三段式搜索胶囊，并以纯黑 Search 圆形按钮干脆收尾。",
    "以一整块纯黑（#000000）直订保障通栏打断图墙节奏，摒弃浮夸彩色促销渐变横幅。",
    "森林绿（#007A30 / #008433）仅克制地用于直订省钱角标与可订状态提示。"
  ],
  antiAiRulesEn: [
    "NEVER swap Wander's quiet monochrome black-and-white architecture aesthetic for loud coral travel-deal gradients.",
    "NEVER wrap luxury home photos in thick gray borders, heavy drop shadows, or flashing discount tags.",
    "NEVER clutter the floating search bar with extra dropdown filters beyond destination, dates, and guests.",
    "NEVER replace authentic twilight architectural photography with AI-glossy cartoon resort illustrations."
  ],
  antiAiRulesZh: [
    "严禁用浮夸珊瑚红促销渐变破坏黑白建筑画册的高级克制气质。",
    "严禁给度假屋实拍卡添加厚重灰框、夸张投影或闪烁抢购角标。",
    "严禁在居中全圆角搜索胶囊内堆砌目的地、日期、人数之外的冗余筛选项。",
    "严禁用合成感廉价插画替代真实暮色建筑与室内实景摄影。"
  ],
  scraped: wanderScrapedData
};
