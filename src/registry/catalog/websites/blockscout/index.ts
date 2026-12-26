import type { CatalogBrandSpec } from "@/core/design-md";
import { blockscoutScrapedData } from "./scraped";

export const blockscoutSpec: CatalogBrandSpec = {
  id: "blockscout",
  slug: "blockscout.com",
  siteUrl: "https://www.blockscout.com",
  name: "Blockscout",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/blockscout/cover.webp",
  logoUrl: "/catalog/blockscout/logo.png",
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["light", "block-explorer", "multichain", "indigo", "lavender", "search-first"],
  shortTagsZh: ["区块浏览", "清爽白底", "靛蓝淡紫", "搜索优先"],
  shortTagsEn: ["Explorer", "Clean White", "Indigo", "Search First"],
  goodForZh: ["数据检索站", "开源工具页", "生态聚合站", "文档门户页"],
  goodForEn: ["Data Explorers", "OSS Tools", "Ecosystem Hubs", "Search Portals"],
  notForZh: ["暗黑游戏端", "奢侈品画册", "美食点评网"],
  notForEn: ["Dark Gaming", "Luxury Zines", "Food Reviews"],
  summaryZh:
    "以纯净 #FFFFFF 主画布与温柔 #ECE8FF 淡紫衬底彻底革新晦涩的区块浏览器体验，凭借 #5353D3 靛蓝双色大标、居中全链搜索框与多彩 NFT 画廊塑造亲和透明的开源链上数据门户。",
  summaryEn:
    "Reimagines blockchain exploration with friendly open-source clarity: pure #FFFFFF canvas, soft #ECE8FF lavender feature panels, bold #5353D3 indigo two-tone headings, and a unified multichain search hero.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Poppins",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "16px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "friendly-indigo-lavender-multichain-explorer",
  ctaLabel: "Launch Explorer",
  light: {
    canvas: "#FFFFFF",
    surface: "#ECE8FF",
    elevated: "#F6F5FF",
    border: "#E6E8EC",
    ink: "#2F2E3D",
    muted: "#5A5A6B",
    accent: "#5353D3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#10121B",
    surface: "#181B29",
    elevated: "#22263A",
    border: "#323750",
    ink: "#F4F5FA",
    muted: "#A1A5BE",
    accent: "#8888F2",
    accentFg: "#0E101A"
  },
  rules: [
    "Anchor the explorer on bright #FFFFFF whitespace punctuated by soft #ECE8FF lavender panels so complex chain data feels approachable.",
    "Use crisp #5353D3 indigo (`>5.5:1` against white) to highlight key headlines, search filters, and primary CTAs.",
    "Put the unified multichain search input front and center above a clean circular matrix of network icons.",
    "Break up dense transaction and smart-contract screenshots with one vivid NFT gallery strip and a calm hairline FAQ."
  ],
  rulesZh: [
    "以纯净 #FFFFFF 大量留白搭配柔和 #ECE8FF 淡紫卡片，让硬核链上检索界面显得亲和透明。",
    "采用 #5353D3 电光靛蓝突出双色主标题、筛选激活态与主按钮（白底对比度超 5.5:1）。",
    "首屏绝对聚焦居中统一搜索框与清晰的圆形多链图标矩阵。",
    "在交易分析与合约界面展示之间穿插鲜活 NFT 拼贴带与清爽细线 FAQ，调节阅读节奏。"
  ],
  antiAiRulesEn: [
    "NEVER drown an open-source block explorer in intimidating dark hacker terminals or green text rain.",
    "NEVER pile heavy drop shadows under lavender feature boxes.",
    "NEVER bury the main search bar below promotional video banners.",
    "NEVER overload the footer with unnecessary newsletter walls."
  ],
  antiAiRulesZh: [
    "严禁把开放友好的区块浏览器做成令人畏惧的暗黑黑客终端。",
    "严禁为淡紫功能卡片叠加厚重模糊外阴影。",
    "严禁把核心多链搜索栏藏在冗长宣传视频下方。",
    "严禁在精简页脚堆砌繁琐营销表单。"
  ],
  scraped: blockscoutScrapedData
};
