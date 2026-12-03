import type { CatalogBrandSpec } from "@/core/design-md";
import { gentlerStreakAppScreens } from "./screens";

export const gentlerStreakAppSpec: CatalogBrandSpec = {
  id: "gentler-streak-app",
  slug: "gentler-streak.ios",
  name: "Gentler Streak",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/gentler-streak-app/icon.png",
  platformLabel: "iOS · Health & Fitness",
  category: "Health",
  tags: ["mobile", "ios", "light", "fitness", "illustration", "friendly"],
  shortTagsZh: ["移动应用", "运动健康", "插画风格", "柔和亲切"],
  shortTagsEn: ["iOS App", "Health & Fitness", "Illustrated", "Soft & Friendly"],
  goodForZh: ["运动记录", "健康数据", "睡眠分析", "习惯养成"],
  goodForEn: ["Workout Tracking", "Health Data", "Sleep Analysis", "Habit Building"],
  notForZh: ["金融看板", "企业后台", "电商促销"],
  notForEn: ["Finance Boards", "Enterprise Admin", "Flash-Sale Stores"],
  summaryZh:
    "近白画布（#FCFCFC）上放大幅的橙色人物插画和薄荷绿数据图：22pt 粗体问候标题、15pt 黑字解读，橙色（#FC742C）只给底部标签栏的当前项，深色模式换成深紫（#14041C）底。",
  summaryEn:
    "A near-white canvas (#FCFCFC) with big orange character illustrations and mint-green data ribbons: 22pt bold greeting titles, 15pt black explanations, orange (#FC742C) kept for the active tab, and a deep purple (#14041C) dark mode.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SF Pro Display",
    body: "SF Pro Text",
    mono: "SF Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "16px", "28px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-dashboard",
  ctaLabel: "Go Gentler",
  light: {
    canvas: "#FCFCFC",
    surface: "#F2F4FC",
    elevated: "#E8F4F4",
    border: "#E9E9E9",
    ink: "#050505",
    muted: "#978F9F",
    accent: "#FC742C",
    accentFg: "#050505"
  },
  dark: {
    canvas: "#14041C",
    surface: "#20072F",
    elevated: "#3B1C44",
    border: "#442C54",
    ink: "#FCFCFC",
    muted: "#978F9F",
    accent: "#FC742C",
    accentFg: "#050505"
  },
  rules: [
    "Open each tab with a large character illustration on a soft sky-blue wash (#D9E9F1), then a 22pt bold greeting that sits at a 20pt left margin.",
    "Draw data in thick mint-green (#28CE86) ribbons with white-filled black dots, and mark status with small colored chips: green normal, yellow caution, blue low.",
    "Float a pill tab bar about 56pt tall with 28pt radius; the active tab gets an orange (#FC742C) icon and label on a tinted capsule.",
    "In dark mode swap the canvas to deep purple #14041C and panels to #20072F, keep white #FCFCFC text, and show key metrics at 28pt bold with 15pt units."
  ],
  rulesZh: [
    "每个标签页以大幅人物插画开头，衬一层天蓝渐染（#D9E9F1），下面是 22pt 粗体问候语，左边距 20pt。",
    "数据用粗薄荷绿（#28CE86）色带加白心黑点表示，状态用小色块：绿色正常、黄色注意、蓝色偏低。",
    "底部是悬浮药丸形标签栏，高约 56pt、圆角 28pt；当前项是橙色（#FC742C）图标和文字，底下垫一块淡色胶囊。",
    "深色模式画布换成深紫 #14041C、面板 #20072F，文字保持 #FCFCFC；关键指标 28pt 粗体，单位 15pt。"
  ],
  antiAiRulesEn: [
    "NEVER use stock photos or flat generic icons for hero areas; the brand voice is one oversized hand-drawn character.",
    "NEVER make the data chart gray or thin; ribbons are fat, saturated mint with clear black data points.",
    "NEVER put orange on large fills; it is reserved for the active tab, the character and small highlights.",
    "NEVER use pure-black dark mode; keep the purple tint (#14041C) so the dark theme still feels warm."
  ],
  antiAiRulesZh: [
    "严禁用图库照片或通用扁平图标做头图，品牌语气靠一个放大的手绘人物。",
    "严禁把数据图做成灰色细线，色带要粗、薄荷绿要饱和，数据点用清晰的黑点。",
    "严禁大面积铺橙色，橙色只给当前标签、人物和小处的强调。",
    "严禁用纯黑做深色模式，保留深紫调（#14041C），让深色也有温度。"
  ],
  appCapture: {
    ...gentlerStreakAppScreens,
    ptWidth: 393,
    measuredThemes: ["light", "dark"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FCFCFC", share: "42.4%" },
      { roleZh: "天空底", roleEn: "Sky wash", cssVar: "--brand-sky", hex: "#D9E9F1", share: "5.1%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#050505", share: "5.0%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#F2F4FC", share: "3.0%" },
      { roleZh: "薄荷绿", roleEn: "Mint", cssVar: "--brand-mint", hex: "#04CC7C", share: "2.9%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#E8F4F4", share: "2.8%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#FC742C", share: "0.9%" },
      { roleZh: "深色画布", roleEn: "Dark canvas", cssVar: "--brand-canvas-dark", hex: "#14041C", share: "53.7%" },
      { roleZh: "深色面板", roleEn: "Dark panel", cssVar: "--brand-surface-dark", hex: "#20072F", share: "9.0%" }
    ],
    measuredTypography: [
      {
        level: "Greeting Title",
        detectedFamily: "SF Pro Display",
        freeAlternative: "Inter",
        size: "22pt",
        weight: "700",
        lineHeight: "28pt",
        tracking: "0",
        cssSnippet: "font-size: 22px; font-weight: 700; line-height: 28px;"
      },
      {
        level: "Explanation Body",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "15pt",
        weight: "400",
        lineHeight: "20pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 15px; line-height: 20px; color: var(--brand-ink);"
      },
      {
        level: "Big Metric",
        detectedFamily: "SF Pro Display",
        freeAlternative: "Inter",
        size: "28pt",
        weight: "700",
        lineHeight: "32pt",
        tracking: "0",
        cssSnippet: "font-size: 28px; font-weight: 700; line-height: 32px;"
      },
      {
        level: "Caption & Tab",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "11pt",
        weight: "500",
        lineHeight: "14pt",
        tracking: "0",
        cssSnippet: "font-size: 11px; font-weight: 500; line-height: 14px; color: var(--brand-muted);"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "悬浮标签栏",
        targetEn: "Floating Tab Bar",
        radius: "28pt",
        border: "1pt solid #E9E9E9",
        shadow: "0 4pt 16pt rgba(0, 0, 0, 0.08)",
        extra: "~56pt tall, 4 tabs, active tab on a tinted capsule",
        cssSnippet: "height: 56px; border-radius: 28px; border: 1px solid #E9E9E9; box-shadow: 0 4px 16px rgba(0,0,0,0.08);"
      },
      {
        targetZh: "信息卡片",
        targetEn: "Info Card",
        radius: "20pt",
        border: "none",
        shadow: "0 2pt 12pt rgba(0, 0, 0, 0.06)",
        extra: "white card on the pale canvas, 16pt inner padding",
        cssSnippet: "border-radius: 20px; background: #FFFFFF; padding: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06);"
      },
      {
        targetZh: "时间范围选择",
        targetEn: "Range Picker",
        radius: "9999px",
        border: "none",
        shadow: "none",
        extra: "~32pt tall pill, 15pt label with an up-down chevron",
        cssSnippet: "height: 32px; border-radius: 9999px; background: #F2F4FC;"
      }
    ]
  }
};
