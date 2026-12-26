import type { CatalogBrandSpec } from "@/core/design-md";
import { substackScrapedData } from "./scraped";

export const substackSpec: CatalogBrandSpec = {
  id: "substack",
  slug: "substack.com",
  siteUrl: "https://substack.com",
  name: "Substack",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/substack/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"2.4\" fill=\"#FF6719\"/><rect x=\"4\" y=\"7.2\" width=\"16\" height=\"2.4\" fill=\"#FF6719\"/><path d=\"M4 11.4H20V21L12 16.4L4 21V11.4Z\" fill=\"#FF6719\"/></svg>",
  platformLabel: "Web · Independent Media & Notes",
  category: "Content & Community",
  tags: [
    "content",
    "light",
    "warm-orange",
    "serif-accent",
    "editorial-feed"
  ],
  shortTagsZh: [
    "桌面网站",
    "内容社区",
    "暖橙书签",
    "创作者流"
  ],
  shortTagsEn: [
    "Website",
    "Content & Community",
    "Substack Orange",
    "Editorial Feed"
  ],
  goodForZh: [
    "独立媒体",
    "付费专栏",
    "播客订阅",
    "长短文阅读社区"
  ],
  goodForEn: [
    "Newsletters",
    "Paid Essays",
    "Creator Podcasts",
    "Reading Networks"
  ],
  notForZh: [
    "重型数据大屏",
    "赛博暗黑",
    "极客终端"
  ],
  notForEn: [
    "BI Dashboards",
    "Cyberpunk Dark",
    "CLI Tools"
  ],
  summaryZh: "纯白阅读画布（#FFFFFF 占 96.5%）配标志性暖橙书签与大圆角英雄横幅（#FF6719）、衬线斜体点睛标题（Start a podcast worth paying for.）、圆角分类胶囊导航条与四列瀑布流创作者笔记卡片。",
  summaryEn: "Crisp white reading canvas (#FFFFFF at 96.5%) anchored by a signature warm-orange rounded hero banner (#FF6719), italic-serif editorial accent headlines, pill topic filters, and a rich 4-column masonry creator notes feed.",
  openFontAlt: "Newsreader + Inter",
  fonts: {
    display: "Spectral / Newsreader",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: [
    "8px",
    "12px",
    "16px",
    "999px"
  ],
  defaultRadius: "12px",
  spacingScale: [
    4,
    8,
    12,
    16,
    20,
    24,
    36,
    64
  ],
  archetype: "prompt-editorial",
  ctaLabel: "Join Substack",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F6F4",
    elevated: "#F0ECE6",
    border: "#E8E5E0",
    ink: "#363737",
    muted: "#777777",
    accent: "#FF6719",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0E10",
    surface: "#17171A",
    elevated: "#222226",
    border: "#2F2F35",
    ink: "#FFFFFF",
    muted: "#A3A3AA",
    accent: "#FF6719",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Keep the page ground overwhelmingly pure #FFFFFF (96.5% measured) with soft warm-gray #F7F6F4 / #F0ECE6 masonry cards so essays, photography, and podcasts breathe.",
    "Use signature Substack orange (#FF6719) with subtle top inner-highlight bevels for primary 8px Join Substack CTAs and the rounded hero banner.",
    "Mix crisp geometric sans-serif with editorial italic serif (Newsreader) inside hero banners to signal independent literary publishing.",
    "Organize topic discovery in a single horizontal row of 999px pill chips (black active fill #17171A, hairline inactive outline) directly above a 4-column card stream."
  ],
  rulesZh: [
    "页面 96.5% 以上保持纯净白底（#FFFFFF），创作者笔记与图文卡片铺设极浅暖灰（#F7F6F4 / #F0ECE6）凸显阅读舒适度。",
    "标志性暖橙（#FF6719）用于顶部 8px 主行动按钮与首屏大圆角横幅，搭配顶部微弱高光内阴影提升点击触感。",
    "大标题采用无衬线与人文斜体衬线（Newsreader）混排，瞬间建立独立专栏与播客出版的杂志气质。",
    "首屏下方紧跟单行全圆角主题筛选胶囊条（选中纯黑、未选中极细描边）与四列高信息密度创作者瀑布流。"
  ],
  antiAiRulesEn: [
    "NEVER turn Substack's warm #FF6719 orange into neon red-orange gradients or dark-mode glow rings.",
    "NEVER lock all feed cards to rigid equal heights—Substack's living editorial feel relies on organic masonry rhythm across text notes, portraits, and video clips.",
    "NEVER crowd the 64px pure-white top bar with drop-down mega-menus; keep only wordmark left, Sign in and orange Join Substack right."
  ],
  antiAiRulesZh: [
    "严禁把暖橙（#FF6719）改造成刺眼荧光红橙或暗黑发光边框。",
    "严禁强行拉平所有内容卡片高度，Substack 的阅读生命力来自长短不一的图文瀑布流节奏。",
    "64px 顶栏严禁塞满复杂下拉导航，保持左字标、右 Sign in + 暖橙 Join Substack 的克制布局。"
  ],
  scraped: substackScrapedData
};
