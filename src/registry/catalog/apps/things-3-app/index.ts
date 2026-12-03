import type { CatalogBrandSpec } from "@/core/design-md";
import { things3AppScreens } from "./screens";

export const things3AppSpec: CatalogBrandSpec = {
  id: "things-3-app",
  slug: "things.ios",
  name: "Things 3",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/things-3-app/icon.png",
  platformLabel: "iOS · Productivity",
  category: "Productivity",
  tags: ["mobile", "ios", "light", "to-do", "blue", "calm"],
  shortTagsZh: ["移动应用", "效率办公", "浅色主调", "留白充足"],
  shortTagsEn: ["iOS App", "Productivity", "Light-First", "Generous Air"],
  goodForZh: ["待办清单", "日程规划", "笔记应用", "个人工具"],
  goodForEn: ["To-do Lists", "Day Planners", "Note Apps", "Personal Tools"],
  notForZh: ["数据大屏", "社交信息流", "促销电商"],
  notForEn: ["Data Wallboards", "Social Feeds", "Flash-Sale Stores"],
  summaryZh:
    "近白画布（#FCFCFC）上几乎只有深灰文字和一抹蓝（#1484FC）：28pt 粗体标题、17pt 正文、约 48pt 的宽松行距，分组标题用蓝色，蓝色圆形加号按钮常驻右下角。",
  summaryEn:
    "A near-white canvas (#FCFCFC) carrying little more than charcoal text and one blue (#1484FC): 28pt bold titles, 17pt body, roomy ~48pt rows, blue section headers and a floating blue plus button.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SF Pro Display",
    body: "SF Pro Text",
    mono: "SF Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["4px", "10px", "14px", "9999px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-checklist",
  ctaLabel: "New To-Do",
  light: {
    canvas: "#FCFCFC",
    surface: "#F5F3FB",
    elevated: "#EBECEC",
    border: "#E3E3EB",
    ink: "#282828",
    muted: "#8B848C",
    accent: "#1484FC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1C242C",
    surface: "#2F3139",
    elevated: "#3B3C4C",
    border: "#3D444C",
    ink: "#FBFBFB",
    muted: "#7C8088",
    accent: "#448CF4",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Keep about 75% of every screen on the bare #FCFCFC canvas; group to-dos with spacing and a single hairline under section headers, never with cards.",
    "Reserve blue (#1484FC) for section headers, selection tints, the floating plus button and interactive icons; list text stays charcoal #282828.",
    "Set screen titles at ~28pt bold with a colored list icon, body and to-do rows at ~17pt regular, and notes or metadata at ~13pt in #8B848C.",
    "Give each to-do row about 48pt of height with an 18pt rounded-square checkbox at a 20pt left margin; expanded to-dos open in place as a white sheet."
  ],
  rulesZh: [
    "每屏约 75% 是空白的 #FCFCFC 画布，待办靠间距和分组标题下的一条细线分组，不套卡片。",
    "蓝色（#1484FC）只用在分组标题、选中底色、右下角加号按钮和可点图标上，列表文字一律深灰 #282828。",
    "页面标题约 28pt 粗体，前面配一个彩色列表图标；正文和待办行约 17pt 常规；备注和附加信息约 13pt，颜色 #8B848C。",
    "每行待办约 48pt 高，左边距 20pt，复选框是 18pt 的圆角方块；展开待办时在原位置展开成一张白色卡片。"
  ],
  antiAiRulesEn: [
    "NEVER wrap each to-do in its own shadowed card; rows sit directly on the canvas.",
    "NEVER tint the canvas with gradients or brand color; the background stays near-white.",
    "NEVER use more than one accent hue for UI chrome; list icons may be colored, controls stay blue.",
    "NEVER shrink rows below ~44pt or pack metadata into chips; secondary info is plain small gray text."
  ],
  antiAiRulesZh: [
    "严禁给每条待办单独套带阴影的卡片，行直接放在画布上。",
    "严禁给画布加渐变或品牌色底，背景保持近白。",
    "严禁界面控件用多种强调色；列表图标可以有颜色，控件统一用蓝色。",
    "严禁把行高压到 44pt 以下，也不要把附加信息做成小胶囊，次要信息就是小号灰字。"
  ],
  appCapture: {
    ...things3AppScreens,
    ptWidth: 430,
    measuredThemes: ["light", "dark"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FCFCFC", share: "75.7%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#D9DCDC", share: "2.3%" },
      { roleZh: "次要字", roleEn: "Muted", cssVar: "--brand-muted", hex: "#8B848C", share: "2.0%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#F5F3FB", share: "1.6%" },
      { roleZh: "选中底", roleEn: "Selection", cssVar: "--brand-selection", hex: "#D5ECFC", share: "1.2%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#E3E3EB", share: "0.5%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#282828", share: "0.2%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#1484FC", share: "0.2%" }
    ],
    measuredTypography: [
      {
        level: "Screen Title",
        detectedFamily: "SF Pro Display",
        freeAlternative: "Inter",
        size: "28pt",
        weight: "700",
        lineHeight: "34pt",
        tracking: "0.01em",
        cssSnippet: "font-size: 28px; font-weight: 700; line-height: 34px;"
      },
      {
        level: "Section Header",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "17pt",
        weight: "600",
        lineHeight: "22pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 17px; font-weight: 600; line-height: 22px; color: var(--brand-accent);"
      },
      {
        level: "To-Do Row",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "17pt",
        weight: "400",
        lineHeight: "48pt row",
        tracking: "-0.01em",
        cssSnippet: "font-size: 17px; font-weight: 400; min-height: 48px;"
      },
      {
        level: "Notes & Metadata",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "13pt",
        weight: "400",
        lineHeight: "18pt",
        tracking: "0",
        cssSnippet: "font-size: 13px; line-height: 18px; color: var(--brand-muted);"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "复选框",
        targetEn: "Checkbox",
        radius: "4pt",
        border: "1.5pt solid #C9C9C9",
        shadow: "none",
        extra: "18pt square, 20pt left margin",
        cssSnippet: "width: 18px; height: 18px; border-radius: 4px; border: 1.5px solid #C9C9C9;"
      },
      {
        targetZh: "加号按钮",
        targetEn: "Floating Plus Button",
        radius: "9999px",
        border: "none",
        shadow: "0 4pt 12pt rgba(20, 132, 252, 0.35)",
        extra: "53pt circle, 20pt from the right and bottom edges",
        cssSnippet: "width: 53px; height: 53px; border-radius: 9999px; background: var(--brand-accent);"
      },
      {
        targetZh: "展开的待办",
        targetEn: "Expanded To-Do Sheet",
        radius: "10pt",
        border: "none",
        shadow: "0 2pt 10pt rgba(0, 0, 0, 0.08)",
        extra: "opens in place, list above and below dims to 40%",
        cssSnippet: "border-radius: 10px; background: #FFFFFF; box-shadow: 0 2px 10px rgba(0,0,0,0.08);"
      }
    ]
  }
};
