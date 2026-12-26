import type { CatalogBrandSpec } from "@/core/design-md";
import { pasteAppScrapedData } from "./scraped";

export const pasteAppSpec: CatalogBrandSpec = {
  id: "paste-app",
  slug: "pasteapp.io",
  siteUrl: "https://pasteapp.io",
  name: "Paste",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/paste-app/cover.webp",
  logoUrl: "/catalog/paste-app/logo.png",
  platformLabel: "Web · macOS Clipboard",
  category: "Productivity",
  tags: ["productivity", "macos-native", "amber", "apple-blue", "clean-light"],
  shortTagsZh: ["桌面网站", "效率办公", "原生苹果风", "琥珀系统蓝"],
  shortTagsEn: ["Website", "Productivity", "Apple Native", "Amber & Blue"],
  goodForZh: ["桌面效率", "剪贴板工具", "苹果生态", "更新日志"],
  goodForEn: ["Desktop Utilities", "Clipboard Tools", "Apple Ecosystem", "Release Logs"],
  notForZh: ["暗黑赛博", "金融交易", "复古出版"],
  notForEn: ["Cyber Dark", "Trading Desks", "Vintage Print"],
  summaryZh:
    "典型的苹果原生桌面美学：纯净白（#FFFFFF）与浅灰（#F5F5F7）打底，暖琥珀金（#FEB85C）烘托设备主视觉，系统蓝（#0A84FF）全圆角胶囊凝聚操作，并穿插 #101010 纯黑 AI 章节与规整页脚。",
  summaryEn:
    "Native Apple-craft aesthetic pairing crisp #FFFFFF and #F5F5F7 surfaces with warm #FEB85C amber hardware showcases, #0A84FF full-pill CTAs, and high-contrast #101010 AI and footer chapters.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "system-ui",
    body: "system-ui",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["12px", "16px", "20px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "apple-native-utility",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F7",
    elevated: "#E8E8ED",
    border: "#D1D1D6",
    ink: "#101010",
    muted: "#48484A",
    accent: "#0066CC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101010",
    surface: "#1C1C1E",
    elevated: "#2C2C2E",
    border: "#3A3A3C",
    ink: "#FFFFFF",
    muted: "#AEAEB2",
    accent: "#5AA9FF",
    accentFg: "#101010"
  },
  rules: [
    "Anchor utility marketing pages in Apple-clean #FFFFFF and #F5F5F7 surfaces so native app screenshots shine without visual clutter.",
    "Use full-pill (9999px) primary buttons in accessible system blue (#0066CC / #0A84FF) paired with crisp white labels.",
    "Pair warm amber (#FEB85C) hero glows and color-coded clipboard cards sparingly against generous light breathing room.",
    "Set confident tight-tracked Inter display headings (60px / 54px, 700 weight) with crisp 20px-rounded showcase frames."
  ],
  rulesZh: [
    "以纯净白（#FFFFFF）与浅灰（#F5F5F7）打造无干扰原生苹果风容器，突出真实应用界面。",
    "主行动按钮统一采用全圆角胶囊配系统蓝（#0066CC / #0A84FF）与纯白文字。",
    "以暖琥珀金（#FEB85C）烘托首屏视觉焦点，并克制穿插 #101010 纯黑 AI 章节拉开节奏。",
    "标题采用紧字距 700 粗体 Inter（60px / 54px），卡片统一采用 20px 饱满圆角。"
  ],
  antiAiRulesEn: [
    "NEVER swap Paste's clean native amber-and-blue palette for cliché neon purple AI gradients.",
    "NEVER put light #FEB85C amber text directly on #FFFFFF white backgrounds.",
    "NEVER clutter the spacious Apple-gray card rhythm with heavy black wireframe borders.",
    "NEVER replace crisp macOS/iOS app screenshots with abstract 3D blobs."
  ],
  antiAiRulesZh: [
    "严禁用浮夸霓虹紫渐变替换干净克制的暖琥珀与系统蓝组合。",
    "严禁在白底上直接使用低对比度浅琥珀（#FEB85C）文字。",
    "严禁给清爽的苹果浅灰卡片加上生硬粗黑线框。",
    "严禁用抽象 3D 色块替代真实的桌面与移动端应用截图。"
  ],
  scraped: pasteAppScrapedData
};
