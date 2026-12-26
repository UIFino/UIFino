import type { CatalogBrandSpec } from "@/core/design-md";
import { ugmonkScrapedData } from "./scraped";

export const ugmonkSpec: CatalogBrandSpec = {
  id: "ugmonk",
  slug: "ugmonk.com",
  siteUrl: "https://ugmonk.com",
  name: "Ugmonk",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ugmonk/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none"><rect x="6" y="4" width="24" height="28" rx="3" stroke="currentColor" stroke-width="2"/><path d="M12 11v7a6 6 0 0 0 12 0v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M11 26h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "dtc", "analog-craft", "warm-linen", "walnut-editorial"],
  shortTagsZh: ["桌面网站", "电商零售", "亚麻胡桃风", "实体好物站"],
  shortTagsEn: ["Website", "Commerce", "Warm Linen DTC", "Tactile Analog"],
  goodForZh: ["独立设计店", "家居文具站", "精品咖啡店", "手作器物集"],
  goodForEn: ["Design Goods Stores", "Stationery & Desk", "Artisanal Roasters", "Industrial Craft DTC"],
  notForZh: ["量贩百货网", "云原生监控", "娱乐直播端"],
  notForEn: ["Discount Megastores", "Cloud APM Consoles", "Live-Stream Portals"],
  summaryZh:
    "在 #F8F6EF 温暖亚麻米纸与 #F1EEE4 浅沙商品底座之上，以胡桃木与黄铜桌面实拍、#363B2F 深森林绿套装专区、温润古典衬线标题与 #FEBD1A 琥珀黄按钮，树立设计师实体好物独立站标杆。",
  summaryEn:
    "Tactile #F8F6EF warm-linen independent store pairing walnut-and-brass studio photography, #F1EEE4 sand product tiles, #363B2F forest-olive bundle bands, warm serifs, and #FEBD1A/#E2EBE1 price pills.",
  openFontAlt: "Fraunces + DM Sans + IBM Plex Mono",
  fonts: {
    display: "Albra Book",
    body: "GT Pressura",
    mono: "GT Pressura Mono",
    tracking: "-0.03em",
    serif: true
  },
  radiusScale: ["6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "warm-linen-artisanal-dtc-storefront",
  ctaLabel: "Shop Best Sellers →",
  light: {
    canvas: "#F8F6EF",
    surface: "#F1EEE4",
    elevated: "#FFFFFF",
    border: "#DFDBD0",
    ink: "#010101",
    muted: "#5C5A52",
    accent: "#B8251A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1C1E19",
    surface: "#282B23",
    elevated: "#363B2F",
    border: "#484E40",
    ink: "#F8F6EF",
    muted: "#B8B6AC",
    accent: "#FEBD1A",
    accentFg: "#010101"
  },
  rules: [
    "Ground the entire storefront in warm #F8F6EF unbleached card-stock linen, framing studio product photography inside soft #F1EEE4 warm-sand 8px-radius tiles without harsh borders.",
    "Set warm humanist serif headlines (`Fraunces` / `Albra Book`, 36px–48px, `-0.03em` tracking, #010101 ink) above crisp `DM Sans` / `GT Pressura` product specs and #E2EBE1 sage-mint price pills.",
    "Break up light product grids with tactile full-bleed walnut workshop photography, a #363B2F deep forest-olive card-pack configurator band, and a #D5DED3 sage-mist newsletter footer.",
    "Reserve high-energy #FEBD1A warm ochre (`#010101` black ink, `border-radius: 8px`) and #B8251A brick-crimson badges strictly for primary `Add to cart` / `Shop All Best Sellers →` actions."
  ],
  rulesZh: [
    "全站铺设 #F8F6EF 未漂白亚麻纸色画布，单品棚拍图统一落在无描边的 #F1EEE4 暖沙灰 8px 圆角底座上，凸显木纹与纸张肌理。",
    "主次标题采用温润人文衬线体（开源平替 Fraunces，36px～48px，字距 -0.03em），商品卡片下方搭配清爽的 #E2EBE1 鼠尾草浅绿价格胶囊。",
    "在浅米商品矩阵之间穿插胡桃木桌面全画幅大片、#363B2F 深橄榄绿套装选配通栏与创始人手记，最后收束于 #D5DED3 浅灰绿订阅页脚。",
    "将高饱和 #FEBD1A 暖琥珀黄（配纯黑字，8px 圆角）与 #B8251A 砖红角标严格克制用于加购及畅销榜主行动点。"
  ],
  antiAiRulesEn: [
    "NEVER place walnut or paper goods on sterile #FFFFFF backgrounds with cold #E5E7EB gray borders; warm #F8F6EF/#F1EEE4 tonal harmony is essential.",
    "NEVER clutter product cards with star-rating confetti, countdown popups, or floating chat bubbles; keep grid titles, wood variants, and sage price pills calm and breathable.",
    "NEVER use tech-SaaS blue or purple accents anywhere on the storefront; stick to natural forest olive (#363B2F), sage (#D5DED3), ochre (#FEBD1A), and brick red (#B8251A).",
    "NEVER hide the human maker story; pair physical product specs with workshop process photography from Pennsylvania."
  ],
  antiAiRulesZh: [
    "严禁把胡桃木与纸品摆在苍白冷灰框底上，必须依靠 #F8F6EF 亚麻米与 #F1EEE4 暖沙色的自然明度差承托器物质感。",
    "严禁在商品网格堆满花哨跑马灯弹窗或悬浮客服球，保持品名、材质副标与浅绿价格钮的舒朗呼吸感。",
    "严禁混入任何科技蓝紫点缀色，全站只取自然矿物与植物色系（深橄榄绿 #363B2F、鼠尾草绿 #D5DED3、暖赭黄 #FEBD1A、砖红 #B8251A）。",
    "严禁做成冷冰冰的货架模板，必须穿插宾夕法尼亚工坊实拍与主理人制物故事建立温润品牌信任。"
  ],
  scraped: ugmonkScrapedData
};
