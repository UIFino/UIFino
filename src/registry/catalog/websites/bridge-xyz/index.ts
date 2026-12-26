import type { CatalogBrandSpec } from "@/core/design-md";
import { bridgeXyzScrapedData } from "./scraped";

export const bridgeXyzSpec: CatalogBrandSpec = {
  id: "bridge-xyz",
  slug: "bridge.xyz",
  siteUrl: "https://www.bridge.xyz",
  name: "Bridge",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bridge-xyz/cover.webp",
  logoUrl: "/catalog/bridge-xyz/logo.png",
  platformLabel: "Web · Stablecoin API",
  category: "Crypto",
  tags: ["crypto", "light", "cyan", "stablecoin", "swiss-grid", "developer"],
  shortTagsZh: ["桌面网站", "加密前沿", "极简青蓝", "稳定币接口"],
  shortTagsEn: ["Website", "Crypto", "Crisp Cyan", "Stablecoin API"],
  goodForZh: ["稳定币接口", "跨境清算页", "开发者文档", "企业财资站"],
  goodForEn: ["Stablecoin APIs", "Global Settlement", "Developer Guides", "Treasury Rails"],
  notForZh: ["娱乐社区", "复古手绘风", "重度游戏页"],
  notForEn: ["Social Feeds", "Vintage Hand-Drawn", "Heavy Gaming"],
  summaryZh:
    "以 98% 纯净白画布与极简瑞士非对称网格承载 Stripe 旗下稳定币清算接口，辅以 83.2px Abc Diatype 紧凑标题、3px 利落 #40CFFF 青蓝按钮与 Abc Diatype Mono 编号秩序。",
  summaryEn:
    "Presents Stripe's stablecoin API infrastructure on a 98% pure-white Swiss asymmetric grid with monumental 83.2px tight-tracked type, sharp 3px #40CFFF cyan CTAs, and crisp monospace indexing.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Abc Diatype Regular",
    body: "Abc Diatype Regular",
    mono: "Abc Diatype Mono",
    tracking: "-0.035em",
    serif: false
  },
  radiusScale: ["0px", "3px", "4px"],
  defaultRadius: "3px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "swiss-cyan-stablecoin-api",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F7FA",
    elevated: "#E6F4FA",
    border: "#DCE4EC",
    ink: "#030712",
    muted: "#4B5668",
    accent: "#066F96",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#070C14",
    surface: "#101926",
    elevated: "#182536",
    border: "#1F2E40",
    ink: "#F2F7FB",
    muted: "#95A6B8",
    accent: "#40CFFF",
    accentFg: "#041E29"
  },
  rules: [
    "Preserve >= 88% pure #FFFFFF canvas and razor-sharp 0px–3px corner radii across every API diagram and module list.",
    "Use regular-weight 400 display typography (83.2px / 1.00 line-height / -0.035em) instead of heavy bold marketing slogans.",
    "In dark mode, strictly pair luminous #40CFFF cyan buttons with deep #041E29 ink; in light mode use high-contrast #066F96 with white ink.",
    "Maintain asymmetric left-heading / right-list editorial splits separated cleanly by 1px #DCE4EC horizontal rules."
  ],
  rulesZh: [
    "保持 88% 以上 #FFFFFF 纯净白画布与 0px～3px 利落锐角，传递机构级稳定币清算可靠性。",
    "主标题采用 400 常规字重与 1.0 紧凑行高（83.2px / -0.035em），以瑞士克制排版替代浮夸粗黑字。",
    "深色模式下亮青蓝 #40CFFF 按钮严格配 #041E29 深墨字；浅色高亮文本使用深海青 #066F96。",
    "全站保持左标右列非对称网格与 1px #DCE4EC 细线分隔，杜绝臃肿卡片阴影。"
  ],
  antiAiRulesEn: [
    "NEVER pair white text on bright #40CFFF cyan buttons or badges.",
    "NEVER dress stablecoin infrastructure in dark casino-style neon glow or floating 3D coins.",
    "NEVER inflate sharp 3px buttons into oversized 24px+ rounded pills.",
    "NEVER clutter the pure white Swiss grid with decorative drop shadows or noisy background blobs."
  ],
  antiAiRulesZh: [
    "严禁在明亮 #40CFFF 青蓝按钮或标签上配纯白文字。",
    "严禁将稳定币清算基础设施包装成浮夸霓虹赌场风或 3D 旋转金币。",
    "严禁把 3px 利落锐角按钮改成臃肿大圆角胶囊。",
    "严禁在纯净白瑞士网格中堆叠装饰性阴影或花哨渐变背景。"
  ],
  scraped: bridgeXyzScrapedData
};
