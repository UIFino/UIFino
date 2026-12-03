import type { CatalogBrandSpec } from "@/core/design-md";
import { partifulAppScreens } from "./screens";

export const partifulAppSpec: CatalogBrandSpec = {
  id: "partiful-app",
  slug: "partiful.ios",
  name: "Partiful",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/partiful-app/icon.png",
  platformLabel: "iOS · Social",
  category: "Content & Community",
  tags: ["mobile", "ios", "light", "party", "gradient", "expressive"],
  shortTagsZh: ["移动应用", "派对社交", "渐变海报", "表现力强"],
  shortTagsEn: ["iOS App", "Social", "Gradient Posters", "Expressive"],
  goodForZh: ["活动邀请", "派对策划", "社交应用", "创意工具"],
  goodForEn: ["Invitations", "Party Planning", "Social Apps", "Creative Tools"],
  notForZh: ["金融理财", "数据大屏", "企业后台"],
  notForEn: ["Finance Apps", "Data Wallboards", "Admin Consoles"],
  summaryZh:
    "界面几乎只有近黑（#050609）宽体大字和白色圆角面板，色彩全部来自活动海报的渐变主题：约 40pt 粗体活动名、28pt 日期输入行，底部 24pt 圆角抽屉放圆形主题选择。",
  summaryEn:
    "Almost nothing but near-black (#050609) wide display type and white rounded panels, with all color supplied by gradient event themes: ~40pt bold event names, a 28pt date row and a 24pt-radius bottom drawer of round theme swatches.",
  openFontAlt: "Bricolage Grotesque + JetBrains Mono",
  fonts: {
    display: "SF Pro Display",
    body: "SF Pro Text",
    mono: "SF Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "24px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-feed",
  ctaLabel: "View",
  light: {
    canvas: "#FBFBFB",
    surface: "#EDECEC",
    elevated: "#F3F0F8",
    border: "#D2D0D0",
    ink: "#050609",
    muted: "#3C3454",
    accent: "#050609",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#06060A",
    surface: "#17171F",
    elevated: "#132242",
    border: "#22242C",
    ink: "#F5F7F7",
    muted: "#BEBEC8",
    accent: "#F5F7F7",
    accentFg: "#06060A"
  },
  rules: [
    "Let the event poster own the screen: a near-square 393pt wide cover with no frame sits between a 40pt wide-type title field and a 28pt date row; UI around it stays translucent and neutral.",
    "Set the event title at ~40pt bold centered in a 75pt tall field with a 10pt radius, section titles such as Theme at ~20pt semibold, and nav labels (Cancel, Done) at ~17pt.",
    "Keep controls monochrome (#050609 on #FBFBFB, or white on dark art); the only saturated colors are the gradient themes and round 64pt swatches that pick them.",
    "Present secondary flows as a bottom sheet with a ~24pt top radius and a 40pt grab handle, holding round 64pt options and 56pt circular share icons with 11pt labels."
  ],
  rulesZh: [
    "让活动海报占满屏幕：约 393pt 宽、接近正方形、无边框的封面夹在 40pt 宽体标题栏和 28pt 日期行之间，周围界面保持半透明、中性。",
    "活动名约 40pt 粗体，居中放在 75pt 高、圆角 10pt 的输入框里；「主题」这类分组标题约 20pt 半粗；取消、完成等导航文字约 17pt。",
    "控件保持单色（浅底用 #050609，深色海报上用白色）；仅有的高饱和色是渐变主题，以及用来挑选主题的 64pt 圆形色块。",
    "次级流程用底部抽屉：顶部圆角约 24pt、带 40pt 宽的拖动条，里面放 64pt 圆形选项和 56pt 圆形分享图标，图标下是 11pt 文字。"
  ],
  antiAiRulesEn: [
    "NEVER give the app a fixed brand color for buttons and headers; chrome stays black, white or translucent so each event's theme can lead.",
    "NEVER frame the poster inside a bordered card; it is a full-bleed square of artwork.",
    "NEVER set the event title in small body type; titles are ~40pt, bold and wide.",
    "NEVER use square swatches or text lists for themes; they are 64pt circles in a horizontal strip."
  ],
  antiAiRulesZh: [
    "严禁给按钮和标题栏设固定品牌色，界面本身保持黑、白或半透明，让每场活动的主题当主角。",
    "严禁把海报套进带描边的卡片里，它是铺满的方形图片。",
    "严禁用小号正文字体写活动名，标题约 40pt、粗体、偏宽。",
    "严禁用方形色块或文字列表选主题，主题是一排横向滚动的 64pt 圆形。"
  ],
  appCapture: {
    ...partifulAppScreens,
    ptWidth: 430,
    measuredThemes: ["light", "dark"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FBFBFB", share: "31.2%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#EDECEC", share: "7.9%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#F3F0F8", share: "3.9%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#050609", share: "3.5%" },
      { roleZh: "次要字", roleEn: "Muted", cssVar: "--brand-muted", hex: "#3C3454", share: "0.8%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#D2D0D0", share: "0.3%" },
      { roleZh: "淡紫点缀", roleEn: "Lilac Tint", cssVar: "--brand-lilac", hex: "#E8DCF4", share: "2.0%" },
      { roleZh: "深色画布", roleEn: "Dark Canvas", cssVar: "--brand-canvas", hex: "#06060A", share: "6.6%" },
      { roleZh: "深色面板", roleEn: "Dark Panel", cssVar: "--brand-surface", hex: "#17171F", share: "0.6%" }
    ],
    measuredTypography: [
      {
        level: "Event Title",
        detectedFamily: "Wide grotesque (unidentified)",
        freeAlternative: "Bricolage Grotesque",
        size: "40pt",
        weight: "700",
        lineHeight: "46pt",
        tracking: "-0.02em",
        cssSnippet: "font-size: 40px; font-weight: 700; line-height: 46px; letter-spacing: -0.02em;"
      },
      {
        level: "Date Row",
        detectedFamily: "Wide grotesque (unidentified)",
        freeAlternative: "Bricolage Grotesque",
        size: "28pt",
        weight: "500",
        lineHeight: "34pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 28px; font-weight: 500; line-height: 34px;"
      },
      {
        level: "Sheet Title",
        detectedFamily: "Wide grotesque (unidentified)",
        freeAlternative: "Bricolage Grotesque",
        size: "20pt",
        weight: "600",
        lineHeight: "26pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 20px; font-weight: 600; line-height: 26px;"
      },
      {
        level: "Nav Label",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "17pt",
        weight: "500",
        lineHeight: "22pt",
        tracking: "0",
        cssSnippet: "font-size: 17px; font-weight: 500; line-height: 22px;"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "标题输入框",
        targetEn: "Title Field",
        radius: "10pt",
        border: "none",
        shadow: "none",
        extra: "396pt wide, 75pt tall, translucent fill, centered text",
        cssSnippet: "height: 75px; border-radius: 10px; background: rgba(255,255,255,0.12);"
      },
      {
        targetZh: "主题圆形色块",
        targetEn: "Theme Swatch",
        radius: "9999px",
        border: "3pt solid rgba(255, 255, 255, 0.6) when selected",
        shadow: "none",
        extra: "64pt circle, 16pt gap, horizontal scroll strip",
        cssSnippet: "width: 64px; height: 64px; border-radius: 9999px; object-fit: cover;"
      },
      {
        targetZh: "底部抽屉",
        targetEn: "Bottom Sheet",
        radius: "24pt",
        border: "none",
        shadow: "0 -4pt 24pt rgba(0, 0, 0, 0.12)",
        extra: "40pt wide grab handle, 20pt side padding",
        cssSnippet: "border-radius: 24px 24px 0 0; padding: 12px 20px 24px;"
      },
      {
        targetZh: "分享圆形图标",
        targetEn: "Share Icon",
        radius: "9999px",
        border: "none",
        shadow: "none",
        extra: "56pt circle with an 11pt label below",
        cssSnippet: "width: 56px; height: 56px; border-radius: 9999px;"
      }
    ]
  }
};
