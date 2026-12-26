import type { CatalogBrandSpec } from "@/core/design-md";
import { bettermodeScrapedData } from "./scraped";

export const bettermodeSpec: CatalogBrandSpec = {
  id: "bettermode",
  slug: "bettermode.com",
  siteUrl: "https://bettermode.com",
  name: "Bettermode",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bettermode/cover.webp",
  logoUrl: "/catalog/bettermode/logo.png",
  platformLabel: "Web · Community",
  category: "Content & Community",
  tags: ["light", "warm", "lime", "community", "editorial"],
  shortTagsZh: ["桌面网站", "内容社区", "暖米海军", "酸青柠绿"],
  shortTagsEn: ["Website", "Community", "Warm Ivory", "Acid Lime"],
  goodForZh: ["品牌社区站", "客户支持站", "增长官网页", "代理协作站"],
  goodForEn: ["Brand Hub", "Support Forum", "Growth SaaS", "AI Community"],
  notForZh: ["重型账本", "暗黑游戏", "促销卖场"],
  notForEn: ["Tax Ledgers", "Dark Gaming", "Flash Sales"],
  summaryZh:
    "以温润暖米画布（#FBF9F5）承载深海军蓝（#182342）紧凑粗体大标题、暖沙细框卡片（#E2DACC）与鲜活酸青柠绿（#BEF750）胶囊按钮，兼具人文暖意与前沿工程秩序。",
  summaryEn:
    "Warm ivory canvas (#FBF9F5) pairing deep-navy (#182342) tight-tracked bold display type, warm #E2DACC hairlines, and crisp acid-lime (#BEF750) pill CTAs for modern brand communities.",
  openFontAlt: "Plus Jakarta Sans + IBM Plex Mono",
  fonts: {
    display: "Tt Interphases Pro",
    body: "Plus Jakarta Sans",
    mono: "Roboto Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FBF9F5",
    surface: "#FFFFFF",
    elevated: "#F4F1EA",
    border: "#E2DACC",
    ink: "#182342",
    muted: "#525A70",
    accent: "#182342",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121A30",
    surface: "#182342",
    elevated: "#223059",
    border: "#32426E",
    ink: "#FBF9F5",
    muted: "#AAB2C8",
    accent: "#BEF750",
    accentFg: "#182342"
  },
  rules: [
    "Anchor 75%+ of light sections on warm ivory (#FBF9F5) and crisp white (#FFFFFF), paired with #E2DACC sand hairlines instead of harsh pure-gray borders.",
    "Use deep navy (#182342) for hero display headings (82px, -0.03em tracking) and high-impact dark API/footer chapters.",
    "Apply acid lime (#BEF750) sparingly on primary demo pills and active toggles, ALWAYS pairing lime fills with #182342 deep navy text.",
    "Label navigation controls and GraphQL/code snippets in crisp uppercase IBM Plex Mono at 12px."
  ],
  rulesZh: [
    "75% 以上浅色画面采用暖米白（#FBF9F5）与纯白（#FFFFFF），卡片分隔线选用暖沙细线（#E2DACC）替代冰冷纯灰。",
    "大标题（82px、字距 -0.03em）与深色代码/页脚专章统一采用深海军蓝（#182342）。",
    "酸青柠绿（#BEF750）仅用于主演示胶囊与激活开关，且必须搭配深海军蓝（#182342）文字确保高对比度。",
    "导航眉标与接口示例统一采用 12px IBM Plex Mono 等宽字体强化工程感。"
  ],
  antiAiRulesEn: [
    "NEVER render white text on #BEF750 acid-lime buttons or badges.",
    "NEVER replace warm ivory paper backdrops with sterile blue-violet neon gradients.",
    "NEVER drop heavy dark drop-shadows beneath flat #E2DACC bordered cards.",
    "NEVER clutter editorial hero whitespace with overlapping floating stickers."
  ],
  antiAiRulesZh: [
    "严禁在酸青柠绿（#BEF750）按钮或标签上放置白字。",
    "严禁将暖米纸感基底换成千篇一律的紫蓝霓虹渐变。",
    "严禁给暖沙细框平面卡片叠加厚重发黑的悬浮阴影。",
    "严禁在首屏留白处堆砌多余浮动装饰角标。"
  ],
  scraped: bettermodeScrapedData
};
