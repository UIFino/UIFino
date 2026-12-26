import type { CatalogBrandSpec } from "@/core/design-md";
import { stripePressScrapedData } from "./scraped";

export const stripePressSpec: CatalogBrandSpec = {
  id: "stripe-press",
  slug: "press.stripe.com",
  siteUrl: "https://press.stripe.com",
  name: "Stripe Press",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/stripe-press/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 56" fill="none"><path d="M26.5 4C15.2 4 8 10.4 8 18.8c0 7.6 5.8 11.4 13.8 14.2 6.2 2.2 8.6 4.1 8.6 7.4 0 3.8-3.5 6.2-8.8 6.2-5.1 0-9.6-2.1-12.6-5.2L4.8 46c4.1 4 10.2 6 16.8 6 11.6 0 18.4-6.1 18.4-14.8 0-7.9-5.6-11.8-14.2-14.8-5.9-2.1-8.2-3.8-8.2-6.9 0-3.4 3.2-5.6 8.2-5.6 4.3 0 8.1 1.6 10.8 4.1l4.1-4.5C37 6.2 32.1 4 26.5 4Z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M13.5 10.5 29.5 45.5" stroke="currentColor" stroke-width="1.8" stroke-opacity="0.55"/></svg>',
  platformLabel: "Web · Media",
  category: "Media",
  tags: ["dark", "media", "publishing", "3d-books", "editorial-serif", "bracket-mono"],
  shortTagsZh: ["桌面网站", "媒体出版", "暗房书脊风", "典雅衬线体"],
  shortTagsEn: ["Website", "Media", "3D Book Gallery", "Archival Serif"],
  goodForZh: ["独立出版社", "文化策展站", "思想长文库", "艺术作品集"],
  goodForEn: ["Book Publishers", "Cultural Exhibitions", "Longform Monographs", "Design Anthologies"],
  notForZh: ["生鲜团购站", "即时通讯端", "工单运维台"],
  notForEn: ["Grocery Flash Sales", "Team Chat Clients", "IT Ticketing Desks"],
  summaryZh:
    "在 #000000 博物馆级纯黑暗房中，以油画风景衬底的三维精装立体书、站立书脊阵列、#F7F7EF 象牙纸色高对比衬线标题与 `[ CART 0 ]` 方括号等宽索引，缔造数字出版装帧巅峰。",
  summaryEn:
    "Museum-grade #000000 literary gallery pairing 3D clothbound hardcover monoliths, oil-painted backdrops, #F7F7EF ivory `Cardinal Fruit` serif titles, and `[ BRACKETED ]` monospace colophons.",
  openFontAlt: "Instrument Serif + Inter + IBM Plex Mono",
  fonts: {
    display: "Cardinal Fruit",
    body: "Suisse",
    mono: "Suisse Mono",
    tracking: "-0.03em",
    serif: true
  },
  radiusScale: ["0px", "2px", "999px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 40, 72, 120],
  archetype: "darkroom-literary-monograph-gallery",
  ctaLabel: "Open Book [+]",
  light: {
    canvas: "#F7F7EF",
    surface: "#FFFFFF",
    elevated: "#ECECE2",
    border: "#D6D6CA",
    ink: "#111110",
    muted: "#575751",
    accent: "#111110",
    accentFg: "#F7F7EF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0D0D0D",
    elevated: "#171716",
    border: "#2E2E2B",
    ink: "#F7F7EF",
    muted: "#9E9E95",
    accent: "#F7F7EF",
    accentFg: "#000000"
  },
  rules: [
    "Treat #000000 pitch black as an unlit museum vitrine, printing all display and editorial copy in warm #F7F7EF archival book-paper ivory rather than cold #FFFFFF.",
    "Pair tall, high-contrast condensed editorial serifs (`Instrument Serif` fallback, 52px–64px, `-0.03em` tracking) for book titles and mission statements with crisp `Inter` body text.",
    "Structure navigation, section kickers, and actions as typographic book colophons using uppercase monospace bracket notation: `[ NEW & FEATURED RELEASES ]`, `[ CART 0 ]`, `OPEN BOOK [+]`, and `1px solid #F7F7EF` `+ Submit +` pills.",
    "Let physical book craft—foil-stamped spines, marbled endpapers, cloth textures, and standing 3D bookshelf silhouettes—carry 100% of visual ornament without SaaS cards or drop-shadow boxes."
  ],
  rulesZh: [
    "将 #000000 纯黑底板视作博物馆暗房展柜，全站标题与正文统一采用温润的 #F7F7EF 象牙书纸白，避开刺眼冷白。",
    "书名与宣言导语采用修长高对比古典衬线体（开源平替 Instrument Serif，52px～64px，字距 -0.03em），搭配干净无衬线说明文。",
    "顶栏、章节眉标与交互触发器统一采用图书版权页式全大写方括号等宽标记（如 `[ NEW & FEATURED ]`、`OPEN BOOK [+]`），表单提交钮采用 1px 象牙白细线胶囊 `+ Submit +`。",
    "把全部视觉表现力交给烫金书脊、大理石纹环衬与三维立体书架陈列，彻底摒弃互联网产品常见的圆角灰卡片。"
  ],
  antiAiRulesEn: [
    "NEVER wrap books inside generic SaaS rounded cards with star ratings and bright orange 'Buy Now' buttons; present each volume as a full-bleed architectural artifact.",
    "NEVER use cold blue-tinted grays or neon tech accents on the main gallery; stick to #000000 black, #F7F7EF archival ivory, and the rich oil/foil pigments of the books themselves.",
    "NEVER replace `[ BRACKETED ]` uppercase monospace metadata labels with colorful rounded SaaS pills.",
    "NEVER set book titles in generic geometric sans-serif; editorial gravitas requires high-contrast serif letterforms and italic edition callouts."
  ],
  antiAiRulesZh: [
    "严禁把书籍塞进带五星好评和亮橙色立即购买按钮的电商商品卡里，每部作品必须以全画幅艺术藏品姿态陈列。",
    "严禁在主画廊引入冰冷科技蓝灰或霓虹点缀色，严守 #000000 展柜黑、#F7F7EF 象牙纸白与书封原生矿物色彩。",
    "严禁把 `[ 方括号 ]` 全大写等宽档案眉标替换成花哨的彩色圆角小标签。",
    "严禁用普通几何无衬线体排印书名与出版宣言，必须使用高对比度修长衬线体与斜体装帧批注。"
  ],
  scraped: stripePressScrapedData
};
