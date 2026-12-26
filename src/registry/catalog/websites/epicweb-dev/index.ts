import type { CatalogBrandSpec } from "@/core/design-md";
import { epicwebDevScrapedData } from "./scraped";

export const epicwebDevSpec: CatalogBrandSpec = {
  id: "epicweb-dev",
  slug: "epicweb.dev",
  siteUrl: "https://www.epicweb.dev",
  name: "Epic Web",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/epicweb-dev/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 70 70"><path fill="url(#epicMark)" d="M36.277 33.738a64.504 64.504 0 0 1-4.257 2.15c-6.333 2.912-15.383 5.86-26.228 5.981l-1.249.014-.226-1.228a31.016 31.016 0 0 1-.531-5.638C3.786 17.804 17.787 3.802 35 3.802a31.05 31.05 0 0 1 13.295 2.975l4.146-2.113A34.774 34.774 0 0 0 35 0C15.712 0 0 15.712 0 35c0 7.7 2.504 14.83 6.74 20.617 7.252-1.235 11.802-4.14 11.802-4.14s-2.905 4.544-4.14 11.798A34.803 34.803 0 0 0 35 70c19.288 0 35-15.712 35-35a34.778 34.778 0 0 0-4.652-17.42l-2.11 4.138a31.037 31.037 0 0 1 2.976 13.299C66.214 52.23 52.213 66.23 35 66.23c-1.942 0-3.804-.196-5.635-.53l-1.231-.225.014-1.251c.12-10.854 3.069-19.903 5.98-26.234a64.386 64.386 0 0 1 2.149-4.253Z"/><path fill="currentColor" d="m53.235 27.155-8.03-2.344-2.345-8.047L69.5.5 53.235 27.155Z"/><defs><linearGradient id="epicMark" x1="49.496" x2="20.585" y1="20.504" y2="49.431" gradientUnits="userSpaceOnUse"><stop stop-color="#4F75FF"/><stop offset="1" stop-color="#30AFFF"/></linearGradient></defs></svg>',
  platformLabel: "Web · Full-Stack Engineering Workshops",
  category: "Education",
  tags: ["education", "dark", "fullstack", "cosmos", "developer", "workshops"],
  shortTagsZh: ["全栈工坊", "深空靛蓝", "沉浸长文", "等宽标签"],
  shortTagsEn: ["Full-Stack", "Cosmic Blue", "Essay Flow", "Mono Meta"],
  goodForZh: ["技术训练营", "全栈课程站", "开源教学网", "讲师专栏页"],
  goodForEn: ["Dev Workshops", "Engineering Courses", "Open Learning", "Creator Hubs"],
  notForZh: ["鲜艳零售网", "传统政务站", "医疗问诊页"],
  notForEn: ["Bright Retail", "Gov Portals", "Clinical Telehealth"],
  summaryZh:
    "深空靛蓝全栈工坊官网典范：以 #080B16 午夜蓝画布与 #0F1629 微透明描边卡片托起 1024px 沉浸长文叙事，DM Sans 700 醒目标题配 1.8 行距阅读韵律与 JetBrains Mono 等宽课程角标，兼具星际浪漫与工程克制。",
  summaryEn:
    "Atmospheric midnight-navy engineering workshop platform pairing #080B16 deep-space canvas and #0F1629 hairline cards with a focused 1024px essay column, crisp DM Sans 700 titles, and JetBrains Mono curriculum markers.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "DM Sans",
    body: "DM Sans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "12px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 16, 24, 32, 48, 64, 96],
  archetype: "midnight-indigo-dev-workshop-manifesto",
  ctaLabel: "Join Epic Web",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F6FC",
    elevated: "#E6ECFA",
    border: "#CBD5E1",
    ink: "#0F172A",
    muted: "#475569",
    accent: "#3B5CE6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#080B16",
    surface: "#0F1629",
    elevated: "#182240",
    border: "#283354",
    ink: "#F3F4F6",
    muted: "#9CA3AF",
    accent: "#6C8CFF",
    accentFg: "#080B16"
  },
  rules: [
    "Keep the canvas deep cosmic navy (#080B16) layered with subtly lighter #0F1629 workshop cards and whisper-thin 5%-white hairlines.",
    "Constrain manifesto prose to a focused reading measure (max 1024px container) with generous 20px / 1.8 line-height rhythm for effortless scanning.",
    "Reserve electric blue (#4F75FF) and sky cyan (#30AFFF) strictly for the crescent brand emblem, primary CTA buttons, and hover outlines.",
    "Pair bold geometric sans headings (DM Sans 700) with crisp uppercase JetBrains Mono track labels tinted soft lavender-indigo (#C7D2FE)."
  ],
  rulesZh: [
    "主背景坚持深空午夜蓝（#080B16），工坊卡片仅提亮至 #0F1629 并配极克制的 5% 透明白细描边，避免过度炫光。",
    "叙事长文严格收束在 1024px 聚焦栏宽内，采用 20px 字号与 1.8 宽舒行高，让技术人愿意一口气读完。",
    "电光蓝（#4F75FF）与星青（#30AFFF）仅点缀在品牌新月火箭标、主行动按钮与悬停聚焦描边上。",
    "主标题采用干练 DM Sans 700 粗体，搭配柔和浅靛紫（#C7D2FE）JetBrains Mono 等宽课程分类角标。"
  ],
  antiAiRulesEn: [
    "NEVER drown the calm #080B16 manifesto in heavy rainbow nebula blobs or distracting matrix rain particles.",
    "NEVER squeeze workshop descriptions into cramped 4-column SaaS feature boxes; honor the generous editorial essay pacing.",
    "NEVER replace crisp #4F75FF solid buttons with low-contrast translucent ghost buttons that disappear on dark surfaces.",
    "NEVER substitute playful cartoon clipart for bespoke technical workshop emblems."
  ],
  antiAiRulesZh: [
    "严禁在克制的 #080B16 深空长文底面上堆砌喧宾夺主的彩虹星云背景或粒子特效。",
    "严禁把课程介绍压缩成局促拥挤的 4 列功能格，保持舒展的沉浸阅读节奏。",
    "严禁把醒目的 #4F75FF 实心按钮换成暗底上难以辨认的低对比度半透明描边按钮。",
    "严禁用廉价通用矢量剪贴画替代定制感十足的工坊徽章插画。"
  ],
  scraped: epicwebDevScrapedData
};
