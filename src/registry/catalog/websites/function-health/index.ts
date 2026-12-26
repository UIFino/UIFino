import type { CatalogBrandSpec } from "@/core/design-md";
import { functionHealthScrapedData } from "./scraped";

export const functionHealthSpec: CatalogBrandSpec = {
  id: "function-health",
  slug: "functionhealth.com",
  siteUrl: "https://www.functionhealth.com",
  name: "Function Health",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/function-health/cover.webp",
  logoUrl: "/catalog/function-health/logo.png",
  platformLabel: "Web · Preventive Biomarker & Longevity Health",
  category: "Health",
  tags: ["health", "light", "terracotta", "cream", "editorial-serif", "longevity"],
  shortTagsZh: ["预防体检", "暖奶油底", "陶土暖橙", "斜体衬线"],
  shortTagsEn: ["Longevity Lab", "Warm Cream", "Terracotta", "Italic Serif"],
  goodForZh: ["健康体检站", "医疗会员页", "临床对比表", "生活品牌网"],
  goodForEn: ["Health Tech", "Membership SaaS", "Clinical Tables", "Wellness Brands"],
  notForZh: ["冷峻终端台", "电竞游戏站", "高频金融盘"],
  notForEn: ["Dev Terminals", "Esports Sites", "Trading Desks"],
  summaryZh:
    "温润奶油纸面（#FEF9EF 占 72%）与燕麦容器（#F5EEE1）取代冰冷医院蓝白，以 80px Financier Display 纤细斜体衬线、全圆陶土橙（#B05A36）胶囊及标志性陶土色纵向对比立柱，树立高端长寿医疗美学标杆。",
  summaryEn:
    "Warm cream canvas (#FEF9EF at 72%) and oatmeal surfaces (#F5EEE1) replacing sterile clinical blue, uniting 80px light Financier Display italics, terracotta clay (#B05A36) pill CTAs, and a signature vertical comparison column.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Financier Display",
    body: "FT Base",
    mono: "Fragment Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["8px", "16px", "24px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 84],
  archetype: "terracotta-cream-longevity-editorial",
  ctaLabel: "Start testing",
  light: {
    canvas: "#FEF9EF",
    surface: "#F5EEE1",
    elevated: "#FFFFFF",
    border: "#DDD6CA",
    ink: "#2A2B2F",
    muted: "#5C5852",
    accent: "#9E4B28",
    accentFg: "#FEF9EF"
  },
  dark: {
    canvas: "#141311",
    surface: "#1E1C19",
    elevated: "#292622",
    border: "#3D3831",
    ink: "#FEF9EF",
    muted: "#B8B0A3",
    accent: "#DF845E",
    accentFg: "#141311"
  },
  rules: [
    "Replace sterile cold-white hospital blues with warm archival cream (#FEF9EF), oatmeal containers (#F5EEE1), and warm hairline borders (#DDD6CA).",
    "Accent key phrases inside light Financier Display headlines with terracotta italics ('Testing is easy', 'Not your average checkup') for human warmth.",
    "Use a solid terracotta clay (#B05A36 / #9E4B28) vertical highlight column to make 160+ vs. 26 clinical comparisons scannable in one glance.",
    "Pair warm golden-hour lifestyle photography with Fragment Mono metadata eyebrows (STEP 01, HSA/FSA) to balance emotional warmth and medical rigor."
  ],
  rulesZh: [
    "用温润奶油画布（#FEF9EF）、燕麦容器（#F5EEE1）与暖沙细线（#DDD6CA）彻底取代冰冷医院蓝白。",
    "在纤细 Financier Display 衬线主标中以陶土橙斜体点亮关键词（如 easy、next、top doctors），兼顾人文温度与阅读重心。",
    "采用实心陶土橙（#B05A36）纵向圆角立柱强化 160+ 项与常规 26 项体检对比，一秒建立价值锚点。",
    "将胶片感暖金实景人像与 Fragment Mono 等宽临床眉标混搭，在情感亲和与医学严谨之间取得平衡。"
  ],
  antiAiRulesEn: [
    "NEVER revert to sterile #FFFFFF white cards with medical teal/cyan stethoscope icons.",
    "NEVER replace the light 300-weight italic editorial serif with heavy bold generic sans headlines.",
    "NEVER use flashy discount banners or pulsing red badges on the $365 annual membership card.",
    "NEVER crowd clinical lab tables with neon status pills; rely on warm hairlines and terracotta checkmarks."
  ],
  antiAiRulesZh: [
    "严禁退回冰冷纯白底配医院青蓝听诊器图标的陈旧医疗模板。",
    "严禁把 300 纤细斜体人文衬线替换成笨重粗黑通用无衬线标题。",
    "严禁在 $365 透明年费卡上添加闪烁红标折扣条或倒计时促销角标。",
    "严禁在生物标志物对照表中堆叠高饱和霓虹状态标签，保持暖灰细线与陶土橙勾选秩序。"
  ],
  scraped: functionHealthScrapedData
};
