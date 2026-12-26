import type { CatalogBrandSpec } from "@/core/design-md";
import { todoistScrapedData } from "./scraped";

export const todoistSpec: CatalogBrandSpec = {
  id: "todoist",
  slug: "todoist.com",
  siteUrl: "https://www.todoist.com",
  name: "Todoist",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/todoist/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 0H3C1.35 0 0 1.35 0 3v3.858s3.854 2.24 4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.608 8.136-4.675.279-.161.58-.107.748-.01.164.097.606.348.84.48.232.134.221.502.013.622l-9.712 5.59c-.346.2-.69.204-1.048.002C3.478 10.907.998 9.463 0 8.882v2.02l4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.609 8.136-4.676.279-.16.58-.106.748-.008.164.096.606.347.84.48.232.133.221.5.013.62-.208.121-9.288 5.346-9.712 5.59-.346.2-.69.205-1.048.002C3.478 14.951.998 13.506 0 12.926v2.02l4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.609 8.136-4.676.279-.16.58-.106.748-.009.164.097.606.348.84.48.232.133.221.502.013.622l-9.712 5.59c-.346.199-.69.204-1.048.001C3.478 18.994.998 17.55 0 16.97V21c0 1.65 1.35 3 3 3h18c1.65 0 3-1.35 3-3V3c0-1.65-1.35-3-3-3z" fill="#E34432"/></svg>',
  platformLabel: "Web · Task Management",
  category: "Productivity",
  tags: ["productivity", "warm-ivory", "coral-red", "calm-ui", "pricing"],
  shortTagsZh: ["桌面网站", "效率办公", "奶白珊瑚红", "温润柔彩"],
  shortTagsEn: ["Website", "Productivity", "Warm Ivory", "Coral Red"],
  goodForZh: ["待办清单", "个人效率", "轻团队协作", "跨端应用"],
  goodForEn: ["Task Lists", "Personal Calm", "Light Team Ops", "Cross-Platform Apps"],
  notForZh: ["暗黑赛博", "量化看板", "重工工业"],
  notForEn: ["Cyber Dark", "Trading Grids", "Heavy Industrial"],
  summaryZh:
    "以奶白纸感（#FEFDFC）与暖炭褐（#25221E）取代刺眼纯白纯黑，点缀标志性珊瑚红（#E34432）8px 按钮及淡奶油黄（#FFF9EB）、暖桃粉（#FFF6F0）、浅薄荷（#F4FBF7）柔彩区块，传达轻松有序的效率哲学。",
  summaryEn:
    "Warm ivory (#FEFDFC) and soft charcoal ink (#25221E) punctuated by signature coral-red (#E34432) 8px buttons and gentle cream, peach, and mint washes for serene daily planning.",
  openFontAlt: "DM Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Graphik",
    body: "Helvetica",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "10px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-paper-task-calm",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FEFDFC",
    surface: "#FFF6F0",
    elevated: "#FFF9EB",
    border: "#D8D2CA",
    ink: "#25221E",
    muted: "#5C554C",
    accent: "#C83422",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1C1917",
    surface: "#26221E",
    elevated: "#322C26",
    border: "#4A423A",
    ink: "#FAF6F1",
    muted: "#C0B6AA",
    accent: "#FF8B78",
    accentFg: "#1C1917"
  },
  rules: [
    "Favor warm ivory (#FEFDFC) and espresso charcoal (#25221E) over sterile blue-white and pure black to keep task UIs calm.",
    "Reserve coral red (#C83422 / #E34432) exclusively for primary Start buttons, active checkmarks, and brand marks.",
    "Use subtle flat cream (#FFF9EB), peach (#FFF6F0), and mint (#F4FBF7) section washes to separate workflows without harsh dividers.",
    "Pair warm geometric display titles (55px DM Sans alt) with clean Inter body copy and generous narrative breathing space."
  ],
  rulesZh: [
    "以温润奶白（#FEFDFC）与暖炭褐（#25221E）取代冷硬纯白纯黑，降低日常任务管理压迫感。",
    "珊瑚红（#C83422 / #E34432）克制用于主行动钮、完成勾选与品牌标志。",
    "以淡黄（#FFF9EB）、暖桃（#FFF6F0）、浅薄荷（#F4FBF7）浅彩块柔和区分工作流场景。",
    "标题采用亲和几何体（55px DM Sans 平替）配中性 Inter 正文与充足留白呼吸节奏。"
  ],
  antiAiRulesEn: [
    "NEVER drown Todoist's calm ivory pages in neon purple or aggressive dark-mode glows.",
    "NEVER spread bright #E34432 red across huge card backgrounds; keep red tightly focused as small CTAs and marks.",
    "NEVER crowd task previews with heavy drop shadows or noisy glassmorphic layers.",
    "NEVER strip away the gentle breathing room between narrative bands."
  ],
  antiAiRulesZh: [
    "严禁用霓虹紫渐变或高饱和暗黑光效破坏温润米白节奏。",
    "严禁大面积铺满亮红（#E34432）背景，保持其克制的点睛作用。",
    "严禁给待办列表预览框叠加厚重投影或繁杂毛玻璃层。",
    "严禁压缩各叙事章节之间的从容呼吸留白。"
  ],
  scraped: todoistScrapedData
};
