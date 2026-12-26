import type { CatalogBrandSpec } from "@/core/design-md";
import { deepseekScrapedData } from "./scraped";

export const deepseekSpec: CatalogBrandSpec = {
  id: "deepseek",
  slug: "deepseek.com",
  siteUrl: "https://www.deepseek.com",
  name: "DeepSeek",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/deepseek/cover.webp",
  logoUrl: "/catalog/deepseek/logo.png",
  platformLabel: "Web · Open-Source Frontier LLMs",
  category: "AI & LLM",
  tags: ["ai", "light", "minimal", "blue", "search", "llm"],
  shortTagsZh: ["桌面网站", "人工智能", "极简留白", "深海蓝调"],
  shortTagsEn: ["Website", "AI & LLM", "Minimal Light", "Cobalt Blue"],
  goodForZh: ["大模型入口", "开源AI门户", "对话工作台", "研究机构站"],
  goodForEn: ["LLM Portals", "Open AI Labs", "Chat Entries", "Research Hubs"],
  notForZh: ["电商促销页", "多媒体娱乐", "高饱和广告"],
  notForEn: ["Retail Promos", "Media Feeds", "Loud Ad Sites"],
  summaryZh:
    "以极致克制的雾白画布（#F9F8F8）与纯净输入框为中心，配柔和天蓝渐变光晕、50px 常规字重 Montserrat 标题与标志性鲸蓝主色（#4176E6 / #2B5FD9），一屏直达开源大模型探索与对话入口。",
  summaryEn:
    "Ultra-restrained mist-white canvas (#F9F8F8) centered around a single floating prompt box, soft cerulean ambient wash, airy 50px regular-weight Montserrat title, and signature whale blue (#4176E6) accents.",
  openFontAlt: "Plus Jakarta Sans + DM Sans + JetBrains Mono",
  fonts: {
    display: "Montserrat",
    body: "DM Sans",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["12px", "18px", "24px", "9999px"],
  defaultRadius: "18px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "minimal-search-first-llm-portal",
  ctaLabel: "Chat with DeepSeek",
  light: {
    canvas: "#F9F8F8",
    surface: "#FFFFFF",
    elevated: "#F1F3F7",
    border: "#DCE1EB",
    ink: "#121C31",
    muted: "#525B6E",
    accent: "#2B5FD9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D111A",
    surface: "#151B28",
    elevated: "#1E2638",
    border: "#2D374D",
    ink: "#F4F6FA",
    muted: "#9BA6BC",
    accent: "#699BFF",
    accentFg: "#0B1220"
  },
  rules: [
    "Keep 95%+ of the viewport in airy #F9F8F8 mist white so the central prompt input box dominates attention with zero marketing clutter.",
    "Use calm, airy regular-weight (400) 50px display typography in deep ocean navy (#152443) rather than heavy bold sales headlines.",
    "Restrict signature whale blue (#4176E6 / #2B5FD9) strictly to active pill states, brand iconography, and whisper-soft translucent borders.",
    "Anchor the single-screen portal with a crisp four-column white sitemap footer separating products, research models, legal, and careers."
  ],
  rulesZh: [
    "保持超过 95% 视口为舒朗的 #F9F8F8 雾白底色，让居中的对话输入框成为绝对视觉焦点，杜绝营销噪点。",
    "主标题选用轻盈 400 字重 50px 深海墨蓝（#152443）无衬线体，传递冷静克制的科研探索气质。",
    "标志性鲸鱼蓝（#4176E6 / #2B5FD9）严格克制用于品牌标志、激活态胶囊与低透明细边框。",
    "单屏门户底部以清爽四列纯白目录收尾，整齐索引产品、开源模型矩阵、合规信息与招聘入口。"
  ],
  antiAiRulesEn: [
    "NEVER crowd DeepSeek's serene prompt-first landing screen with multi-row bento feature cards or loud pricing banners.",
    "NEVER swap the soft oceanic sky glow for harsh neon purple-cyan cyber gradients.",
    "NEVER overload the top bar with dropdown mega-menus; keep navigation whisper-quiet and focused.",
    "NEVER replace the gentle 18px–24px rounded prompt card with heavy dark drop-shadows."
  ],
  antiAiRulesZh: [
    "严禁在宁静的输入框首屏强行塞满繁杂的功能便当盒卡片或喧闹促销横幅。",
    "严禁把柔和的海洋天青氛围晕染替换成刺眼赛博紫青霓虹。",
    "严禁把顶部导航做成臃肿多层下拉菜单，必须维持轻盈极简质感。",
    "严禁给圆角输入框添加厚重黑灰投影，保持通透的平面悬浮感。"
  ],
  scraped: deepseekScrapedData
};
