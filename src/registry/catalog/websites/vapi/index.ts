import type { CatalogBrandSpec } from "@/core/design-md";
import { vapiScrapedData } from "./scraped";

export const vapiSpec: CatalogBrandSpec = {
  id: "vapi",
  slug: "vapi.ai",
  siteUrl: "https://vapi.ai",
  name: "Vapi",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/vapi/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 101 33" xmlns="http://www.w3.org/2000/svg" fill="none"><path d="M17.991 13.3c1.999 1.025 4.273.502 5.72-1.215a104 104 0 0 0 2.692-3.358 4.62 4.62 0 0 1 3.65-1.81 4.52 4.52 0 0 1 4.194 2.833l6.5 16.157c.085.212-.156.41-.341.277-1.947-1.392-7.955-5.6-12.52-7.842-1.958-.96-4.165-.499-5.553 1.182-1.221 1.48-2.56 3.298-3.536 4.661a4.76 4.76 0 0 1-3.862 2.006 4.65 4.65 0 0 1-4.313-2.918l-8.54-21.3c-.09-.225.188-.426.368-.263 2.332 2.118 9.653 8.572 15.541 11.59m60.972-3.272a8.55 8.55 0 0 1 6.64-3.126c5.248 0 9.37 4.098 9.37 9.635s-4.088 9.616-9.336 9.616c-2.737 0-5.137-1.16-6.674-3.03V33H75.55V6.902h3.412zM65.98 6.902c4.785 0 7.724 2.895 7.724 7.407v11.827h-3.39V23.22c-1.206 1.73-3.43 2.932-5.765 2.933-4.07 0-6.67-2.181-6.67-5.49 0-3.61 3.052-6.053 8.629-6.053h3.73v-.602c0-2.632-1.62-4.249-4.333-4.249-2.298 0-4.22 1.504-4.37 3.61h-3.468c.189-3.76 3.505-6.467 7.913-6.467M48.696 21.633l5.727-14.731h3.74L50.38 26.136h-3.554L39.003 6.902h3.628zm51.53 4.503h-3.449V6.902h3.449zm-33.605-8.932c-3.466 0-5.35 1.166-5.35 3.384 0 1.692 1.28 2.857 3.541 2.857 3.128 0 5.501-2.519 5.501-5.677v-.564zm18.678-6.915c-3.562 0-6.336 2.582-6.336 6.324 0 3.628 2.774 6.285 6.336 6.285 3.486 0 6.261-2.769 6.261-6.285 0-3.63-2.775-6.324-6.261-6.324m14.927-5.198h-3.449V1.65h3.449z" fill="currentColor"/></svg>',
  platformLabel: "Web · Voice AI",
  category: "AI & LLM",
  tags: ["dark", "mint", "voice", "ai", "developer"],
  shortTagsZh: ["语音代理", "暗夜极光", "薄荷强调", "开发平台"],
  shortTagsEn: ["Voice AI", "Dark Aurora", "Mint Accent", "Dev Platform"],
  goodForZh: ["语音API", "实时通信", "用量定价", "开发平台"],
  goodForEn: ["Voice APIs", "Realtime AI", "Usage Billing", "Dev Platforms"],
  notForZh: ["纸媒博客", "儿童教育", "复古杂志", "奢品画册"],
  notForEn: ["Print Blogs", "Kids EdTech", "Retro Zines", "Luxury Books"],
  summaryZh:
    "以深邃黑绿极光摄影首屏、极紧排白字标题与荧光薄荷绿（#62F6B5）行动条切分纯白文档与暗夜监控台，打造兼具工程严谨与现场通话张力的语音 AI 平台官网。",
  summaryEn:
    "Pairs a deep emerald aurora hero and tight-tracked display type with an electric mint (#62F6B5) ribbon alternating between crisp white proof bands and dark telemetry UI.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Avantt",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.045em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "emerald-aurora-voice-platform",
  ctaLabel: "Contact sales",
  light: {
    canvas: "#FEFEFE",
    surface: "#F4F5F6",
    elevated: "#E9EBEE",
    border: "#E4E4E7",
    ink: "#0E0E13",
    muted: "#55555F",
    accent: "#0D6E48",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0E13",
    surface: "#181920",
    elevated: "#22232C",
    border: "#2A2A32",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#62F6B5",
    accentFg: "#0E0E13"
  },
  rules: [
    "Alternate deep obsidian/emerald aurora bands (#0E0E13) with stark pure-white (#FEFEFE) content chapters for strong vertical cadence.",
    "Pair the electric mint highlight (#62F6B5) strictly with deep obsidian ink (#0E0E13) to exceed WCAG AAA contrast.",
    "Keep display hero tracking aggressively tight (-0.04em to -0.05em) at 600 weight to echo the geometric avant-garde feel.",
    "Use 12px border radius for primary buttons and floating glass call widgets, with flat zero-shadow borders over blurred backdrops."
  ],
  rulesZh: [
    "深邃黑绿极光暗带（#0E0E13）与纯白内容板块（#FEFEFE）交替排布，形成强有力的纵向阅读节奏。",
    "高能荧光薄荷绿（#62F6B5）背景严格搭配深黑墨色文字（#0E0E13），确保按钮与横条可读性超越 AAA 标准。",
    "主标题保持极紧字距（-0.04em 至 -0.05em）与 600 字重，再现锐利的现代几何科技气质。",
    "主要按钮与悬浮语音组件统一采用 12px 圆角与无阴影细描边，层次依靠背景色块与半透明毛玻璃建立。"
  ],
  antiAiRulesEn: [
    "Never put white text on the electric mint (#62F6B5) CTA bar — contrast collapses and breaks readability.",
    "Never replace the crisp black/white section rhythm with generic purple-to-blue gradient SaaS cards.",
    "Never soften button corners with heavy drop shadows; keep interactive chrome flat with subtle hairline borders.",
    "Never stack bloated multi-sentence hero copy above the fold; keep headline punchy and pair it directly with a live call demo."
  ],
  antiAiRulesZh: [
    "严禁在荧光薄荷绿（#62F6B5）按钮或通栏上使用白色文字，低对比度会直接破坏辨识度。",
    "严禁将标志性的纯黑极光与纯白节奏替换成千篇一律的紫蓝渐变圆角卡片。",
    "严禁给按钮与卡片叠加厚重模糊外阴影，应靠锐利描边和色块反差建立层级。",
    "严禁在首屏堆砌冗长说明段落，保持短促标题并直接承接可交互语音体验组件。"
  ],
  scraped: vapiScrapedData
};
