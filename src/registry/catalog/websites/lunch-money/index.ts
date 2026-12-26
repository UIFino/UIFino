import type { CatalogBrandSpec } from "@/core/design-md";
import { lunchMoneyScrapedData } from "./scraped";

export const lunchMoneySpec: CatalogBrandSpec = {
  id: "lunch-money",
  slug: "lunchmoney.app",
  siteUrl: "https://lunchmoney.app",
  name: "Lunch Money",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lunch-money/cover.webp",
  logoUrl: "/catalog/lunch-money/logo.png",
  platformLabel: "Web · Personal Finance",
  category: "Fintech",
  tags: ["fintech", "light", "sage-green", "playful", "multi-currency", "budgeting"],
  shortTagsZh: ["桌面网站", "多币记账", "鼠尾草绿", "手绘亲和"],
  shortTagsEn: ["Website", "Fintech", "Sage Mint", "Multi-Currency"],
  goodForZh: ["个人记账站", "预算工具页", "定价小票页", "功能清单页"],
  goodForEn: ["Personal Finance", "Budgeting Apps", "Receipt Pricing", "Indie SaaS"],
  notForZh: ["暗黑交易端", "投行研报站", "企业安全页"],
  notForEn: ["Dark Trading", "Institutional Bank", "Enterprise Sec"],
  summaryZh:
    "以温润素白（#FAFAFA）与淡薄荷底板（#EEF4F2）叠加微弱表情暗纹，搭配沉稳松石绿（#2C6A64）胶囊按钮、手绘金币吉祥物与创意热敏小票定价卡，亲和且辨识度极高。",
  summaryEn:
    "Blends crisp off-white (#FAFAFA) and sage-mint (#EEF4F2) bands over a subtle icon wallpaper with forest-teal (#2C6A64) pill CTAs, an endearing coin mascot, and dashed thermal-receipt pricing cards.",
  openFontAlt: "DM Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Avenir",
    body: "Avenir",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "playful-sage-receipt-budgeting",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FAFAFA",
    surface: "#EEF4F2",
    elevated: "#FFFFFF",
    border: "#D6E8E4",
    ink: "#22302E",
    muted: "#4F5E5B",
    accent: "#2C6A64",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141D1C",
    surface: "#1D2A28",
    elevated: "#263634",
    border: "#344A47",
    ink: "#F3FAF9",
    muted: "#9FB7B3",
    accent: "#5BB8AE",
    accentFg: "#0E1A19"
  },
  rules: [
    "Keep >= 78% of the page on clean #FAFAFA and #FFFFFF paper alternating with soft #EEF4F2 sage and #FBF7EE cream narrative bands.",
    "Reserve #2C6A64 pine-teal pills with crisp white text for primary actions, echoing the calm 2px teal footer rule.",
    "Use subtle dashed dividers and tabular numerals on thermal-receipt pricing cards to make pay-what-you-want tiers memorable.",
    "Restrict playful golden coin mascot and doodle accents to hero corners, callouts, and closing banners so UI screenshots stay crisp."
  ],
  rulesZh: [
    "保持 78% 以上 #FAFAFA 与 #FFFFFF 素白画布，穿插 #EEF4F2 淡薄荷与 #FBF7EE 暖奶油分章。",
    "仅在主行动胶囊按钮与页脚顶边线使用 #2C6A64 松石绿，保持稳重亲和的视觉焦点。",
    "定价页采用虚线分割热敏小票双卡片与等宽数字，突出灵活的自主定价滑块。",
    "将手绘金币吉祥物与简笔插画克制地放在首屏角标与收尾横幅，保证产品界面清爽易读。"
  ],
  antiAiRulesEn: [
    "NEVER overwrite the calm pine-teal and cream palette with glossy purple-blue SaaS gradients.",
    "NEVER put pure white text on bright #5BB8AE dark-mode teal buttons.",
    "NEVER scatter loud cartoon stickers over dense transaction tables or multi-currency dashboards.",
    "NEVER hide transparent annual/monthly subscription terms behind vague sales forms."
  ],
  antiAiRulesZh: [
    "严禁用浮夸蓝紫渐变覆盖克制温润的松石绿与暖奶油品牌配色。",
    "严禁在深色模式亮薄荷 #5BB8AE 按钮上配纯白文字。",
    "严禁在密集交易明细或多币种预算图表上铺满干扰阅读的卡通贴纸。",
    "严禁隐藏透明的月付/年付自主定价信息，改成不透明商务询价表单。"
  ],
  scraped: lunchMoneyScrapedData
};
