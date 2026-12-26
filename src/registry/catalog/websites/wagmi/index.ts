import type { CatalogBrandSpec } from "@/core/design-md";
import { wagmiScrapedData } from "./scraped";

export const wagmiSpec: CatalogBrandSpec = {
  id: "wagmi",
  slug: "wagmi.sh",
  siteUrl: "https://wagmi.sh",
  name: "Wagmi",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/wagmi/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 561 132" fill="none"><path d="M561 12C561 18.6274 555.627 24 549 24C542.373 24 537 18.6274 537 12C537 5.37259 542.373 0 549 0C555.627 0 561 5.37259 561 12Z" fill="currentColor"/><path d="M414 105C418.971 105 423 100.971 423 96V60C423 55.0294 427.029 51 432 51H450C454.971 51 459 55.0294 459 60V96C459 100.971 463.029 105 468 105C472.971 105 477 100.971 477 96V60C477 55.0294 481.029 51 486 51H504C508.971 51 513 55.0294 513 60V96C513 100.971 517.029 105 522 105H549C553.971 105 558 100.971 558 96V42C558 37.0294 553.971 33 549 33C544.029 33 540 37.0294 540 42V82.5C540 84.9853 537.985 87 535.5 87C533.015 87 531 84.9853 531 82.5V42C531 37.0294 526.971 33 522 33H414C409.029 33 405 37.0294 405 42V96C405 100.971 409.029 105 414 105Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M27 87C22.0294 87 18 82.9706 18 78V42C18 37.0294 13.9706 33 9 33C4.02943 33 0 37.0294 0 42V96C0 100.971 4.02943 105 9 105H117C121.971 105 126 100.971 126 96V60C126 55.0294 130.029 51 135 51H238.5C240.985 51 243 53.0147 243 55.5C243 57.9853 240.985 60 238.5 60H144C139.029 60 135 64.0294 135 69V96C135 100.971 139.029 105 144 105H252C256.971 105 261 100.971 261 96V42C261 37.0294 256.971 33 252 33H117C112.029 33 108 37.0294 108 42V78C108 82.9706 103.971 87 99 87H81C76.0294 87 72 82.9706 72 78V42C72 37.0294 67.9706 33 63 33C58.0294 33 54 37.0294 54 42V78C54 82.9706 49.9706 87 45 87H27ZM243 82.5C243 84.9853 240.985 87 238.5 87H157.5C155.015 87 153 84.9853 153 82.5C153 80.0147 155.015 78 157.5 78H238.5C240.985 78 243 80.0147 243 82.5Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M270 96C270 100.971 274.029 105 279 105H373.5C375.985 105 378 107.015 378 109.5C378 111.985 375.985 114 373.5 114H279C274.029 114 270 118.029 270 123C270 127.971 274.029 132 279 132H387C391.971 132 396 127.971 396 123V42C396 37.0294 391.971 33 387 33H279C274.029 33 270 37.0294 270 42V96ZM297 51C292.029 51 288 55.0294 288 60V78C288 82.9706 292.029 87 297 87H369C373.971 87 378 82.9706 378 78V60C378 55.0294 373.971 51 369 51H297Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["light", "react-hooks", "ethereum", "vitepress", "cobalt-blue", "clean-docs"],
  shortTagsZh: ["链上开发", "白底文档", "钴蓝主色", "清爽三列"],
  shortTagsEn: ["React Hooks", "Light Docs", "Cobalt Blue", "3-Col Grid"],
  goodForZh: ["开源文档站", "前端工具库", "sdk产品页", "技术社区页"],
  goodForEn: ["OSS Docs", "Frontend SDKs", "Library Homes", "Dev Portals"],
  notForZh: ["时尚杂志站", "高饱和电商", "重度暗房端"],
  notForEn: ["Fashion Zines", "Loud Commerce", "Heavy Dark UI"],
  summaryZh:
    "以经典的 VitePress 清爽白底架构承载以太坊 React Hooks 生态：#F6F6F7 无框圆角特性卡片、克制 #3451B2 钴蓝胶囊行动钮、核心作者名片与分级单色赞助矩阵。",
  summaryEn:
    "Exemplifies calm VitePress documentation craft for Ethereum React Hooks: soft #F6F6F7 borderless feature cards, disciplined #3451B2 cobalt pills, maintainer cards, and quiet sponsor tiers.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "calm-cobalt-vitepress-web3-docs",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F7",
    elevated: "#EBEBEF",
    border: "#E2E2E3",
    ink: "#3C3C43",
    muted: "#67676C",
    accent: "#3451B2",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1B1B1F",
    surface: "#202127",
    elevated: "#2B2C34",
    border: "#3A3B45",
    ink: "#DFDFD6",
    muted: "#9898A2",
    accent: "#6B8CFF",
    accentFg: "#0B0F1A"
  },
  rules: [
    "Build the page rhythm on pure #FFFFFF canvas with whisper-soft #F6F6F7 `12px`-radius feature tiles containing zero drop shadows or hard borders.",
    "Use restrained #3451B2 cobalt indigo (`#6B8CFF` with dark ink in dark mode) for links, active indicators, and `999px` pill CTAs.",
    "Pair the clean `Inter` typographic hierarchy with a single crisp geometric wordmark and a quiet keyboard-shortcut search bar in the `64px` header.",
    "Balance technical capability cards with human maintainer avatars and a structured, monochrome sponsor tier grid."
  ],
  rulesZh: [
    "全站以纯白 #FFFFFF 画布搭配柔和 #F6F6F7 浅灰 12px 圆角特性卡片，零投影、零重边框，保持阅读呼吸感。",
    "强调色克制在 #3451B2 钴蓝靛青（暗色模式切为亮钴蓝配深色字），专用于链接、激活态与 999px 胶囊主按钮。",
    "采用清爽 Inter 字体层级，配合 64px 轻盈顶栏内的几何字标与快捷键搜索框。",
    "在技术特性卡下方引入核心维护者头像名片与单色分级赞助墙，建立真实开源信任感。"
  ],
  antiAiRulesEn: [
    "NEVER swap the serene white documentation feel for loud crypto casino dark modes or neon coin sparkles.",
    "NEVER add heavy outer shadows or thick colored borders to the soft #F6F6F7 feature cards.",
    "NEVER scatter rainbow gradients across sponsor logos or team cards.",
    "NEVER crowd the `64px` navigation bar with promo banners or multi-row dropdown clutter."
  ],
  antiAiRulesZh: [
    "严禁把清爽理性的开源文档站改成夸张的加密赌场暗黑霓虹风。",
    "严禁为柔和的 #F6F6F7 特性卡堆砌厚重外阴影或高饱和粗边框。",
    "严禁在赞助商矩阵或团队卡片上添加杂乱彩虹渐变。",
    "严禁在 64px 极简顶栏塞入促销横幅或拥挤的多层下拉菜单。"
  ],
  scraped: wagmiScrapedData
};
