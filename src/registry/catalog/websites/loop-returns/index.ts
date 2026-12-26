import type { CatalogBrandSpec } from "@/core/design-md";
import { loopReturnsScrapedData } from "./scraped";

export const loopReturnsSpec: CatalogBrandSpec = {
  id: "loop-returns",
  slug: "loopreturns.com",
  siteUrl: "https://www.loopreturns.com",
  name: "Loop",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/loop-returns/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 101 33" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Loop"><path d="M20.8701 14.206C20.8701 10.5256 17.8864 7.54202 14.206 7.54202C10.5255 7.54205 7.54202 10.5256 7.54199 14.206C7.54199 17.8864 10.5255 20.8701 14.206 20.8701C17.8864 20.8701 20.8701 17.8864 20.8701 14.206ZM28.4119 14.206C28.4119 22.0517 22.0517 28.4119 14.206 28.4119C6.36024 28.4119 0 22.0517 0 14.206C3.02276e-05 6.36029 6.36026 6.07415e-05 14.206 3.05176e-05C22.0517 3.05176e-05 28.4119 6.36027 28.4119 14.206Z" fill="#056EF5"/><path d="M88.1289 9.58025V11.1251C88.9941 10.1982 90.5699 9.20947 92.7945 9.20947C97.0584 9.20947 100.643 12.7627 100.643 17.5828C100.643 22.4028 97.0584 25.956 92.7945 25.956C90.5699 25.956 88.9941 24.9673 88.1289 24.0404V32.5509H82.382V9.58025H88.1289ZM94.9264 17.5828C94.9264 15.6053 93.4742 14.0604 91.4659 14.0604C89.4575 14.0604 88.0053 15.6053 88.0053 17.5828C88.0053 19.5602 89.4575 21.1051 91.4659 21.1051C93.4742 21.1051 94.9264 19.5602 94.9264 17.5828Z" fill="currentColor"/><path d="M63.2373 17.5827C63.2373 12.67 67.3158 9.20944 72.0123 9.20944C76.7087 9.20944 80.7872 12.67 80.7872 17.5827C80.7872 22.4955 76.7087 25.956 72.0123 25.956C67.3158 25.956 63.2373 22.4955 63.2373 17.5827ZM68.5517 17.5827C68.5517 19.5602 70.0039 21.1051 72.0123 21.1051C74.0206 21.1051 75.4728 19.5602 75.4728 17.5827C75.4728 15.6053 74.0206 14.0604 72.0123 14.0604C70.0039 14.0604 68.5517 15.6053 68.5517 17.5827Z" fill="currentColor"/><path d="M44.7178 17.5828C44.7178 12.67 48.7963 9.20947 53.4927 9.20947C58.1892 9.20947 62.2677 12.67 62.2677 17.5828C62.2677 22.4955 58.1892 25.956 53.4927 25.956C48.7963 25.956 44.7178 22.4955 44.7178 17.5828ZM50.0322 17.5828C50.0322 19.5602 51.4844 21.1051 53.4927 21.1051C55.5011 21.1051 56.9533 19.5602 56.9533 17.5828C56.9533 15.6053 55.5011 14.0604 53.4927 14.0604C51.4844 14.0604 50.0322 15.6053 50.0322 17.5828Z" fill="currentColor"/><path d="M43.1012 25.5852H37.3544V2.50299H43.1012V25.5852Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "returns", "warm-cream", "cobalt-blue", "acid-lime"],
  shortTagsZh: ["桌面网站", "电商零售", "暖奶钴蓝", "退换履约"],
  shortTagsEn: ["Website", "Commerce", "Cream & Blue", "Post-Purchase"],
  goodForZh: ["售后工具站", "电商SaaS", "定价对比表", "转化着陆页"],
  goodForEn: ["Returns Platforms", "Commerce SaaS", "Pricing Matrices", "KPI Showcase Sites"],
  notForZh: ["极简博客网", "暗黑终端台", "高奢艺术站"],
  notForEn: ["Minimal Blogs", "CLI Terminals", "Fine Art Portfolios"],
  summaryZh:
    "以温润暖奶油画布（#FFFCF7）与深橄榄墨字（#201F0F）为基调，搭配厚重 Ginto 900 大标题、亮眼 #056EF5 钴蓝互动模块与 #E7F562 酸柠数据块（2 / 24/5 / 99.9%），将枯燥的售后退换软件打造得鲜活有力。",
  summaryEn:
    "Warm #FFFCF7 cream canvases paired with heavy 900-weight Ginto display headlines in #201F0F espresso ink, energized by #056EF5 cobalt showcase bands and bold #E7F562 acid-lime SLA metrics (2 / 24/5 / 99.9%).",
  openFontAlt: "Bricolage Grotesque + Inter + IBM Plex Mono",
  fonts: {
    display: "Ginto",
    body: "Matter",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "warm-cream-cobalt-lime-returns-saas",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFCF7",
    surface: "#FFFFFF",
    elevated: "#F3F2EB",
    border: "#DDDAD0",
    ink: "#201F0F",
    muted: "#5B5644",
    accent: "#056EF5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14140B",
    surface: "#201F0F",
    elevated: "#2C2B17",
    border: "#413F26",
    ink: "#FFFCF7",
    muted: "#C4BFAB",
    accent: "#E7F562",
    accentFg: "#201F0F"
  },
  rules: [
    "Anchor the base canvas in warm #FFFCF7 cream with #201F0F espresso-olive typography and crisp 1px horizontal section rules.",
    "Deploy #056EF5 electric blue for the signature Loop brand ring, primary CTAs, and brand-trust banner while saving #E7F562 acid lime for monumental SLA KPI cards (2, 24/5, 99.9%).",
    "Set section headlines in bold condensed uppercase geometric sans (Ginto / Bricolage Grotesque at 54px, tight -0.02em tracking) paired with clean UI mockups.",
    "Lay out pricing tiers (Free, Essential, Advanced) cleanly above a crisp hairline-ruled What's Included matrix and expandable FAQ on warm cream."
  ],
  rulesZh: [
    "以温润 #FFFCF7 暖奶白为全局主画布，配 #201F0F 深橄榄炭墨字与 1px 细分隔线确立轻快杂志感。",
    "高饱和 #056EF5 钴蓝集中于圆环徽标、核心按钮与品牌背书通栏，#E7F562 酸柠色精准提亮核心 SLA 大指标卡（2 / 24/5 / 99.9%）。",
    "主标采用紧凑全大写厚重无衬线（开源平替 Bricolage Grotesque，54px，字距 -0.02em），直配鞋服退换实景交互框。",
    "定价页以三列清爽卡片承接完整 What's Included 细线长表及极简手风琴 FAQ。"
  ],
  antiAiRulesEn: [
    "NEVER swap Loop's warm #FFFCF7 cream + #056EF5 blue + #E7F562 lime triad for flat monochrome purple SaaS defaults.",
    "NEVER drop white text onto bright #E7F562 lime KPI panels; strictly lock #201F0F dark olive-black ink.",
    "NEVER wrap returns portal UI previews inside murky dark glassmorphism; present them crisp and bright on cream.",
    "NEVER crowd pricing tables with noisy gradients or starburst discount stickers."
  ],
  antiAiRulesZh: [
    "严禁将极具辨识度的暖奶白配钴蓝与酸柠三原色改回寡淡紫蓝 SaaS 默认色。",
    "严禁在亮酸柠色 #E7F562 数据面板上使用白字，始终锁定高对比 #201F0F 深墨前景色。",
    "严禁把退换门户演示窗塞进昏暗毛玻璃框内，保持明亮通透的产品质感。",
    "严禁在定价对比长表中堆叠杂乱渐变与夸张促销角标。"
  ],
  scraped: loopReturnsScrapedData
};
