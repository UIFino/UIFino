import type { CatalogBrandSpec } from "@/core/design-md";
import { bellroyScrapedData } from "./scraped";

export const bellroySpec: CatalogBrandSpec = {
  id: "bellroy",
  slug: "bellroy.com",
  siteUrl: "https://bellroy.com",
  name: "Bellroy",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bellroy/cover.webp",
  logoUrl: "/catalog/bellroy/logo.png",
  platformLabel: "Web · Carry Goods & Industrial Leather Commerce",
  category: "Commerce",
  tags: ["commerce", "light", "terracotta", "industrial-craft", "swatches", "b-corp"],
  shortTagsZh: ["轻薄皮具", "暖灰棚拍", "陶土亮橙", "色点筛选"],
  shortTagsEn: ["Carry Craft", "Studio Gray", "Terracotta", "Color Swatches"],
  goodForZh: ["工业消费品", "多色商品墙", "品牌故事店", "户外生活站"],
  goodForEn: ["DTC Hardware", "Swatch Catalogs", "Craft Stores", "Lifestyle Gear"],
  notForZh: ["赛博暗黑台", "高频金融盘", "纯文字文档"],
  notForEn: ["Dark Consoles", "Trading Desks", "Pure Text Docs"],
  summaryZh:
    "柔和无框棚拍浅灰（#F7F7F7）与工业设计方格图纸底纹承托高质感自然光实景摄影，以澳洲陶土橙（#CD4C20）和森林灰绿（#35504D）点亮行动入口，并用极简多色圆点切换器与容量参数构筑实用主义 DTC 电商典范。",
  summaryEn:
    "Borderless #F7F7F7 studio cards and subtle drafting-grid backgrounds framing crisp outdoor campaign photography, sparked by terracotta orange (#CD4C20) and forest-slate (#35504D) accents alongside tactile leather swatch dots and carry-capacity specs.",
  openFontAlt: "Space Grotesk + JetBrains Mono",
  fonts: {
    display: "GT Ultra",
    body: "GT Ultra",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "terracotta-craft-dtc-commerce",
  ctaLabel: "BESTSELLERS",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#EFEFEF",
    border: "#DFDFDF",
    ink: "#1F1F1F",
    muted: "#575757",
    accent: "#B84018",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1E1E1E",
    elevated: "#292929",
    border: "#3B3B3B",
    ink: "#F5F5F5",
    muted: "#A8A8A8",
    accent: "#E8683C",
    accentFg: "#141414"
  },
  rules: [
    "Stage isolated product shots on borderless #F7F7F7 tiles and place interactive color-swatch dots directly beneath price and title.",
    "Pair authentic outdoor/lifestyle photography with ultra-subtle industrial drafting-grid backgrounds to express engineered everyday carry.",
    "Deploy terracotta orange (#CD4C20 / #B84018) sparingly on primary CTAs, active tabs, and the owl emblem while letting leather earth tones carry the palette.",
    "Communicate practical specs right on catalog cards (card count, flat bills, RFID, liter volume) instead of hiding utility behind product detail clicks."
  ],
  rulesZh: [
    "单品棚拍图铺于无边框浅灰（#F7F7F7）方格内，紧贴标题与价格下方排布真实色阶圆点切换器。",
    "高质感户外自然光实景摄影与淡灰工程方格图纸底纹呼应，传递精工便携装备的工业设计背景。",
    "陶土橙（#CD4C20 / #B84018）克制点缀主按钮、激活标签与猫头鹰标志，主视觉色彩交由皮革大地色系自然呈现。",
    "在列表卡片直接标注卡槽数、RFID 与升数容量等硬核实用参数，大幅降低消费决策成本。"
  ],
  antiAiRulesEn: [
    "NEVER drown product tiles in heavy box-shadows, 24px bubbly borders, or floating discount fireworks.",
    "NEVER use synthetic neon gradients behind physical leather and recycled-fabric products; rely on natural studio light.",
    "NEVER omit real swatch dots and concise dimension/capacity micro-copy from commerce catalog grids.",
    "NEVER break the calm white-and-terracotta storefront rhythm with pop-up spin-wheel overlays."
  ],
  antiAiRulesZh: [
    "严禁给商品卡堆叠厚重阴影、24px 胖圆角边框或闪烁大促折扣贴纸。",
    "严禁在实体皮具与再生织物背后铺设廉价霓虹渐变，必须坚守干净棚拍与自然光摄影。",
    "严禁在电商列表卡片省略真实配色圆点与精炼容量尺寸参数。",
    "严禁在商城首屏弹出转盘抽奖或遮挡式领券浮窗破坏浏览节奏。"
  ],
  scraped: bellroyScrapedData
};
