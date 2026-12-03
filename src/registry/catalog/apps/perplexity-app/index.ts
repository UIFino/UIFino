import type { CatalogBrandSpec } from "@/core/design-md";
import { perplexityAppScreens } from "./screens";

export const perplexityAppSpec: CatalogBrandSpec = {
  id: "perplexity-app",
  slug: "perplexity.ios",
  name: "Perplexity",
  kind: "app",
  defaultTheme: "dark",
  logoUrl: "/catalog/apps/perplexity-app/icon.png",
  platformLabel: "iOS · Productivity",
  category: "AI & LLM",
  tags: ["mobile", "ios", "dark", "ai-search", "chat", "teal", "minimal"],
  shortTagsZh: ["移动应用", "AI 搜索", "深色主调", "青色点睛"],
  shortTagsEn: ["iOS App", "AI Search", "Dark-First", "Teal Accent"],
  goodForZh: ["AI 搜索", "问答助手", "资料研究", "阅读类应用"],
  goodForEn: ["AI Search", "Q&A Assistants", "Research Tools", "Reading Apps"],
  notForZh: ["游戏界面", "电商促销", "数据大屏"],
  notForEn: ["Game Interfaces", "Promo Storefronts", "Data Wallboards"],
  summaryZh:
    "炭黑画布（#1E1E1E）上几乎只有白字（#FBFBFB）和一抹青色（#24BCCC）：28pt 常规体问题标题、16pt 步骤与来源行、深灰（#2C2D2D）圆角卡片分组，青色实心胶囊按钮是唯一的彩色。",
  summaryEn:
    "Charcoal canvas (#1E1E1E) with near-white text (#FBFBFB) and a single teal (#24BCCC): 28pt regular question titles, 16pt step and source rows, rounded #2C2D2D cards, and a solid teal pill as the only colored control.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "FK Grotesk",
    body: "FK Grotesk",
    mono: "SF Mono",
    tracking: "0",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-ai-search",
  ctaLabel: "Continue",
  light: {
    canvas: "#FBFBFB",
    surface: "#F0F1F1",
    elevated: "#E4E6E6",
    border: "#D0D2D2",
    ink: "#1E1E1E",
    muted: "#6B6E6E",
    accent: "#24BCCC",
    accentFg: "#040404"
  },
  dark: {
    canvas: "#1E1E1E",
    surface: "#2C2D2D",
    elevated: "#040404",
    border: "#404040",
    ink: "#FBFBFB",
    muted: "#8E9191",
    accent: "#24BCCC",
    accentFg: "#040404"
  },
  rules: [
    "Keep every screen on the #1E1E1E canvas and group content with #2C2D2D cards at about 12pt radius and 16pt side padding; the pure-black #040404 is reserved for the status area and full-bleed media.",
    "Use teal #24BCCC only for the primary pill button and small highlights; everything else is #FBFBFB text or #8E9191 secondary text.",
    "Set the question title at ~28pt regular, section labels such as Answer at ~20pt, and step, source and list rows at ~16pt, with captions at ~12pt in #8E9191.",
    "Build the Thread header as a close icon on the left, a centered title with a chevron and a share icon on the right, then place Pro Search and Sources as collapsible rows inside one card."
  ],
  rulesZh: [
    "整屏用 #1E1E1E 画布，内容用 #2C2D2D 卡片分组，卡片圆角约 12pt、左右内边距 16pt；纯黑 #040404 只用于状态栏区域和通栏图片。",
    "青色 #24BCCC 只用在主胶囊按钮和少量高亮上，其余一律是 #FBFBFB 白字或 #8E9191 次要字。",
    "问题标题约 28pt 常规体，Answer 这类分区标题约 20pt，步骤、来源和列表行约 16pt，说明小字约 12pt、颜色 #8E9191。",
    "Thread 顶栏左边是关闭图标，中间是带箭头的标题，右边是分享图标；Pro Search 和 Sources 做成同一张卡片里可折叠的两行。"
  ],
  antiAiRulesEn: [
    "NEVER add gradients or glowing borders to the canvas or cards; surfaces are flat #1E1E1E and #2C2D2D.",
    "NEVER use a second accent hue; teal #24BCCC is the only colored control.",
    "NEVER bold the question title; it stays regular weight at ~28pt for a calm, editorial feel.",
    "NEVER stack chat bubbles with avatars; answers are full-width text blocks with source chips above them."
  ],
  antiAiRulesZh: [
    "严禁给画布或卡片加渐变和发光描边，表面就是平的 #1E1E1E 和 #2C2D2D。",
    "严禁出现第二种强调色，青色 #24BCCC 是唯一带颜色的控件。",
    "严禁把问题标题加粗，它保持约 28pt 的常规字重，才有安静的编辑感。",
    "严禁做带头像的聊天气泡，回答是通栏文字块，来源小卡片放在它上方。"
  ],
  appCapture: {
    ...perplexityAppScreens,
    ptWidth: 393,
    measuredThemes: ["dark"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#1E1E1E", share: "57.8%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#040404", share: "10.1%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#2C2D2D", share: "2.7%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#FBFBFB", share: "1.1%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#24BCCC", share: "0.4%" },
      { roleZh: "次要字", roleEn: "Muted", cssVar: "--brand-muted", hex: "#8E9191", share: "0.3%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#404040", share: "0.2%" }
    ],
    measuredTypography: [
      {
        level: "Question Title",
        detectedFamily: "FK Grotesk",
        freeAlternative: "Inter",
        size: "28pt",
        weight: "400",
        lineHeight: "34pt",
        tracking: "0",
        cssSnippet: "font-size: 28px; font-weight: 400; line-height: 34px;"
      },
      {
        level: "Section Label",
        detectedFamily: "FK Grotesk",
        freeAlternative: "Inter",
        size: "20pt",
        weight: "400",
        lineHeight: "26pt",
        tracking: "0",
        cssSnippet: "font-size: 20px; font-weight: 400; line-height: 26px;"
      },
      {
        level: "Step Row",
        detectedFamily: "FK Grotesk",
        freeAlternative: "Inter",
        size: "16pt",
        weight: "400",
        lineHeight: "24pt",
        tracking: "0",
        cssSnippet: "font-size: 16px; font-weight: 400; line-height: 24px;"
      },
      {
        level: "Caption",
        detectedFamily: "FK Grotesk",
        freeAlternative: "Inter",
        size: "12pt",
        weight: "400",
        lineHeight: "16pt",
        tracking: "0",
        cssSnippet: "font-size: 12px; line-height: 16px; color: var(--brand-muted);"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "继续按钮",
        targetEn: "Continue Pill Button",
        radius: "9999px",
        border: "none",
        shadow: "none",
        extra: "~56pt tall, fills half the card width, teal #24BCCC with near-black label",
        cssSnippet: "height: 56px; border-radius: 9999px; background: var(--brand-accent); color: #040404;"
      },
      {
        targetZh: "跳过按钮",
        targetEn: "Skip Outline Pill",
        radius: "9999px",
        border: "1pt solid #404040",
        shadow: "none",
        extra: "~56pt tall, transparent fill, sits left of Continue with an 8pt gap",
        cssSnippet: "height: 56px; border-radius: 9999px; border: 1px solid #404040; background: transparent;"
      },
      {
        targetZh: "选项标签",
        targetEn: "Choice Chip",
        radius: "8pt",
        border: "none",
        shadow: "none",
        extra: "~44pt tall, #2C2D2D-tinted fill, 16pt text padding, wraps onto rows with 8pt gaps",
        cssSnippet: "height: 44px; border-radius: 8px; padding: 0 16px; background: var(--brand-surface);"
      },
      {
        targetZh: "内容卡片",
        targetEn: "Content Card",
        radius: "12pt",
        border: "none",
        shadow: "none",
        extra: "#2C2D2D fill, 16pt side padding, rows separated by a hairline",
        cssSnippet: "border-radius: 12px; padding: 16px; background: var(--brand-surface);"
      }
    ]
  }
};
