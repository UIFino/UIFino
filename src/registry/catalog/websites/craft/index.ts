import type { CatalogBrandSpec } from "@/core/design-md";
import { craftScrapedData } from "./scraped";

export const craftSpec: CatalogBrandSpec = {
  id: "craft",
  slug: "craft.do",
  siteUrl: "https://www.craft.do",
  name: "Craft",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/craft/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"#030302\"/><path d=\"M15.2 9.2C14.4 8.3 13.3 7.8 12 7.8C9.6 7.8 7.8 9.6 7.8 12C7.8 14.4 9.6 16.2 12 16.2C13.3 16.2 14.4 15.7 15.2 14.8\" stroke=\"#FCF9F7\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>",
  platformLabel: "Web · Tactile Docs, Notes & Tasks",
  category: "Productivity",
  tags: [
    "productivity",
    "light",
    "serif",
    "paper-craft",
    "apple"
  ],
  shortTagsZh: [
    "桌面网站",
    "效率办公",
    "剪纸暖白",
    "衬线手账"
  ],
  shortTagsEn: [
    "Website",
    "Productivity",
    "Paper Craft",
    "Editorial Notes"
  ],
  goodForZh: [
    "笔记手账",
    "创意写作",
    "原生应用",
    "个人效率"
  ],
  goodForEn: [
    "Note Apps",
    "Creative Writing",
    "Apple-Craft Apps",
    "Personal Productivity"
  ],
  notForZh: [
    "暗黑终端",
    "重型财务",
    "高密监控"
  ],
  notForEn: [
    "Dark Terminals",
    "Heavy Finance",
    "Ops Monitoring"
  ],
  summaryZh: "极具苹果原生手工艺质感的暖奶油画布（#FCF9F7），以手撕天蓝剪纸插画舞台托起彩色手账卡片实景窗、66px 紧字距 Untitled Serif 人文衬线主标题、悬浮纯白胶囊顶栏与高饱和柔彩点缀（#B8CAF5 / #9BD8A9 / #FDE99B）展现温暖灵动的文档美学。",
  summaryEn: "Apple-native tactile #FCF9F7 warm-cream canvas combining torn-paper sky collage hero art, colorful macOS note cards, tight 66px Untitled Serif headlines, floating white pill navigation, and gentle pastel highlights (#B8CAF5 / #9BD8A9 / #FDE99B).",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Untitled Serif",
    body: "Untitled Serif",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: true
  },
  radiusScale: [
    "12px",
    "16px",
    "24px",
    "9999px"
  ],
  defaultRadius: "9999px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    52,
    96
  ],
  archetype: "tactile-paper-productivity",
  ctaLabel: "Try Craft Free",
  light: {
    canvas: "#FCF9F7",
    surface: "#FFFFFF",
    elevated: "#F7F7F7",
    border: "#E1E1E1",
    ink: "#030302",
    muted: "#5C5B57",
    accent: "#0087FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111110",
    surface: "#1B1B19",
    elevated: "#262623",
    border: "#353531",
    ink: "#FCF9F7",
    muted: "#A3A29D",
    accent: "#3B9EFF",
    accentFg: "#030302"
  },
  rules: [
    "Float a compact white 9999px pill navigation bar directly over a 24px-rounded torn-paper sky-blue collage hero canvas on a warm #FCF9F7 backdrop.",
    "Set hero and section headlines in tight-tracked 400-weight editorial serif (Newsreader fallback, -0.03em) with italic emphasis for personal warmth ('for your things').",
    "Use pure ink-black #030302 pill CTAs alongside soft tactile pastel accents (#B8CAF5 periwinkle, #9BD8A9 sage, #FDE99B butter yellow) inside document card previews.",
    "Showcase real human creator portraits on colorful paper-cut cards to communicate approachable, personal craft."
  ],
  rulesZh: [
    "在 #FCF9F7 暖奶油底板上用 24px 大圆角手撕纸天空拼贴承接首屏，顶部悬浮纯白全胶囊导航条。",
    "大标题与章节标题统一采用 -0.03em 紧字距 400 字重人文衬线体（平替 Newsreader），用斜体关键词制造手写温度。",
    "核心按钮采用 #030302 纯墨黑全胶囊，文档卡片预览中以天蓝 #B8CAF5、薄荷 #9BD8A9 与鹅黄 #FDE99B 柔彩分区。",
    "以彩色拼贴底的真实创作者肖像卡列阵强化个人笔记与手账温度。"
  ],
  antiAiRulesEn: [
    "NEVER replace Craft's warm #FCF9F7 paper cream and tactile collage art with sterile dark-mode SaaS grids.",
    "NEVER use sharp 0px corners; generous 16px–24px card radii and pill controls define the Apple-native softness.",
    "NEVER heavy-bold the editorial serif headings.",
    "NEVER drown document previews in neon drop shadows; rely on soft warm-paper elevation and pastel tint cards."
  ],
  antiAiRulesZh: [
    "严禁用冰冷暗黑 SaaS 网格取代 Craft 温润的 #FCF9F7 奶油纸感与拼贴手工温度。",
    "严禁采用 0px 尖锐直角，16px–24px 大圆角卡片与胶囊按钮是苹果原生柔和手感的关键。",
    "严禁把 400 常规人文衬线标题加粗成厚重黑体。",
    "严禁给手账文档窗口叠加刺眼霓虹阴影，层次仅靠柔和纸感投影与粉彩内卡界定。"
  ],
  scraped: craftScrapedData
};
