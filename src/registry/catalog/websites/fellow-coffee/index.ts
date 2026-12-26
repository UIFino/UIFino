import type { CatalogBrandSpec } from "@/core/design-md";
import { fellowCoffeeScrapedData } from "./scraped";

export const fellowCoffeeSpec: CatalogBrandSpec = {
  id: "fellow-coffee",
  slug: "fellowproducts.com",
  siteUrl: "https://fellowproducts.com",
  name: "Fellow",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/fellow-coffee/cover.webp",
  logoUrl: "/catalog/fellow-coffee/logo.png",
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "coffee", "dtc", "editorial", "minimal"],
  shortTagsZh: ["桌面网站", "电商零售", "咖啡器具", "极简白底"],
  shortTagsEn: ["Website", "Commerce", "Coffee Gear", "Minimal DTC"],
  goodForZh: ["精品咖啡站", "家居器物店", "工业设计品", "礼品指南页"],
  goodForEn: ["Specialty Coffee", "Homeware DTC", "Industrial Goods", "Gift Guide Stores"],
  notForZh: ["金融终端盘", "游戏直播站", "高密表格台"],
  notForEn: ["Trading Dashboards", "Esports Portals", "Dense ERP Tables"],
  summaryZh:
    "以极净 #FFFFFF 画布与 #F5F5F5 柔雾商品背景托举手冲电水壶、意式机与调酒器具等工业美感单品，配以 48px 温和无衬线标题、#1E1E1F 全圆角深炭胶囊按钮以及高质感胶片感三联生活摄影墙。",
  summaryEn:
    "Pure #FFFFFF storefront canvas and soft #F5F5F5 studio backdrops framing architectural coffee kettles, espresso machines, and barware, anchored by 48px geometric display type, #1E1E1F pill CTAs, and crisp 3-column editorial photo collages.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Fellow Solar",
    body: "Sohne",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "architectural-coffee-hardware-dtc-storefront",
  ctaLabel: "Shop By Moments",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#FAFAFA",
    border: "#E5E5E7",
    ink: "#1E1E1F",
    muted: "#5A5A5E",
    accent: "#1E1E1F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141415",
    surface: "#1E1E1F",
    elevated: "#28282A",
    border: "#3A3A3E",
    ink: "#FAFAFA",
    muted: "#A6A6AA",
    accent: "#FFFFFF",
    accentFg: "#141415"
  },
  rules: [
    "Frame industrial-design coffee appliances inside clean square #F5F5F5 studio cutouts over a bright #FFFFFF ground so matte-black metal silhouettes and walnut handles carry the hierarchy.",
    "Use full-pill #1E1E1F primary buttons (`height: 40px`, `border-radius: 9999px`) paired with outlined white `Shop All` pills for crisp navigation rhythm.",
    "Open the storefront with a flush 3-column editorial photo collage seamlessly alternating into a left-aligned white text quadrant and full-bleed product storytelling.",
    "Ground lifestyle desirability with real café/kitchen imagery, SMS coffee subscription callouts (`Fellow Drops`), and a grounded #1E1E1F multi-column footer."
  ],
  rulesZh: [
    "将手冲壶、意式机与器具置于无边框 #F5F5F5 方正棚拍底面，铺陈在极净 #FFFFFF 画布上，突出哑光黑金属与胡桃木工业质感。",
    "主操作统一使用高 40px 的 #1E1E1F 全圆角深炭黑胶囊按钮，次级动作配细线白底胶囊 Shop All，节奏轻盈统一。",
    "首屏以满幅无隙三联生活摄影拼图开场，左下无缝嵌入留白导语与双胶囊入口，兼顾情绪氛围与购物转化。",
    "中段穿插短信咖啡订阅宣传与真实用户冲煮社区图墙，底部以 #1E1E1F 炭黑多列页脚稳重收束。"
  ],
  antiAiRulesEn: [
    "NEVER swamp minimalist coffee hardware in cheesy glowing neon steam vectors or brown parchment clutter.",
    "NEVER replace crisp studio appliance photography with generic flat coffee-cup icons.",
    "NEVER add heavy drop shadows around product tiles; lean on #F5F5F5 surface contrast and clean whitespace.",
    "NEVER mix sharp brutalist 0px boxes directly against the soft full-pill button system."
  ],
  antiAiRulesZh: [
    "严禁在极简咖啡器具官网堆砌俗套棕色羊皮纸噪点或发光咖啡蒸汽插画。",
    "严禁用廉价扁平咖啡杯图标替代真实棚拍金属器具与生活场景摄影。",
    "严禁给商品方卡添加厚重弥散阴影，应依靠 #F5F5F5 微灰底面与留白分层。",
    "严禁在圆润胶囊按钮体系内突兀混用厚重 0px 直角线框。"
  ],
  scraped: fellowCoffeeScrapedData
};
