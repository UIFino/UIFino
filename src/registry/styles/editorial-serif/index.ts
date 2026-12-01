import type { UiStyleSpec } from "@/core/styles";
import { EditorialSerifShowcase } from "./showcase";
import { editorialSerifSpecimenUniverse } from "./specimen-data";

export const editorialSerifStyle: UiStyleSpec = {
  id: "editorial-serif",
  slug: "editorial-serif",
  name: "Editorial",
  nameZh: "人文衬线",
  group: "minimal",
  primaryTone: "light",
  scenarios: ["ai-workspace", "docs", "landing"],
  swatch: ["#FAF7F2", "#A64B2A"],
  summaryEn:
    "Warm cotton-parchment canvas (#FAF7F2), literary Instrument Serif headlines, delicate sandstone borders, and kiln-fired terracotta accents crafted for unhurried reading.",
  summaryZh:
    "温润纯棉羊皮纸底色搭配优雅人文衬线大标题、轻柔砂岩细线与陶土红书签点缀，降低长文阅读眩光，营造沉静智识氛围。",
  defaultRadius: 8,
  radiusLabelEn: "8px Organic Paper",
  radiusLabelZh: "8px 温润纸感圆角",
  borderSpec: "1px solid #E4DDD0",
  shadowSpec: "0 2px 12px rgba(42, 34, 24, 0.045)",
  surfaceEffect: "warm-paper",
  fonts: {
    display: "Instrument Serif",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: true
  },
  light: {
    canvas: "#FAF7F2",
    surface: "#FFFDF9",
    elevated: "#F2ECE1",
    border: "#E4DDD0",
    ink: "#1F1C18",
    muted: "#665E52",
    accent: "#A64B2A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#171512",
    surface: "#201D19",
    elevated: "#2A2620",
    border: "#3A342C",
    ink: "#F5F0E6",
    muted: "#A89F91",
    accent: "#E08262",
    accentFg: "#171512"
  },
  goodForEn: [
    "Independent literary quarterlies, essay platforms, and book publishers",
    "Calm research workspaces, knowledge bases, and distraction-free readers",
    "Cultural foundations, craft studios, and natural-history archives"
  ],
  goodForZh: [
    "独立人文季刊、深度非虚构长文专栏与图书出版品牌",
    "注重沉静思考的知识库、文献精读工具与研究型工作台",
    "建筑风物志、手工艺工作室与博物文化机构官网"
  ],
  notForEn: [
    "High-frequency stock trading terminals or real-time ops telemetry walls",
    "Loud flash-sale e-commerce storefronts with dense promotional banners"
  ],
  notForZh: [
    "高频毫秒级刷新的行情交易终端与实时监控大屏",
    "依赖强促销弹窗与高饱和撞色的秒杀型电商卖场"
  ],
  dosEn: [
    "Reserve high-contrast serif display type for titles, drop caps, and pull quotes while keeping UI controls in clean sans-serif.",
    "Maintain warm cotton-paper undertone across every neutral shade and keep paragraph measures around 58–65 characters."
  ],
  dosZh: [
    "衬线体专用于大标题、首字下沉与引言摘录，交互按钮与辅助说明保持清爽无衬线体。",
    "所有背景与边框统一带微暖纸张色温，正文行宽控制在舒适精读尺度并留足呼吸留白。"
  ],
  dontsEn: [
    "Never pair stark #FFFFFF clinical backgrounds or neon cyber accents with literary serif headings.",
    "Avoid mechanical code serial prefixes or cramped multi-column dashboard widgets."
  ],
  dontsZh: [
    "禁止使用刺眼纯白冷灰背景或荧光霓虹色破坏温润纸张质感。",
    "禁止添加生硬的工程编号前缀或拥挤的多维监控小卡片。"
  ],
  references: [
    "claude.ai",
    "worksinprogress.co",
    "press.stripe.com",
    "aeon.co"
  ],
  relatedBrandIds: ["claude", "substack", "ghost", "daylight-computer"],
  tags: ["editorial", "serif", "warm-paper", "parchment", "literary", "terracotta"],
  covers: {
    dark: "/styles/editorial-serif/cover-dark.jpg",
    light: "/styles/editorial-serif/cover-light.jpg",
    enDark: "/styles/editorial-serif/cover-en-dark.jpg",
    enLight: "/styles/editorial-serif/cover-en-light.jpg"
  },
  specimenUniverse: editorialSerifSpecimenUniverse,
  Showcase: EditorialSerifShowcase
};
