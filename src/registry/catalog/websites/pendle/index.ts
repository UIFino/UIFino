import type { CatalogBrandSpec } from "@/core/design-md";
import { pendleScrapedData } from "./scraped";

export const pendleSpec: CatalogBrandSpec = {
  id: "pendle",
  slug: "pendle.finance",
  siteUrl: "https://www.pendle.finance",
  name: "Pendle",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/pendle/cover.webp",
  logoUrl: "/catalog/pendle/logo.png",
  platformLabel: "Web · Yield Trading",
  category: "Crypto",
  tags: ["crypto", "defi", "yield", "pure-dark", "teal-indigo"],
  shortTagsZh: ["桌面网站", "加密前沿", "纯黑精密风", "收益交易"],
  shortTagsEn: ["Website", "Crypto", "Pure Dark", "Yield Trading"],
  goodForZh: ["收益协议官网", "衍生交易平台", "量化看板", "暗黑发布页"],
  goodForEn: ["Yield Protocols", "Perps Platforms", "Quant Dashboards", "Dark Launch Pages"],
  notForZh: ["暖色亲子", "纸感杂志", "生鲜电商"],
  notForEn: ["Warm Family UI", "Paper Zines", "Grocery Retail"],
  summaryZh:
    "以极致纯粹的 #000000 黑场建立高精密收益交易气质：线框地球网格居中托起动态轮换 60px Kyrial Sans Pro 标题，下段对称陈列电光蓝 Boros 与薄荷青（#1BE3C2）V2 双星光球，巨幅等宽指标矩阵与极细 #262626 边界收束全局。",
  summaryEn:
    "Surgical #000000 obsidian minimalism for crypto yield trading: a delicate wireframe globe frames animated 60px Kyrial Sans Pro headlines, twin glowing orbs contrast electric #6079FF (Boros) against mint #1BE3C2 (V2), and stark hairline stat grids anchor the page.",
  openFontAlt: "Space Grotesk + JetBrains Mono",
  fonts: {
    display: "Kyrial Sans Pro",
    body: "Kyrial Sans Pro",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-yield-terminal",
  ctaLabel: "V2 App",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F6FA",
    elevated: "#E9EDF5",
    border: "#D8DFEC",
    ink: "#090B10",
    muted: "#4F5666",
    accent: "#0D7D6D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0A0C12",
    elevated: "#121622",
    border: "#262626",
    ink: "#FFFFFF",
    muted: "#B5B5B5",
    accent: "#1BE3C2",
    accentFg: "#000000"
  },
  rules: [
    "Hold 99% of marketing real estate in pure #000000 obsidian so glowing focal visuals command instant attention.",
    "Color-code dual product lines strictly with two accents: #6079FF indigo for Boros Margin and #1BE3C2 mint for V2 Spot.",
    "Pair ultra-thin #262626 hairline dividers with stark white tabular numerals across protocol KPI rows.",
    "Keep the sticky top bar blurred at rgba(0,0,0,0.6) with backdrop-filter: blur(12px) saturate(0.8)."
  ],
  rulesZh: [
    "营销画面保持 99% 极纯 #000000 黑场，让微光主体视觉自然成为唯一焦点。",
    "用两种高辨识主题色严格区分双产品线：#6079FF 电光蓝代表 Boros，#1BE3C2 薄荷青代表 V2。",
    "核心 TVL 与交易量指标采用纯白等宽大数字配合 #262626 极细水平分割线排布。",
    "顶部吸顶导航采用半透黑毛玻璃（blur 12px saturate 0.8），避免滚动遮挡内容产生割裂。"
  ],
  antiAiRulesEn: [
    "NEVER drown Pendle's pitch-black #000000 precision in generic purple-pink startup gradients.",
    "NEVER place white text over bright #1BE3C2 mint buttons—always pair mint accents with #000000 ink.",
    "NEVER clutter the minimalist wireframe globe hero with extra floating widget boxes.",
    "NEVER wrap stat KPI cards in chunky drop shadows or thick rounded borders."
  ],
  antiAiRulesZh: [
    "严禁在纯黑高精密空间里倾倒廉价的紫粉渐变光晕。",
    "严禁在亮薄荷青 #1BE3C2 按钮上放置白字——必须搭配 #000000 深黑前景。",
    "严禁在线框地球首屏四周堆砌多余的悬浮小组件。",
    "严禁给核心数据指标卡套上厚重阴影或粗圆角外框。"
  ],
  scraped: pendleScrapedData
};
