import type { CatalogBrandSpec } from "@/core/design-md";
import { duolingoAppScreens } from "./screens";

export const duolingoAppSpec: CatalogBrandSpec = {
  id: "duolingo-app",
  slug: "duolingo.ios",
  name: "Duolingo",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/duolingo-app/icon.png",
  platformLabel: "iOS · Education",
  category: "Education",
  tags: ["mobile", "ios", "light", "learning", "green", "playful"],
  shortTagsZh: ["移动应用", "教育学习", "浅色主调", "圆润可爱"],
  shortTagsEn: ["iOS App", "Education", "Light-First", "Playful Chunky"],
  goodForZh: ["语言学习", "刷题练习", "儿童教育", "打卡习惯"],
  goodForEn: ["Language Learning", "Quiz Practice", "Kids Education", "Habit Streaks"],
  notForZh: ["金融理财", "专业工具", "沉稳企业端"],
  notForEn: ["Finance Apps", "Pro Tools", "Serious Enterprise"],
  summaryZh:
    "纯白画布（#FCFCFC）配深灰字（#4D4D4D）和一抹草绿（#56CC04）：24pt 粗圆体题干、约 174pt 宽的选项卡片带 2pt 灰边和 4pt 厚的底边，顶部是圆头进度条。",
  summaryEn:
    "A white canvas (#FCFCFC) with charcoal type (#4D4D4D) and one grass green (#56CC04): 24pt bold rounded prompts, ~174pt option cards with a 2pt gray border and a 4pt thick bottom edge, and a round-capped progress bar on top.",
  openFontAlt: "Rubik + JetBrains Mono",
  fonts: {
    display: "DIN Next Rounded",
    body: "DIN Next Rounded",
    mono: "SF Mono",
    tracking: "0",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-quiz",
  ctaLabel: "Continue",
  light: {
    canvas: "#FCFCFC",
    surface: "#ECFCFC",
    elevated: "#DDF4FC",
    border: "#E4E4E4",
    ink: "#4D4D4D",
    muted: "#4D4D4D",
    accent: "#56CC04",
    accentFg: "#0B0B0C"
  },
  dark: {
    canvas: "#141414",
    surface: "#242424",
    elevated: "#2E2E2E",
    border: "#3A3A3A",
    ink: "#FCFCFC",
    muted: "#9A9A9A",
    accent: "#56CC04",
    accentFg: "#0B0B0C"
  },
  rules: [
    "Keep every lesson screen on the bare #FCFCFC canvas with a 20pt side margin; one prompt at ~24pt bold sits ~40pt under a thin top bar holding a close icon, a green progress bar and a pink counter.",
    "Draw answer options as ~174pt wide, ~198pt tall cards with a 16pt radius, a 2pt #E4E4E4 border and a 4pt thicker bottom edge; the selected card turns light blue (#DDF4FC) with a blue border and blue label.",
    "Reserve green (#56CC04) for progress, correct answers and the main action; other bright hues (orange, blue, pink, yellow) only appear on mascots, badges and counters.",
    "Use rounded sans type in #4D4D4D at ~24pt bold for prompts, ~19pt regular for answer labels and ~14pt for speech bubbles; word chips are 16pt-radius pills with a 2pt border."
  ],
  rulesZh: [
    "每个练习页都在空白的 #FCFCFC 画布上，左右边距 20pt；约 24pt 的粗体题干放在顶栏下约 40pt 处，顶栏是关闭图标、绿色进度条和粉色计数。",
    "答案选项做成约 174pt 宽、198pt 高的卡片，圆角 16pt，2pt 的 #E4E4E4 描边，底边再厚 4pt；选中后卡片变浅蓝（#DDF4FC），描边和文字变蓝。",
    "绿色（#56CC04）只给进度、答对和主按钮；橙、蓝、粉、黄等亮色只出现在吉祥物、徽章和计数上。",
    "字体用圆体无衬线，颜色 #4D4D4D：题干约 24pt 粗体，选项文字约 19pt 常规，对话气泡约 14pt；词语小块是 16pt 圆角、2pt 描边的胶囊。"
  ],
  antiAiRulesEn: [
    "NEVER flatten option cards to a hairline outline; each has a 2pt border plus a visibly thicker 4pt bottom edge so it looks pressable.",
    "NEVER use sharp corners or thin weights; every control has a 12pt+ radius and type is bold or regular rounded sans.",
    "NEVER use green for decoration; it only marks progress, success and the primary action.",
    "NEVER replace the mascot and flat illustrations with stock photos or gradients; art is flat, outlined-free and high-saturation."
  ],
  antiAiRulesZh: [
    "严禁把选项卡片压成一条细描边，每张都要有 2pt 描边加明显更厚的 4pt 底边，看起来能按下去。",
    "严禁用尖角或细字重，所有控件圆角 12pt 以上，字体用圆体粗体或常规。",
    "严禁把绿色用作装饰，它只表示进度、成功和主操作。",
    "严禁用实拍图或渐变替代吉祥物和扁平插画，插画是平涂、无描边、高饱和。"
  ],
  appCapture: {
    ...duolingoAppScreens,
    ptWidth: 414,
    measuredThemes: ["light"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FCFCFC", share: "75.4%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#ECFCFC", share: "3.0%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#E4E4E4", share: "3.9%" },
      { roleZh: "选中底", roleEn: "Selection", cssVar: "--brand-selection", hex: "#DDF4FC", share: "1.2%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#4D4D4D", share: "0.9%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#56CC04", share: "0.8%" },
      { roleZh: "辅助橙", roleEn: "Orange", cssVar: "--brand-orange", hex: "#FC9404", share: "0.7%" }
    ],
    measuredTypography: [
      {
        level: "Prompt",
        detectedFamily: "DIN Next Rounded",
        freeAlternative: "Rubik",
        size: "24pt",
        weight: "700",
        lineHeight: "30pt",
        tracking: "0",
        cssSnippet: "font-size: 24px; font-weight: 700; line-height: 30px; color: var(--brand-ink);"
      },
      {
        level: "Answer Label",
        detectedFamily: "DIN Next Rounded",
        freeAlternative: "Rubik",
        size: "19pt",
        weight: "400",
        lineHeight: "24pt",
        tracking: "0",
        cssSnippet: "font-size: 19px; font-weight: 400; line-height: 24px;"
      },
      {
        level: "Speech Bubble",
        detectedFamily: "DIN Next Rounded",
        freeAlternative: "Rubik",
        size: "14pt",
        weight: "400",
        lineHeight: "20pt",
        tracking: "0",
        cssSnippet: "font-size: 14px; line-height: 20px;"
      },
      {
        level: "Counter",
        detectedFamily: "DIN Next Rounded",
        freeAlternative: "Rubik",
        size: "17pt",
        weight: "700",
        lineHeight: "20pt",
        tracking: "0",
        cssSnippet: "font-size: 17px; font-weight: 700; line-height: 20px;"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "选项卡片",
        targetEn: "Option Card",
        radius: "16pt",
        border: "2pt solid #E4E4E4",
        shadow: "0 4pt 0 #E4E4E4",
        extra: "174pt wide, 198pt tall, 20pt side margin, 12pt gap",
        cssSnippet: "width: 174px; height: 198px; border-radius: 16px; border: 2px solid #E4E4E4; box-shadow: 0 4px 0 #E4E4E4;"
      },
      {
        targetZh: "进度条",
        targetEn: "Progress Bar",
        radius: "9999px",
        border: "none",
        shadow: "none",
        extra: "17pt tall, fills from the left in green over a gray track",
        cssSnippet: "height: 17px; border-radius: 9999px; background: #E4E4E4;"
      },
      {
        targetZh: "喇叭按钮",
        targetEn: "Audio Button",
        radius: "12pt",
        border: "none",
        shadow: "0 4pt 0 rgba(0, 0, 0, 0.18)",
        extra: "44pt square blue tile with a white speaker icon",
        cssSnippet: "width: 44px; height: 44px; border-radius: 12px; box-shadow: 0 4px 0 rgba(0,0,0,0.18);"
      }
    ]
  }
};
