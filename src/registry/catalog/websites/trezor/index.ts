import type { CatalogBrandSpec } from "@/core/design-md";
import { trezorScrapedData } from "./scraped";

export const trezorSpec: CatalogBrandSpec = {
  id: "trezor",
  slug: "trezor.io",
  siteUrl: "https://trezor.io",
  name: "Trezor",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/trezor/cover.webp",
  logoUrl: "/catalog/trezor/logo.png",
  platformLabel: "Web · Open-Source Crypto Hardware Wallet",
  category: "Crypto",
  tags: ["crypto", "light", "hardware-wallet", "forest-green", "mint", "open-source"],
  shortTagsZh: ["冷钱硬件", "冷灰森林", "薄荷亮绿", "开源安全"],
  shortTagsEn: ["Cold Wallet", "Forest & Mist", "Mint Signal", "Open Security"],
  goodForZh: ["硬件钱包站", "加密安全页", "机型横评表", "开源软硬件"],
  goodForEn: ["Hardware Wallets", "Crypto Security", "Spec Compares", "OSS Hardware"],
  notForZh: ["赛博霓虹盘", "极简纯文博", "奢品时尚志"],
  notForEn: ["Cyberpunk Dexes", "Text Blogs", "Luxury Fashion"],
  summaryZh:
    "冷雾灰画布（#F4F5F7）与纯白圆角硬件卡穿插深森林绿（#062D16）和炭黑（#1D1F23）安全宣言章节，配紧距粗大写 Satoshi 标题、悬浮白胶囊导航与高对比薄荷绿（#60E198 配深绿字）构建开源冷钱包信任感。",
  summaryEn:
    "Cool-mist canvas (#F4F5F7) and crisp white hardware cards punctuated by deep forest-green (#062D16) and charcoal (#1D1F23) chapters, pairing bold uppercase Satoshi display type with floating pill navigation and #60E198 mint actions.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Satoshi",
    body: "Satoshi",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["8px", "12px", "20px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "forest-mint-hardware-security",
  ctaLabel: "Get Trezor now",
  light: {
    canvas: "#F4F5F7",
    surface: "#FFFFFF",
    elevated: "#E9ECF0",
    border: "#D5DBE3",
    ink: "#1D1F23",
    muted: "#4F5660",
    accent: "#0D7A43",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E1210",
    surface: "#171D1A",
    elevated: "#062D16",
    border: "#2A3830",
    ink: "#F4F7F5",
    muted: "#9EAEA5",
    accent: "#60E198",
    accentFg: "#062D16"
  },
  rules: [
    "Alternate cool-gray (#F4F5F7) product comparison grids with deep forest-green (#062D16) and matte charcoal (#1D1F23) security manifestos to create clear narrative rhythm.",
    "Always pair luminous mint-green (#60E198) fills with deep forest-green (#062D16) ink—never white text—and use rich emerald (#0D7A43) when mint would fail contrast on white.",
    "Frame the global navigation inside detached floating white rounded pills so full-bleed hardware photography reaches the top viewport edge.",
    "Back every security claim with tangible engineering specs (EAL6+, TROPIC01, open-source audit logs, side-by-side model tables)."
  ],
  rulesZh: [
    "以冷雾灰（#F4F5F7）硬件参数格交替衔接深森林绿（#062D16）与炭黑安全宣言章，形成张弛有度的硬件电商节奏。",
    "薄荷亮绿（#60E198）实底按钮严守深森林绿（#062D16）字色绝不放白字；白底文本高亮改用深祖母绿（#0D7A43）确保清晰可读。",
    "采用悬浮分离式纯白胶囊导航条，让全幅冷钱包微距摄影完整延伸至浏览器顶缘。",
    "所有安全主张均以 EAL6+ 芯片参数、三款机型横评表与公开漏洞修复记录具象化落地。"
  ],
  antiAiRulesEn: [
    "NEVER use glowing purple-cyan Web3 gradients or floating 3D neon coins; Trezor communicates physical hardware permanence.",
    "NEVER place white text on bright #60E198 mint pills; pair #60E198 strictly with #062D16 ink.",
    "NEVER hide hardware differences behind vague copy; keep screen size, secure element, and price aligned in clean 3-column cards.",
    "NEVER stack modal cookie banners or floating chat widgets over the hardware macro hero."
  ],
  antiAiRulesZh: [
    "严禁使用炫彩紫青 Web3 极光渐变或漂浮霓虹硬币，必须传达工业冷钱包的实体稳重感。",
    "严禁在薄荷绿（#60E198）按钮上使用白字，必须配深森林绿（#062D16）文字保证高反差。",
    "严禁模糊遮掩硬件规格差异，屏幕尺寸、安全芯片与价格必须在三列白卡中齐平对照。",
    "严禁在硬件微距首屏左下或右下叠放遮挡视线的 Cookie 浮窗与客服泡。"
  ],
  scraped: trezorScrapedData
};
