import type { CatalogBrandSpec } from "@/core/design-md";
import { lumaAppScreens } from "./screens";

export const lumaAppSpec: CatalogBrandSpec = {
  id: "luma-app",
  slug: "luma.ios",
  name: "Luma",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/luma-app/icon.png",
  platformLabel: "iOS · Lifestyle",
  category: "Consumer & Travel",
  tags: ["mobile", "ios", "light", "events", "monochrome", "glass"],
  shortTagsZh: ["移动应用", "活动社交", "浅色主调", "图片主导"],
  shortTagsEn: ["iOS App", "Events", "Light-First", "Image-Led"],
  goodForZh: ["活动报名", "社群运营", "票务应用", "同城发现"],
  goodForEn: ["Event RSVP", "Community Apps", "Ticketing", "Local Discovery"],
  notForZh: ["数据看板", "金融交易", "企业后台"],
  notForEn: ["Data Dashboards", "Trading Apps", "Admin Consoles"],
  summaryZh:
    "近白画布（#FCFCFC）上只有近黑文字（#040404）和活动海报的颜色：约 20pt 半粗标题、17pt 活动名、78pt 圆角缩略图，底部悬浮一条半透明胶囊标签栏。",
  summaryEn:
    "A near-white canvas (#FCFCFC) with near-black type (#040404) where event posters supply all the color: ~20pt semibold headings, 17pt event titles, 78pt rounded thumbnails and a floating translucent pill tab bar.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SF Pro Display",
    body: "SF Pro Text",
    mono: "SF Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-feed",
  ctaLabel: "Register",
  light: {
    canvas: "#FCFCFC",
    surface: "#EAE9E9",
    elevated: "#DAD8D8",
    border: "#AFAFAF",
    ink: "#040404",
    muted: "#707070",
    accent: "#5394F4",
    accentFg: "#040404"
  },
  dark: {
    canvas: "#121212",
    surface: "#1D1D1D",
    elevated: "#2A2A2A",
    border: "#3A3A3A",
    ink: "#FCFCFC",
    muted: "#A0A0A0",
    accent: "#5394F4",
    accentFg: "#040404"
  },
  rules: [
    "Keep about 60% of every screen on the bare #FCFCFC canvas; event rows sit directly on it with no card or shadow, separated only by ~34pt of vertical air.",
    "Let posters and cover photos carry all the color; UI chrome stays #040404 text, #707070 meta and one blue (#5394F4) for sent chat bubbles.",
    "Set section headings at ~20pt semibold, event titles at ~17pt medium, and organizer and time lines at ~14pt in #707070 with a small leading icon.",
    "Give each event row a 78pt square thumbnail with ~10pt radius at the left margin, and float a ~264pt wide full-radius translucent tab bar 16pt above the bottom edge."
  ],
  rulesZh: [
    "每屏约 60% 是空白的 #FCFCFC 画布，活动行直接放在画布上，不套卡片、不加阴影，只靠约 34pt 的纵向间距分隔。",
    "颜色全部交给海报和封面图，界面本身只有 #040404 文字、#707070 附加信息，以及聊天气泡用的一种蓝（#5394F4）。",
    "分组标题约 20pt 半粗，活动名约 17pt 中等字重，主办方和时间行约 14pt、颜色 #707070，前面带一个小图标。",
    "每行活动左边放 78pt 的方形缩略图，圆角约 10pt；底部悬浮一条约 264pt 宽的全圆角半透明标签栏，离底边 16pt。"
  ],
  antiAiRulesEn: [
    "NEVER wrap event rows in bordered or shadowed cards; the list sits flat on the canvas.",
    "NEVER paint buttons or headers with a brand gradient; color comes from event imagery only.",
    "NEVER use a solid opaque bottom tab bar; it is a ~58pt translucent pill that floats over content.",
    "NEVER shrink event thumbnails below ~72pt or crop them to circles; they are rounded squares."
  ],
  antiAiRulesZh: [
    "严禁给活动行套描边或带阴影的卡片，列表平铺在画布上。",
    "严禁用品牌渐变涂按钮或标题栏，颜色只来自活动图片。",
    "严禁使用不透明的实心底部标签栏，它是约 58pt 高、悬浮在内容上的半透明胶囊。",
    "严禁把活动缩略图缩到 72pt 以下或裁成圆形，它们是圆角方块。"
  ],
  appCapture: {
    ...lumaAppScreens,
    ptWidth: 393,
    measuredThemes: ["light"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FCFCFC", share: "61.5%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#040404", share: "1.7%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#EAE9E9", share: "1.4%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#AFAFAF", share: "0.8%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#DAD8D8", share: "0.6%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#5394F4", share: "0.3%" },
      { roleZh: "次要字", roleEn: "Muted", cssVar: "--brand-muted", hex: "#707070", share: "0.2%" }
    ],
    measuredTypography: [
      {
        level: "Section Heading",
        detectedFamily: "SF Pro Display",
        freeAlternative: "Inter",
        size: "20pt",
        weight: "600",
        lineHeight: "26pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 20px; font-weight: 600; line-height: 26px;"
      },
      {
        level: "Event Title",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "17pt",
        weight: "500",
        lineHeight: "22pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 17px; font-weight: 500; line-height: 22px;"
      },
      {
        level: "Meta Line",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "14pt",
        weight: "400",
        lineHeight: "18pt",
        tracking: "0",
        cssSnippet: "font-size: 14px; line-height: 18px; color: var(--brand-muted);"
      },
      {
        level: "Tab Label",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "10pt",
        weight: "500",
        lineHeight: "12pt",
        tracking: "0",
        cssSnippet: "font-size: 10px; font-weight: 500; line-height: 12px;"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "活动缩略图",
        targetEn: "Event Thumbnail",
        radius: "10pt",
        border: "none",
        shadow: "none",
        extra: "78pt square, 0pt left margin, ~114pt row pitch",
        cssSnippet: "width: 78px; height: 78px; border-radius: 10px; object-fit: cover;"
      },
      {
        targetZh: "悬浮标签栏",
        targetEn: "Floating Tab Bar",
        radius: "9999px",
        border: "1pt solid rgba(255, 255, 255, 0.6)",
        shadow: "0 4pt 16pt rgba(0, 0, 0, 0.12)",
        extra: "264pt wide, 58pt tall, translucent blur, three tabs",
        cssSnippet: "width: 264px; height: 58px; border-radius: 9999px; backdrop-filter: blur(20px); background: rgba(252,252,252,0.7);"
      },
      {
        targetZh: "城市卡片",
        targetEn: "City Card",
        radius: "16pt",
        border: "none",
        shadow: "none",
        extra: "170pt wide, 170pt tall photo with a bottom title",
        cssSnippet: "width: 170px; height: 170px; border-radius: 16px; object-fit: cover;"
      },
      {
        targetZh: "分类胶囊",
        targetEn: "Category Pill",
        radius: "14pt",
        border: "1pt solid #DAD8D8",
        shadow: "none",
        extra: "28pt tall, 16pt colored line icon, 17pt label",
        cssSnippet: "height: 28px; border-radius: 14px; border: 1px solid #DAD8D8; padding: 0 12px;"
      }
    ]
  }
};
