import type { CatalogBrandSpec } from "@/core/design-md";
import { huggingfaceScrapedData } from "./scraped";

export const huggingfaceSpec: CatalogBrandSpec = {
  id: "huggingface",
  slug: "huggingface.co",
  siteUrl: "https://huggingface.co",
  name: "Hugging Face",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/huggingface/cover.webp",
  logoUrl: "/catalog/huggingface/logo.svg",
  platformLabel: "Web · Open AI Community Hub",
  category: "AI & LLM",
  tags: ["ai", "light", "community", "yellow", "dense"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "暖黄社区风"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Warm Hub Grid"],
  goodForZh: ["开源模型站", "社区榜单页", "开发者文档", "算力定价表"],
  goodForEn: ["Open-Source Hubs", "Model Leaderboards", "Developer Docs", "GPU Pricing"],
  notForZh: ["奢华杂志风", "暗黑电影感", "极简留白站"],
  notForEn: ["Luxury Magazines", "Cinematic Dark Sites", "Ultra-Sparse Pages"],
  summaryZh:
    "以 88% 纯白高密度工程榜单画布（#FFFFFF）搭配标志性暖金黄（#FFD21E 配纯黑字）表情徽标、午夜蓝首屏横幅（#0B0F19）与极淡 #F3F4F6 细框，呈现兼具开源极客亲和力与百万级模型索引效率的社区平台标杆。",
  summaryEn:
    "High-density 88%-white community hub canvas (#FFFFFF) paired with the iconic #FFD21E yellow mascot (black ink), a crisp #0B0F19 midnight hero strip, and lightweight #F3F4F6 hairline model cards.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Source Sans Pro",
    body: "Source Sans Pro",
    mono: "IBM Plex Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "open-ai-hub-light",
  ctaLabel: "Sign Up",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F3F4F6",
    border: "#E5E7EB",
    ink: "#000000",
    muted: "#4A5565",
    accent: "#FFD21E",
    accentFg: "#101828"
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
    "Keep >= 85% of the hub in crisp #FFFFFF white so dense model, dataset, and Space feeds scan effortlessly without heavy chrome.",
    "Always pair #FFD21E warm yellow brand fills with #101828 dark charcoal ink — never white text.",
    "Use subtle 1px #F3F4F6 / #E5E7EB card hairlines and compact 8px corners rather than drop shadows or marketing padding bloat.",
    "Display download counts, shortcuts (Ctrl K), and GPU hourly pricing in tabular IBM Plex Mono."
  ],
  rulesZh: [
    "保持 85% 以上页面为纯白 #FFFFFF 高信息密度底板，确保模型、数据集与 Spaces 榜单可被快速扫读。",
    "标志暖金黄（#FFD21E）底色一律搭配 #101828 深炭黑前景字，严禁使用白字导致对比度不足。",
    "列表卡片统一采用 1px #F3F4F6 / #E5E7EB 极淡灰细框与 8px 紧凑圆角，拒绝多余阴影与夸张留白。",
    "下载热度、快捷键提示（Ctrl K）与 GPU 单价全部使用 IBM Plex Mono 等宽数字对齐。"
  ],
  antiAiRulesEn: [
    "NEVER drown Hugging Face's utilitarian white hub in dark moody neon purple gradients.",
    "NEVER put white text on #FFD21E yellow buttons or badges.",
    "NEVER inflate compact model feed cards into giant 24px+ rounded hero marketing slabs.",
    "NEVER hide the prominent global Ctrl K search bar behind a collapsed icon on desktop."
  ],
  antiAiRulesZh: [
    "严禁把 Hugging Face 的实用主义白底开源社区改成暗黑紫蓝霓虹氛围页。",
    "严禁在 #FFD21E 暖金黄按钮或徽标上叠放白色文字。",
    "严禁把紧凑的模型榜单卡片放大成笨重的 24px 圆角营销展板。",
    "严禁在桌面端隐藏核心的全局 Ctrl K 模型检索输入框。"
  ],
  scraped: huggingfaceScrapedData
};
