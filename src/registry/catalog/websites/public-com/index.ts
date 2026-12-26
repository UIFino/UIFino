import type { CatalogBrandSpec } from "@/core/design-md";
import { publicComScrapedData } from "./scraped";

export const publicComSpec: CatalogBrandSpec = {
  id: "public-com",
  slug: "public.com",
  siteUrl: "https://public.com",
  name: "Public",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/public-com/cover.webp",
  logoUrl: "/catalog/public-com/logo.png",
  platformLabel: "Web · Multi-Asset Investing",
  category: "Fintech",
  tags: ["fintech", "light", "monochrome", "serif", "investing", "editorial"],
  shortTagsZh: ["桌面网站", "金融支付", "黑白衬线", "多资产投"],
  shortTagsEn: ["Website", "Fintech", "Noir Serif", "Investing"],
  goodForZh: ["券商投资站", "财富平台页", "研究工具页", "高净值金融"],
  goodForEn: ["Brokerage Platforms", "Multi-Asset Wealth", "AI Investing Tools", "Modern Finance"],
  notForZh: ["儿童娱乐站", "街潮电商页", "重度游戏端"],
  notForEn: ["Kids Apps", "Streetwear Retail", "Heavy Gaming"],
  summaryZh:
    "以纯净白、浅雾蓝灰（#F3F6F9）与曜石黑（#000000）终端舞台交替构建高质感券商美学，搭配 300 纤细字重 Denton 优雅衬线与全圆角纯黑主按钮，冷静克制而富有现代金融格调。",
  summaryEn:
    "Alternates serene #FFFFFF and cool mist (#F3F6F9) chapters with stark #000000 active-trading stages, anchored by slender Denton editorial serif typography and crisp pill CTAs.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Denton",
    body: "Invest Pro",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["8px", "16px", "100px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "monochrome-serif-multi-asset-brokerage",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F6F9",
    elevated: "#FAFAFA",
    border: "#E1E7EE",
    ink: "#000000",
    muted: "#525B66",
    accent: "#0038FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#07090C",
    surface: "#11151C",
    elevated: "#1B212C",
    border: "#262E3B",
    ink: "#FFFFFF",
    muted: "#9BA6B5",
    accent: "#6994FF",
    accentFg: "#040F29"
  },
  rules: [
    "Pair slender 300–400 weight editorial serif headlines (Newsreader / Denton) with tabular sans figures across stocks, bonds, and crypto.",
    "Alternate airy #FFFFFF and #F3F6F9 mist sections against stark #000000 pro-trading stages for instant visual pacing.",
    "Use generous 100px-radius full-pill black buttons in light mode; pair bright #6994FF accents strictly with #040F29 ink in dark mode.",
    "Keep FINRA/SIPC disclosure footers crisp, calm, and legible inside a structured light sitemap grid."
  ],
  rulesZh: [
    "采用纤细 300～400 字重优雅衬线大标搭配等宽对齐数据，覆盖股票、债券与加密资产。",
    "在通透纯白/冰雾蓝灰与曜石黑专业交易舞台之间建立鲜明节奏反差。",
    "浅色主按钮采用 100px 大圆角纯黑胶囊；深色亮蓝 #6994FF 强调色必须配 #040F29 深墨字。",
    "页脚保留清晰克制的 FINRA/SIPC 合规披露与整齐站点地图层级。"
  ],
  antiAiRulesEn: [
    "NEVER drown refined brokerage minimalism in loud neon trading-game glows or floating 3D rockets.",
    "NEVER pair white text on light #6994FF dark-mode cobalt highlights.",
    "NEVER inflate slender editorial serif headlines into chunky 800/900 bold weights.",
    "NEVER hide required brokerage risk disclosures out of the main footer hierarchy."
  ],
  antiAiRulesZh: [
    "严禁把克制高端的券商界面染成廉价霓虹交易游戏风或堆砌 3D 火箭插画。",
    "严禁在深色模式亮蓝 #6994FF 上使用纯白文字。",
    "严禁把纤细衬线标题粗暴拉到 800/900 超粗字重。",
    "严禁隐藏或乱排券商页脚必要的监管合规披露信息。"
  ],
  scraped: publicComScrapedData
};
