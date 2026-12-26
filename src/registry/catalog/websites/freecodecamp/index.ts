import type { CatalogBrandSpec } from "@/core/design-md";
import { freecodecampScrapedData } from "./scraped";

export const freecodecampSpec: CatalogBrandSpec = {
  id: "freecodecamp",
  slug: "freecodecamp.org",
  siteUrl: "https://www.freecodecamp.org",
  name: "freeCodeCamp",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/freecodecamp/cover.webp",
  logoUrl: "/catalog/freecodecamp/logo.png",
  platformLabel: "Web · Coding Curriculum",
  category: "Education",
  tags: ["education", "coding", "open-source", "utilitarian", "amber"],
  shortTagsZh: ["桌面网站", "教育科研", "学院实用风", "深蓝暖金按钮"],
  shortTagsEn: ["Website", "Education", "Utilitarian", "Navy & Amber"],
  goodForZh: ["编程教育站", "课程目录页", "认证体系站", "开源学习网"],
  goodForEn: ["Coding Schools", "Curricula", "Cert Portals", "OSS Learning"],
  notForZh: ["奢侈品画册", "暗黑游戏站", "视觉实验站"],
  notForEn: ["Luxury Print", "Dark Gaming", "Avant-Garde"],
  summaryZh:
    "全球最大免费编程教育社区 freeCodeCamp 的硬朗实用主义官网：浅灰纸底（#F5F6F7）搭配深海军蓝（#0A0A23 / #1B1B32）0px 锐利线框，仅以高对比度琥珀金（#FEAC32）主按钮点亮免费学习路径。",
  summaryEn:
    "Free coding nonprofit freeCodeCamp keeps interfaces refreshingly honest: crisp #F5F6F7 neutral bands, deep #0A0A23 / #1B1B32 0px bordered curriculum cards, and bold #FEAC32 amber buttons with dark ink for maximum readability.",
  openFontAlt: "Public Sans + JetBrains Mono",
  fonts: {
    display: "Lato",
    body: "Lato",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["0px", "0px", "0px", "0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "navy-amber-coding-nonprofit",
  ctaLabel: "Get started (it's free)",
  light: {
    canvas: "#F5F6F7",
    surface: "#FFFFFF",
    elevated: "#DFDFE2",
    border: "#1B1B32",
    ink: "#1B1B32",
    muted: "#3B3B4F",
    accent: "#FEAC32",
    accentFg: "#0A0A23"
  },
  dark: {
    canvas: "#0A0A23",
    surface: "#1B1B32",
    elevated: "#2A2A40",
    border: "#D0D0D5",
    ink: "#FFFFFF",
    muted: "#D0D0D5",
    accent: "#FEAC32",
    accentFg: "#0A0A23"
  },
  rules: [
    "Preserve a strictly utilitarian 0px border-radius grammar using crisp 1px–3px #1B1B32 navy frames across curriculum cards and action buttons.",
    "Pair warm amber-gold (#FEAC32) CTAs strictly with deep #0A0A23 dark navy text so contrast exceeds 10:1 in both light and dark modes.",
    "Alternate #F5F6F7 light bands with #3B3B4F / #0A0A23 slate-navy feature and header/footer blocks for clear scanning.",
    "Organize dense certifications and courses as clean full-width stacked bar buttons with aligned icons and clear hierarchy."
  ],
  rulesZh: [
    "全站严格贯彻 0px 直角实用主义语法，课程条目与按钮均以清晰的 #1B1B32 深蓝描边构建秩序。",
    "琥珀金（#FEAC32）主按钮严格搭配深海军蓝（#0A0A23）文字，确保深浅双模对比度均超过 10:1。",
    "浅灰底（#F5F6F7）与深灰蓝（#3B3B4F / #0A0A23）区块交替呈现，长课程目录依然清晰易读。",
    "密集的编程认证路径采用通栏堆叠按钮排版，左侧图标与标题一目了然。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on #FEAC32 amber buttons; always pair amber fills with crisp #0A0A23 ink.",
    "NEVER round curriculum frames into fluffy SaaS pill cards or add blurred neon drop shadows.",
    "NEVER insert flashing countdown discounts into a free nonprofit learning portal.",
    "NEVER replace clean structured course lists with chaotic bento collage gimmicks."
  ],
  antiAiRulesZh: [
    "严禁在琥珀金（#FEAC32）按钮上直接放白字，必须搭配高对比度 #0A0A23 深色字。",
    "严禁把硬朗直角课程卡片改成圆润泡沫风或厚重荧光投影。",
    "严禁在免费公益教育网站塞入倒计时促销焦虑条。",
    "严禁用花哨杂乱的便当拼图破坏清晰直观的课程清单层级。"
  ],
  scraped: freecodecampScrapedData
};
