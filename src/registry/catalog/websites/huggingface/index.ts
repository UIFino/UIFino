import type { CatalogBrandSpec } from "@/core/design-md";
import { huggingfaceScrapedData } from "./scraped";

export const huggingfaceSpec: CatalogBrandSpec = {
  id: "huggingface",
  slug: "huggingface.co",
  siteUrl: "https://huggingface.co",
  name: "Hugging Face",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/huggingface/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="10.5" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2"/><circle cx="10.5" cy="12" r="1.5" fill="currentColor"/><circle cx="17.5" cy="12" r="1.5" fill="currentColor"/><path d="M9.5 16.5C10.8 18.6 17.2 18.6 18.5 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Open-Source AI Hub, Models & Spaces",
  category: "AI & LLM",
  tags: ["ai", "light", "open-source", "developer", "hub"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "开源社区枢纽"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Open AI Hub"],
  goodForZh: ["开源模型托管社区", "高密度开发者检索站", "数据集与演示枢纽", "工具实用主义平台"],
  goodForEn: ["Open Model Hubs", "High-Density Dev Directories", "Dataset & Demo Portals", "Utility-First Platforms"],
  notForZh: ["极简奢侈品画册", "高留白视觉故事站", "纯艺术展示官网"],
  notForEn: ["Luxury Lookbooks", "Minimalist Art Galleries", "Sparse Storytelling Sites"],
  summaryZh:
    "以全球最大开源 AI 枢纽的极致实用主义见长：#FFFFFF 纯净社区白底与 65px 全局 `Ctrl K` 搜索顶栏之下，精巧嵌入一块 16px 圆角 #0B0F19 黑曜石首屏舞台，以标志性明黄 #FFD21E、暖橙 #FF9D00 与 48px Source Sans Pro 粗体领衔实时开源模型、数据集与 Space 应用流。",
  summaryEn:
    "Utility-first open AI hub design: a crisp #FFFFFF canvas and 65px Ctrl-K search header framing a 16px-rounded #0B0F19 obsidian hero card lit by #FFD21E yellow, #FF9D00 orange, and 48px bold Source Sans Pro alongside live model and Space repo cards.",
  openFontAlt: "Source Sans 3 + JetBrains Mono",
  fonts: {
    display: "Source Sans Pro",
    body: "Source Sans Pro",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "open-ai-hub-framed-obsidian-light",
  ctaLabel: "Browse 2M+ models",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F3F4F6",
    border: "#E5E7EB",
    ink: "#000000",
    muted: "#6B7280",
    accent: "#FFD21E",
    accentFg: "#0B0F19"
  },
  dark: {
    canvas: "#0B0F19",
    surface: "#111827",
    elevated: "#1F2937",
    border: "#374151",
    ink: "#FFFFFF",
    muted: "#9CA3AF",
    accent: "#FFD21E",
    accentFg: "#0B0F19"
  },
  rules: [
    "Put instant utility first: keep a 65px white top navigation bar anchored by a prominent Ctrl-K global search input for models, datasets, and Spaces.",
    "Create instant visual hierarchy on a light page by nesting a 16px-rounded #0B0F19 obsidian hero container packed with live repository cards.",
    "Reserve #FFD21E sunny yellow and #FF9D00 warm orange for cheerful brand identity, trending sparks, and primary highlights rather than full-bleed backgrounds.",
    "Use crisp 8px bordered #FFFFFF / #F9FAFB cards with tabular numbers for high-density trending lists that engineers can scan in seconds."
  ],
  rulesZh: [
    "贯彻工具效率优先：以 65px 纯白顶栏配醒目全局 `Ctrl K` 搜索框直达数百万模型、数据集与在线 Space。",
    "在纯净白底页中内嵌 16px 圆角 #0B0F19 黑曜石首屏舞台并直出实时仓库卡片，兼顾焦点聚合与高信息密度。",
    "将明黄 #FFD21E 与暖橙 #FF9D00 克制用于亲和品牌标识、热门火花与关键高亮，保持整站清爽耐看。",
    "采用 8px 细灰描边白卡与等宽统计数字排布趋势榜单，让开发者一秒扫读下载量与点赞热度。"
  ],
  antiAiRulesEn: [
    "NEVER hide live community models and search behind vague full-screen 3D marketing fluff.",
    "NEVER flood the white utility canvas with heavy drop shadows or glossy glassmorphism.",
    "NEVER replace the signature warm #FFD21E yellow and #0B0F19 contrast with sterile neon purple.",
    "NEVER bloat repo list rows with huge padding that ruins fast developer scanning."
  ],
  antiAiRulesZh: [
    "严禁把实时模型检索与社区仓库藏在空洞炫技的全屏营销动效后面。",
    "严禁在实用主义白底列表上滥用浓重投影或花哨毛玻璃特效。",
    "严禁把温暖亲和的 #FFD21E 明黄与黑曜石反差替换成千篇一律的赛博紫光。",
    "严禁过度撑大仓库卡片留白，破坏开源社区高密度极速扫读体验。"
  ],
  scraped: huggingfaceScrapedData
};
