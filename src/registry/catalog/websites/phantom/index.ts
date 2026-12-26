import type { CatalogBrandSpec } from "@/core/design-md";
import { phantomScrapedData } from "./scraped";

export const phantomSpec: CatalogBrandSpec = {
  id: "phantom",
  slug: "phantom.com",
  siteUrl: "https://phantom.com",
  name: "Phantom",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/phantom/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 30" fill="none"><path d="M0 25.22C0 29.1 2.07 30 4.21 30c4.54 0 7.96-4 10-7.16-.25.7-.39 1.4-.39 2.07 0 1.85 1.05 3.16 3.11 3.16 2.84 0 5.87-2.52 7.44-5.23-.11.39-.17.76-.17 1.09 0 1.29.72 2.1 2.18 2.1 4.6 0 9.23-8.25 9.23-15.46C35.61 4.95 32.8 0 25.75 0 13.36 0 0 15.32 0 25.22Zm21.48-15.27c0-1.4.77-2.38 1.9-2.38 1.1 0 1.87.98 1.87 2.38s-.77 2.4-1.87 2.4c-1.13 0-1.9-1-1.9-2.4Zm5.89 0c0-1.4.77-2.38 1.9-2.38 1.1 0 1.87.98 1.87 2.38s-.77 2.4-1.87 2.4c-1.13 0-1.9-1-1.9-2.4Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["light", "crypto", "wallet", "lavender", "trading", "pastel-cards"],
  shortTagsZh: ["桌面网站", "加密前沿", "薰衣草紫风", "多链交易卡"],
  shortTagsEn: ["Website", "Crypto", "Ghost Lavender", "Pastel Trade Cards"],
  goodForZh: ["多链钱包站", "大众金融页", "移动交易台", "年轻消费品"],
  goodForEn: ["Multi-Chain Wallets", "Consumer Trading Apps", "Prediction Platforms", "Gen-Z Fintech"],
  notForZh: ["重工业控制", "企业税务端", "学术期刊网"],
  notForEn: ["Heavy Industry SCADA", "Corporate Tax Filing", "Academic Journals"],
  summaryZh:
    "以标志性的 #F5F2FF 幽灵淡紫画布搭配浮岛白胶囊顶栏、#1C1C1C 大圆角首屏黑卡，以及奶油黄、樱花粉、天青蓝多彩业务卡片，将多链现货、合约与预测市场做得像潮玩应用般轻快。",
  summaryEn:
    "Signature #F5F2FF ghost-lavender canvas pairing a floating white pill navbar and #1C1C1C rounded hero stage with #AB9FF2 lilac CTAs and candy-tinted trading, cash, and security cards.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Phantom",
    body: "Phantom",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["16px", "24px", "32px", "999px"],
  defaultRadius: "24px",
  spacingScale: [4, 8, 12, 16, 24, 32, 64, 96],
  archetype: "lavender-consumer-fintech-carousel",
  ctaLabel: "Download Phantom",
  light: {
    canvas: "#F5F2FF",
    surface: "#FDFCFE",
    elevated: "#E2DFFE",
    border: "#D8D2F2",
    ink: "#1C1C1C",
    muted: "#3C315B",
    accent: "#AB9FF2",
    accentFg: "#1C1533"
  },
  dark: {
    canvas: "#141318",
    surface: "#1C1C22",
    elevated: "#282634",
    border: "#38354A",
    ink: "#FFFDF8",
    muted: "#A7A2BA",
    accent: "#AB9FF2",
    accentFg: "#1C1533"
  },
  rules: [
    "Wash the global background in soft #F5F2FF lavender, floating a centered #FDFCFE pill navigation bar (`border-radius: 999px`) alongside an #AB9FF2 lilac Download pill (#3C315B plum ink).",
    "Contrast the airy lavender page with a deep #1C1C1C rounded hero stage (`border-radius: 28px`, #FFFDF8 warm cream 80px headline) and a mid-page #3C315B deep-plum security band.",
    "Organize multi-product capabilities (Trading, Move Money, Security) into 3-up portrait card carousels (`border-radius: 24px`) tinted in pastel lilac, sky blue, butter yellow (#FFFFC4), and blush (#FFDADC).",
    "Keep primary and secondary triggers soft and tactile at `border-radius: 32px` (`height: 52px`), using #1C1533 / #3C315B dark plum text over #AB9FF2 and #E2DFFE fills."
  ],
  rulesZh: [
    "全局底色铺设柔和的 #F5F2FF 幽灵薰衣草紫，顶部悬浮居中 #FDFCFE 纯白胶囊菜单栏，右侧配 #AB9FF2 丁香紫下载胶囊（#3C315B 深紫字）。",
    "在浅紫画布中嵌入 #1C1C1C 深炭黑大圆角首屏舞台（80px 暖白标题）与中段 #3C315B 深梅紫安全底带，拉开强烈明暗节奏。",
    "交易、收付款与安全三大板块统一采用三列竖版大圆角卡片画廊（圆角 24px），交替运用丁香紫、晴空蓝、奶油黄与樱花粉柔和色板。",
    "所有主次操作按钮统一保持 32px 饱满胶囊圆角（高 52px），#AB9FF2 与 #E2DFFE 紫色系底面一律搭配深紫黑文字以保证清晰对比。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on #AB9FF2 or #E2DFFE lavender buttons; Phantom always pairs pastel lilac fills with deep #3C315B / #1C1533 plum ink.",
    "NEVER use sharp 0px–4px enterprise corners or thin gray wireframe tables; every Phantom container uses generous 24px–32px rounded geometry.",
    "NEVER leave the background sterile #FFFFFF; the warm #F5F2FF -> #AB9FF2 lavender atmospheric progression is Phantom's core brand signature.",
    "NEVER show intimidating candlestick orderbooks on the consumer landing page; frame friendly mobile swap sheets, Apple Pay cards, and scam-alert banners."
  ],
  antiAiRulesZh: [
    "严禁在 #AB9FF2 或 #E2DFFE 浅紫按钮上使用纯白文字，紫色胶囊必须搭配 #3C315B 或 #1C1533 深梅紫墨色。",
    "严禁使用冰冷的 0px～4px 小圆角或密集细线表格，所有卡片与弹窗均须保持 24px～32px 饱满圆润倒角。",
    "严禁将大背景退化为苍白无味的纯白，从 #F5F2FF 极浅紫过渡到页尾 #AB9FF2 丁香紫是品牌灵魂。",
    "严禁在大众首页堆砌复杂红绿 K 线盘口，一律展示直观的闪兑面额、Apple Pay 虚拟卡与风险拦截提示窗。"
  ],
  scraped: phantomScrapedData
};
