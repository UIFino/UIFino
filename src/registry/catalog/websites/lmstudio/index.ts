import type { CatalogBrandSpec } from "@/core/design-md";
import { lmstudioScrapedData } from "./scraped";

export const lmstudioSpec: CatalogBrandSpec = {
  id: "lmstudio",
  slug: "lmstudio.ai",
  siteUrl: "https://lmstudio.ai",
  name: "LM Studio",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lmstudio/cover.webp",
  logoUrl: "/catalog/lmstudio/logo.png",
  platformLabel: "Web · Local LLM & Desktop Agent",
  category: "AI & LLM",
  tags: ["ai", "light", "local-llm", "indigo", "desktop", "minimal"],
  shortTagsZh: ["桌面网站", "人工智能", "纯白靛蓝标", "本地大模型"],
  shortTagsEn: ["Website", "AI & LLM", "White & Indigo", "Local LLM"],
  goodForZh: ["桌面AI应用", "本地模型站", "软件定价页", "开发文档站"],
  goodForEn: ["Desktop AI", "Local Models", "App Pricing", "Tech Docs"],
  notForZh: ["餐饮外卖站", "奢侈品画册", "社交短视频"],
  notForEn: ["Food Delivery", "Luxury Print", "Short Video"],
  summaryZh:
    "以极致纯净白底（#FFFFFF / 94.7%）托起系统级原生简洁排版与 64px 负字距大标题，搭配充满生命力的靛紫（#4338CA）、翡翠绿与玫瑰渐变视窗卡片，覆盖产品首页、定价、日志与文档四条完整路由。",
  summaryEn:
    "Ultra-clean white canvas (#FFFFFF, 94.7%) spotlighting native macOS-grade typography, tight 64px display headlines, and vibrant indigo (#4338CA) and aurora-gradient showcase cards across home, pricing, changelog, and docs.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "-apple-system",
    body: "-apple-system",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "16px", "24px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "crisp-white-indigo-local-llm-desktop-app",
  ctaLabel: "Create account",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F5F5F5",
    border: "#E5E5E5",
    ink: "#0A0A0A",
    muted: "#525252",
    accent: "#4338CA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141414",
    elevated: "#1E1E1E",
    border: "#2E2E2E",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#818CF8",
    accentFg: "#0D0A2E"
  },
  rules: [
    "Keep 94%+ of marketing and documentation canvas crisp #FFFFFF with ultra-soft #FAFAFA secondary surfaces and 1px #E5E5E5 hairlines.",
    "Reserve electric indigo (#4338CA on light, #818CF8 on dark) cleanly for active pricing highlights, focus outlines, and interactive links.",
    "Contain saturated aurora gradients strictly inside rounded 16–24px macOS feature showcase frames so white editorial copy stays whisper-calm.",
    "Pair tight-tracked medium-weight system sans headlines (64px H1 / -1.28px) with compact 16px pill utility controls."
  ],
  rulesZh: [
    "主站与文档保持 94% 以上纯净白底（#FFFFFF），辅以柔和 #FAFAFA 浅灰面与 1px #E5E5E5 细线分割。",
    "靛紫主色（浅底 #4338CA / 暗底 #818CF8）克制用于推荐定价描边、链接与焦点状态。",
    "高饱和极光渐变严格收束在 16–24px 圆角桌面应用展示框内，让四周大段白底文字保持沉静通透。",
    "紧凑负字距中等字重无衬线标题（64px / -1.28px）搭配轻巧 16px 圆角胶囊按钮。"
  ],
  antiAiRulesEn: [
    "NEVER bleed vivid multi-color aurora gradients across the entire white background or text paragraphs.",
    "NEVER place white text over pale #818CF8 dark-mode indigo buttons — pair #818CF8 strictly with #0D0A2E ink.",
    "NEVER clutter the minimal 3-column pricing table with thick borders or bouncing drop shadows.",
    "NEVER replace the crisp macOS desktop product preview with vague abstract wireframe blobs."
  ],
  antiAiRulesZh: [
    "严禁把鲜艳极光渐变漫溢到整页纯白背景或正文区域。",
    "严禁在暗色模式浅靛紫 #818CF8 按钮上配白字，须搭配 #0D0A2E 深墨保证对比。",
    "严禁给清爽三档定价表堆叠厚重边框或浮夸阴影。",
    "严禁把真实的桌面应用预览窗口替换成空洞抽象色块。"
  ],
  scraped: lmstudioScrapedData
};
