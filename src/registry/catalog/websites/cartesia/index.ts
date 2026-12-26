import type { CatalogBrandSpec } from "@/core/design-md";
import { cartesiaScrapedData } from "./scraped";

export const cartesiaSpec: CatalogBrandSpec = {
  id: "cartesia",
  slug: "cartesia.ai",
  siteUrl: "https://cartesia.ai",
  name: "Cartesia",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cartesia/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 90 83" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M89.1256 28.6346V51.252H77.9183L76.4474 49.2161L72.9215 44.3358L70.5208 41.0131L66.4165 35.3331L67.6578 41.0131L69.4514 49.2161L69.8956 51.252L71.245 57.4192L72.9215 65.092L73.0376 65.6225L74.8301 73.8241L76.6237 82.0274H51.3153L49.5216 73.8241L48.6137 69.6692L47.7291 65.6225L45.9355 57.4192L44.5874 51.252L43.2394 57.4192L41.4457 65.6225L40.5122 69.8934L39.6532 73.8241L37.8595 82.0274H12.5021L14.2958 73.8241L16.0393 65.8445V65.8435L16.2042 65.7215L16.339 65.6225L24.3069 59.7214L27.4162 57.4192L32.4095 53.7207L35.7439 51.252H0V28.6346H24.1731L24.3069 28.0255L25.0544 24.6081L26.8469 16.405L28.6406 8.2019L30.4331 0H58.6925L60.485 8.2019L60.8605 9.9186L56.7162 12.9875L52.1007 16.405L48.6137 18.9878L41.0246 24.6081L40.5122 24.987L35.5868 28.6346H89.1256Z"/></svg>',
  platformLabel: "Web · Realtime Voice AI",
  category: "AI & LLM",
  tags: ["ai", "light", "serif", "emerald", "voice"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "暖纸翠绿标"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Linen & Verdant"],
  goodForZh: ["语音AI站", "研究型官网", "模型定价页", "编辑风科技"],
  goodForEn: ["Voice AI Sites", "Research Labs", "API Pricing", "Editorial Tech"],
  notForZh: ["暗黑赛博风", "促销电商站", "游戏门户网"],
  notForEn: ["Cyberpunk Dark Sites", "Flash-Sale Retail", "Gaming Portals"],
  summaryZh:
    "以温润纸白（#FEFEFE / #F9F9F8）与暖石色（#F3F2EF）为基底，配合 1px #E4E3DB 亚麻细边、40px PP Kyoto 人文衬线大标题与沉稳翠绿（#309D4B）交互声波圆阵，树立宁静高级的实时语音 AI 美学。",
  summaryEn:
    "Calm warm-paper canvas (#FEFEFE/#F9F9F8/#F3F2EF) ruled by 1px #E4E3DB linen hairlines, 40px PP Kyoto editorial serif headings, and verdant emerald (#309D4B) interactive voice orb samples.",
  openFontAlt: "Newsreader + DM Sans + JetBrains Mono",
  fonts: {
    display: "PP Kyoto",
    body: "ABC Diatype",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: true
  },
  radiusScale: ["8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "warm-editorial-voice-ai",
  ctaLabel: "Try Cartesia",
  light: {
    canvas: "#FEFEFE",
    surface: "#F9F9F8",
    elevated: "#F3F2EF",
    border: "#E4E3DB",
    ink: "#1E1C1A",
    muted: "#525150",
    accent: "#28863F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141614",
    surface: "#1C1F1C",
    elevated: "#252925",
    border: "#343A34",
    ink: "#F9F9F8",
    muted: "#A7A6A2",
    accent: "#4EC46A",
    accentFg: "#0A170D"
  },
  rules: [
    "Build the page from warm off-white neutrals (#FEFEFE / #F9F9F8 / #F3F2EF) with 1px #E4E3DB linen dividers — never cold clinical blue-gray.",
    "Pair warm 500-weight editorial serif display copy (Newsreader fallback, 40px H1) with neutral humanist sans-serif prose (DM Sans).",
    "Restrict verdant emerald (#28863F / #309D4B) strictly to interactive audio orbs, primary CTAs, and whisper-soft #F1FAF2 mint highlights.",
    "Keep pricing tables and language grids calm, flat, and shadow-free with crisp horizontal hairline borders."
  ],
  rulesZh: [
    "全站采用暖纸白与亚麻石色系（#FEFEFE / #F9F9F8 / #F3F2EF）配 1px #E4E3DB 暖灰细线，彻底告别冰冷蓝灰。",
    "大标题使用温润的 500 字重编辑衬线体（开源平替 Newsreader，40px），正文搭配柔和人文无衬线体（DM Sans）。",
    "翠绿色（#28863F / #309D4B）克制地仅用于声波试听球、主行动按钮与极淡薄荷底（#F1FAF2）。",
    "定价对比表与语言矩阵保持平面无阴影秩序，仅靠细横线与留白呼吸感区分层级。"
  ],
  antiAiRulesEn: [
    "NEVER turn Cartesia's serene warm-paper voice studio into a dark neon-purple waveform visualizer.",
    "NEVER swap the refined Newsreader/PP Kyoto serif headlines for harsh all-caps tech display fonts.",
    "NEVER apply heavy glowing drop-shadows to pricing cards or interactive orb buttons.",
    "NEVER flood light surfaces with pure #00FF00 neon green; keep emerald grounded near #28863F–#309D4B."
  ],
  antiAiRulesZh: [
    "严禁把 Cartesia 宁静的暖纸语音实验室改成俗套的深黑紫霓虹音频频谱页。",
    "严禁把精致的 PP Kyoto / Newsreader 编辑衬线大标题换成生硬冷峻的全大写机械字体。",
    "严禁给定价卡片或试听圆球添加夸张发光外阴影。",
    "严禁在浅底上滥用刺眼纯荧光绿，翠绿主色须稳压在 #28863F–#309D4B 区间。"
  ],
  scraped: cartesiaScrapedData
};
