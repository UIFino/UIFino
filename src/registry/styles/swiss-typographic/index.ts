import type { UiStyleSpec } from "@/core/styles";
import { SwissTypographicShowcase } from "./showcase";
import { swissTypographicSpecimenUniverse } from "./specimen-data";

export const swissTypographicStyle: UiStyleSpec = {
  id: "swiss-typographic",
  slug: "swiss-typographic",
  name: "Swiss",
  nameZh: "瑞士排版",
  group: "minimal",
  primaryTone: "light",
  scenarios: ["landing", "docs", "commerce"],
  swatch: ["#F5F3EC", "#C82812"],
  summaryEn:
    "International Typographic Style grounded in warm museum paper, crisp 2px horizontal ink rules, asymmetric column grids, tight grotesk numerals, and functional vermilion signals.",
  summaryZh:
    "源自巴塞尔与苏黎世国际主义排印传统：温润无酸纸底色、醒目的 2px 横向墨线分栏、非对称左对齐栏宽与点睛朱砂红信号。",
  defaultRadius: 0,
  radiusLabelEn: "0px Orthogonal Sheet",
  radiusLabelZh: "0px 印刷正交直角",
  borderSpec: "2px solid #111111 + 1px #C9C5B8",
  shadowSpec: "none",
  surfaceEffect: "swiss-rule",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  light: {
    canvas: "#F5F3EC",
    surface: "#FFFFFF",
    elevated: "#EAE7DD",
    border: "#C9C5B8",
    ink: "#111111",
    muted: "#54514A",
    accent: "#C82812",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111110",
    surface: "#191917",
    elevated: "#242320",
    border: "#33312C",
    ink: "#F5F3EC",
    muted: "#A19D93",
    accent: "#FF4D2E",
    accentFg: "#111110"
  },
  goodForEn: [
    "Architecture practices, design museums, and cultural exhibition portals",
    "Art book publishers, industrial object archives, and editorial monographs",
    "Precision audio/hardware brands valuing objective typographic hierarchy"
  ],
  goodForZh: [
    "建筑事务所、设计美术馆与文化展览门户",
    "艺术出版机构、工业设计馆藏档案与年度研究特辑",
    "推崇客观理性秩序的声学器物与工业硬件官网"
  ],
  notForEn: [
    "Playful casual gaming or sticker-heavy consumer social apps",
    "Soft dreamy wellness interfaces relying on blurred gradients"
  ],
  notForZh: [
    "需要高饱和贴纸与卡通氛围的休闲娱乐社交应用",
    "依赖柔焦渐变与治愈插画的情绪疗愈类产品"
  ],
  dosEn: [
    "Anchor major structural divisions with bold 2px horizontal ink rules and asymmetric column ratios (5:7, 3:9).",
    "Reserve vermilion strictly for functional signals, dates, and primary entry actions (~5% area)."
  ],
  dosZh: [
    "用果断的 2px 横向实线与 5:7、3:9 非对称左对齐栏宽建立版面秩序。",
    "朱砂红严格克制在 5% 面积以内，仅承担关键展讯信号与主行动点。"
  ],
  dontsEn: [
    "Never clutter section headers with meaningless decorative code prefixes or fake serial numbers.",
    "Avoid soft drop shadows, frosted glass blurs, or centered SaaS hero templates."
  ],
  dontsZh: [
    "禁止堆砌无意义的伪造编号前缀，所有编号必须是真实的馆藏号或展期年份。",
    "禁止添加弥散投影、半透明磨砂遮罩或千篇一律的居中对称模板布局。"
  ],
  references: [
    "vitra.com",
    "lars-mueller-publishers.com",
    "kunsthallebasel.ch",
    "teenage.engineering"
  ],
  relatedBrandIds: ["teenage-engineering", "nothing", "cosmos", "daylight-computer"],
  tags: ["swiss", "typographic", "international-style", "vermilion", "editorial-grid"],
  covers: {
    dark: "/styles/swiss-typographic/cover-dark.jpg",
    light: "/styles/swiss-typographic/cover-light.jpg",
    enDark: "/styles/swiss-typographic/cover-en-dark.jpg",
    enLight: "/styles/swiss-typographic/cover-en-light.jpg"
  },
  specimenUniverse: swissTypographicSpecimenUniverse,
  Showcase: SwissTypographicShowcase
};
