import type { CatalogBrandSpec } from "@/core/design-md";
import { ynabScrapedData } from "./scraped";

export const ynabSpec: CatalogBrandSpec = {
  id: "ynab",
  slug: "ynab.com",
  siteUrl: "https://www.ynab.com",
  name: "YNAB",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ynab/cover.webp",
  logoSvg: '<svg width="255" height="62" viewBox="0 0 255 62" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M234.282 51.2108C234.282 45.6397 238.775 41.1464 244.346 41.1464C249.917 41.1464 254.411 45.6397 254.411 51.2108C254.411 56.7819 249.917 61.2752 244.346 61.2752C238.775 61.2752 234.282 56.7819 234.282 51.2108Z" fill="currentColor"/> <path d="M40.025 38.9882V61.0032H21.5128V38.9882L0.216354 0.170044H21.423L31.1282 18.7695C34.3615 12.7493 37.5974 6.0106 40.6511 0.170044H60.9596L40.0224 38.9882H40.025Z" fill="currentColor"/> <path d="M97.9094 61.0032L80.5674 32.6088V61.0032H63.0458V0.170105H78.8609L96.2055 28.1155V0.170105H113.637V61.0032H97.912H97.9094Z" fill="currentColor"/> <path d="M157.667 50.2203H139.786L136.191 61.0032H116.424L138.709 0.170105H160.005L181.751 61.0032H161.175L157.67 50.2203H157.667ZM148.77 22.3647L144.098 36.2938H153.443L148.77 22.3647Z" fill="currentColor"/> <path d="M209.254 61.0032H184.452V0.170105H207.994C221.92 0.170105 230.009 6.10047 230.009 16.8834C230.009 22.2749 227.222 26.6784 222.641 30.0041C227.404 32.6986 230.368 38.0926 230.368 43.5739C230.368 54.8059 222.462 61.0058 209.254 61.0058V61.0032ZM206.649 14.366H202.156V24.2508H206.919C209.254 24.2508 211.32 22.3621 211.32 19.039C211.32 16.4343 209.613 14.366 206.649 14.366ZM206.29 36.7403H202.156V46.8945H206.02C209.885 46.8945 211.951 45.0084 211.951 41.9521C211.951 38.7188 210.334 36.7403 206.29 36.7403Z" fill="currentColor"/> </svg>',
  platformLabel: "Web · Zero-Based Budgeting",
  category: "Fintech",
  tags: ["fintech", "light", "indigo", "custard", "lime", "budgeting"],
  shortTagsZh: ["桌面网站", "个人预算", "靛蓝奶黄", "零基记账"],
  shortTagsEn: ["Website", "Fintech", "Indigo Cream", "Budgeting"],
  goodForZh: ["预算记账站", "个人理财页", "订阅定价页", "财务教育站"],
  goodForEn: ["Budgeting Apps", "Personal Finance", "Pricing Pages", "Financial Education"],
  notForZh: ["机构投行站", "加密合约页", "重工业制造"],
  notForEn: ["Investment Banks", "Crypto Perps", "Heavy Industrial"],
  summaryZh:
    "以明快 #545BFE 靛蓝波浪首屏与 #FEF9ED 奶黄 / #FDF3D2 蛋奶黄正文打造极具亲和力的零基预算品牌，辅以 #AEE865 柠檬绿按钮与稳重 #1C1F58 深藏青页脚，让理财轻松有趣。",
  summaryEn:
    "Unites an upbeat #545BFE indigo wave hero with warm #FEF9ED butter-cream and #FDF3D2 custard chapters, energized by #AEE865 sprout-lime CTAs and a #1C1F58 midnight-navy footer.",
  openFontAlt: "Bricolage Grotesque + DM Sans + JetBrains Mono",
  fonts: {
    display: "Wishfarm Semibold",
    body: "Figtree",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["6px", "12px", "16px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "indigo-custard-friendly-budgeting",
  ctaLabel: "Start Your Free Trial",
  light: {
    canvas: "#FEF9ED",
    surface: "#FDF3D2",
    elevated: "#FFFFFF",
    border: "#EAE0C2",
    ink: "#1C1F58",
    muted: "#4F5278",
    accent: "#3F45E6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111338",
    surface: "#1C1F58",
    elevated: "#262A70",
    border: "#34398C",
    ink: "#FEF9ED",
    muted: "#AEB2E0",
    accent: "#AEE865",
    accentFg: "#141840"
  },
  rules: [
    "Pair bright #AEE865 sprout-lime buttons strictly with deep #1C1F58/#141840 navy ink (11.77:1 contrast); never use white text on lime.",
    "Substitute warm #FEF9ED butter-cream and #FDF3D2 custard backgrounds for stark pure white across long educational flows.",
    "Use expressive rounded display headings (Bricolage Grotesque / Wishfarm) paired with crisp 6px-radius primary buttons.",
    "Anchor energetic blue-and-lime chapters with a solid #1C1F58 midnight-navy wave footer."
  ],
  rulesZh: [
    "招牌柠檬绿 #AEE865 按钮必须搭配 #1C1F58 深藏青文字（11.77:1 对比度），严禁绿底配白字。",
    "长篇预算教学区采用温暖 #FEF9ED 奶黄与 #FDF3D2 蛋奶黄底板，降低理财焦虑感。",
    "标题采用富有亲和力的圆润几何体（Bricolage Grotesque），主按钮保持 6px 利落圆角。",
    "底部通过蓝绿波浪过渡至稳重 #1C1F58 深藏青页脚，稳住全站明快节奏。"
  ],
  antiAiRulesEn: [
    "NEVER pair white text on #AEE865 sprout-lime buttons or callouts.",
    "NEVER replace friendly organic wave shapes with cold sharp-edged corporate bank tables.",
    "NEVER strip real outcome stats (90%/91%/70%/93%) into generic vague marketing claims.",
    "NEVER bury the 34-day free trial offer inside cluttered multi-step modal funnels."
  ],
  antiAiRulesZh: [
    "严禁在明亮 #AEE865 柠檬绿按钮或徽标上配纯白文字。",
    "严禁用冰冷僵硬的传统银行报表替代活泼的波浪曲线与奶黄卡片。",
    "严禁用空泛口号替代 90%/91%/70%/93% 等真实用户成效数据。",
    "严禁把 34 天免费试用入口藏在繁琐多层弹窗漏斗中。"
  ],
  scraped: ynabScrapedData
};
