import type { CatalogBrandSpec } from "@/core/design-md";
import { wiseScrapedData } from "./scraped";

export const wiseSpec: CatalogBrandSpec = {
  id: "wise",
  slug: "wise.com",
  siteUrl: "https://wise.com",
  name: "Wise",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/wise/cover.webp",
  logoSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 88 20\" fill=\"currentColor\" aria-label=\"Wise logo\"><path fill=\"currentColor\" d=\"M48.9285.2989h5.413L51.6183 19.7263h-5.4131L48.9285.2989Zm-6.8241 0L38.4514 11.4904 36.8573.2989h-3.7858L28.2893 11.4572 27.6917.2989h-5.2472L24.271 19.7263h4.3504L34.0014 7.4389 35.8943 19.7263h4.284L47.2518.2989h-5.1474ZM87.5508 11.59H74.6988c.0665 2.5239 1.5775 4.1844 3.8025 4.1844 1.6771 0 3.0055-.8967 4.035-2.607l4.3382 1.972C85.3833 18.0775 82.2413 19.992 78.3685 19.992 73.0883 19.992 69.5847 16.4386 69.5847 10.7266 69.5847 4.4501 73.7025 0 79.5142 0c5.1145 0 8.3357 3.4538 8.3357 8.8336 0 .8967-.1 1.7933-.299 2.7564Zm-4.8153-3.7194c0-2.2582-1.262-3.6862-3.2877-3.6862-2.0922 0-3.8191 1.4944-4.2841 3.6862h7.5718ZM5.5255 6.1532 0 12.6107h9.8661l1.1086-3.0449H6.747l2.5832-2.9868.0083-.0792L7.6588 3.6085h7.5569l-5.8579 16.1179h4.0087L20.4402.2989H2.166L5.5255 6.1532Zm57.6165-1.9689c1.9095 0 3.5827 1.0269 5.0439 2.7869l.7677-5.4769C67.592.5729 65.7489 0 63.308 0c-4.8485 0-7.5716 2.8394-7.5716 6.4426 0 2.499 1.3948 4.0266 3.6862 5.0146l1.0959.4981c2.0423.8718 2.5904 1.3036 2.5904 2.2251 0 .9547-.9216 1.5608-2.3247 1.5608-2.3164.0083-4.1927-1.1789-5.6041-3.2047l-.7822 5.5803C56.0053 19.3423 58.0657 19.992 60.7842 19.992c4.6077 0 7.4389-2.6568 7.4389-6.343 0-2.5072-1.1125-4.1179-3.9188-5.3798l-1.1954-.5645c-1.6605-.7389-2.225-1.1457-2.225-1.9593 0-.88.7721-1.5609 2.2582-1.5609Z\"/></svg>",
  platformLabel: "Web · Cross-Border FX & Accounts",
  category: "Fintech",
  tags: [
    "fintech",
    "light",
    "bright-lime",
    "forest-green",
    "currency-calculator"
  ],
  shortTagsZh: [
    "桌面网站",
    "金融支付",
    "森林亮绿",
    "实时汇算"
  ],
  shortTagsEn: [
    "Website",
    "Fintech",
    "Forest & Lime",
    "Live FX Card"
  ],
  goodForZh: [
    "跨境汇款",
    "多币种钱包",
    "汇率计算器",
    "高辨识消费金融"
  ],
  goodForEn: [
    "Global Transfers",
    "Multi-Currency",
    "FX Calculators",
    "Consumer Fintech"
  ],
  notForZh: [
    "低调暗黑",
    "极简纯白",
    "文艺杂志"
  ],
  notForEn: [
    "Stealth Dark UI",
    "Minimalist White",
    "Art Magazines"
  ],
  summaryZh: "鲜明活力亮绿首屏（#9FE870 占 18.2%）撞色深森林绿（#163300 占 31.8%）与纯净白底（#FFFFFF 占 45.1%），配 88.5px/800 全大写紧行高 Wise Sans 大字与居中实时汇率换算浮卡，极具全球品牌冲击力。",
  summaryEn: "High-voltage bright lime hero (#9FE870 at 18.2%) colliding with deep forest green (#163300 at 31.8%) and clean white sections (#FFFFFF at 45.1%), anchored by 88.5px/800 condensed uppercase Wise Sans display type and a live FX calculator card.",
  openFontAlt: "Syne / Outfit ExtraBold + Inter",
  fonts: {
    display: "Wise Sans",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "12px",
    "20px",
    "28px",
    "9999px"
  ],
  defaultRadius: "9999px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    56,
    76
  ],
  archetype: "enterprise-fintech",
  ctaLabel: "Send money",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F5F7",
    elevated: "#E2F6D5",
    border: "#D3D9D5",
    ink: "#163300",
    muted: "#454745",
    accent: "#9FE870",
    accentFg: "#163300"
  },
  dark: {
    canvas: "#163300",
    surface: "#1E4202",
    elevated: "#285704",
    border: "#3B7012",
    ink: "#FFFFFF",
    muted: "#C2EBA8",
    accent: "#9FE870",
    accentFg: "#163300"
  },
  rules: [
    "Strictly pair bright lime (#9FE870) with deep forest green (#163300)—never put white text on bright lime.",
    "Set uppercase Wise Sans (or Outfit 800) headlines at massive 88.5px with ultra-tight 0.875 line-height (77.4px) for poster-like authority.",
    "Make all primary CTAs and currency selectors full 9999px pills (#163300 fill with #9FE870 text on bright lime; #9FE870 fill with #163300 text on white).",
    "Center a live interactive multi-currency calculator card (24px–28px radius, crisp bold tabular figures) right in the hero to prove transparent fees immediately."
  ],
  rulesZh: [
    "严格遵循亮绿（#9FE870）与深森林绿（#163300）的高对比双色配对，严禁在亮绿上使用白字。",
    "主标题采用 88.5px/800 超粗全大写与极紧 0.875 行高（77.4px），赋予跨境金融海报级的视觉识别度。",
    "全站按钮与币种选择器均为 9999px 全圆角胶囊：亮绿背景上用深森绿底配亮绿字，白卡内用亮绿底配深森绿字。",
    "首屏居中放置实时汇率换算大圆角卡片（大字粗体等宽数字 + 透明手续费明细），第一眼消除换汇焦虑。"
  ],
  antiAiRulesEn: [
    "NEVER place white text on #9FE870 bright lime—contrast fails WCAG immediately; always use #163300 forest ink.",
    "NEVER soften Wise's bold 88.5px uppercase display headings into timid 36px regular sans-serif.",
    "NEVER replace the interactive FX calculator hero card with stock photos of people holding phones."
  ],
  antiAiRulesZh: [
    "严禁在亮绿（#9FE870）按钮或背景上排白字，必须用深森林绿（#163300）确保无障碍高对比。",
    "严禁把 88.5px 800 字重全大写主标缩水成平庸的常规细字号。",
    "严禁用千篇一律的微笑人物素材图替代首屏核心的实时汇率换算交互卡。"
  ],
  scraped: wiseScrapedData
};
