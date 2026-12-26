import type { CatalogBrandSpec } from "@/core/design-md";
import { creativeBoomScrapedData } from "./scraped";

export const creativeBoomSpec: CatalogBrandSpec = {
  id: "creative-boom",
  slug: "creativeboom.com",
  siteUrl: "https://www.creativeboom.com",
  name: "Creative Boom",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/creative-boom/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 214 20" fill="currentColor"><path d="M144.7 9.1c1.3-.6 2.5-2 2.5-3.8 0-3.2-2.4-5-6-5H134v19.6h7.6c4.1 0 6.6-2.2 6.6-5.7-.1-2.8-1.6-4.4-3.5-5.1zm-7.9-6.4h4.2c2.2 0 3.4.9 3.4 2.7 0 1.8-1.2 2.7-3.4 2.7h-4.2V2.7zm4.3 14.5h-4.3v-6.5h4.3c2.7 0 4.1 1.1 4.1 3.3s-1.3 3.2-4.1 3.2zM181.6 0c-5.6 0-9.7 4.2-9.7 10s4.1 10 9.7 10 9.7-4.2 9.7-10-4.1-10-9.7-10zm0 17.4c-3.9 0-6.8-3.2-6.8-7.4s2.9-7.4 6.8-7.4 6.7 3.2 6.7 7.4-2.8 7.4-6.7 7.4zM34.9 6.1c0-3.5-2.4-5.9-6.3-5.9h-7.7v19.6h2.9v-7.7h4.9c1.7 0 2.8 1.2 3 3l.4 4.7h2.8l-.4-5c-.1-1.9-1-3.4-2.5-4.3 1.7-.9 2.9-2.3 2.9-4.4zm-6.4 3.4h-4.7V2.7h4.7C31 2.7 32 4.3 32 6.1c0 1.7-1 3.4-3.5 3.4zm-19-6.9c2.8 0 5.1 1.6 5.5 3.9h3C17.5 2.7 14 0 9.6 0 4.6 0 0 3.3 0 10s4.5 10 9.6 10c4.5 0 8-2.7 8.4-6.5h-2.9c-.3 2.3-2.6 3.9-5.5 3.9C5.7 17.4 3 14.8 3 10s2.7-7.4 6.5-7.4zM61 .2l-7.7 19.6h3l1.9-5h8.3l1.9 5h3L63.7.2H61zm-1.9 12.1 3.2-8.4 3.2 8.4h-6.4zM210.4.2l-6.2 15.6L198 .2h-3.6v19.6h2.8V5.2l5.9 14.6h2.3l5.8-14.6v14.6h2.8V.2h-3.6zM42 11h7.8V8.4H42V2.8h9.6V.2H39.1v19.6H52v-2.6H42V11zM160 0c-5.6 0-9.7 4.2-9.7 10s4.1 10 9.7 10 9.7-4.2 9.7-10-4.2-10-9.7-10zm0 17.4c-3.9 0-6.8-3.2-6.8-7.4s2.9-7.4 6.8-7.4 6.7 3.2 6.7 7.4-2.8 7.4-6.7 7.4zM69.2 2.8h6.1v17h2.9v-17h6.1V.2H69.2v2.6zM114 11h7.8V8.4H114V2.8h9.6V.2h-12.5v19.6h12.8v-2.6H114V11zm-13.8 5.3L94.4.2h-2.9l7.3 19.6h2.9L109 .2h-3l-5.8 16.1zm-13.8 3.5h2.9V.2h-2.9v19.6z"/></svg>',
  platformLabel: "Web · Art & Design Magazine",
  category: "Media",
  tags: ["media", "light", "editorial", "bold", "amber", "design"],
  shortTagsZh: ["桌面网站", "媒体出版", "明快纸媒风", "琥珀黄点缀"],
  shortTagsEn: ["Website", "Media", "Editorial Light", "Amber Punch"],
  goodForZh: ["设计杂志站", "行业资讯网", "招聘栏目页", "灵感聚合站"],
  goodForEn: ["Design Mags", "News Portals", "Job Boards", "Curated Feeds"],
  notForZh: ["暗黑控制台", "财务仪表盘", "游戏登录页"],
  notForEn: ["Dark Consoles", "Finance Apps", "Game Logins"],
  summaryZh:
    "以纯净纸白（#FFFFFF / 66.3%）和奶油暖纸（#FBF7EF / 22.8%）托起高饱和艺术摄影与插画网格，辅以纯黑（#000000）全幅专题分类带与琥珀金（#FFBE3C）徽章胶囊，呈现极具英伦独立杂志气质的视觉张力。",
  summaryEn:
    "Crisp editorial white (#FFFFFF, 66.3%) and warm cream paper (#FBF7EF, 22.8%) frame vibrant design journalism, anchored by a bold #000000 discipline strip and punchy #FFBE3C amber pill badges.",
  openFontAlt: "Space Grotesk + Inter",
  fonts: {
    display: "Roobert",
    body: "ABC Diatype",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "9999px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "independent-design-magazine-grid",
  ctaLabel: "Currently hiring",
  light: {
    canvas: "#FFFFFF",
    surface: "#FBF7EF",
    elevated: "#F3ECE0",
    border: "#000000",
    ink: "#000000",
    muted: "#524D45",
    accent: "#FFBE3C",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#0D0D0C",
    surface: "#161614",
    elevated: "#22211E",
    border: "#383630",
    ink: "#FFFFFF",
    muted: "#B0ABA0",
    accent: "#FFBE3C",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the magazine on pure #FFFFFF paired with warm #FBF7EF editorial cream bands and stark 1px #000000 dividers.",
    "Reserve punchy amber gold (#FFBE3C) paired strictly with #000000 ink for status pills, hiring tags, and section index titles.",
    "Insert a single high-contrast full-bleed #000000 discipline browser strip between light story grids to reset reading rhythm.",
    "Keep photography frames razor-sharp at 0px corners with bold 500-weight 40px geometric headlines (Space Grotesk fallback)."
  ],
  rulesZh: [
    "全站采用纯净纸白（#FFFFFF）与暖奶油底（#FBF7EF）交替铺陈，以锐利 1px 纯黑细线切分版块层级。",
    "高辨识度琥珀金（#FFBE3C）必须搭配纯黑文字（#000000），克制用于状态胶囊与频道分类标识。",
    "在浅底文章流中插入整条 #000000 纯黑学科导航带，果断重置长文浏览视觉节奏。",
    "作品摄影保持 0px 干脆直角裁切，搭配 40px 中字重几何标题（开源平替 Space Grotesk）。"
  ],
  antiAiRulesEn: [
    "NEVER soften Creative Boom's sharp print-inspired 0px photo cards into puffy rounded SaaS tiles.",
    "NEVER put white text on #FFBE3C amber pills — always pair golden yellow with crisp #000000 black ink.",
    "NEVER replace the stark black-and-cream editorial contrast with washed-out pastel gray gradients.",
    "NEVER add drop-shadows to article cards or partner logos; rely on clean whitespace and hairline rules."
  ],
  antiAiRulesZh: [
    "严禁把杂志风 0px 锐角摄影卡片改成圆滚滚的 SaaS 气泡卡片。",
    "严禁在 #FFBE3C 琥珀黄胶囊上使用白字，必须配纯黑 #000000 保证锐利对比度。",
    "严禁把干脆的黑黄奶油纸媒对比替换成含混不清的灰紫渐变背景。",
    "严禁给文章卡片或合作伙伴徽标添加多余阴影。"
  ],
  scraped: creativeBoomScrapedData
};
