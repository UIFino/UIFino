import type { CatalogBrandSpec } from "@/core/design-md";
import { rspackScrapedData } from "./scraped";

export const rspackSpec: CatalogBrandSpec = {
  id: "rspack",
  slug: "rspack.rs",
  siteUrl: "https://rspack.rs",
  name: "Rspack",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/rspack/cover.webp",
  logoUrl: "/catalog/rspack/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "bundler", "rust", "amber", "rspress"],
  shortTagsZh: ["构建工具", "炽橙白底", "跑分可视化", "毛玻璃顶栏"],
  shortTagsEn: ["Rust Bundler", "Amber White", "Speed Bars", "Blur Header"],
  goodForZh: ["构建工具站", "开源生态页", "基准评测网", "技术文档站"],
  goodForEn: ["Bundler Site", "OSS Suite", "Benchmarks", "Tech Docs"],
  notForZh: ["暗黑游戏站", "奢品时尚页", "柔和医疗网"],
  notForEn: ["Dark Games", "Luxury Shop", "Soft Health"],
  summaryZh:
    "明亮锐利的 Rspress 构建工具生态美学：86.8% 纯白纸面（#FFFFFF）衬托 1px #E4E4E4 细边卡片与 25px 毛玻璃顶栏，以炽橙（#C24600）与金黄（#DFC228）清晰呈现 Rust 构建速度优势与 Rstack 全家桶。",
  summaryEn:
    "Crisp light-mode Rspress tooling aesthetic grounded in 86.8% #FFFFFF whitespace, 1px #E4E4E4 hairlines, and a 25px frosted header, mobilizing fiery amber-orange (#C24600) and gold (#DFC228) strictly for CTAs and benchmark bars.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Open Sans",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "crisp-white-amber-rust-bundler-ecosystem",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F2F2",
    elevated: "#FFFFFF",
    border: "#E4E4E4",
    ink: "#0B0C0E",
    muted: "#595E63",
    accent: "#C24600",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121316",
    surface: "#1C1E22",
    elevated: "#262930",
    border: "#363A44",
    ink: "#F5F5F5",
    muted: "#A3A8B2",
    accent: "#FF9F43",
    accentFg: "#121316"
  },
  rules: [
    "Anchor the ecosystem showcase in crisp #FFFFFF whitespace framed by clean 1px #E4E4E4 dividers and soft #F2F2F2 washes.",
    "Use darkened flame orange (#C24600 with #FFFFFF text) on light mode and warm amber (#FF9F43 with #121316 dark ink) on dark mode for AA contrast.",
    "Turn raw speed claims into honest horizontal bar charts comparing cold builds, HMR, and bundle outputs.",
    "Maintain a breezy 64px frosted sticky header (blur(25px)) unifying docs, config guides, and Rstack sister tools."
  ],
  rulesZh: [
    "全局坚持清爽纯白（#FFFFFF）主画布，辅以 1px #E4E4E4 细边与极浅灰（#F2F2F2）衬底。",
    "主强调色严格区分明暗对比（浅色加深炽橙 #C24600 配白字，暗色琥珀 #FF9F43 配深黑字 #121316）。",
    "用直观清晰的横向跑分柱状图取代空洞速度口号。",
    "顶部 64px 导航栏保持 25px 毛玻璃通透感，串联文档、配置与 Rstack 全家桶生态。"
  ],
  antiAiRulesEn: [
    "NEVER drown clean white documentation cards in heavy orange gradients or dark drop shadows.",
    "NEVER put white labels directly on pale amber #FF9F43 buttons in dark mode — enforce #121316 ink.",
    "NEVER replace honest horizontal benchmark bars with vague marketing hype badges.",
    "NEVER clutter the crisp white hero with competing purple/pink neon glow effects."
  ],
  antiAiRulesZh: [
    "严禁在清爽纯白卡片上叠加浓重橙色渐变或厚重阴影。",
    "严禁在暗色模式亮琥珀（#FF9F43）按钮上放白字，必须用深黑 #121316 前景字。",
    "严禁用浮夸口号徽章取代真实数据横向跑分条。",
    "严禁在纯白首屏混入紫粉霓虹光晕干扰橙白主调。"
  ],
  scraped: rspackScrapedData
};
