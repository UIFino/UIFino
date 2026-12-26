import type { CatalogBrandSpec } from "@/core/design-md";
import { chamberlainCoffeeScrapedData } from "./scraped";

export const chamberlainCoffeeSpec: CatalogBrandSpec = {
  id: "chamberlain-coffee",
  slug: "chamberlaincoffee.com",
  siteUrl: "https://chamberlaincoffee.com",
  name: "Chamberlain Coffee",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/chamberlain-coffee/cover.webp",
  logoUrl: "/catalog/chamberlain-coffee/logo.png",
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "coffee", "matcha", "dtc", "playful"],
  shortTagsZh: ["桌面网站", "电商零售", "咖啡抹茶", "海军蓝白"],
  shortTagsEn: ["Website", "Commerce", "Coffee & Matcha", "Navy & Sky"],
  goodForZh: ["饮品电商店", "抹茶咖啡站", "年轻快消品", "礼盒订阅页"],
  goodForEn: ["Coffee & Matcha DTC", "Creator Brands", "Food & Beverage", "Bundle Storefronts"],
  notForZh: ["暗黑金融盘", "企业云计算", "严肃医疗站"],
  notForEn: ["Dark Trading UIs", "Cloud Infra Docs", "Clinical Portals"],
  summaryZh:
    "以清新冰蓝 #E3ECF1 与纯白 #FFFFFF 画布搭配沉稳海军蓝 #102341 主色调与抹茶绿 #215732 点缀，结合圆润复古粗标（Wunderpunkt / Fraunces）、满幅烘焙生活摄影与清爽四列热销商品货架，展现年轻创作者精品饮品美学。",
  summaryEn:
    "Fresh sky-mist #E3ECF1 and #FFFFFF canvas anchored by deep navy #102341 ink and matcha-green #215732 actions, pairing cozy full-bleed café photography with crisp rounded product shelves and editorial founder storytelling.",
  openFontAlt: "Fraunces + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Wunderpunkt",
    body: "Plus Jakarta Sans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "fresh-sky-navy-coffee-matcha-dtc-storefront",
  ctaLabel: "Shop now",
  light: {
    canvas: "#FFFFFF",
    surface: "#E3ECF1",
    elevated: "#F2F7FA",
    border: "#CCD8DF",
    ink: "#102341",
    muted: "#475A70",
    accent: "#102341",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C182B",
    surface: "#13233D",
    elevated: "#1B3052",
    border: "#2B4369",
    ink: "#F4F8FB",
    muted: "#A4B8CC",
    accent: "#86D29E",
    accentFg: "#0B1B12"
  },
  rules: [
    "Balance generous #E3ECF1 pale-sky tint bands and crisp #FFFFFF product shelves against grounded #102341 deep-navy typography and editorial story blocks.",
    "Pair warm, moody bakery/coffee photography on the hero with bright isolated pack-shots on white for immediate contrast and effortless product scanning.",
    "Reserve #215732 matcha green for add-to-cart actions (`Add to cart`) and category cues while holding #102341 navy for structural headers, badges, and reviews.",
    "Keep card corners gently rounded (`12–16px`) and button labels concise with crisp star-rating proofs right under each best-seller title."
  ],
  rulesZh: [
    "以清透 #E3ECF1 冰蓝雾面与 #FFFFFF 纯白货架交替承托，由沉稳 #102341 深海军蓝标题与品牌故事幕墙压阵，层次舒朗明快。",
    "首屏选用暖调烘焙咖啡实景建立情绪温度，紧接白底孤立罐装与袋装抠图货架提升选品扫读效率。",
    "主购转化按钮点缀 #215732 抹茶绿，结构导航、评分徽章与创始故事底板统一收归 #102341 海军蓝。",
    "卡片保持 12–16px 柔和圆角，在每款热销单品下方直列星级口碑与清晰克重价格。"
  ],
  antiAiRulesEn: [
    "NEVER swap the crisp #E3ECF1 sky and #102341 navy identity for generic purple SaaS gradients.",
    "NEVER trap product pack-shots inside heavy dark-bordered boxes with drop shadows.",
    "NEVER place unreadably faint white labels over pastel blue backgrounds.",
    "NEVER clutter cozy coffee photography with flashing countdown widgets or popups."
  ],
  antiAiRulesZh: [
    "严禁将清新 #E3ECF1 冰蓝与 #102341 海军蓝主调替换为俗套紫色科技渐变。",
    "严禁用厚重深色边框和弥散阴影包裹清爽白底饮品包装图。",
    "严禁在浅冰蓝底色上误用对比不足的淡白文字。",
    "严禁在温暖咖啡实拍首屏叠加闪烁倒计时条或打扰式浮层弹窗。"
  ],
  scraped: chamberlainCoffeeScrapedData
};
