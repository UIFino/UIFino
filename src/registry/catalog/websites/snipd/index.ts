import type { CatalogBrandSpec } from "@/core/design-md";
import { snipdScrapedData } from "./scraped";

export const snipdSpec: CatalogBrandSpec = {
  id: "snipd",
  slug: "snipd.com",
  siteUrl: "https://www.snipd.com",
  name: "Snipd",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/snipd/cover.webp",
  logoUrl: "/catalog/snipd/logo.png",
  platformLabel: "Web · AI Podcast Note-Taking",
  category: "Media",
  tags: ["media", "podcasts", "dark", "mint", "ai-notes", "audio"],
  shortTagsZh: ["AI播客笔记", "暗夜薄荷青", "音频摘录", "深色口碑墙"],
  shortTagsEn: ["AI Podcasts", "Mint Dark", "Audio Notes", "Slate Grid"],
  goodForZh: ["音频笔记站", "AI转写工具", "播客播放器", "学习社区网"],
  goodForEn: ["Audio Notes", "Transcript AI", "Podcast Apps", "Study Hubs"],
  notForZh: ["传统纸刊网", "极简白诊所", "奢品电商页"],
  notForEn: ["Print Papers", "White Clinics", "Luxury Shops"],
  summaryZh:
    "AI 知识型播客播放器典范：以沉稳暗夜蓝黑（#101018）和石板灰（#1E2630）卡片构筑夜间收听氛围，点睛薄荷青绿（#A1F7C2）提亮核心摘录与 CTA 对比度，让高密度播客封面墙与长篇 AI 转写演示保持极高清晰度。",
  summaryEn:
    "AI-powered podcast player for learners built on deep midnight (#101018) and slate (#1E2630) surfaces lit by crisp mint-green (#A1F7C2) highlights, letting vivid podcast cover art and transcript demos shine with high readability.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "10px", "12px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "midnight-mint-ai-podcast-player",
  ctaLabel: "Download Free",
  light: {
    canvas: "#F5F7FA",
    surface: "#FFFFFF",
    elevated: "#EBF0F5",
    border: "#CFD8E3",
    ink: "#101018",
    muted: "#525A6B",
    accent: "#0D6E48",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101018",
    surface: "#181F29",
    elevated: "#222B38",
    border: "#374151",
    ink: "#F8F9FF",
    muted: "#B6B3C0",
    accent: "#A1F7C2",
    accentFg: "#101018"
  },
  rules: [
    "Anchor dark mode on midnight blue-black (#101018) paired with slate (#181F29 / #1E2630) tiles for calm late-night audio readability.",
    "Pair bright mint (#A1F7C2) accents exclusively with deep #101018 ink so primary CTAs and transcript highlights clear AAA contrast.",
    "Use 1px #374151 hairline borders and restrained 10–12px corners to keep dense testimonial and AI feature grids orderly.",
    "Keep UI prose in crisp Inter (#B6B3C0 muted copy) while letting real square podcast sleeves provide full-spectrum color."
  ],
  rulesZh: [
    "暗底选用深邃夜蓝黑（#101018）搭配石板灰（#181F29 / #1E2630）卡片，营造舒适的夜间收听阅读质感。",
    "薄荷荧光绿（#A1F7C2）强调色必须配深黑墨色 #101018，确保主按钮与摘录高亮达到 AAA 对比度。",
    "统一使用 1px #374151 细边线与克制 10–12px 圆角，使高密度 AI 特性与口碑卡片秩序井然。",
    "正文采用清晰 Inter 柔雾淡紫灰（#B6B3C0），将饱和色彩留给真实播客封面矩阵。"
  ],
  antiAiRulesEn: [
    "NEVER place white text over #A1F7C2 mint buttons; pair mint fills strictly with #101018 ink.",
    "NEVER replace calm slate surfaces with heavy rainbow neon glow gradients.",
    "NEVER hide square podcast cover art behind noisy glass overlays.",
    "NEVER use oversized 32px pill shapes for dense feature matrix tiles."
  ],
  antiAiRulesZh: [
    "严禁在 #A1F7C2 薄荷亮绿按钮上放置白字，必须配深墨 #101018。",
    "严禁用浮夸彩虹霓虹光晕取代克制的石板暗灰界面层级。",
    "严禁用杂乱毛玻璃遮挡真实的播客方正封面。",
    "严禁把密集的 AI 特性卡片做成 32px 以上肥厚气泡圆角。"
  ],
  scraped: snipdScrapedData
};
