import type { CatalogBrandSpec } from "@/core/design-md";
import { truffleSecScrapedData } from "./scraped";

export const truffleSecSpec: CatalogBrandSpec = {
  id: "truffle-sec",
  slug: "trufflesecurity.com",
  siteUrl: "https://trufflesecurity.com",
  name: "Truffle Security",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/truffle-sec/cover.webp",
  logoUrl: "/catalog/truffle-sec/logo.png",
  platformLabel: "Web · Security",
  category: "Security",
  tags: ["light", "secret-scanning", "warm-editorial", "national-park", "forest-green", "illustrated"],
  shortTagsZh: ["密钥检测", "羊皮纸底", "森林松绿", "复古导览"],
  shortTagsEn: ["Secret Scan", "Parchment", "Pine Green", "Field Guide"],
  goodForZh: ["安全工具站", "开发品牌页", "开源企业站", "故事型官网"],
  goodForEn: ["Security Tools", "Dev Brands", "OSS Enterprise", "Story Sites"],
  notForZh: ["冷峻交易所", "暗黑游戏端", "霓虹潮牌店"],
  notForEn: ["Cold Exchanges", "Dark Gaming", "Neon Fashion"],
  summaryZh:
    "彻底打破网络安全行业千篇一律的黑蓝套路，独辟蹊径采用国家公园指南般的 #F1E9DF 羊皮纸米白底、#42332A 浓缩咖啡棕与 #39604B 森林松绿，配合手绘地图插画打造极强品牌记忆。",
  summaryEn:
    "Breaks away from generic dark-blue cybersecurity clichés with a warm National Park field-guide aesthetic: #F1E9DF parchment canvas, #42332A espresso ink, #39604B pine green, and hand-drawn map art.",
  openFontAlt: "Fraunces + Work Sans + IBM Plex Mono",
  fonts: {
    display: "National Park",
    body: "sans-serif",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "6px", "10px", "12px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "parchment-field-guide-secret-security",
  ctaLabel: "Contact us",
  light: {
    canvas: "#F1E9DF",
    surface: "#FBF6F2",
    elevated: "#FFFFFF",
    border: "#CBB8A6",
    ink: "#42332A",
    muted: "#54504B",
    accent: "#7C503A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1E1713",
    surface: "#29201B",
    elevated: "#352923",
    border: "#4E3D34",
    ink: "#F4EDE4",
    muted: "#B8A898",
    accent: "#E39B2B",
    accentFg: "#241911"
  },
  rules: [
    "Build the entire canvas on warm parchment #F1E9DF with #FBF6F2 cream panels and earthy #89553E / #CBB8A6 hairlines, avoiding cold slate-gray SaaS defaults.",
    "Anchor brand contrast using deep #42332A espresso ink and bold #39604B pine-forest green KPI blocks paired with crisp #F1E9DF off-white numerals.",
    "Use characterful display lettering (`Fraunces` 700, 40px–52px) inspired by vintage park signage alongside friendly, plain `Work Sans` body copy.",
    "Illustrate abstract security concepts (leaked keys, repo scanning) with warm hand-drawn cartography and clean flat diagrams."
  ],
  rulesZh: [
    "全站以温润 #F1E9DF 羊皮纸画布铺底，搭配 #FBF6F2 奶白卡片与褐色细描边，彻底跳出冷灰 SaaS 模板。",
    "高反差依靠 #42332A 浓缩咖啡棕文字与 #39604B 森林绿数据拼块（配 #F1E9DF 米白大字）完成，克制沉稳。",
    "标题采用富有复古标识张力的衬线/圆润展示体（开源平替 Fraunces 700，40px～52px），正文配清晰 Work Sans。",
    "以手绘探宝地图与扁平示意图生动诠释 API 密钥泄露追踪，取代枯燥的代码黑框堆砌。"
  ],
  antiAiRulesEn: [
    "NEVER default to dark cyber-navy gradients, glowing shields, or matrix-green terminals for a secret-scanning brand.",
    "NEVER mix sterile neon blues or purples into this warm parchment, espresso, and forest-green palette.",
    "NEVER pile heavy drop shadows under editorial feature cards.",
    "NEVER crowd the illustrated map hero with noisy countdown popups or floating SaaS badges."
  ],
  antiAiRulesZh: [
    "严禁把该安全品牌改回千篇一律的深蓝盾牌、赛博霓虹或绿色黑客终端风。",
    "严禁在羊皮纸、浓缩棕与森林绿体系中混入突兀的荧光蓝紫渐变。",
    "严禁为复古卡片添加厚重现代悬浮阴影。",
    "严禁在手绘地图首屏叠加嘈杂弹窗或悬浮促销徽章。"
  ],
  scraped: truffleSecScrapedData
};
