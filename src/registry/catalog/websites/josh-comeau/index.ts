import type { CatalogBrandSpec } from "@/core/design-md";
import { joshComeauScrapedData } from "./scraped";

export const joshComeauSpec: CatalogBrandSpec = {
  id: "josh-comeau",
  slug: "joshwcomeau.com",
  siteUrl: "https://www.joshwcomeau.com",
  name: "Josh W. Comeau",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/josh-comeau/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.837 4.19C2.505 5.359 3.231 6.557 3.803 7.774C4.052 8.303 4.358 9.362 4.811 9.75C5.735 10.541 6.297 10.273 6.768 9.061C7.132 8.125 7.203 7.089 7.547 6.127C7.911 5.106 9.239 6.703 9.783 7.065C10.317 7.421 13.574 9.528 12.887 7.604C12.669 6.993 12.611 6.339 12.478 5.707C12.345 5.078 12.11 4.281 12.078 3.651C12.04 2.882 11.719 2.128 11.719 1.315" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · Interactive Frontend Education",
  category: "Education",
  tags: ["education", "light", "frontend", "playful", "sky-blue", "editorial"],
  shortTagsZh: ["前端教程", "晴空云浪", "洋红眉标", "轻盈阅读"],
  shortTagsEn: ["Dev Education", "Sky Waves", "Magenta Labels", "Editorial"],
  goodForZh: ["技术教程站", "个人知识库", "互动课程页", "专栏博客"],
  goodForEn: ["Tech Tutorials", "Creator Blogs", "Interactive Courses", "Dev Guides"],
  notForZh: ["重型后台表", "奢品画册站", "硬核加密盘"],
  notForEn: ["Enterprise ERPs", "Luxury Lookbooks", "Crypto Terminals"],
  summaryZh:
    "柔晴空蓝云浪页头页脚（#A0D4EE）温柔包裹 78%+ 纯白无框阅读画布，以宽字距洋红全大写眉标（#E60067）、浅蓝分类芯片（#B1DFF6）与亲和人文无衬线树立互动式前端教育标杆。",
  summaryEn:
    "Pastel sky-blue cloud waves (#A0D4EE) framing a borderless 78%+ pure-white reading canvas, anchored by wide-tracked magenta uppercase eyebrows (#E60067), soft sky category chips (#B1DFF6), and warm geometric typography.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Wotfard",
    body: "Wotfard",
    mono: "Cartograph CF",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "playful-editorial-education",
  ctaLabel: "Read more",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F7FB",
    elevated: "#B1DFF6",
    border: "#D5E6F2",
    ink: "#0A0C10",
    muted: "#5A6072",
    accent: "#E60067",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E141B",
    surface: "#16202A",
    elevated: "#1F2D3B",
    border: "#2D3E50",
    ink: "#F4F7FA",
    muted: "#9FB2C5",
    accent: "#FF4D97",
    accentFg: "#0E141B"
  },
  rules: [
    "Keep the main tutorial feed borderless on pure #FFFFFF with generous vertical spacing, reserving #A0D4EE pastel sky blue for the organic cloud-wave header and footer.",
    "Use wide-tracked (2px) uppercase vivid magenta #E60067 section eyebrows ('ARTICLES AND TUTORIALS', 'POPULAR CONTENT') as the primary navigational anchor.",
    "Style category taxonomy tags as compact 8px-radius soft sky chips (#B1DFF6 fill, #294E60 deep teal ink) with crisp hover contrast.",
    "Maintain comfortable 1.50 line-height and 60–65ch measure on 16px body prose so long-form technical tutorials feel effortless rather than dense."
  ],
  rulesZh: [
    "主教程列表保持纯白无框宽裕呼吸感，仅在页头与页脚用晴空蓝（#A0D4EE）有机云浪承托品牌情绪。",
    "用 2px 宽字距全大写鲜洋红眉标（#E60067）区分栏目层级（文章教程 / 分类检索 / 热门内容），取代厚重横线或灰块标题栏。",
    "分类标签采用 8px 轻圆角浅天蓝芯片（#B1DFF6 底配 #294E60 深青字），保持明快又克制的阅读视感。",
    "正文严守 16px 字号、1.50 行高与 60～65 字符舒适栏宽，让深度技术讲解轻松耐读。"
  ],
  antiAiRulesEn: [
    "NEVER wrap every homepage article entry inside heavy drop-shadowed cards; keep the main feed clean and borderless on #FFFFFF.",
    "NEVER swap the organic sky-blue cloud wave dividers for rigid corporate blue gradient hero banners.",
    "NEVER flood paragraphs with magenta; confine #E60067 strictly to small uppercase eyebrows and sparse interactive highlights.",
    "NEVER squeeze line-height below 1.45 on educational prose or inflate body width across the full 1440px viewport."
  ],
  antiAiRulesZh: [
    "严禁把首页每篇教程都套进厚投影卡片盒，必须保留纯白画布上的无框杂志流排版。",
    "严禁用僵硬的企业深蓝渐变横幅替代轻盈有机的晴空蓝云浪转场。",
    "严禁大面积铺涂洋红色，#E60067 只克制用于 16px 宽字距全大写眉标与关键交互高亮。",
    "严禁把教程正文行高压到 1.45 以下或拉成通栏超长行，破坏舒适阅读节奏。"
  ],
  scraped: joshComeauScrapedData
};
