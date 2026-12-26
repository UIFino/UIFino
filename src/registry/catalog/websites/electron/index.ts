import type { CatalogBrandSpec } from "@/core/design-md";
import { electronScrapedData } from "./scraped";

export const electronSpec: CatalogBrandSpec = {
  id: "electron",
  slug: "electronjs.org",
  siteUrl: "https://www.electronjs.org",
  name: "Electron",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/electron/cover.webp",
  logoUrl: "/catalog/electron/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "desktop", "glacial", "cyan", "inter"],
  shortTagsZh: ["桌面端框架", "冰川白配青", "质感胶囊钮", "清晰无衬线"],
  shortTagsEn: ["Desktop Apps", "Glacial Cyan", "Bevel Pill", "Crisp Inter"],
  goodForZh: ["开源框架站", "桌面端官网", "技术文档页", "生态展示墙"],
  goodForEn: ["OSS Framework", "Desktop App", "Tech Docs", "Ecosystem Hub"],
  notForZh: ["霓虹暗黑风", "暖调餐饮网", "古典出版站"],
  notForEn: ["Neon Dark", "Warm Food", "Classic Print"],
  summaryZh:
    "焕然一新的冰川白桌面框架美学：以 43.7% 纯白（#FFFFFF）与 31.5% 冰蓝灰（#F3F6FA）营造通透空气感，用 650 半粗紧字距 Inter 搭配深炭冰青（#1B1C26 / #9FEAF9）微倒角全圆角主按钮。",
  summaryEn:
    "Fresh glacial-white desktop-framework design spanning 43.7% pure #FFFFFF and 31.5% #F3F6FA mist, anchored by semi-bold tight Inter headlines and tactile obsidian pill CTAs inked in signature #9FEAF9 cyan.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "glacial-white-obsidian-cyan-desktop-framework",
  ctaLabel: "Get Started",
  light: {
    canvas: "#F3F6FA",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#DDE5EE",
    ink: "#1B1C26",
    muted: "#4C5266",
    accent: "#006F85",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14161E",
    surface: "#1B1C26",
    elevated: "#252734",
    border: "#34384A",
    ink: "#F3F6FA",
    muted: "#A0A6BA",
    accent: "#9FEAF9",
    accentFg: "#14161E"
  },
  rules: [
    "Build the global canvas from cool glacial mist (#F3F6FA) layered with crisp pure #FFFFFF cards and subtle 1px #DDE5EE borders.",
    "Reserve signature cyan (#9FEAF9 on dark obsidian #1B1C26, deepened #006F85 on light mode) strictly for primary CTAs and links.",
    "Give primary pill buttons (999px) a refined top inner highlight and tight shadow to evoke crafted native desktop controls.",
    "Keep typography clean and tight-tracked in Inter (56px H1 / -1.57px, 32px H2 / -0.77px) alongside crisp dark tooling windows."
  ],
  rulesZh: [
    "全局选用通透冰川浅灰（#F3F6FA）衬托纯白（#FFFFFF）卡片与细微 #DDE5EE 边框。",
    "原子冰青（暗底配 #9FEAF9，浅色模式加深至 #006F85 配白字）严格克制用于主按钮与文本链接。",
    "主行动胶囊（999px）带有细腻 0.5px 顶部高光内描边，呼应桌面原生控件质感。",
    "正文与标题统一采用紧凑 Inter（56px H1 / -1.57px，32px H2 / -0.77px），代码窗保持深炭高对比。"
  ],
  antiAiRulesEn: [
    "NEVER place pale #9FEAF9 cyan text on white backgrounds — always deepen light-mode accents to #006F85.",
    "NEVER swap Electron's airy glacial palette for noisy purple/pink neon gradients.",
    "NEVER drop white text directly onto bright #9FEAF9 fills in dark mode; use crisp #14161E dark ink.",
    "NEVER bury authentic desktop app previews beneath oversized generic 3D illustrations."
  ],
  antiAiRulesZh: [
    "严禁在白底上直接使用浅冰青（#9FEAF9）文字，浅色模式必须加深为 #006F85。",
    "严禁破坏清爽冰川灰白基调而滥用紫粉霓虹光晕。",
    "严禁在暗色模式亮冰青（#9FEAF9）按钮上放白字，必须用深黑 #14161E 前景字。",
    "严禁用毫无意义的 3D 装饰球遮挡真实桌面应用界面截图。"
  ],
  scraped: electronScrapedData
};
