import type { CatalogBrandSpec } from "@/core/design-md";
import { paragraphScrapedData } from "./scraped";

export const paragraphSpec: CatalogBrandSpec = {
  id: "paragraph",
  slug: "paragraph.com",
  siteUrl: "https://paragraph.com",
  name: "Paragraph",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/paragraph/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 81 82" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="10.6585"><path d="M6 0V76.1345H81" stroke-miterlimit="10"></path><path d="M34.4067 5.30176L6 76.1337L76.0722 46.9673" stroke-linejoin="round"></path><path d="M6 76.129L59.0302 21.5845" stroke-miterlimit="10"></path></g></svg>',
  platformLabel: "Web · Publishing",
  category: "Content & Community",
  tags: ["dark", "editorial", "hairline", "minimal", "monochrome"],
  shortTagsZh: ["桌面网站", "内容社区", "深曜石黑", "细线排版"],
  shortTagsEn: ["Website", "Publishing", "Obsidian", "Hairline"],
  goodForZh: ["出版写作站", "内容平台页", "定价对比页", "极简官网"],
  goodForEn: ["Publishing Apps", "Content Platforms", "Pricing Matrix", "Minimal SaaS"],
  notForZh: ["促销电商", "卡通儿童", "高饱和潮牌"],
  notForEn: ["Flash Sales", "Kids Media", "Neon Streetwear"],
  summaryZh:
    "纯正深曜石黑底板（#08090B）搭配 83 处 7% 透明度白细线、Inter Variable 350 轻字重紧排大标题、纯白胶囊演示按钮与巨幅低对比度品牌水印页脚。",
  summaryEn:
    "Pure obsidian canvas (#08090B) structured by 7%-white 1px hairlines, light 350-weight tight-tracked Inter Variable headlines, solid white pill CTAs, and an oversized low-contrast watermark footer.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter Variable",
    body: "Inter Variable",
    mono: "JetBrains Mono",
    tracking: "-0.034em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F7F9",
    elevated: "#ECEDF1",
    border: "#E1E3E8",
    ink: "#0F1115",
    muted: "#585D66",
    accent: "#181A20",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#08090B",
    surface: "#141518",
    elevated: "#1A1C21",
    border: "#24262C",
    ink: "#F4F4F5",
    muted: "#9B9DA6",
    accent: "#F4F4F5",
    accentFg: "#0B0C0F"
  },
  rules: [
    "Build 90%+ of dark surfaces from layered obsidian tones (#08090B / #0B0C0F / #141518) segmented strictly by 1px rgba(255, 255, 255, 0.07) hairlines.",
    "Pair refined light-weight Inter Variable headlines (350 weight, -0.034em tracking, 1.05 line-height) with crisp #A1A1AA body prose.",
    "Reserve high-contrast solid #FFFFFF pills with #0F1115 ink exclusively for primary demo CTAs while keeping secondary buttons outlined.",
    "Anchor closing editorial sections with a founder signature callout above a subtle oversized Paragraph wordmark watermark."
  ],
  rulesZh: [
    "超过 90% 深色画面由分层曜石黑灰（#08090B / #0B0C0F / #141518）构成，并通过 1px 7% 白透明细线切分模块。",
    "大标题采用 Inter Variable 350 优雅轻字重、-0.034em 紧凑字距与 1.05 行高，正文搭配柔和灰白（#A1A1AA）。",
    "纯白实心胶囊配黑字（#0F1115）仅用于主转化按钮，次要操作维持描边幽灵态。",
    "页尾采用创始人双按钮邀约并衔接超大低对比度品牌水印，收束克制出版气质。"
  ],
  antiAiRulesEn: [
    "NEVER inject bright purple or cyan glow borders across the monochrome obsidian grid.",
    "NEVER inflate hero headline weight to chunky 900 bold; preserve the poised 350 editorial contrast.",
    "NEVER replace crisp 1px hairlines with thick drop-shadowed glass cards.",
    "NEVER overcrowd pricing tables with flashy discount ribbons or animated confetti."
  ],
  antiAiRulesZh: [
    "严禁在黑白曜石细线网格中加入刺眼霓虹蓝紫发光边框。",
    "严禁把 350 轻字重标题粗暴改成笨重 900 黑体，破坏编辑出版质感。",
    "严禁用厚重毛玻璃投影卡片替代锐利 1px 微透明细线。",
    "严禁在定价表堆砌闪烁促销角标与廉价渐变色带。"
  ],
  scraped: paragraphScrapedData
};
