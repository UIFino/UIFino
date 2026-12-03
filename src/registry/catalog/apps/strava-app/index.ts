import type { CatalogBrandSpec } from "@/core/design-md";
import { stravaAppScreens } from "./screens";

export const stravaAppSpec: CatalogBrandSpec = {
  id: "strava-app",
  slug: "strava.ios",
  name: "Strava",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/strava-app/icon.png",
  platformLabel: "iOS · Health & Fitness",
  category: "Health",
  tags: ["mobile", "ios", "light", "fitness", "social", "orange", "maps"],
  shortTagsZh: ["移动应用", "运动健身", "橙色点睛", "地图路线"],
  shortTagsEn: ["iOS App", "Fitness", "Orange Accent", "Route Maps"],
  goodForZh: ["运动记录", "社交动态", "路线地图", "排行榜"],
  goodForEn: ["Activity Tracking", "Social Feeds", "Route Maps", "Leaderboards"],
  notForZh: ["金融理财", "冥想放松", "办公工具"],
  notForEn: ["Finance Apps", "Meditation Apps", "Office Tools"],
  summaryZh:
    "近白画布（#FBFBFB）上黑字（#050505）配一抹运动橙（#EB4505）：约 20pt 粗体数据、浅色地图卡片里的橙色路线、底部五栏标签栏，深色模式画布 #141414、橙色升到 #FB5304。",
  summaryEn:
    "A near-white canvas (#FBFBFB) with black text (#050505) and a single sport orange (#EB4505): ~20pt bold stats, orange route lines on pale map cards, a five-tab bottom bar; dark mode uses #141414 with the orange lifted to #FB5304.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Boathouse",
    body: "Boathouse",
    mono: "SF Mono",
    tracking: "0",
    serif: false
  },
  radiusScale: ["4px", "8px", "16px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-activity-feed",
  ctaLabel: "START",
  light: {
    canvas: "#FBFBFB",
    surface: "#F5F6EE",
    elevated: "#DDE1E1",
    border: "#CED1D1",
    ink: "#050505",
    muted: "#606060",
    accent: "#EB4505",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#242525",
    elevated: "#2C343C",
    border: "#263B43",
    ink: "#FAFAFA",
    muted: "#A0A0A0",
    accent: "#FB5304",
    accentFg: "#050505"
  },
  rules: [
    "Keep feed cards on the #FBFBFB canvas separated by a ~8pt light-gray gap, with 16pt side margins and no card shadows.",
    "Use orange only for the route line, the active tab, the liked thumb, selected chips and the START button; all other chrome is black #050505 or gray #606060.",
    "Show activity stats as a four-column row with ~13pt gray labels above ~20pt bold values, and set the activity title at ~22pt bold.",
    "Pin a five-tab bar (Home, Maps, Record, Groups, You) with ~24pt icons and ~12pt bold labels at the bottom; the active tab turns orange."
  ],
  rulesZh: [
    "动态卡片放在 #FBFBFB 画布上，卡片之间用约 8pt 的浅灰间隔分开，左右边距 16pt，不用阴影。",
    "橙色只用在路线、当前标签、点赞的大拇指、选中的筛选标签和 START 按钮上，其余界面元素一律是黑色 #050505 或灰色 #606060。",
    "运动数据排成四列，约 13pt 灰色标签在上、约 20pt 粗体数值在下；活动标题约 22pt 粗体。",
    "底部固定五栏标签栏（Home、Maps、Record、Groups、You），图标约 24pt、标签约 12pt 粗体，当前项变橙色。"
  ],
  antiAiRulesEn: [
    "NEVER recolor the route line; it is always sport orange on the map, never a gradient or blue.",
    "NEVER wrap feed items in shadowed cards; they are separated by a flat gray gap.",
    "NEVER use orange for body text or large fills; it marks actions and the active state only.",
    "NEVER shrink stat values below ~20pt bold; the numbers are the visual center of each activity."
  ],
  antiAiRulesZh: [
    "严禁给路线换色，地图上的路线永远是运动橙，不用渐变也不用蓝色。",
    "严禁给动态加带阴影的卡片，条目之间只用一条平的灰色间隔。",
    "严禁把橙色用在正文或大面积底色上，它只标记操作和当前状态。",
    "严禁把数据数值缩到 20pt 粗体以下，数字是每条活动的视觉中心。"
  ],
  appCapture: {
    ...stravaAppScreens,
    ptWidth: 430,
    measuredThemes: ["light", "dark"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FBFBFB", share: "69.6%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#F5F6EE", share: "1.6%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#DDE1E1", share: "1.8%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#CED1D1", share: "0.4%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#050505", share: "1.0%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#EB4505", share: "0.4%" },
      { roleZh: "深色画布", roleEn: "Dark Canvas", cssVar: "--brand-canvas-dark", hex: "#141414", share: "39.5%" },
      { roleZh: "深色强调", roleEn: "Dark Accent", cssVar: "--brand-accent-dark", hex: "#FB5304", share: "0.2%" }
    ],
    measuredTypography: [
      {
        level: "Activity Title",
        detectedFamily: "Boathouse",
        freeAlternative: "Inter",
        size: "22pt",
        weight: "700",
        lineHeight: "28pt",
        tracking: "0",
        cssSnippet: "font-size: 22px; font-weight: 700; line-height: 28px;"
      },
      {
        level: "Stat Value",
        detectedFamily: "Boathouse",
        freeAlternative: "Inter",
        size: "20pt",
        weight: "700",
        lineHeight: "24pt",
        tracking: "0",
        cssSnippet: "font-size: 20px; font-weight: 700; line-height: 24px;"
      },
      {
        level: "Body",
        detectedFamily: "Boathouse",
        freeAlternative: "Inter",
        size: "16pt",
        weight: "400",
        lineHeight: "22pt",
        tracking: "0",
        cssSnippet: "font-size: 16px; font-weight: 400; line-height: 22px;"
      },
      {
        level: "Stat Label",
        detectedFamily: "Boathouse",
        freeAlternative: "Inter",
        size: "13pt",
        weight: "400",
        lineHeight: "16pt",
        tracking: "0",
        cssSnippet: "font-size: 13px; line-height: 16px; color: var(--brand-muted);"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "地图卡片",
        targetEn: "Route Map Card",
        radius: "8pt",
        border: "none",
        shadow: "none",
        extra: "full width minus 16pt margins, ~290pt tall, orange route ~4pt stroke",
        cssSnippet: "border-radius: 8px; overflow: hidden;"
      },
      {
        targetZh: "开始按钮",
        targetEn: "START Button",
        radius: "9999px",
        border: "none",
        shadow: "0 2pt 8pt rgba(0, 0, 0, 0.2)",
        extra: "~80pt circle in orange, white uppercase label, centered at the bottom of the map",
        cssSnippet: "width: 80px; height: 80px; border-radius: 9999px; background: var(--brand-accent); color: #FFFFFF;"
      },
      {
        targetZh: "筛选标签",
        targetEn: "Filter Chip",
        radius: "9999px",
        border: "1pt solid #CED1D1",
        shadow: "none",
        extra: "~32pt tall, selected chip gets an orange outline and orange text",
        cssSnippet: "height: 32px; border-radius: 9999px; border: 1px solid #CED1D1; padding: 0 12px;"
      },
      {
        targetZh: "标签栏",
        targetEn: "Bottom Tab Bar",
        radius: "0",
        border: "1pt solid #CED1D1 top",
        shadow: "none",
        extra: "five equal tabs, ~24pt icons, active tab in orange",
        cssSnippet: "display: grid; grid-template-columns: repeat(5, 1fr); border-top: 1px solid #CED1D1;"
      }
    ]
  }
};
