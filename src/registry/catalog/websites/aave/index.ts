import type { CatalogBrandSpec } from "@/core/design-md";
import { aaveScrapedData } from "./scraped";

export const aaveSpec: CatalogBrandSpec = {
  id: "aave",
  slug: "aave.com",
  siteUrl: "https://aave.com",
  name: "Aave",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/aave/cover.webp",
  logoSvg:
    '<svg width="94" height="16" viewBox="0 0 94 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M86.2267 12.3723C84.2104 12.3723 82.4186 10.9191 81.9571 8.91278H93.9286C93.9286 8.91278 93.9927 8.18584 93.9927 7.92867C93.9927 3.67036 90.5098 0.205078 86.2288 0.205078C81.9478 0.205078 78.4648 3.66964 78.4648 7.92867C78.4648 12.1877 81.9283 15.5718 86.2288 15.5718C90.5293 15.5718 93.0402 12.4204 93.667 10.139H90.0179C90.0179 10.139 88.8575 12.3723 86.2267 12.3723ZM86.2288 3.40312C88.162 3.40312 89.8402 4.67315 90.4152 6.56599H82.0424C82.615 4.67315 84.294 3.40312 86.2288 3.40312Z"/><path d="M40.5454 15.5718C36.2644 15.5718 32.9062 12.1432 32.9062 7.92867C32.9062 3.71416 36.3892 0.205078 40.6702 0.205078C44.9512 0.205078 48.4344 3.80612 48.4344 7.88771C48.4344 9.62682 48.4344 15.1889 48.4344 15.1889H45.4199V12.7523L45.2005 12.6948C44.6696 13.9893 42.7474 15.5718 40.5454 15.5718ZM40.6702 3.40312C38.2523 3.40312 36.2844 5.42239 36.2844 7.90496C36.2844 10.3875 38.2518 12.373 40.6702 12.373C43.0889 12.373 45.056 10.3689 45.056 7.90496C45.056 5.44104 43.0889 3.40312 40.6702 3.40312Z"/><path d="M57.0368 15.5718C52.7558 15.5718 49.3984 12.1432 49.3984 7.92867C49.3984 3.71416 52.8814 0.205078 57.1624 0.205078C61.4434 0.205078 64.9266 3.80612 64.9266 7.88771C64.9266 9.62682 64.9266 15.1889 64.9266 15.1889H61.9121V12.7523L61.6927 12.6948C61.1618 13.9893 59.2388 15.5718 57.0368 15.5718ZM57.1624 3.40312C54.7448 3.40312 52.7769 5.42239 52.7769 7.90496C52.7769 10.3875 54.744 12.373 57.1624 12.373C59.5811 12.373 61.5482 10.3689 61.5482 7.90496C61.5482 5.44104 59.5811 3.40312 57.1624 3.40312Z"/><path d="M69.9877 15.1874L63.8008 0.589355H67.1856L71.7202 11.3429L76.2554 0.589355H79.6394L73.4533 15.1874H69.9877Z"/><path d="M14.985 0C6.70823 0 -0.00216598 6.80197 5.24457e-07 15.19H3.82821C3.82821 8.90381 8.78373 3.8072 14.985 3.8072C21.1862 3.8072 26.1418 8.90381 26.1418 15.19H29.9699C29.9715 6.80197 23.261 0 14.985 0Z"/><path d="M11.007 15.5481C12.6893 15.5481 14.053 14.1915 14.053 12.5182C14.053 10.8448 12.6893 9.48828 11.007 9.48828C9.32471 9.48828 7.96094 10.8448 7.96094 12.5182C7.96094 14.1915 9.32471 15.5481 11.007 15.5481Z"/><path d="M18.9679 15.5481C20.6502 15.5481 22.014 14.1915 22.014 12.5182C22.014 10.8448 20.6502 9.48828 18.9679 9.48828C17.2856 9.48828 15.9219 10.8448 15.9219 12.5182C15.9219 14.1915 17.2856 15.5481 18.9679 15.5481Z"/></svg>',
  platformLabel: "Web · DeFi Lending",
  category: "Crypto",
  tags: ["crypto", "defi", "lending", "light-institutional", "violet-accent"],
  shortTagsZh: ["桌面网站", "加密前沿", "机构明亮风", "链上借贷"],
  shortTagsEn: ["Website", "Crypto", "Clean Light", "Onchain Lending"],
  goodForZh: ["借贷协议官网", "稳定币产品", "机构金融门户", "开发者文档"],
  goodForEn: ["Lending Protocols", "Stablecoin Apps", "Institutional DeFi", "Protocol Docs"],
  notForZh: ["霓虹赛博风", "游戏社区", "复古报纸"],
  notForEn: ["Neon Cyberpunk", "Gaming Guilds", "Vintage News"],
  summaryZh:
    "以银行级克制白底（#FFFFFF）重塑链上借贷信任感：72px 紧字距 Aave Repro 标题配高对比 #252228 胶囊主按钮，柔和薰衣草紫（#998EFF）作数据弧线点缀，中段突然切入 #0F0F10 深黑 DeFi 全栈对比段，形成极具权威感的明暗节奏。",
  summaryEn:
    "Institutional-grade light UI (#FFFFFF) for onchain savings and lending: tight 72px Aave Repro display type, pill-shaped #252228 primary CTAs, restrained #998EFF lavender accents, and a dramatic mid-page #0F0F10 dark band highlighting full-stack DeFi primitives.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Aave Repro",
    body: "Aave Repro",
    mono: "JetBrains Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["8px", "12px", "20px", "50px"],
  defaultRadius: "50px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "institutional-defi-light",
  ctaLabel: "Use Aave",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F7",
    elevated: "#EBEAEF",
    border: "#E6E4EB",
    ink: "#221D1D",
    muted: "#636161",
    accent: "#252228",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F0F10",
    surface: "#1A191D",
    elevated: "#262228",
    border: "#343038",
    ink: "#FFFFFF",
    muted: "#A2A2A2",
    accent: "#998EFF",
    accentFg: "#0F0F10"
  },
  rules: [
    "Lead with an airy #FFFFFF canvas (81.8% coverage) and tight -0.05em display tracking to project regulated-bank calm.",
    "Use pill-shaped 50px radius #252228 buttons for primary actions rather than flashy neon or gradient CTAs.",
    "Drop in a single high-contrast #0F0F10 dark showcase band mid-page to separate consumer savings from institutional DeFi tooling.",
    "Reserve #998EFF lavender strictly for illustrative charts, ambient hero washes, and subtle dark-mode active accents."
  ],
  rulesZh: [
    "主画布保持高占比 #FFFFFF 纯白留白（约 81.8%），以 -0.05em 紧字距大标题营造银行级冷静信任感。",
    "主转化按钮统一使用 50px 全圆角 #252228 深炭灰胶囊，杜绝浮夸荧光或渐变按钮。",
    "页面中段利落切入一整段 #0F0F10 深黑展示区，清晰区隔大众储蓄产品与机构级 DeFi 工具。",
    "薰衣草紫 #998EFF 仅限用于收益曲线、首屏柔光氛围与暗色模式点缀。"
  ],
  antiAiRulesEn: [
    "NEVER turn Aave's calm white fintech surface into a dark neon trading terminal.",
    "NEVER flood UI buttons with purple gradients—keep primary CTAs solid #252228 ink pills.",
    "NEVER break the centered 986px editorial rhythm with cluttered full-bleed ticker tapes.",
    "NEVER pair playful comic fonts with institutional savings and balance-protection copy."
  ],
  antiAiRulesZh: [
    "严禁把 Aave 克制的纯白金融画布改成喧嚣的暗黑霓虹交易终端。",
    "严禁给主按钮堆砌紫色渐变——主按钮须保持纯色 #252228 胶囊。",
    "严禁用密密麻麻的跑马灯行情条破坏 986px 居中编辑节奏。",
    "严禁在储蓄与安全保障叙事中使用轻浮卡通字体。"
  ],
  scraped: aaveScrapedData
};
