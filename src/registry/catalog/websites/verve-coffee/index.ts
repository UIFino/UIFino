import type { CatalogBrandSpec } from "@/core/design-md";
import { verveCoffeeScrapedData } from "./scraped";

export const verveCoffeeSpec: CatalogBrandSpec = {
  id: "verve-coffee",
  slug: "vervecoffee.com",
  siteUrl: "https://www.vervecoffee.com",
  name: "Verve Coffee Roasters",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/verve-coffee/cover.webp",
  logoUrl: "/catalog/verve-coffee/logo.png",
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "coffee", "warm", "editorial", "craft"],
  shortTagsZh: ["桌面网站", "电商零售", "烘焙咖啡", "暖米手作"],
  shortTagsEn: ["Website", "Commerce", "Coffee Craft", "Warm Cream"],
  goodForZh: ["咖啡烘焙店", "精酿饮食站", "礼盒选品页", "生活方式店"],
  goodForEn: ["Craft Coffee Shops", "Artisan Food DTC", "Gift Box Stores", "Warm Retail"],
  notForZh: ["深空科技站", "高频金融盘", "工业后台表"],
  notForEn: ["Cyber SaaS Sites", "Trading Terminals", "Admin Data Grids"],
  summaryZh:
    "以温润燕麦米白 #F4EEE5（87.1%）与浅亚麻灰 #E9E4DB 构筑加州阳光烘焙咖啡馆官网，顶部橄榄绿通告条与 #C50C0C 复古朱红促销钮克制提亮，配以宽字距复古无衬线标题、左侧说明加右侧三列滑轨的非对称货架节奏。",
  summaryEn:
    "Sun-warmed #F4EEE5 oat-parchment and #E9E4DB linen coffee roaster storefront accented by a sage-olive announcement bar, a restrained #C50C0C vermilion CTA, wide-tracked geometric titles, and signature left-intro plus 3-column shelf asymmetry.",
  openFontAlt: "DM Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "Josefin Sans",
    body: "Typewriter Sans",
    mono: "IBM Plex Mono",
    tracking: "0.06em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-parchment-asymmetric-coffee-roaster-storefront",
  ctaLabel: "Shop & Save",
  light: {
    canvas: "#F4EEE5",
    surface: "#E9E4DB",
    elevated: "#FAF6F0",
    border: "#D5CEC3",
    ink: "#222222",
    muted: "#5C5852",
    accent: "#C50C0C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1A1816",
    surface: "#24211E",
    elevated: "#2E2A26",
    border: "#423C36",
    ink: "#F4EEE5",
    muted: "#B5ADA2",
    accent: "#E54848",
    accentFg: "#14100E"
  },
  rules: [
    "Flood 85%+ of the canvas with warm #F4EEE5 oat parchment and #E9E4DB linen tile backdrops so hand-illustrated pastel coffee bags pop organically.",
    "Anchor horizontal product shelves with a clean 1:3 asymmetric split: narrow left editorial intro + crisp rectangular #222222 button beside a 3-column product slider.",
    "Keep buttons compact and crisp (`border-radius: 2–3px`, uppercase tracked text), holding #C50C0C crimson strictly for the primary hero campaign button (`Shop & Save`).",
    "Top the page with a calm #7E876D sage-olive announcement strip, centered serif-inspired `VERVE` wordmark, and dark #222222 horizontal category bar."
  ],
  rulesZh: [
    "主体画布坚持 85% 以上温润 #F4EEE5 燕麦米白与 #E9E4DB 浅亚麻商品衬底，自然衬托插画感粉彩咖啡豆袋。",
    "货架采用标志性 1:3 非对称布局：左侧窄列放置简短导语与 #222222 黑底方钮，右侧舒展陈列三列可翻页单品。",
    "按钮保持利落 2–3px 小圆角与宽字距大写排印，高饱和 #C50C0C 朱红仅克制赋予首屏 Shop & Save 主转化入口。",
    "顶部以橄榄灰绿通告条、居中 VERVE 字标与深炭细长导航带层层递进，强化精品烘焙馆秩序。"
  ],
  antiAiRulesEn: [
    "NEVER bleach the signature #F4EEE5 warm parchment background into sterile cold #FFFFFF SaaS white.",
    "NEVER inflate the crisp 2px rectangular buttons into glossy round gradient pills.",
    "NEVER overuse #C50C0C red across multiple cards; keep it strictly as the lone hero accent.",
    "NEVER replace real photographed coffee bags with flat vector beans or cup illustrations."
  ],
  antiAiRulesZh: [
    "严禁将标志性 #F4EEE5 燕麦暖米底色漂白为冰冷寡淡的纯白科技模板。",
    "严禁将干脆 2px 小圆角矩形按钮改成浮夸圆润渐变胶囊。",
    "严禁把 #C50C0C 朱红泛滥铺满多个板块，仅作首屏单一视觉锚点使用。",
    "严禁用扁平咖啡豆矢量图标替代真实的牛皮纸豆袋与器具实拍。"
  ],
  scraped: verveCoffeeScrapedData
};
