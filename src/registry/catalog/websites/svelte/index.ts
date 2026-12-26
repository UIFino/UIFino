import type { CatalogBrandSpec } from "@/core/design-md";
import { svelteScrapedData } from "./scraped";

export const svelteSpec: CatalogBrandSpec = {
  id: "svelte",
  slug: "svelte.dev",
  siteUrl: "https://svelte.dev",
  name: "Svelte",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/svelte/cover.webp",
  logoUrl: "/catalog/svelte/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "framework", "compiler", "editorial", "serif"],
  shortTagsZh: ["前端框架", "编辑排版", "赤橙点睛", "纸感纯白"],
  shortTagsEn: ["UI Compiler", "Editorial Serif", "Flame Accent", "Paper White"],
  goodForZh: ["开源框架站", "技术文档页", "编译器官网", "社区门户页"],
  goodForEn: ["OSS Framework", "Tech Docs", "Compiler Site", "Community Hub"],
  notForZh: ["暗黑工具站", "金融行情页", "霓虹游戏网"],
  notForEn: ["Dark SaaS", "Trading Desk", "Neon Gaming"],
  summaryZh:
    "反其道而行之的编辑杂志风开发工具官网：以纯白纸面（#FFFFFF）承载 DM Serif Display 与 EB Garamond 人文衬线排版，仅以标志性赤橙（#D43008）点亮链接与 S 形徽标，搭配嵌入式暗色代码卡形成强烈可读反差。",
  summaryEn:
    "An editorial-first developer framework website pairing stark #FFFFFF paper whitespace with DM Serif Display and EB Garamond prose, reserving crisp flame-orange (#D43008) strictly for links and the iconic S mark alongside a high-contrast dark code playground.",
  openFontAlt: "EB Garamond + Inter + JetBrains Mono",
  fonts: {
    display: "DM Serif Display",
    body: "EB Garamond",
    mono: "Fira Code",
    tracking: "normal",
    serif: true
  },
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-serif-paper-compiler-framework",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#FFFFFF",
    border: "#E5E5E5",
    ink: "#141414",
    muted: "#666666",
    accent: "#D43008",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1C1C1C",
    elevated: "#262626",
    border: "#363636",
    ink: "#F5F5F5",
    muted: "#A3A3A3",
    accent: "#FF5C33",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Build the global shell on unshaded #FFFFFF paper paired with crisp #141414 serif headlines and #262626 EB Garamond reading copy.",
    "Reserve flame-orange (#D43008 on light, #FF5C33 on dark) strictly for inline documentation links, active indicators, and the Svelte mark.",
    "Anchor the light editorial hero with a single dark interactive code card so developers immediately grasp compiler output without marketing fluff.",
    "Separate documentation directory rows with faint 1px #F2F2F2 hairlines instead of bulky rounded card boxes."
  ],
  rulesZh: [
    "以纯白无阴影纸面（#FFFFFF）承载 #141414 粗衬线标题与 #262626 EB Garamond 人文正文。",
    "赤橙强调色（浅色 #D43008 / 暗色 #FF5C33）严格克制用于文字链接、导航焦点与品牌徽标。",
    "在浅色编辑风首屏中央嵌入一块高对比暗色代码卡，直观展示编译器语法优势。",
    "文档分流列表使用 1px #F2F2F2 水平细线划分，摒弃冗余圆角卡片堆砌。"
  ],
  antiAiRulesEn: [
    "NEVER swap Svelte's warm literary serif typography for generic geometric sans-serif SaaS templates.",
    "NEVER wrap the #FFFFFF editorial canvas in purple/blue neon glow gradients or glassmorphism cards.",
    "NEVER plaster bright orange #D43008 across full section backgrounds — keep it razor-sharp on links and CTAs.",
    "NEVER clutter the docs hub with stacked multi-shadow boxes instead of clean horizontal hairline dividers."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的几何无衬线 SaaS 模板替代温暖的人文衬线阅读气质。",
    "严禁在纯白编辑风画布上叠加紫蓝霓虹光晕渐变或磨砂玻璃拟态卡片。",
    "严禁大面积铺满赤橙 #D43008 背景块，强调色只用于细小链接、图标与主按钮。",
    "严禁给文档目录堆砌厚重投影卡片，必须保持轻盈通透的发丝分割线。"
  ],
  scraped: svelteScrapedData
};
