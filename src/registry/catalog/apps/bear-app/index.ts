import type { CatalogBrandSpec } from "@/core/design-md";
import { bearAppScreens } from "./screens";

export const bearAppSpec: CatalogBrandSpec = {
  id: "bear-app",
  slug: "bear.ios",
  name: "Bear",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/bear-app/icon.png",
  platformLabel: "iOS · Notes",
  category: "Productivity",
  tags: ["mobile", "ios", "light", "notes", "markdown", "calm"],
  shortTagsZh: ["移动应用", "笔记写作", "浅深双主题", "阅读舒适"],
  shortTagsEn: ["iOS App", "Notes", "Light and Dark", "Comfortable Reading"],
  goodForZh: ["笔记应用", "写作工具", "知识管理", "日记应用"],
  goodForEn: ["Note Apps", "Writing Tools", "Knowledge Bases", "Journals"],
  notForZh: ["数据大屏", "电商促销", "游戏界面"],
  notForEn: ["Data Wallboards", "Flash-Sale Stores", "Game UIs"],
  summaryZh:
    "近白纸面（#FBFBFB）上是约 28pt 半粗的深色标题和 17pt、27pt 行高的宽松正文，行内用灰色圆角标签和 3pt 色条引用块点缀；深色主题是蓝灰底（#353C44）加天蓝强调（#549CDC）。",
  summaryEn:
    "A near-white page (#FBFBFB) with ~28pt semibold titles and airy 17pt body on a 27pt line, accented by gray pill tags and callouts with a 3pt color bar; the dark theme is blue-gray (#353C44) with a sky-blue accent (#549CDC).",
  openFontAlt: "Figtree + JetBrains Mono",
  fonts: {
    display: "Avenir Next",
    body: "Avenir Next",
    mono: "SF Mono",
    tracking: "0",
    serif: false
  },
  radiusScale: ["5px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-notes",
  ctaLabel: "New Note",
  light: {
    canvas: "#FBFBFB",
    surface: "#ECF3F3",
    elevated: "#DCDCEC",
    border: "#E2E3E3",
    ink: "#110C07",
    muted: "#464646",
    accent: "#3C5474",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#353C44",
    surface: "#343444",
    elevated: "#515464",
    border: "#64646C",
    ink: "#FBFBFB",
    muted: "#A4A8AE",
    accent: "#549CDC",
    accentFg: "#0B0B0C"
  },
  rules: [
    "Keep the writing page on bare #FBFBFB with a 30pt side margin; the note title sits ~50pt under a top bar of two 48pt translucent round buttons.",
    "Set the note title at ~28pt semibold in #110C07, body text at ~17pt regular on a ~27pt line, and section headings inside a note at ~20pt semibold.",
    "Render inline tags as gray (#ECF3F3) full-radius pills, to-do checkboxes as 20pt squares with a 5pt radius, and callouts as a flat tinted block with an 8pt radius and a 3pt colored left bar.",
    "In dark mode switch to a #353C44 canvas with #FBFBFB text and a #549CDC accent; the formatting keyboard uses #515464 keys with a 10pt radius and an 8pt gap."
  ],
  rulesZh: [
    "写作页直接放在 #FBFBFB 画布上，左右边距 30pt；标题在顶栏下约 50pt，顶栏是两个 48pt 的半透明圆形按钮。",
    "笔记标题约 28pt 半粗、颜色 #110C07，正文约 17pt 常规、行高约 27pt，笔记里的小节标题约 20pt 半粗。",
    "行内标签是灰色（#ECF3F3）全圆角胶囊，待办复选框是 20pt 方块、圆角 5pt，引用块是一块平涂浅底、圆角 8pt、左侧 3pt 彩色竖条。",
    "深色主题换成 #353C44 画布、#FBFBFB 文字和 #549CDC 强调色；格式工具栏键盘的按键用 #515464，圆角 10pt，间距 8pt。"
  ],
  antiAiRulesEn: [
    "NEVER add heavy chrome around the page; the writing area is just text on paper with two floating round buttons.",
    "NEVER put shadows on callouts or tags; they are flat tinted shapes.",
    "NEVER tighten body line height below ~1.5; reading comfort is the point.",
    "NEVER use more than one accent in the UI; highlights inside notes may be yellow or colored, controls stay slate or sky blue."
  ],
  antiAiRulesZh: [
    "严禁在页面四周加厚重的界面装饰，写作区就是纸面上的文字加两个悬浮圆形按钮。",
    "严禁给引用块和标签加阴影，它们都是平涂的浅色形状。",
    "严禁把正文行高压到 1.5 倍以下，舒适阅读是核心。",
    "严禁界面控件使用多种强调色；笔记里的高亮可以是黄色或彩色，控件统一用石板蓝或天蓝。"
  ],
  appCapture: {
    ...bearAppScreens,
    ptWidth: 393,
    measuredThemes: ["light", "dark"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FBFBFB", share: "38.2%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#ECF3F3", share: "11.3%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#3C5474", share: "0.5%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#DCDCEC", share: "1.9%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#110C07", share: "1.6%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#E2E3E3", share: "0.7%" },
      { roleZh: "次要字", roleEn: "Muted", cssVar: "--brand-muted", hex: "#464646", share: "0.4%" },
      { roleZh: "深色画布", roleEn: "Dark Canvas", cssVar: "--brand-dark-canvas", hex: "#353C44", share: "45.6%" },
      { roleZh: "深色强调", roleEn: "Dark Accent", cssVar: "--brand-dark-accent", hex: "#549CDC", share: "0.8%" }
    ],
    measuredTypography: [
      {
        level: "Note Title",
        detectedFamily: "Avenir Next",
        freeAlternative: "Figtree",
        size: "28pt",
        weight: "600",
        lineHeight: "34pt",
        tracking: "0",
        cssSnippet: "font-size: 28px; font-weight: 600; line-height: 34px;"
      },
      {
        level: "Section Heading",
        detectedFamily: "Avenir Next",
        freeAlternative: "Figtree",
        size: "20pt",
        weight: "600",
        lineHeight: "26pt",
        tracking: "0",
        cssSnippet: "font-size: 20px; font-weight: 600; line-height: 26px;"
      },
      {
        level: "Body",
        detectedFamily: "Avenir Next",
        freeAlternative: "Figtree",
        size: "17pt",
        weight: "400",
        lineHeight: "27pt",
        tracking: "0",
        cssSnippet: "font-size: 17px; font-weight: 400; line-height: 27px;"
      },
      {
        level: "List Timestamp",
        detectedFamily: "Avenir Next",
        freeAlternative: "Figtree",
        size: "12pt",
        weight: "400",
        lineHeight: "16pt",
        tracking: "0",
        cssSnippet: "font-size: 12px; line-height: 16px; color: var(--brand-muted);"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "待办复选框",
        targetEn: "Checkbox",
        radius: "5pt",
        border: "1.5pt solid #464646",
        shadow: "none",
        extra: "20pt square, 35pt row pitch, 30pt left margin",
        cssSnippet: "width: 20px; height: 20px; border-radius: 5px; border: 1.5px solid #464646;"
      },
      {
        targetZh: "引用块",
        targetEn: "Callout",
        radius: "8pt",
        border: "3pt solid orange on the left edge only",
        shadow: "none",
        extra: "flat tinted fill, 24pt inner padding, full text width",
        cssSnippet: "border-radius: 8px; border-left: 3px solid orange; padding: 16px 24px;"
      },
      {
        targetZh: "顶部圆形按钮",
        targetEn: "Top Round Buttons",
        radius: "9999px",
        border: "1pt solid #E2E3E3",
        shadow: "none",
        extra: "48pt circle back button and a 100pt pill holding info and more",
        cssSnippet: "width: 48px; height: 48px; border-radius: 9999px; border: 1px solid #E2E3E3;"
      },
      {
        targetZh: "格式键盘按键",
        targetEn: "Format Key",
        radius: "10pt",
        border: "none",
        shadow: "none",
        extra: "48pt wide, 40pt tall keys on a #343444 tray, 8pt gap",
        cssSnippet: "width: 48px; height: 40px; border-radius: 10px; background: #515464;"
      }
    ]
  }
};
