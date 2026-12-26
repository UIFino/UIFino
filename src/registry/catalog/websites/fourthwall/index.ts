import type { CatalogBrandSpec } from "@/core/design-md";
import { fourthwallScrapedData } from "./scraped";

export const fourthwallSpec: CatalogBrandSpec = {
  id: "fourthwall",
  slug: "fourthwall.com",
  siteUrl: "https://fourthwall.com",
  name: "Fourthwall",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/fourthwall/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 113 20" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-label="Fourthwall"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.8496 0.0162964H9.54486L9.55883 0C5.65475 0 3.9716 0.70539 3.27319 4.13921L3.05901 5.07042H1.08253L0.407403 8.23652H2.4095L0 19.6438H4.46513L6.8723 8.23652H9.09836H10.04L10.418 6.71493L10.7694 5.07508H7.54976L7.68478 4.34641C7.95483 3.23594 8.30636 3.15446 9.90338 3.15446H11.1745L11.8496 0.0162964Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M59.9712 7.00733C60.9443 5.78978 62.3504 4.76312 64.7855 4.76312C67.4371 4.76312 68.9759 6.1157 68.9759 9.00942C68.9612 9.82912 68.8621 10.6451 68.6802 11.4445L66.9505 19.6275H62.4854L64.115 12.0521C64.2604 11.4583 64.3385 10.8499 64.3478 10.2386C64.3478 8.88604 63.7518 8.21091 62.5087 8.21091C60.751 8.21091 59.452 9.45407 58.9096 12.0521L57.28 19.6275H52.8288L52.8313 19.6159H50.0446C47.1788 19.6159 45.9053 19.1829 45.9053 17.2064C45.9226 16.6419 45.9951 16.0805 46.1218 15.5302L47.3976 9.5635C46.8896 9.46766 46.3734 9.42243 45.8565 9.42847C43.9638 9.42847 42.6368 10.0757 42.2038 12.243L40.6347 19.6275H36.1719L39.2542 5.06112H43.5843L43.0233 7.73368C44.0453 6.1646 45.6935 4.8935 47.9121 4.8935H48.3917L49.2065 1.07788H53.6693L52.8056 5.05646H55.9207L56.9936 0H61.4587L59.9712 7.00733ZM55.2493 8.22023H52.1281L50.7476 14.734C50.6984 14.9747 50.6711 15.2194 50.6661 15.465C50.6661 16.2333 51.1271 16.3962 52.3167 16.3962H53.5145L55.2493 8.22023Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.5 13.6632C7.5 11.9527 8.24709 9.45675 9.14873 8.22023C10.8497 5.88757 13.1697 4.68167 16.1137 4.68167C19.656 4.68167 22.4165 6.35904 22.8871 9.87842L23.8986 5.0588H28.3637L26.7341 12.69C26.585 13.2827 26.503 13.8902 26.4897 14.5012C26.4897 15.8818 27.0856 16.5965 28.3288 16.5965C30.1144 16.5965 31.3855 15.2997 31.9279 12.7017L33.5575 5.07044H38.0226L34.931 19.6275H30.5753L30.9804 17.7651C30.0492 18.9291 28.5453 19.9837 26.0566 19.9837V19.9674C23.405 19.9674 21.8662 18.6148 21.8662 15.7467C21.8681 15.6589 21.871 15.5712 21.8748 15.4835C20.6354 17.9246 18.26 19.9674 14.3816 19.9674C10.4845 19.9674 7.5 17.9374 7.5 13.6632ZM15.7877 8.14576C13.3526 8.14576 12.1071 10.66 12.1071 13.4466C12.1071 15.4767 13.0011 16.5033 14.668 16.5033C17.1031 16.5033 18.3486 13.9891 18.3486 11.2001C18.3486 9.17241 17.4546 8.14576 15.7877 8.14576Z"/><path d="M80.4153 19.6322H85.6115L88.9661 5.07509H84.3939L82.4733 14.9505L80.7692 5.07509H76.169L74.4928 14.9505L72.5722 5.07509H68L71.3547 19.6322H76.5205L78.4691 8.89071L80.4153 19.6322Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M94.8918 4.62019C99.0588 4.62022 101.469 6.29616 101.385 10.7354L101.331 13.8995C101.306 15.7945 101.384 18.3903 101.654 19.6358H97.2736L97.2199 17.876C96.1375 19.4193 94.4053 19.9873 92.3313 19.9874C89.5726 19.9874 87.3 18.3576 87.3 15.713C87.3 12.1418 91.3322 10.9501 96.9846 10.545V9.97663C96.9845 8.27274 96.1093 7.65152 94.5148 7.65144C93.0808 7.65144 92.0792 8.37971 91.9162 9.78815H87.8508C87.8346 9.78953 87.2964 9.82162 88.2746 7.95026C89.2676 6.05096 91.5955 4.62019 94.8918 4.62019ZM97.0939 13.168C93.9816 13.4381 91.8979 13.8459 91.8977 15.3868C91.8977 16.3343 92.7922 16.961 93.9563 16.961C95.7392 16.9609 97.0938 16.2041 97.0939 13.5274V13.168Z"/><path d="M107.034 19.6319H102.571V0.0186234H107.034V19.6319Z"/><path d="M112.709 19.6319H108.244V0.0186234H112.709V19.6319Z"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["dark", "commerce", "creator-merch", "dtcs", "monochrome", "crimson"],
  shortTagsZh: ["桌面网站", "电商零售", "创作者店", "黑白绯红"],
  shortTagsEn: ["Website", "Commerce", "Creator Merch", "Monochrome"],
  goodForZh: ["周边定制站", "独立创作者", "电商SaaS", "选品目录页"],
  goodForEn: ["Creator Merch Stores", "Print-on-Demand", "Commerce SaaS", "Product Catalogs"],
  notForZh: ["金融终端盘", "法律文档站", "重工业门户"],
  notForEn: ["Trading Terminals", "Legal Docs", "Industrial Portals"],
  summaryZh:
    "以深邃 #0A0A0A 黑幕首屏与清爽 #FFFFFF 棚拍画布强对比交替，用 57.6px 紧凑 Saans 标题、高密度无边框服装样机网格、黑白对比定价矩阵及标志性绯红渐变底部转化幕，打造高端创作者周边独立站平台美学。",
  summaryEn:
    "Bold #0A0A0A obsidian hero and pricing header contrasted against crisp #FFFFFF creator merch catalogs, tight 57.6px Saans headlines, clean comparison matrices, and a signature crimson closing banner.",
  openFontAlt: "Plus Jakarta Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "Saans",
    body: "Suisse Intl",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "obsidian-crimson-creator-commerce",
  ctaLabel: "Start selling",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EBEBEB",
    border: "#DFDFDF",
    ink: "#0A0A0A",
    muted: "#575757",
    accent: "#B81D4D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141414",
    elevated: "#1F1F1F",
    border: "#303030",
    ink: "#FFFFFF",
    muted: "#A6A6A6",
    accent: "#E03A6B",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Frame bright #FFFFFF apparel catalogs and studio mockup grids between stark #0A0A0A obsidian hero/pricing openers and a compact dark footer.",
    "Maintain tight, regular-to-medium grotesque headings (Saans / Plus Jakarta Sans at 420–435 weight, 57.6px, -0.02em tracking) paired with understated neutral body copy.",
    "Showcase blank and branded creator merch on borderless square light-gray studio wells so colorful creator drops and apparel textures carry the visual energy.",
    "Close every core route with a single high-impact full-bleed crimson-magenta banner (`Make something worth buying`) right above the minimal dark sitemap footer."
  ],
  rulesZh: [
    "以深邃 #0A0A0A 纯黑开篇与定价页头部，中段舒展铺开大面积 #FFFFFF 白底创作者商品样机网格与黑白对比矩阵。",
    "主标题采用微紧凑 420～435 中轻字重无衬线（开源平替 Plus Jakarta Sans，57.6px，字距 -0.02em），克制清爽不浮夸。",
    "卫衣、帽子、马克杯等商品统一铺陈在无边框浅灰棚拍方槽内，靠实物纹理与创作者视觉自然出彩。",
    "核心页面底部统一以一幅满宽绯红渐变横幅（Make something worth buying）收束情绪，紧接紧凑纯黑页脚。"
  ],
  antiAiRulesEn: [
    "NEVER swamp creator storefronts in multi-color rainbow SaaS card borders; restrict crimson accents strictly to the signature closing CTA band.",
    "NEVER wrap clean studio apparel mockups inside heavy drop-shadow boxes or glossy 24px bubbles.",
    "NEVER replace real creator shops and printed garments with generic isometric shopping-bag illustrations.",
    "NEVER clutter the dark hero with cluttered feature checklists; keep the headline, crisp CTA, and live creator imagery prominent."
  ],
  antiAiRulesZh: [
    "严禁在首页滥用五颜六色 SaaS 描边卡片，标志性绯红渐变克制收敛于底部转化幕。",
    "严禁给干净棚拍服饰样机添加厚重黑阴影或膨胀大圆角。",
    "严禁用抽象 3D 购物袋矢量插画替代真实创作者门店与实体印花服饰摄影。",
    "严禁在黑底首屏塞满密密麻麻参数列表，坚持大标题配高张力人物与商品影像。"
  ],
  scraped: fourthwallScrapedData
};
