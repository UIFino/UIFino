import type { CatalogBrandSpec } from "@/core/design-md";
import { endelScrapedData } from "./scraped";

export const endelSpec: CatalogBrandSpec = {
  id: "endel",
  slug: "endel.io",
  siteUrl: "https://endel.io",
  name: "Endel",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/endel/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="19" stroke="currentColor" stroke-width="2.2"/><path d="M10 24c4.5-7 9.5-7 14 0s9.5 7 14 0" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M13 30c3.8-4.5 7.5-4.5 11 0s7.2 4.5 11 0" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.65" stroke-linecap="round"/><circle cx="24" cy="15" r="2.2" fill="currentColor"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["dark", "health", "neuroscience", "soundscapes", "generative-waves", "circadian-minimalism"],
  shortTagsZh: ["桌面网站", "医疗健康", "纯黑声景风", "几何波纹派"],
  shortTagsEn: ["Website", "Health", "Nocturnal Audio", "Generative Waves"],
  goodForZh: ["助眠冥想端", "神经科学站", "穿戴健康台", "专注音频库"],
  goodForEn: ["Sleep & Focus Apps", "Neuroscience Labs", "Circadian Wearables", "Generative Audio"],
  notForZh: ["生鲜促销网", "多栏门户站", "财务报税台"],
  notForEn: ["Grocery Marketplaces", "Dense News Portals", "Tax Filing Suites"],
  summaryZh:
    "在沉静深邃的 #000000 昼夜节律纯黑画布上，以 1px 纯白动态声波几何线条、#191919 炭黑磨砂卡片、柔和白光呼吸按钮（0 0 15px #FFFFFF）与克制的 Apercu 无衬线排版，将神经科学实证数据转化为可感知的声学疗愈空间。",
  summaryEn:
    "Nocturnal #000000 neuro-acoustic sanctuary combining 1px generative white waveform geometry, #191919 matte charcoal surfaces, soft `0 0 15px #FFFFFF` luminous CTAs, and clinical EEG focus telemetry.",
  openFontAlt: "DM Sans + Inter + Space Mono",
  fonts: {
    display: "Apercu Pro",
    body: "Apercu Pro",
    mono: "Apercu Mono",
    tracking: "0.006em",
    serif: false
  },
  radiusScale: ["8px", "12px", "20px", "100px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 40, 72, 120],
  archetype: "nocturnal-neuro-acoustic-sanctuary",
  ctaLabel: "Try Today",
  light: {
    canvas: "#F7F7F5",
    surface: "#FFFFFF",
    elevated: "#EDEDEA",
    border: "#D9D9D4",
    ink: "#111111",
    muted: "#595956",
    accent: "#111111",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#191919",
    elevated: "#262626",
    border: "#333333",
    ink: "#FFFFFF",
    muted: "#BFBFBF",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Anchor every viewport in #000000 pitch black to eliminate blue-light eye strain during night/focus sessions, elevating cards strictly through #191919 and #262626 neutral charcoal steps.",
    "Set headlines in calm, open-aperture `Apercu Pro` (`DM Sans` fallback, weight 400, 44px–60px, 1.20–1.27 line-height) paired with #BFBFBF secondary prose.",
    "Use fine 1px–2px concentric circles, circadian sine waves, and botanical line-art glyphs in crisp #FFFFFF rather than stock meditation photography.",
    "Distinguish primary `Try Today` actions with `12px` radius #262626 dark buttons carrying either a `2px solid #FFFFFF` ring or a soft `0 0 15px rgba(255,255,255,0.85)` ambient halo."
  ],
  rulesZh: [
    "全站坚持 #000000 零蓝光深夜黑画布以降低夜间与深度专注时的视觉刺激，容器层级仅靠 #191919 与 #262626 两阶纯净炭灰区分。",
    "标题采用400常规字重的温和人文无衬线体（开源平替 DM Sans，44px～60px，舒展 1.22 行高），正文次级说明稳定在 #BFBFBF 柔银灰。",
    "以 1px～2px 纯白同心声波、昼夜节律正弦曲线与极简几何符号构建视觉语言，拒绝俗套打坐摆拍照片。",
    "主行动钮采用 12px 圆角 #262626 炭黑底板，搭配 2px 纯白描边或 15px 柔和白光呼吸外发光。"
  ],
  antiAiRulesEn: [
    "NEVER use pastel lavender/teal wellness gradients, lotus flower clipart, or smiling stock-photo models; Endel's authority comes from Berlin minimal techno aesthetics and clinical neuroscience.",
    "NEVER introduce saturated rainbow chart colors for focus/sleep metrics; render 7x focus increase and EEG comparisons in stark monochrome white-on-charcoal bars.",
    "NEVER use heavy 800-weight shouting headlines; keep display weight at a composed 400 regular.",
    "NEVER flood dark surfaces with colored drop shadows; only pure white ambient glow (`#FFFFFF`) is permitted on primary triggers."
  ],
  antiAiRulesZh: [
    "严禁使用心理健康模板常见的粉紫薄荷渐变、莲花剪贴画或摆拍冥想模特图，必须贯彻柏林极简声学实验室冷峻质感。",
    "严禁在脑电专注度与睡眠提升图表中引入彩虹多色柱状图，所有实验对比统一使用黑白灰高对比几何条。",
    "严禁使用 800 超粗黑体大声喧哗，大标题保持 400 常规字重的克制呼吸感。",
    "严禁在暗黑卡片上叠加彩色霓虹阴影，仅主触发器允许使用纯净白光微晕。"
  ],
  scraped: endelScrapedData
};
