import type { CatalogBrandSpec } from "@/core/design-md";
import { lofreeScrapedData } from "./scraped";

export const lofreeSpec: CatalogBrandSpec = {
  id: "lofree",
  slug: "lofree.co",
  siteUrl: "https://www.lofree.co",
  name: "Lofree",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lofree/cover.webp",
  logoUrl: "/catalog/lofree/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "keyboards", "retro", "desk-setup", "dtc"],
  shortTagsZh: ["桌面网站", "智能硬件", "复古外设", "纯白棚拍"],
  shortTagsEn: ["Website", "Hardware", "Retro Desk", "Keyboards"],
  goodForZh: ["桌面外设店", "数码品牌站", "工业美学页", "新品货架网"],
  goodForEn: ["Desk Accessory Stores", "Mechanical Keyboards", "Industrial DTC", "Hardware Catalogs"],
  notForZh: ["暗黑金融盘", "企业日志站", "法律文档网"],
  notForEn: ["Trading Terminals", "Security Consoles", "Legal Docs"],
  summaryZh:
    "以 96% 极净纯白画布（#FFFFFF）与克制炭黑文字（#1A1A1A）构建画廊级桌面外设商城，搭配 48px 全圆角墨黑胶囊钮、清爽无框商品棚拍矩阵、杂志风媒体背书带与温暖生活化桌搭故事区。",
  summaryEn:
    "Gallery-white #FFFFFF storefront framing tactile retro-modern keyboards, mice, and desk accessories with crisp #1A1A1A typography, 48px rounded pill buttons, borderless product shelves, and warm lifestyle imagery.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Roboto",
    body: "Roboto",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "gallery-white-retro-desk-hardware",
  ctaLabel: "Shop Now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#EDEDED",
    border: "#DFDFDF",
    ink: "#1A1A1A",
    muted: "#575757",
    accent: "#1A1A1A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1C1C1C",
    elevated: "#262626",
    border: "#383838",
    ink: "#FFFFFF",
    muted: "#A8A8A8",
    accent: "#03E4F8",
    accentFg: "#0A1415"
  },
  rules: [
    "Keep >= 95% of the storefront pure #FFFFFF so subtle pastel keycaps, matte-silver aluminum chassis, and rose-gold accents pop organically without busy backdrops.",
    "Organize product catalogs in breathable horizontal rows (Collections, Trending Keyboards, Accessories, Mice, Keycaps) with zero heavy card borders or drop shadows.",
    "Style primary shopping triggers as smooth dark-charcoal pill buttons (#1B1B1B fill, #FFFFFF text, 48px full radius) beneath a crisp 105px promo + white navigation header.",
    "Break up white SKU shelves mid-page with full-bleed warm desk-lifestyle photography banners, a monochrome press strip (Forbes, Gear Patrol), and a friendly worldwide community callout."
  ],
  rulesZh: [
    "全局画布维持 95% 以上极净 #FFFFFF 纯白，让粉彩键帽、复古计算器与铝合金键盘的自然质感成为视觉核心。",
    "按系列、热门键盘、配件、鼠标、键帽分组展开清爽无边框横排货架，拒绝多余描边与厚重投影。",
    "主要购买按钮采用圆润墨黑胶囊（#1B1B1B 底配纯白字，48px 高度全圆角），顶部收敛为 105px 通告条加白底导航栏。",
    "中后段穿插生活化桌面大片、单色媒体标志带与全球玩家社群模块，强化设计美学与消费温度。"
  ],
  antiAiRulesEn: [
    "NEVER drown refined retro-minimal desk hardware in neon RGB gaming glows or dark hexagonal cyber frames.",
    "NEVER wrap clean white-studio keyboard cutouts in thick bordered SaaS boxes or heavy shadows.",
    "NEVER slap flashing red countdown timers over editorial holiday photography.",
    "NEVER pair white text directly on bright #03E4F8 cyan in dark tokens; keep high-contrast #0A1415 ink."
  ],
  antiAiRulesZh: [
    "严禁给温润复古设计风外设强加刺眼七彩 RGB 电竞炫光或深黑赛博框线。",
    "严禁给干净棚拍键盘抠图套上粗黑边框或臃肿阴影。",
    "严禁在精致节日实景大片上乱贴廉价闪促倒计时角标。",
    "严禁在亮青色 #03E4F8 高亮底色上误用白字，保持高对比 #0A1415 深色前景。"
  ],
  scraped: lofreeScrapedData
};
