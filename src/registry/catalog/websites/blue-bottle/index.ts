import type { CatalogBrandSpec } from "@/core/design-md";
import { blueBottleScrapedData } from "./scraped";

export const blueBottleSpec: CatalogBrandSpec = {
  id: "blue-bottle",
  slug: "bluebottlecoffee.com",
  siteUrl: "https://bluebottlecoffee.com",
  name: "Blue Bottle Coffee",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/blue-bottle/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 23 57" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.2753 2.6693C10.2753 2.6693 9.60825 2.61864 9.56181 2.61441C9.34353 2.58541 9.14432 2.5623 8.96266 2.54123C7.58438 2.38135 7.21682 2.33871 7.2019 0.727327C7.23568 0.292495 7.68317 -0.67849 8.56128 0.752657C8.95389 1.20438 9.43938 1.45768 9.84044 1.59277C9.74842 1.56104 9.85461 1.57674 10.0948 1.61226C10.8133 1.7185 12.7311 2.00207 14.1296 1.72364C14.6025 2.04871 14.1254 2.6313 13.9734 2.80017C13.9312 2.84661 12.1497 3.28988 10.4526 3.18012C10.4483 3.16583 10.4256 3.10323 10.3979 3.02646C10.3436 2.87634 10.2697 2.67209 10.2753 2.6693ZM22.2099 23.8526C22.3323 24.4943 22.4505 25.1697 22.5434 25.9085C22.8812 31.4474 23.1893 43.057 21.9524 50.3436C21.8215 53.0285 20.783 55.1816 20.4706 55.2703C20.4671 55.2721 20.455 55.2802 20.4349 55.2938C20.0908 55.5249 17.3822 57.3448 14.3872 56.942C13.2408 56.7877 12.342 56.8308 11.3714 56.8773C9.68646 56.9581 7.78541 57.0492 3.99763 56.1357C3.45304 55.7431 3.23773 55.4729 3.20818 55.2703C3.14063 54.8861 2.60026 52.1715 2.60026 52.1715C-0.916391 35.5002 0.155913 25.0346 0.14747 25.1444C0.155913 24.9755 0.171862 24.7992 0.18781 24.6228C0.195785 24.5346 0.203759 24.4464 0.210795 24.3592C0.548528 20.6694 0.75539 19.213 3.98075 18.0013C9.00085 16.1239 8.94975 13.2415 8.87055 8.77436C8.8673 8.59077 8.86399 8.4045 8.86099 8.21551C8.83566 7.17698 8.83144 6.33687 8.83144 6.33687C8.82722 6.34531 8.89477 4.54688 8.89477 4.54688V3.94318L12.8674 3.13262C12.8645 3.13829 12.8693 6.99754 12.8727 9.78114C12.8744 11.1435 12.8758 12.2483 12.8758 12.5174C13.165 15.0215 14.8389 15.4362 16.1695 15.7658C16.4899 15.8452 16.7904 15.9197 17.0468 16.0172C20.1624 17.4441 21.3065 20.7454 22.2099 23.8526Z" fill="#00A9E0"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "coffee", "minimal", "editorial", "sharp"],
  shortTagsZh: ["桌面网站", "电商零售", "精品咖啡", "直角极简"],
  shortTagsEn: ["Website", "Commerce", "Coffee", "Quiet Minimal"],
  goodForZh: ["咖啡烘焙站", "茶叶礼盒店", "日系生活馆", "订阅制电商"],
  goodForEn: ["Coffee Roasters", "Specialty Tea DTC", "Quiet Lifestyle", "Subscription Shops"],
  notForZh: ["霓虹电竞站", "促销闪购页", "重型仪表盘"],
  notForEn: ["Neon Gaming Sites", "Flash-Sale Clutter", "Heavy BI Panels"],
  summaryZh:
    "以宁静克制的 #FFFFFF 纯白与 #F6F6F3 和纸暖白构建精品咖啡画廊感商城，全站坚持 0px 建筑直角、宽字距大写导航与标志性 #00A9E0 蓝瓶徽标，用 #333333 深炭实心方钮与舒缓冲煮摄影传递日式手冲美学。",
  summaryEn:
    "Serene #FFFFFF and #F6F6F3 gallery-white specialty coffee storefront shaped by razor-sharp 0px corners, wide-tracked uppercase headings, the iconic #00A9E0 blue bottle mark, #333333 rectangular CTAs, and calm pour-over photography.",
  openFontAlt: "DM Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "ABC Marfa Regular",
    body: "ABC Diatype Regular",
    mono: "IBM Plex Mono",
    tracking: "0.06em",
    serif: false
  },
  radiusScale: ["0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "quiet-gallery-white-specialty-coffee-storefront",
  ctaLabel: "Shop Winter Coffees",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F3",
    elevated: "#EAEAE7",
    border: "#D8D8D4",
    ink: "#1A1A1A",
    muted: "#6C6864",
    accent: "#333333",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1E1E1D",
    elevated: "#282826",
    border: "#3B3B38",
    ink: "#F6F6F3",
    muted: "#A8A4A0",
    accent: "#38C2F0",
    accentFg: "#0A1C24"
  },
  rules: [
    "Maintain 97%+ calm white (#FFFFFF) and warm washi gray (#F6F6F3) backgrounds so product tins, kraft coffee bags, and ceramic mugs breathe without visual noise.",
    "Preserve strict 0px architectural corners across every product tile, `Shop Winter Coffees` solid button, `Shop Now` outline control, and corner status badge.",
    "Center the lone #00A9E0 Blue Bottle mark inside the airy white header as the sole burst of saturated color in the entire viewport.",
    "Alternate clean 4-column studio product rows with calm 50/50 asymmetric feature splits showcasing gifting, craft hōjicha, home subscriptions, and brew guides."
  ],
  rulesZh: [
    "坚守 97% 以上 #FFFFFF 纯白与 #F6F6F3 暖和纸灰留白画布，让铁罐、牛皮纸豆袋与陶瓷杯安静呈现。",
    "所有商品方框、#333333 实心主钮、细线次级按钮及右上角标严格保持 0px 锐利直角。",
    "全页克制仅在洁白顶栏居中放置一枚 #00A9E0 蓝瓶矢量图标，以极致留白强化品牌识别。",
    "以四列规整棚拍货架与 50/50 左右图文分栏交替推进，柔和叙述礼盒、焙茶与家庭订阅体验。"
  ],
  antiAiRulesEn: [
    "NEVER scatter loud #00A9E0 cyan gradients across buttons or section cards; reserve the signature blue strictly for the bottle emblem.",
    "NEVER round sharp 0px buttons into playful pills or inflate product cards with drop shadows.",
    "NEVER insert flashy countdown bars, spinning discount wheels, or loud red sale stickers.",
    "NEVER compress whitespace inside the four-column tasting-note product cards."
  ],
  antiAiRulesZh: [
    "严禁将品牌蓝泛滥涂抹在按钮或渐变卡片上，标志性天蓝应严格克制保留于居中蓝瓶徽标。",
    "严禁将 0px 建筑直角按钮改成圆润胶囊，或为商品卡添加厚重阴影。",
    "严禁加入聒噪倒计时条、弹窗大转盘或刺眼大红促销贴纸。",
    "严禁挤压四列豆单卡片的留白间距与风味文字呼吸感。"
  ],
  scraped: blueBottleScrapedData
};
