import type { CatalogBrandSpec } from "@/core/design-md";
import { swellStoreScrapedData } from "./scraped";

export const swellStoreSpec: CatalogBrandSpec = {
  id: "swell-store",
  slug: "swell.is",
  siteUrl: "https://www.swell.is",
  name: "Swell",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/swell-store/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 68 26" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.22319 15.5932C6.13012 15.0176 4.32348 14.5211 4.32348 12.5802C4.32348 11.2014 5.42226 10.1597 6.88142 10.1597C8.64814 10.1597 9.17992 11.3414 9.69291 12.484C10.1179 13.4308 10.5205 14.3252 11.6017 14.3252C12.5068 14.3252 13.1888 13.6608 13.1888 12.7785C13.1888 10.784 10.7576 8.72015 6.69007 8.72015C2.99815 8.72015 0.319301 10.7463 0.319301 13.5391C0.319301 17.2664 3.19301 18.0367 5.72864 18.7182C7.80528 19.2743 9.599 19.7562 9.599 21.6716C9.599 23.1879 8.54718 24.092 6.78633 24.092C4.7907 24.092 4.23427 22.8849 3.69545 21.7166C3.26345 20.7796 2.85493 19.8937 1.71625 19.8937C0.640951 19.8937 0 20.5095 0 21.5402C0 23.4702 2.53798 25.4671 6.78633 25.4671C10.7999 25.4671 13.6032 23.5262 13.6032 20.7468C13.6032 17.0705 10.7447 16.2856 8.22319 15.5932Z" fill="currentColor"/><path d="M34.7529 8.72015C33.6142 8.72015 32.8782 9.45759 32.8782 10.5978C32.8782 11.6991 33.4886 12.3587 34.1366 13.056C34.8504 13.825 35.5876 14.6209 35.5876 16.1177C35.5876 20.2977 32.9498 23.6613 30.7664 23.6613C30.2698 23.6613 29.866 23.5006 29.5655 23.1842C29.09 22.6829 28.8588 21.7957 28.8775 20.5484L28.9409 9.63891C28.9409 9.31157 28.847 9.06575 28.6639 8.90756C28.4502 8.7238 28.1309 8.67269 27.7119 8.75544L24.5893 9.41622C24.1796 9.4941 23.9166 9.77521 23.9166 10.1354V10.234C23.9166 10.5613 24.1526 10.784 24.4015 11.0201C24.7419 11.3426 25.1281 11.7064 25.1281 12.45V17.0109C25.1281 21.1739 23.082 23.6625 21.1028 23.6625C20.6391 23.6625 20.2517 23.5031 19.9524 23.1867C19.4711 22.6792 19.2269 21.7909 19.2457 20.6154L19.3091 9.64013C19.3091 9.34686 19.2351 9.13877 19.0813 9.00126C18.8325 8.77735 18.4181 8.80412 18.0847 8.85523L14.7003 9.41744C14.3176 9.49654 14.0605 9.78494 14.0605 10.1354V10.234C14.0605 10.5613 14.2965 10.784 14.5465 11.0201C14.887 11.3426 15.2732 11.7064 15.2732 12.45V19.1612C15.2732 24.883 18.836 25.5 20.3679 25.5C22.623 25.5 24.459 24.4912 25.6963 22.5782C26.4182 24.4656 27.9372 25.5 29.9986 25.5C33.957 25.5 37.9647 21.5852 37.9647 14.1025C37.9671 10.7828 36.7356 8.72015 34.7529 8.72015Z" fill="currentColor"/><path d="M46.687 16.5582C45.4697 16.8101 43.521 16.8503 42.2532 16.7615C42.198 16.3027 42.171 15.8086 42.171 15.2927C42.171 12.3952 43.7029 10.2936 45.8136 10.2936C47.4312 10.2936 48.8235 11.6906 48.854 13.3432C48.8869 15.7332 47.7764 16.31 46.687 16.5582ZM52.877 19.8341C52.58 19.71 52.2219 19.822 52.0059 20.1067L51.993 20.1274C51.3274 21.5074 49.5067 22.4712 47.5686 22.4712C45.2736 22.4712 43.4846 21.0182 42.6394 18.4736C44.5599 18.6513 46.1317 18.5905 47.4383 18.2887C50.7135 17.5597 52.668 15.7088 52.668 13.3395C52.668 12.1555 52.2795 11.1564 51.5129 10.3679C50.4576 9.28361 48.739 8.69585 46.6788 8.71775C42.1381 8.75183 38.8418 12.2249 38.8418 16.9756C38.8418 22.0732 42.0818 25.4976 46.9042 25.4976C49.1839 25.4976 50.6524 24.5557 51.4824 23.7659C52.4168 22.8764 53.0754 21.6668 53.2421 20.5314L53.2432 20.5253C53.2726 20.2029 53.1364 19.9424 52.877 19.8341Z" fill="currentColor"/><path d="M59.7156 23.5834C59.3529 23.2816 58.9784 22.9701 58.9784 22.3008V1.29465C58.9784 1.00138 58.8563 0.753134 58.6439 0.614407C58.3903 0.448909 58.0405 0.462295 57.6566 0.653348L54.4354 2.3059C54.149 2.45436 53.8262 2.62108 53.8262 3.01292V3.11149C53.8262 3.40111 54.0328 3.60555 54.2711 3.84406C54.5986 4.16897 55.0059 4.09231 55.0059 4.87843V22.2996C55.0059 22.9737 54.6679 23.2853 54.3403 23.5871C54.0762 23.8316 53.8262 24.0629 53.8262 24.4486V24.5472C53.8262 24.9244 54.1373 25.1678 54.6162 25.1678H59.4633C59.9481 25.1678 60.2862 24.9135 60.2862 24.5472V24.4486C60.2862 24.0592 60.0091 23.828 59.7156 23.5834Z" fill="currentColor"/><path d="M66.9551 23.5834C66.5923 23.2816 66.2179 22.9701 66.2179 22.3008V1.29465C66.2179 1.00138 66.0958 0.753134 65.8833 0.614407C65.6297 0.448909 65.2788 0.462295 64.8961 0.653348L61.6749 2.3059C61.3885 2.45436 61.0656 2.62108 61.0656 3.01292V3.11149C61.0656 3.40111 61.2711 3.60555 61.5105 3.84406C61.8381 4.16897 62.2454 4.09231 62.2454 4.87843V22.2996C62.2454 22.9737 61.9073 23.2853 61.5798 23.5871C61.3157 23.8316 61.0645 24.0629 61.0645 24.4486V24.5472C61.0645 24.9244 61.3755 25.1678 61.8545 25.1678H66.7015C67.1863 25.1678 67.5244 24.9135 67.5244 24.5472V24.4486C67.5256 24.0592 67.2486 23.828 66.9551 23.5834Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["dark", "commerce", "headless", "subscriptions", "cobalt-blue", "obsidian"],
  shortTagsZh: ["桌面网站", "电商零售", "纯黑主调", "订阅电商"],
  shortTagsEn: ["Website", "Commerce", "Obsidian Dark", "Headless API"],
  goodForZh: ["无头电商台", "订阅计费站", "B2B商城", "API官网"],
  goodForEn: ["Headless Commerce", "Subscription Billing", "B2B Storefronts", "Developer API Sites"],
  notForZh: ["暖系家居店", "母婴零售页", "纸媒长阅读"],
  notForEn: ["Warm Home Stores", "Playful Kids Shops", "Editorial Longform"],
  summaryZh:
    "以极度克制的纯黑画布（#000000）与深炭灰面板（#151515 / #1B1B1B）打底，用 #4262FF 电光钴蓝精准点亮主操作与推荐定价档，结合 1px 20% 透明白细线、精炼大标题与真实暗色订单后台构建高端无头订阅电商美学。",
  summaryEn:
    "Pure #000000 obsidian canvas layered with #151515/#1B1B1B charcoal surfaces, 20%-white 1px hairlines, restrained #4262FF electric-cobalt focus accents, real dark admin UI previews, and a monumental outline wordmark footer.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Helvetica Neue LT Std",
    body: "Helvetica Neue LT Std",
    mono: "Matter SQ Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "obsidian-cobalt-headless-commerce",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F7F9",
    elevated: "#ECEDF2",
    border: "#DCDFE6",
    ink: "#0A0A0D",
    muted: "#54565E",
    accent: "#4262FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#151515",
    elevated: "#1B1B1B",
    border: "#2E2E32",
    ink: "#FFFFFF",
    muted: "#B0B0B0",
    accent: "#4262FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor >= 80% of the viewport in pure #000000 obsidian with #151515/#1B1B1B elevated panels separated strictly by 1px rgba(255,255,255,0.14–0.20) hairlines.",
    "Reserve electric cobalt (#4262FF with #FFFFFF text and #8C9FFF soft focus rings) exclusively for primary CTAs, active tier highlights, and interactive workflow connectors.",
    "Pair tight-tracked 50px Helvetica Neue LT Std / Inter headlines with 12px monospace (Matter SQ Mono / JetBrains Mono) labels for CLI commands, pricing metrics, and numbered 01–04 modes.",
    "Balance high-density dark storefront admin mockups with curated full-bleed merchant lifestyle photography and a wide stroked display wordmark above the 3-column footer."
  ],
  rulesZh: [
    "保持 80% 以上画面为 #000000 纯黑画布，次级卡片与交互面板仅靠 #151515/#1B1B1B 微明度差与 1px 20% 白细线清晰分层。",
    "将 #4262FF 电光钴蓝（配纯白字与 #8C9FFF 柔蓝描边）严格收敛在免费试用主按钮、推荐套餐边框及关键流程节点。",
    "主标题采用 50px 中粗无衬线（开源平替 Inter），编号模块、CLI 指令与价格参数搭配 12px 等宽字体（平替 JetBrains Mono）强化工程质感。",
    "在暗色电商后台界面之间穿插高质感实体合作品牌大片打破冰冷感，页尾用满宽描边大字标衔接三栏站点地图。"
  ],
  antiAiRulesEn: [
    "NEVER flood pure-black sections with multi-color cyan/magenta aurora meshes; keep any hero glow subtle and restrained strictly to cobalt-indigo.",
    "NEVER replace real subscription/B2B dashboard screens with generic isometric shopping-cart vector illustrations.",
    "NEVER apply heavy neon drop shadows to pricing cards; highlight the recommended Standard tier cleanly with a crisp 1px #4262FF border.",
    "NEVER mix warm beige cards or bubbly 28px surfaces into Swell's strict monochrome-plus-cobalt architectural dark system."
  ],
  antiAiRulesZh: [
    "严禁在纯黑底板上铺满蓝紫粉多色彩虹极光渐变，首屏微光必须极度克制并严格锁定在钴蓝单色系。",
    "严禁用廉价等距 3D 购物车插画替代真实订阅订单、B2B 报价与 AI 代理终端界面。",
    "严禁给推荐套餐卡加厚重外发光阴影，主推 Standard 档仅用利落的 1px #4262FF 钴蓝边框与实心按钮区分。",
    "严禁混入暖米色卡片或 28px 臃肿胖圆角，全站严守纯黑、炭灰与电光钴蓝三阶秩序。"
  ],
  scraped: swellStoreScrapedData
};
