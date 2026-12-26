import type { CatalogBrandSpec } from "@/core/design-md";
import { flexibitsScrapedData } from "./scraped";

export const flexibitsSpec: CatalogBrandSpec = {
  id: "flexibits",
  slug: "flexibits.com",
  siteUrl: "https://flexibits.com",
  name: "Flexibits",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/flexibits/cover.webp",
  logoUrl: "/catalog/flexibits/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "apple-native", "calendar", "playful", "sky-blue"],
  shortTagsZh: ["桌面网站", "效率办公", "纯白明快", "苹果原生"],
  shortTagsEn: ["Website", "Productivity", "Bright White", "Apple Native"],
  goodForZh: ["日历套件", "效率应用", "独立工作室", "定价对比"],
  goodForEn: ["Calendar Suite", "Native Apps", "Indie Studio", "Pricing Page"],
  notForZh: ["暗黑金融", "赛博游戏", "工业控制"],
  notForEn: ["Dark Finance", "Cyber Gaming", "Industrial"],
  summaryZh:
    "以 81.1% 纯净白画布与 44px Apple 风磨砂顶栏衬托 Fantastical / Cardhop 明快鲜活的应用图标，穿插奶油黄（#FFEECC）、水青（#73E6E6）与纯黑简洁页脚，尽显优雅轻松的苹果生态工作室气质。",
  summaryEn:
    "Bright white canvas (81.1%) and a 44px frosted Apple-style bar framing joyful Fantastical and Cardhop icons, accented by buttercream (#FFEECC), aqua (#73E6E6), and a stark black footer.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Effra",
    body: "Effra",
    mono: "JetBrains Mono",
    tracking: "-0.027em",
    serif: false
  },
  radiusScale: ["0px", "12px", "20px", "24px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try for Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F8FA",
    elevated: "#FFEECC",
    border: "#EBEBEB",
    ink: "#1D1E1F",
    muted: "#585A60",
    accent: "#1C64DB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0B0E",
    surface: "#14161A",
    elevated: "#1F2229",
    border: "#2E333D",
    ink: "#FFFFFF",
    muted: "#B0B5C0",
    accent: "#73E6E6",
    accentFg: "#0A0B0E"
  },
  rules: [
    "Keep >80% of layout neutral pure white (#FFFFFF) so joyful native app icons remain the undisputed heroes.",
    "Use a crisp 44px frosted header (backdrop-filter blur(20px)) evoking native macOS/iOS polish.",
    "Pair rounded 24px pill CTAs in AA-safe sky blue (#1C64DB light / #73E6E6 dark) with soft 20px card corners.",
    "Close cleanly with a stark, minimal obsidian (#000000) multi-column footer."
  ],
  rulesZh: [
    "保持 80% 以上纯净白留白（#FFFFFF），将视觉焦点充分让给鲜亮灵动的原生应用图标。",
    "顶部采用 44px 半透明毛玻璃导航栏（blur(20px)），呼应苹果生态精致体验。",
    "行动按钮采用 24px 胶囊形制与达标 AA 的晴空蓝（#1C64DB / #73E6E6），配柔和 20px 卡片圆角。",
    "底部以简洁利落的纯黑（#000000）多列页脚收尾，形成明快收束。"
  ],
  antiAiRulesEn: [
    "NEVER drown Flexibits's crisp Apple-white canvas in dark neon purple gradients.",
    "NEVER place white text over bright #408FFF below AA contrast; deepen button fills to #1C64DB.",
    "NEVER sharpen friendly 20px–24px radii into rigid brutalist corners.",
    "NEVER crowd the airy 44px frosted header with dense banners."
  ],
  antiAiRulesZh: [
    "严禁在纯净苹果白画布上堆砌暗黑霓虹紫光渐变。",
    "严禁在偏亮的 #408FFF 蓝底上强写白字，主按钮须加深至 #1C64DB 确保 >= 4.5:1。",
    "严禁将友好的 20px–24px 圆角改成生硬锐利直角。",
    "严禁在 44px 精致磨砂顶栏上塞入臃肿促销横幅。"
  ],
  scraped: flexibitsScrapedData
};
