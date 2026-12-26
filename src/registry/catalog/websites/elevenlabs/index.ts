import type { CatalogBrandSpec } from "@/core/design-md";
import { elevenlabsScrapedData } from "./scraped";

export const elevenlabsSpec: CatalogBrandSpec = {
  id: "elevenlabs",
  slug: "elevenlabs.io",
  siteUrl: "https://elevenlabs.io",
  name: "ElevenLabs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/elevenlabs/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"7\" y=\"4\" width=\"3.5\" height=\"16\" fill=\"currentColor\"/><rect x=\"13.5\" y=\"4\" width=\"3.5\" height=\"16\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · AI Voice & Audio Platform",
  category: "AI & LLM",
  tags: [
    "ai",
    "light",
    "audio",
    "minimal",
    "capsule"
  ],
  shortTagsZh: [
    "桌面网站",
    "人工智能",
    "纯白极简",
    "语音声景"
  ],
  shortTagsEn: [
    "Website",
    "AI & LLM",
    "Pure Light",
    "Voice Audio"
  ],
  goodForZh: [
    "语音产品",
    "创意工具",
    "多模态站",
    "极简官网"
  ],
  goodForEn: [
    "Voice AI",
    "Creative Tools",
    "Multimodal Apps",
    "Minimal SaaS"
  ],
  notForZh: [
    "重型表格",
    "金融终端",
    "暗黑游戏"
  ],
  notForEn: [
    "Dense Tables",
    "Trading Desks",
    "Dark Gaming"
  ],
  summaryZh: "近纯白画布（#FDFCFC）与暖浅灰沙色卡片（#F5F3F1）之上，以 300 极细字重 Waldenburg 现代大标题、纯黑胶囊主按钮（#000000）与流动光晕 3D 音频球体交互台打造极具呼吸感的 AI 音频平台美学。",
  summaryEn: "Ultra-airy #FDFCFC canvas and #F5F3F1 warm-sand stage pairing 300-weight Waldenburg display typography, solid #000000 pill CTAs, and luminous 3D audio-orb interactive carousels.",
  openFontAlt: "Plus Jakarta Sans + Inter + Geist Mono",
  fonts: {
    display: "Waldenburg",
    body: "Inter",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "8px",
    "14px",
    "20px",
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
    56,
    96
  ],
  archetype: "multimodal-audio-gallery",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FDFCFC",
    surface: "#F5F3F1",
    elevated: "#EBE8E4",
    border: "#E5E5E5",
    ink: "#000000",
    muted: "#777169",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0B0A",
    surface: "#171615",
    elevated: "#22201E",
    border: "#302D2A",
    ink: "#FDFCFC",
    muted: "#A59F97",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Keep 85%+ of the page in whisper-quiet #FDFCFC and #F5F3F1 neutrals so colorful 3D gradient voice orbs become the sole visual spectacle.",
    "Set primary headlines in delicate 300 light weight with tight -0.02em tracking, contrasting cleanly against regular Inter 400 body copy.",
    "Use full-pill 9999px buttons exclusively: solid #000000 for primary Sign up and crisp 1px #E5E5E5 white pills for secondary actions and audio mode tabs.",
    "Organize enterprise logos in airy grayscale grids with generous vertical breathing room."
  ],
  rulesZh: [
    "保持 85% 以上版面为 #FDFCFC 与 #F5F3F1 静谧浅中性色，让彩色 3D 渐变语音球成为唯一的视觉高潮。",
    "大标题使用 300 轻盈细字重配 -0.02em 微紧字距，与 Inter 400 常规正文形成高级轻重节奏。",
    "全站按钮与能力切换标签统一采用 9999px 全胶囊：纯黑 #000000 承接主注册，白底 1px #E5E5E5 灰框承接次级与音色选项。",
    "客户徽标矩阵使用极淡单色灰度排列，以大面积留白强化画廊级精致感。"
  ],
  antiAiRulesEn: [
    "NEVER apply heavy drop shadows to cards on #FDFCFC; rely on gentle #F5F3F1 tonal shifts and 1px #E5E5E5 hairlines.",
    "NEVER use bright colored text buttons; monochrome #000000 pills preserve gallery elegance next to vivid audio spheres.",
    "NEVER crank display headlines to heavy 700/800 bold.",
    "NEVER clutter the airy audio showcase with dense multi-border SaaS metric widgets."
  ],
  antiAiRulesZh: [
    "严禁在 #FDFCFC 浅白画布上堆砌深灰投影，层级靠 #F5F3F1 柔砂面与 1px #E5E5E5 细线区隔。",
    "严禁把胶囊主按钮改成刺眼彩色，纯黑 #000000 按钮才能托住中央绚丽的 3D 声波球体。",
    "严禁将 300 细字重主标题强行加粗为厚重粗黑体。",
    "严禁在留白声景舞台上塞入高密度双层描边后台统计框。"
  ],
  scraped: elevenlabsScrapedData
};
