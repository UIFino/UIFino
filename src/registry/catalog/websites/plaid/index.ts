import type { CatalogBrandSpec } from "@/core/design-md";
import { plaidScrapedData } from "./scraped";

export const plaidSpec: CatalogBrandSpec = {
  id: "plaid",
  slug: "plaid.com",
  siteUrl: "https://plaid.com",
  name: "Plaid",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/plaid/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 77 29" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor" fill-rule="evenodd"><path d="M37.3252 14.9546H36.2239V12.5005H37.2135C38.4162 12.5005 39.0177 12.9124 39.0177 13.7353C39.0177 14.5484 38.4537 14.9546 37.3252 14.9546ZM40.3753 10.9121C39.7365 10.3878 38.6455 10.126 37.1019 10.126H33.6211V20.617H36.2239V17.33H37.3893C38.8052 17.33 39.8431 17.0256 40.5028 16.417C41.2475 15.7359 41.6206 14.8291 41.6206 13.6961C41.6206 12.5218 41.2058 11.5939 40.3753 10.9121ZM46.0756 10.1256H43.3611V20.6173H49.2216V18.2421H46.0758L46.0756 10.1256ZM54.5063 16.9683L55.6241 13.382L56.7254 16.9683H54.5063ZM54.538 10.1256L50.275 20.6173H53.197L53.7559 19.0919H57.46L57.9707 20.6173H60.9256L56.6937 10.1256H54.538ZM62.2824 20.6173H64.9969V10.1256H62.2824V20.6173ZM71.1922 18.2422H70.0263V12.5005H71.2081C72.0385 12.5005 72.6766 12.7536 73.1239 13.2592C73.5712 13.7654 73.7944 14.4828 73.7944 15.4101C73.7944 17.2986 72.9266 18.2422 71.1922 18.2422ZM75.5353 12.0917C75.1737 11.588 74.7422 11.1849 74.2424 10.8806C73.4221 10.3769 72.3043 10.125 70.8885 10.125H67.3119V20.6167H71.4956C73.0068 20.6167 74.2209 20.135 75.1363 19.1701C76.0517 18.2052 76.5091 16.9261 76.5091 15.3319C76.5089 14.0633 76.1842 12.9835 75.5353 12.0917Z"/><path d="M25.7629 26.2628L28 17.5309L24.9691 14.5001L27.9999 11.4691L25.7628 2.73706L17.0309 0.5L14.0001 3.531L10.969 0.50014L2.23706 2.73734L0 11.4691L3.03128 14.4999L0.00014 17.531L2.2372 26.2629L10.9691 28.5L14.0001 25.469L17.031 28.4999L25.7629 26.2628ZM15.7321 23.7371L18.6186 20.8505L22.2912 24.5233L17.6956 25.7007L15.7321 23.7371ZM11.1136 9.88154L14.0003 6.99502L16.8868 9.8814L14.0001 12.7679L11.1136 9.88154ZM12.2682 14.5L9.38154 17.3865L6.49502 14.5L9.38154 11.6135L12.2682 14.5ZM18.6187 11.6133L21.5053 14.5L18.6186 17.3865L15.7321 14.5L18.6187 11.6133ZM16.8867 19.1186L14.0001 22.0051L11.1135 19.1185L14.0001 16.2319L16.8867 19.1186ZM10.3044 25.7007L5.70864 24.5233L9.38154 20.8504L12.2682 23.7371L10.3044 25.7007ZM4.76308 16.2319L7.6496 19.1185L3.9767 22.7914L2.7993 18.1957L4.76308 16.2319ZM3.9767 6.20836L7.64974 9.8814L4.76308 12.7681L2.7993 10.8041L3.9767 6.20836ZM12.2683 5.26294L9.38168 8.1496L5.70892 4.4767L10.3047 3.2993L12.2683 5.26294ZM17.6959 3.2993L22.2915 4.4767L18.6186 8.14946L15.7321 5.26294L17.6959 3.2993ZM23.2372 12.7681L20.3505 9.8814L24.0233 6.20878L25.2007 10.8046L23.2372 12.7681ZM24.0233 22.7914L20.3505 19.1186L23.2372 16.2321L25.2007 18.1957L24.0233 22.7914Z"/></g></svg>',
  platformLabel: "Web · Financial Data Network",
  category: "Fintech",
  tags: ["fintech", "light", "engraving", "api-infra", "cyan-navy"],
  shortTagsZh: ["桌面网站", "金融支付", "雕版蓝青", "接口基建"],
  shortTagsEn: ["Website", "Fintech", "Banknote Art", "API Network"],
  goodForZh: ["开放银行", "支付接口", "开发平台", "金融定价"],
  goodForEn: ["Open Banking", "Payment APIs", "Developer Fintech", "Tiered Pricing"],
  notForZh: ["复古暖棕", "文艺博客", "暗黑游戏"],
  notForEn: ["Warm Editorial Blogs", "Luxury Fashion", "Dark Gaming"],
  summaryZh:
    "以洁白主画布（#FFFFFF 占 87.1%）与深海军蓝暗段（#02294B）交替，首屏以美钞雕版人像叠合青蓝网纹与悬浮磨砂胶囊顶栏，下方采用 2+3 浅冰蓝产品 Bento 网格与高密度三档计费矩阵，构建兼具银行级信任与开发者清晰度的开放金融视觉系统。",
  summaryEn:
    "Alternates a crisp white canvas (#FFFFFF at 87.1%) with deep navy bands (#02294B), opening with banknote-engraved portrait art, a floating frosted pill navbar, 2+3 ice-tinted product bento cards, and a color-coded 3-tier pricing matrix.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Plaid Sans",
    body: "Plaid Sans",
    mono: "Inconsolata",
    tracking: "-0.045em",
    serif: false
  },
  radiusScale: ["12px", "20px", "24px", "9999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "enterprise-fintech",
  ctaLabel: "Start building",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F8FC",
    elevated: "#E6F4FA",
    border: "#DFE7EF",
    ink: "#01172E",
    muted: "#50647A",
    accent: "#0069A3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#01172E",
    surface: "#082442",
    elevated: "#103258",
    border: "#1E436A",
    ink: "#F4F8FC",
    muted: "#8EB4D0",
    accent: "#38D2DF",
    accentFg: "#01172E"
  },
  rules: [
    "Anchor body sections on pure white (#FFFFFF) with soft ice-to-lavender bento cards (#E8F8FF to #F5F2FF, 20px radius), reserving deep navy (#01172E / #02294B) for hero banners, API code cards, and the footer.",
    "Float the global navigation inside a translucent full-pill bar (9999px radius, blur(16px)) inset from viewport edges instead of a full-bleed sticky strip.",
    "Set hero Plaid Sans headlines large and tightly tracked (76px/500, -3.4px tracking) with subtle mint-cyan emphasis spans over guilloche-engraved financial illustration.",
    "Differentiate the three pricing tiers and 18-row product comparison matrix using semantic emerald, magenta, and cyan checkmarks over crisp white cards."
  ],
  rulesZh: [
    "正文主区坚持纯白底板（#FFFFFF）配 20px 大圆角浅冰蓝至淡紫渐变套件卡，将深海军蓝（#01172E / #02294B）留给首屏横幅、代码舞台与页脚。",
    "顶栏采用内缩悬浮磨砂全圆角胶囊条（9999px 圆角、blur(16px)），替代通栏硬切导航。",
    "首屏主标题保持 76px/500 中等字重与 -3.4px 紧凑字距，并在美钞雕版人像底图上用薄荷青局部点亮关键词。",
    "三档定价与 18 行产品矩阵统一采用纯白卡片配绿/品红/天蓝三色语义对勾，避免沉重实色色块干扰对账阅读。"
  ],
  antiAiRulesEn: [
    "NEVER swap Plaid's custom banknote-engraved portraits and live Link/LendScore UI mocks for generic 3D glossy coins or floating credit cards.",
    "NEVER use glowing neon drop-shadows on white product bento cards—rely on ultra-soft ice-blue tonal washes and 1px #EBF0F4 borders.",
    "NEVER apply heavy 800-weight display typography; keep headings crisp at 500 medium weight with tight negative letter-spacing.",
    "NEVER place white text over bright mint-cyan (#CCF8FF / #38D2DF) pills; always pair luminous cyan surfaces with deep navy (#01172E) ink."
  ],
  antiAiRulesZh: [
    "严禁用廉价 3D 发光金币或悬浮信用卡插画替换美钞雕版人物与真实银行连接、信用评分组件界面。",
    "严禁给白色套件卡片加高饱和霓虹外发光阴影，应依靠极柔和的浅冰蓝渐变底色与 1px #EBF0F4 细边区分层次。",
    "严禁使用笨重 800 超粗黑体标题，保持 500 中粗字重与紧负字距的精密工程气质。",
    "严禁在荧光薄荷青（#CCF8FF / #38D2DF）按钮或标签上配纯白文字，必须使用深海军蓝墨色（#01172E）确保高可读性。"
  ],
  scraped: plaidScrapedData
};
