import type { CatalogBrandSpec } from "@/core/design-md";
import { tauriScrapedData } from "./scraped";

export const tauriSpec: CatalogBrandSpec = {
  id: "tauri",
  slug: "v2.tauri.app",
  siteUrl: "https://v2.tauri.app",
  name: "Tauri",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tauri/cover.webp",
  logoUrl: "/catalog/tauri/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "rust", "desktop", "starlight", "cobalt"],
  shortTagsZh: ["跨端框架", "清爽蓝白", "文档型官网", "胶囊按钮"],
  shortTagsEn: ["App Toolkit", "Cobalt White", "Starlight Docs", "Pill CTA"],
  goodForZh: ["开源框架站", "桌面端工具", "技术文档页", "社区门户页"],
  goodForEn: ["OSS Framework", "Desktop Tool", "Tech Docs", "Community Hub"],
  notForZh: ["暗黑游戏站", "奢品电商页", "霓虹潮牌网"],
  notForEn: ["Dark Games", "Luxury Shop", "Neon Street"],
  summaryZh:
    "通透清爽的 Astro Starlight 开源工具文档站：99.7% 纯白纸面（#FFFFFF）搭配 16px 毛玻璃顶栏与 1px #D5D7DD 浅灰卡片边界，仅以高可读工程钴蓝（#0963B5）胶囊按钮作为全场点击焦点。",
  summaryEn:
    "Breezy Astro Starlight documentation aesthetic across 99.7% pure #FFFFFF canvas with a 16px frosted header, crisp #D5D7DD card hairlines, and focused #0963B5 cobalt pill actions.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "8px", "999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "airy-starlight-cobalt-cross-platform-toolkit",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F7F9",
    elevated: "#FFFFFF",
    border: "#D5D7DD",
    ink: "#17181C",
    muted: "#555962",
    accent: "#0963B5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#13151A",
    surface: "#1C1F26",
    elevated: "#252932",
    border: "#343946",
    ink: "#F6F7F9",
    muted: "#A1A7B5",
    accent: "#60B2FF",
    accentFg: "#0F141C"
  },
  rules: [
    "Anchor documentation layouts on pure #FFFFFF canvas separated solely by crisp 1px #D5D7DD and #EDEEF3 rules.",
    "Use a 64px frosted sticky header (backdrop-filter: blur(16px)) keeping navigation effortless without opaque visual weight.",
    "Focus primary interactive emphasis on full-pill (999px) #0963B5 cobalt CTAs paired with crisp white text.",
    "Present installation snippets via clean tabbed CLI selectors instead of cluttered wall-of-text setup guides."
  ],
  rulesZh: [
    "以纯白（#FFFFFF）主画布为基底，只用 1px #D5D7DD / #EDEEF3 浅灰细边区分特性区块。",
    "保持 64px 高通透毛玻璃顶栏（16px 模糊），避免厚重色块压迫正文。",
    "主按钮统一使用全圆角（999px）工程钴蓝（#0963B5）配纯白字，引导核心转化。",
    "用精简选项卡式 CLI 初始化代码框替代冗长枯燥的文字安装说明。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Tauri's serene #FFFFFF docs canvas with heavy purple/blue SaaS marketing gradients.",
    "NEVER drop white text on bright #60B2FF sky-blue dark-mode buttons — pair dark #0F141C ink.",
    "NEVER replace crisp flat 1px #D5D7DD borders with deep blurry card drop shadows.",
    "NEVER bury the quickstart command beneath giant decorative 3D banners."
  ],
  antiAiRulesZh: [
    "严禁在通透纯白的文档画布上叠加浮夸紫蓝霓虹光晕渐变。",
    "严禁在暗色模式亮天蓝（#60B2FF）按钮上放白字，必须用深黑 #0F141C 前景字。",
    "严禁用厚重模糊投影替代简洁的 1px #D5D7DD 扁平细边。",
    "严禁把快速上手命令埋在硕大无意义的 3D 营销装饰图下方。"
  ],
  scraped: tauriScrapedData
};
