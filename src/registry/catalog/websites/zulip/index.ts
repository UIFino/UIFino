import type { CatalogBrandSpec } from "@/core/design-md";
import { zulipScrapedData } from "./scraped";

export const zulipSpec: CatalogBrandSpec = {
  id: "zulip",
  slug: "zulip.com",
  siteUrl: "https://zulip.com",
  name: "Zulip",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/zulip/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="49.99 49.99 673.14 673.14"><linearGradient id="zulip-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#50ADFF"/><stop offset="1" stop-color="#7877FC"/></linearGradient><path d="M688.52 150.67c0 33.91-15.23 64.04-38.44 82.31L424.79 434.17c-4.18 3.59-9.62-2.19-6.61-7.03l82.64-165.46c2.31-4.63-.69-10.33-5.44-10.33H174.86c-49.64 0-90.26-45.31-90.26-100.68 0-55.37 40.62-100.68 90.26-100.68h423.39c49.65 0 90.27 45.31 90.27 100.68zM174.86 723.13h423.39c49.64 0 90.26-45.31 90.26-100.68 0-55.37-40.62-100.68-90.26-100.68H277.73c-4.75 0-7.76-5.7-5.44-10.33l82.64-165.46c3.01-4.83-2.42-10.62-6.61-7.03L123.04 540.14c-23.21 18.27-38.44 48.4-38.44 82.31 0 55.37 40.62 100.68 90.26 100.68z" fill="url(#zulip-g)"/></svg>',
  platformLabel: "Web · Team Chat",
  category: "Content & Community",
  tags: ["community", "chat", "open-source", "async", "blue"],
  shortTagsZh: ["桌面网站", "内容社区", "晴蓝渐变流", "话题式协作"],
  shortTagsEn: ["Website", "Community", "Sky Indigo", "Threaded Chat"],
  goodForZh: ["团队沟通站", "开源社区页", "异步协作站", "方案对比页"],
  goodForEn: ["Team Chat", "OSS Groups", "Async Work", "Plan Matrices"],
  notForZh: ["极简黑白稿", "奢侈品画册", "暗黑赛博风"],
  notForEn: ["Mono Print", "Luxury Fashion", "Cyber Themes"],
  summaryZh:
    "开源异步团队沟通工具 Zulip 的晴朗暮蓝官网：以通透钢蓝（#4D81B3）过渡至沉稳暮紫（#323358），搭配纯白 Source Sans 标题与清爽亮面话题界面截图，完整涵盖首页、定价、登录与功能对比四大页面。",
  summaryEn:
    "Open-source threaded team chat Zulip flows across a calm cerulean-to-twilight backdrop (#4D81B3 into #323358) paired with crisp white Source Sans typography, clean UI previews, and complete plans, login, and feature matrices.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Source Sans 3 VF",
    body: "Open Sans Variable",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "cerulean-threaded-chat-hub",
  ctaLabel: "Create organization",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F5FA",
    elevated: "#FFFFFF",
    border: "#D5DCE8",
    ink: "#1E223B",
    muted: "#505675",
    accent: "#1D56B3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1E223B",
    surface: "#292D4C",
    elevated: "#323358",
    border: "#4A4E78",
    ink: "#FFFFFF",
    muted: "#C5C8E6",
    accent: "#6DA8E6",
    accentFg: "#111324"
  },
  rules: [
    "Pair atmospheric cerulean-to-twilight gradients (#4D81B3 -> #323358) with crisp high-contrast #FFFFFF headings and translucent 26%-opacity borders.",
    "Present real white-mode topic-threaded chat screenshots prominently against cool blue bands so async clarity sells itself immediately.",
    "Keep pricing and feature comparison tables airy with clearly grouped rows, subtle zebra spacing, and scannable blue accent checkmarks.",
    "Anchor secondary authentication flows (/login) in centered card layouts maintaining identical header chrome and serene color harmony."
  ],
  rulesZh: [
    "采用沉静钢蓝至暮紫渐变（#4D81B3 -> #323358）搭配高对比纯白标题与 26% 透明度白线边框。",
    "在冷蓝背景上直接展示清晰的亮白话题式聊天真实截图，直观传递异步有序体验。",
    "定价与特性对比矩阵保持舒展分组间距，清晰呈现自托管与云端套餐差异。",
    "登录入口页沿用统一顶部导航与居中卡片布局，全站视觉语言连贯一致。"
  ],
  antiAiRulesEn: [
    "NEVER swap the calm oceanic blue-indigo tone for harsh neon cyan or purple rave gradients.",
    "NEVER drown clean white product UI screenshots in heavy dark vignettes.",
    "NEVER cram multi-plan feature comparison tables into unreadable micro-font blocks.",
    "NEVER replace the signature sky-to-violet Z ribbon logo with generic chat bubbles."
  ],
  antiAiRulesZh: [
    "严禁用刺眼霓虹青紫渐变替换温润稳重的钢蓝暮紫基调。",
    "严禁用厚重暗角遮罩压暗清晰的亮白产品界面截图。",
    "严禁把多档功能对比矩阵压缩成难以辨认的密排小字。",
    "严禁用普通对话气泡图标替代标志性蓝紫渐变 Z 丝带徽标。"
  ],
  scraped: zulipScrapedData
};
