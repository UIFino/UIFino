import type { CatalogBrandSpec } from "@/core/design-md";
import { babbelScrapedData } from "./scraped";

export const babbelSpec: CatalogBrandSpec = {
  id: "babbel",
  slug: "babbel.com",
  siteUrl: "https://www.babbel.com",
  name: "Babbel",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/babbel/cover.webp",
  logoUrl: "/catalog/babbel/logo.png",
  platformLabel: "Web · Language Learning Platform",
  category: "Education",
  tags: ["education", "languages", "editorial", "warm-paper", "orange", "yellow"],
  shortTagsZh: ["外语学习网", "暖米燕麦底", "烈焰橘胶囊", "人文衬线标"],
  shortTagsEn: ["Language App", "Warm Oat", "Flame Pill", "Serif Titles"],
  goodForZh: ["语言学习站", "教育消费页", "国际课程网", "文化阅读页"],
  goodForEn: ["Language Apps", "EdTech Brands", "Course Hubs", "Culture Sites"],
  notForZh: ["暗黑运维台", "高频交易页", "极客终端站"],
  notForEn: ["Ops Consoles", "Trading Desks", "Dark Terminals"],
  summaryZh:
    "国际老牌语言学习品牌典范：温润暖米燕麦（#F6F4EF）画布承载优雅人文衬线大标（Newsreader 平替 Feature Text），点睛高明度阳光黄（#FFD966）口碑带与烈焰橘（#FE4D01 / #C93B00 AA 深化）全胶囊按钮，散发地道欧洲书店温度。",
  summaryEn:
    "Editorial language-learning benchmark pairing warm oat (#F6F4EF) paper and humanist Newsreader-style serif headings with vibrant sunshine-yellow (#FFD966) story bands and accessible flame-orange (#C93B00 light / #FF7A42 dark) pill CTAs.",
  openFontAlt: "Newsreader + DM Sans + JetBrains Mono",
  fonts: {
    display: "Feature Text LC",
    body: "Graphik Babbel LCG",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: true
  },
  radiusScale: ["8px", "16px", "999px"],
  defaultRadius: "999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-oat-flame-serif-language-brand",
  ctaLabel: "Sign up",
  light: {
    canvas: "#F6F4EF",
    surface: "#FFFFFF",
    elevated: "#FFD966",
    border: "#D7D4CF",
    ink: "#151515",
    muted: "#4E4C46",
    accent: "#C93B00",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#151412",
    surface: "#1F1D1A",
    elevated: "#2B2823",
    border: "#423E37",
    ink: "#F6F4EF",
    muted: "#B5B0A6",
    accent: "#FF7A42",
    accentFg: "#151412"
  },
  rules: [
    "Anchor the light palette in warm oat-linen (#F6F4EF) instead of harsh #FFFFFF so sunshine-yellow (#FFD966) and flame-orange bands feel cozy and bookish.",
    "Darken live #FE4D01 orange to #C93B00 for light-mode solid CTA buttons carrying #FFFFFF text (5.1:1 AA); use warm #FF7A42 with #151412 ink in dark mode.",
    "Pair warm editorial serif headings (Newsreader fallback for Feature Text) with friendly DM Sans prose and clean full-pill (999px) language chips.",
    "Alternate left/right feature rows inside a focused 1136px reading column with crisp flat edges and zero muddy shadows."
  ],
  rulesZh: [
    "浅色画布选用温暖燕麦米白（#F6F4EF），让阳光黄（#FFD966）与烈焰橘横幅散发柔和欧式书店气息。",
    "浅色模式主按钮将 #FE4D01 适度深化至 #C93B00 以确保白字达到 5.1:1 AA；暗色模式用 #FF7A42 配深炭黑 #151412。",
    "温润人文衬线标题（Newsreader 平替 Feature Text）搭配清爽 DM Sans 正文与全胶囊（999px）语种选择标签。",
    "在 1136px 舒适版心内交替排布图文教学行，坚持扁平零阴影原则。"
  ],
  antiAiRulesEn: [
    "NEVER pair raw neon #FE4D01 orange buttons with thin white micro-text without checking AA contrast.",
    "NEVER swap warm oat (#F6F4EF) and serif warmth for cold blue SaaS dashboards.",
    "NEVER place white text over #FFD966 sunshine-yellow sections; always use #151515 ink.",
    "NEVER replace candid editorial photography with childish glossy mascot overload."
  ],
  antiAiRulesZh: [
    "严禁在未核验 AA 对比度的情况下用亮橙 #FE4D01 搭配细小白色按钮文字。",
    "严禁把温润燕麦纸底与人文衬线替换成冷冽科技蓝 SaaS 模板。",
    "严禁在 #FFD966 阳光黄板块上放白字，必须配深炭黑 #151515。",
    "严禁用过度幼稚的 3D 卡通堆砌取代真实暖调生活摄影。"
  ],
  scraped: babbelScrapedData
};
