import type { CatalogBrandSpec } from "@/core/design-md";
import { futureFitScrapedData } from "./scraped";

export const futureFitSpec: CatalogBrandSpec = {
  id: "future-fit",
  slug: "future.co",
  siteUrl: "https://www.future.co",
  name: "Future",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/future-fit/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 18 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.25 0V3.88412C2.60188 6.80118 3.2238 10.0756 3.2238 10.0756C3.12537 12.435 14.0011 9.97235 14.0011 9.97235V13.1171C3.48075 17.0956 2.87713 24 2.87713 24H0.478308C1.23088 17.8518 6.15568 14.3321 6.15568 14.3321C0.245744 14.4776 -0.00685558 10.7338 0.00446782 10.0791C0.00446782 10.0791 -0.747231 3.29382 17.25 0Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["dark", "health", "coaching", "warm-stone", "editorial-serif", "minimal"],
  shortTagsZh: ["桌面网站", "医疗健康", "私人教练", "暖石衬线"],
  shortTagsEn: ["Website", "Health Coach", "Warm Stone", "Editorial Serif"],
  goodForZh: ["私人健康网", "长寿管理站", "订阅对比页", "高端医疗端"],
  goodForEn: ["Health Coaching", "Longevity Care", "Membership Pricing", "Premium Wellness"],
  notForZh: ["促销电商页", "高频交易盘", "赛博游戏站"],
  notForEn: ["Flash-Sale Retail", "Trading Desks", "Neon Gaming UI"],
  summaryZh:
    "以温润暖石灰（#E7E6E3）与纯净白（#FFFFFF）克制交替，承托 50px Season Mix 优雅人文衬线标题、#0B0F14 曜石黑全圆角主钮与自然光人物肖像，呈现杂志级私人健康管理体验。",
  summaryEn:
    "Quiet alternation of warm stone (#E7E6E3) and crisp white (#FFFFFF) anchored by a warm portrait hero, 50px Season Mix editorial serif titles, and understated #0B0F14 obsidian pill CTAs.",
  openFontAlt: "Newsreader + Inter",
  fonts: {
    display: "seasonMix",
    body: "seasonSans",
    mono: "Inter",
    tracking: "-0.025em",
    serif: true
  },
  radiusScale: ["8px", "16px", "20px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "quiet-warm-stone-editorial-health-coaching",
  ctaLabel: "Get Your Health Check",
  light: {
    canvas: "#FFFFFF",
    surface: "#E7E6E3",
    elevated: "#D8D8D5",
    border: "#CFCDC7",
    ink: "#0B0F14",
    muted: "#5A616B",
    accent: "#0B0F14",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C1014",
    surface: "#111318",
    elevated: "#1C2127",
    border: "#2E3540",
    ink: "#FFFFFF",
    muted: "#A6AEB8",
    accent: "#E7E6E3",
    accentFg: "#0B0F14"
  },
  rules: [
    "Build calm clinical authority with 92%+ neutral surfaces (#FFFFFF, #E7E6E3 warm stone, and #111318 obsidian footer), avoiding loud neon fitness greens or pinks.",
    "Set hero (50px) and section headings (44px) in refined 400-weight editorial serif (Newsreader fallback) with tight -0.02em tracking and calm 1.05–1.10 leading.",
    "Style primary actions strictly as understated #0B0F14 full-pill buttons (49px tall, zero shadow) so typography and human portraits carry emotional focus.",
    "Frame membership tiers and cost comparison tables using whisper-quiet 1px #CFCDC7 hairlines rather than drop shadows or highlighted glow borders."
  ],
  rulesZh: [
    "全站保持 92% 以上暖石与纯白中性底色（#FFFFFF、#E7E6E3 与 #111318 页脚），克制弃用高饱和荧光健身绿或廉价亮粉。",
    "首屏（50px）与模块标题（44px）采用 400 常规字重人文衬线（开源平替 Newsreader），字距紧收至 -0.02em，散发高级杂志呼吸感。",
    "主按钮统一收敛为 #0B0F14 曜石黑无阴影全圆角胶囊（高度 49px），将视觉焦点留给真人肖像与健康故事。",
    "会员方案与支出拆解表仅用 1px #CFCDC7 浅石细框划分层次，拒绝厚重投影或发光主推描边。"
  ],
  antiAiRulesEn: [
    "NEVER inject screaming neon lime or cyan fitness gradients into Future's quiet editorial wellness palette.",
    "NEVER wrap pricing cards in glowing drop shadows or bright 'MOST POPULAR' ribbon banners.",
    "NEVER replace intimate warm-lit human portraits with synthetic 3D muscle renders or generic stock icons.",
    "NEVER swap the delicate 400-weight serif display titles for chunky heavy-bold athletic sans-serif fonts."
  ],
  antiAiRulesZh: [
    "严禁在安静克制的暖石医疗画面中掺入刺眼荧光绿或赛博青渐变。",
    "严禁给会员套餐卡片添加发散阴影或俗套的高亮推荐角标横幅。",
    "严禁用合成 3D 肌肉渲染图或廉价健身插画替代真实暖光人物肖像。",
    "严禁把纤细优雅的 400 字重人文衬线大标换成粗笨的运动黑体字。"
  ],
  scraped: futureFitScrapedData
};
