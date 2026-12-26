import type { CatalogBrandSpec } from "@/core/design-md";
import { bigcommerceScrapedData } from "./scraped";

export const bigcommerceSpec: CatalogBrandSpec = {
  id: "bigcommerce",
  slug: "bigcommerce.com",
  siteUrl: "https://www.bigcommerce.com",
  name: "BigCommerce",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bigcommerce/cover.webp",
  logoUrl: "/catalog/bigcommerce/logo.png",
  platformLabel: "Web · Enterprise Commerce",
  category: "Commerce",
  tags: ["commerce", "enterprise", "obsidian", "ice-blue", "b2b"],
  shortTagsZh: ["电商零售", "企业商城", "曜石黑首", "冰蓝分区"],
  shortTagsEn: ["Commerce", "Enterprise", "Obsidian", "Ice Blue"],
  goodForZh: ["企业电商官网", "多店平台展示", "四列定价矩阵", "商家案例长页"],
  goodForEn: ["Commerce SaaS", "B2B Platforms", "Pricing Grids", "Case Studies"],
  notForZh: ["复古手绘博客", "温柔母婴商店", "极简纯文字站"],
  notForEn: ["Craft Blogs", "Baby Boutiques", "Plain Zines"],
  summaryZh:
    "以曜石黑（#121118）首尾呼应奠定大企业级商业平台气度，中段在纯净白（#FFFFFF）与柔雾冰蓝（#E0E7F9）之间整齐切换，搭配 2px 锐利纯黑主按钮与清晰四列方案对比表。",
  summaryEn:
    "Frames enterprise retail infrastructure with obsidian (#121118) bookends, crisp #FFFFFF and ice-blue (#E0E7F9) alternating suites, razor-sharp 2px black CTAs, and clean 4-tier pricing tables.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Host Grotesk",
    body: "Host Grotesk",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "8px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-ice-enterprise-commerce",
  ctaLabel: "Get a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#EDEFF3",
    elevated: "#E0E7F9",
    border: "#D0D5DD",
    ink: "#121118",
    muted: "#4C4B58",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121118",
    surface: "#1C1A26",
    elevated: "#272536",
    border: "#413E54",
    ink: "#FFFFFF",
    muted: "#BEBDD0",
    accent: "#CFDCFF",
    accentFg: "#121118"
  },
  rules: [
    "Bookend calm #FFFFFF and #E0E7F9 ice-blue commerce grids with crisp obsidian (#121118) hero and footer bands.",
    "Keep button geometry sharp and architectural at 2px corner radius, pairing solid #000000 on light and #CFDCFF on dark.",
    "Divide enterprise pricing matrices and feature tiers with crisp 1px #D0D5DD hairline borders and zero drop shadows.",
    "Balance technical multi-storefront diagrams with grounded high-resolution merchant photography."
  ],
  rulesZh: [
    "首尾统一采用曜石黑（#121118）压阵，中段纯净白与柔雾冰蓝（#E0E7F9）整齐切换。",
    "主按钮维持利落 2px 微圆角，亮底用纯黑配白字，暗底用浅冰蓝（#CFDCFF）配深字。",
    "四列套餐与对比矩阵统一采用 1px #D0D5DD 细灰框，摒弃浮夸厚重投影。",
    "多店铺架构示意图穿插真实零售品牌摄影，平衡技术密度与商业温度。"
  ],
  antiAiRulesEn: [
    "NEVER set white text on pale #E0E7F9/#CFDCFF ice-blue bands or buttons.",
    "NEVER soften sharp 2px enterprise commerce CTAs into rounded pill bubbles.",
    "NEVER add neon purple glows around dark obsidian hero photography.",
    "NEVER pack pricing cards with competing loud badge gradients."
  ],
  antiAiRulesZh: [
    "严禁在冰蓝（#E0E7F9 / #CFDCFF）底面或按钮上放置白色文字。",
    "严禁把冷峻干脆的 2px 企业电商主按钮改成臃肿大胶囊。",
    "严禁在曜石黑首屏摄影周围添加浮夸霓虹发光。",
    "严禁在四列定价卡片中堆砌刺眼彩色渐变角标。"
  ],
  scraped: bigcommerceScrapedData
};
