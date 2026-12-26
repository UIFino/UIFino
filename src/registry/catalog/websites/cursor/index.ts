import type { CatalogBrandSpec } from "@/core/design-md";
import { cursorScrapedData } from "./scraped";

export const cursorSpec: CatalogBrandSpec = {
  id: "cursor",
  slug: "cursor.com",
  siteUrl: "https://www.cursor.com",
  name: "Cursor",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cursor/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z\" fill=\"#26251E\"/><path d=\"M12 5.2L17.9 8.6L12 12L6.1 8.6L12 5.2Z\" fill=\"#F7F7F4\"/><path d=\"M12 12L17.9 8.6V15.4L12 18.8V12Z\" fill=\"#D9D5CF\"/></svg>",
  platformLabel: "Web · AI Coding Agent",
  category: "AI & LLM",
  tags: [
    "ai",
    "light",
    "warm-stone",
    "ide",
    "minimal"
  ],
  shortTagsZh: [
    "桌面网站",
    "人工智能",
    "暖灰纸感",
    "代码代理"
  ],
  shortTagsEn: [
    "Website",
    "AI & LLM",
    "Warm Stone",
    "Coding Agent"
  ],
  goodForZh: [
    "编程工具",
    "代理工作台",
    "暖浅官网",
    "产品展示"
  ],
  goodForEn: [
    "Coding Tools",
    "Agent Workspaces",
    "Warm Light SaaS",
    "Product Showcases"
  ],
  notForZh: [
    "霓虹暗黑",
    "重彩海报",
    "娱乐社交"
  ],
  notForEn: [
    "Neon Dark UI",
    "Loud Posters",
    "Social Feeds"
  ],
  summaryZh: "反传统暗黑 IDE 印象的暖石米白画布（#F7F7F4 / #F2F1ED），以 400 字重 CursorGothic 沉稳大字、深炭墨胶囊按钮（#26251E）、古典油画景深衬托的多窗桌面实景与克制橙红链接（#F54E00）定义新一代 AI 编程工作台视觉。",
  summaryEn: "Warm stone-parchment canvas (#F7F7F4 / #F2F1ED) pairing 400-weight CursorGothic headlines, #26251E ink pill CTAs, painterly landscape backdrops behind desktop/CLI windows, and #F54E00 editorial accents.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "CursorGothic",
    body: "CursorGothic",
    mono: "berkeleyMono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "6px",
    "10px",
    "14px",
    "9999px"
  ],
  defaultRadius: "9999px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    52,
    96
  ],
  archetype: "ai-ide-warm-light",
  ctaLabel: "Download for macOS",
  light: {
    canvas: "#F7F7F4",
    surface: "#F2F1ED",
    elevated: "#EBEAE5",
    border: "#D9D5CF",
    ink: "#26251E",
    muted: "#6B685E",
    accent: "#F54E00",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141413",
    surface: "#1E1D1A",
    elevated: "#282722",
    border: "#3A3832",
    ink: "#F7F7F4",
    muted: "#9E9B92",
    accent: "#F54E00",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Ground the experience in warm stone neutrals (#F7F7F4 canvas, #F2F1ED cards) with deep espresso-charcoal #26251E text instead of stark pure black.",
    "Keep display headlines light and poised (400 weight, tight negative tracking) paired with crisp Berkeley Mono / JetBrains Mono terminal snippets.",
    "Frame high-fidelity desktop IDE and CLI previews over atmospheric matte-painterly backdrops rather than generic glowing gradients.",
    "Use #26251E full-pill buttons for primary downloads and reserve #F54E00 burnt orange strictly for inline narrative action links."
  ],
  rulesZh: [
    "主画布坚持暖石米白（#F7F7F4）配浅砂卡片（#F2F1ED），文字使用深炭褐 #26251E 替代刺眼纯黑。",
    "大标题克制采用 400 常规字重与微负字距，代码与 CLI 计划清单搭配等宽字体凸显工程精准度。",
    "桌面端与终端窗口以柔和油画风景画板托底，彻底摆脱千篇一律的科技紫蓝发光背景。",
    "主行动按钮采用 #26251E 深炭胶囊，#F54E00 暖橙仅用于正文内的延伸阅读与行动文字链。"
  ],
  antiAiRulesEn: [
    "NEVER revert Cursor's warm #F7F7F4 stone surface to cold #FFFFFF or generic dark-mode purple gradients.",
    "NEVER inflate headline weights to 800/900 bold; the calm 400-weight editorial poise is essential.",
    "NEVER clutter the 52px top bar with badges or multi-row mega banners.",
    "NEVER swap authentic multi-pane IDE diffs and CLI traces for abstract 3D robot mascots."
  ],
  antiAiRulesZh: [
    "严禁把 Cursor 标志性的 #F7F7F4 暖石画布改回冰冷纯白或暗黑紫光渐变。",
    "严禁把标题加粗到 800 豪放黑体，400 字重的从容克制才是核心气质。",
    "严禁在 52px 极简顶栏中塞入冗余营销彩条或多余图标。",
    "严禁用抽象卡通机器人插画替代真实的多窗代码差异对比与终端推理界面。"
  ],
  scraped: cursorScrapedData
};
