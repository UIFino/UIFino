import type { UiStyleSpec } from "@/core/styles";
import { ClassicFolioShowcase } from "./showcase";
import { classicFolioSpecimenUniverse } from "./specimen-data";

export const classicFolioStyle: UiStyleSpec = {
  id: "classic-folio",
  slug: "classic-folio",
  name: "Classic Folio",
  nameZh: "古典书卷",
  group: "editorial",
  primaryTone: "light",
  scenarios: ["docs", "landing", "commerce"],
  swatch: ["#F7F3EA", "#8A5E1D"],
  summaryEn:
    "Warm ivory cotton-rag pages, burnished 1px gilt chapter rules, classical serif display proportions, and hardcover colophon tables inspired by collector book presses.",
  summaryZh:
    "温暖象牙纯棉书页底、细金章节分割线与居中典籍衬线字阶，融合精装书脊陈列与页边校勘批注的藏书级出版质感。",
  defaultRadius: 4,
  radiusLabelEn: "4px Bookboard Corner",
  radiusLabelZh: "4px 书匣微圆角",
  borderSpec: "1px solid #D5C9B4",
  shadowSpec: "inset 0 1px 0 rgba(255,255,255,0.75)",
  surfaceEffect: "gilt-folio",
  fonts: {
    display: "Newsreader",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.015em",
    serif: true
  },
  light: {
    canvas: "#F7F3EA",
    surface: "#FCF9F2",
    elevated: "#EDE6D8",
    border: "#D5C9B4",
    ink: "#1E1A16",
    muted: "#5E5549",
    accent: "#8A5E1D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14120F",
    surface: "#1C1915",
    elevated: "#26221C",
    border: "#3B342A",
    ink: "#F4EFE6",
    muted: "#AA9F8E",
    accent: "#E0BA6A",
    accentFg: "#14120F"
  },
  goodForZh: ["独立出版社与精品书局", "长篇思想期刊与深度专栏", "博物馆善本数字展厅", "人文研究机构门户"],
  goodForEn: [
    "Collector Book Presses",
    "Longform Literary Journals",
    "Museum Rare-Book Archives",
    "Humanities Research Institutes"
  ],
  notForZh: ["高频秒级量化交易台", "霓虹电竞赛事直播间", "强促销倒计时秒杀会场"],
  notForEn: [
    "High-Frequency Trading Desks",
    "Neon Esports Tournaments",
    "Flash-Sale Countdown Funnels"
  ],
  dosZh: [
    "使用温润象牙棉纸底色配衬线大标题与斜体署名，以 40px 哑光细金横线克制切分章回。",
    "保留首字下沉、62 字舒适阅读行宽与可开关的页边校勘批注，营造真实翻书呼吸感。",
    "用精装亚麻书脊色标与印张规格表承载结构信息，避免现代后台式彩色胶囊堆砌。"
  ],
  dosEn: [
    "Pair warm unbleached cotton-paper surfaces with serif display titles, italic bylines, and 40px gilt chapter hairlines.",
    "Use drop caps, a comfortable 62-character reading measure, and toggleable outer-gutter marginalia.",
    "Present edition metadata as classical bookbindery colophons rather than noisy SaaS status badges."
  ],
  dontsZh: [
    "严禁在亮色纸面上涂抹刺眼荧光黄或冷白高眩光背景破坏纸张温润度。",
    "严禁在章节标题上方堆砌机械式斜杠编号或使用全大写粗黑无衬线促销按钮。"
  ],
  dontsEn: [
    "Never pair stark #FFFFFF blue-glare backgrounds or neon yellow fills against classical serif typography.",
    "Avoid mechanical slash-numbered section prefixes or loud all-caps sans-serif promo buttons."
  ],
  tags: ["editorial", "folio", "serif", "bookcraft", "gilt", "ivory"],
  references: ["press.stripe.com", "worksinprogress.co", "every.to"],
  relatedBrandIds: ["stripe-press", "works-in-progress", "substack", "ghost"],
  covers: {
    dark: "/styles/classic-folio/cover-dark.jpg",
    light: "/styles/classic-folio/cover-light.jpg",
    enDark: "/styles/classic-folio/cover-en-dark.jpg",
    enLight: "/styles/classic-folio/cover-en-light.jpg"
  },
  specimenUniverse: classicFolioSpecimenUniverse,
  Showcase: ClassicFolioShowcase
};
