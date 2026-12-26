import type { CatalogBrandSpec } from "@/core/design-md";
import { familyWalletScrapedData } from "./scraped";

export const familyWalletSpec: CatalogBrandSpec = {
  id: "family-wallet",
  slug: "family.co",
  siteUrl: "https://family.co",
  name: "Family",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/family-wallet/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path d="M13.87 7.8H10.13A2.33 2.33 0 0 0 7.8 10.13v3.74a2.33 2.33 0 0 0 2.33 2.33h3.74a2.33 2.33 0 0 0 2.33-2.33v-3.74A2.33 2.33 0 0 0 13.87 7.8Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M22.5 12c0-1.7-1.21-3.12-2.82-3.45a.04.04 0 0 1 0-.08C21.29 8.15 22.5 6.73 22.5 5.02A3.52 3.52 0 0 0 18.98 1.5c-1.69 0-3.09 1.18-3.44 2.76a.05.05 0 0 1-.1 0C15.09 2.68 13.68 1.5 12 1.5s-3.09 1.18-3.44 2.76a.05.05 0 0 1-.1 0C8.11 2.68 6.7 1.5 5.02 1.5A3.52 3.52 0 0 0 1.5 5.02c0 1.7 1.21 3.12 2.82 3.45a.04.04 0 0 1 0 .08C2.71 8.88 1.5 10.3 1.5 12s1.21 3.13 2.82 3.45a.04.04 0 0 1 0 .08C2.71 15.86 1.5 17.28 1.5 18.98A3.52 3.52 0 0 0 5.02 22.5c1.68 0 3.09-1.18 3.44-2.77a.05.05 0 0 1 .1 0c.35 1.58 1.76 2.77 3.44 2.77s3.1-1.18 3.44-2.77a.05.05 0 0 1 .1 0c.35 1.58 1.76 2.77 3.44 2.77a3.52 3.52 0 0 0 3.52-3.52c0-1.7-1.21-3.12-2.82-3.45a.04.04 0 0 1 0-.08c1.61-.32 2.82-1.75 2.82-3.45Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["light", "crypto", "wallet", "playful", "micro-interactions", "consumer"],
  shortTagsZh: ["桌面网站", "加密前沿", "纯净消费风", "灵动微交互"],
  shortTagsEn: ["Website", "Crypto", "Tactile Light UI", "Playful Mascots"],
  goodForZh: ["消费级钱包", "移动应用站", "个人理财页", "设计驱动站"],
  goodForEn: ["Consumer Crypto Wallets", "iOS Companion Sites", "Personal Finance Apps", "Craft-Driven Products"],
  notForZh: ["高频量化盘", "重工物联网", "严肃司法网"],
  notForEn: ["HFT Orderbook Terminals", "Industrial IoT Consoles", "Judicial Archives"],
  summaryZh:
    "洗去传统加密行业晦涩黑话，在 #FFFFFF 纯白与 #FBFAF9 暖米卡片上，以邮票花边几何吉祥物、32px 温润胶囊按钮与苹果级真机微交互树立消费级钱包美学标杆。",
  summaryEn:
    "Consumer-first Ethereum wallet showcase replacing dark DeFi jargon with airy #FFFFFF space, #FBFAF9 warm-cream bento cards, scalloped geometric mascots, and 32px #171717/#F6F4EF tactile pills.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Family",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["12px", "20px", "28px", "32px"],
  defaultRadius: "24px",
  spacingScale: [4, 8, 12, 16, 24, 36, 64, 104],
  archetype: "tactile-consumer-craft-showcase",
  ctaLabel: "Download on iOS",
  light: {
    canvas: "#FFFFFF",
    surface: "#FBFAF9",
    elevated: "#F6F4EF",
    border: "#ECEAE4",
    ink: "#171717",
    muted: "#575553",
    accent: "#0068D6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111113",
    surface: "#1A1A1D",
    elevated: "#242429",
    border: "#323238",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#389CFF",
    accentFg: "#090B10"
  },
  rules: [
    "Keep the page canvas pure #FFFFFF within a focused 1072px container, seating interactive widget specimens on soft #FBFAF9 warm-cream cards with zero harsh borders.",
    "Set friendly 40px–68px rounded geometric headlines (`Plus Jakarta Sans` 600 fallback, `-0.02em` tracking) in warm #282624 charcoal above crisp 15px–17px `Inter` copy.",
    "Pair 32px-radius #171717 solid charcoal primary pills (#FFFFFF ink) with #F6F4EF warm-oatmeal secondary pills (#121212 ink) for effortless consumer approachability.",
    "Balance playful primary-colored character illustrations (sky-blue scalloped flower, emerald bean, amber star) with ultra-clean dark-mode iOS wallet mockups and human-readable transaction rows."
  ],
  rulesZh: [
    "全站保持 1072px 居中窄版心与 #FFFFFF 纯白呼吸感背景，所有交互小组件统一落在无生硬描边的 #FBFAF9 暖米色圆角卡片上。",
    "40px～68px 主次标题采用温润几何无衬线体（开源平替 Plus Jakarta Sans 600 字重，字距 -0.02em），墨色取 #282624 暖炭黑。",
    "主按钮采用 32px 圆角 #171717 炭黑实心胶囊配白字，次按钮采用 #F6F4EF 燕麦暖灰胶囊配深黑字，触感轻盈亲切。",
    "在天蓝邮票花朵等明快几何角色插画与深色 iOS 手机真机界面之间保持克制平衡，突出人类可读的交易流与细节微动效。"
  ],
  antiAiRulesEn: [
    "NEVER add cyberpunk neon grids, glowing 3D coins, or dark purple DeFi fog; Family feels like a joyful Apple Design Award utility, not a trading exchange.",
    "NEVER frame #FBFAF9 bento cards with dark 1px borders or heavy drop shadows; let subtle warm tonal contrast against #FFFFFF define every boundary.",
    "NEVER expose raw `0x71C...` hex hashes in hero showcases where ENS names (`Vitalik`, `Benji Taylor`) and plain-English status pills (`Backing Up`, `~ 15 Secs`) belong.",
    "NEVER crowd more than 3 iPhone mockups in a row; preserve generous white margins around every device frame."
  ],
  antiAiRulesZh: [
    "严禁混入赛博霓虹网格、发光三维代币或深紫交易所雾效，整体调性必须像精致的原生苹果效率工具一样清澈温暖。",
    "严禁给 #FBFAF9 暖米卡片套上生硬黑框或厚重投影，完全依靠与纯白底板的微妙暖灰明度差自然分区。",
    "严禁在核心展示区堆砌冗长十六进制哈希串，一律呈现易读域名昵称与直白的状态胶囊（如 Backing Up、约 15 秒）。",
    "严禁单行塞入超过三台手机样机，每组设备画面四周必须留出充足纯白呼吸空间。"
  ],
  scraped: familyWalletScrapedData
};
