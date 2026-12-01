import type { UiStyleSpec } from "@/core/styles";
import { BentoModularShowcase } from "./showcase";
import { bentoModularSpecimenUniverse } from "./specimen-data";

export const bentoModularStyle: UiStyleSpec = {
  id: "bento-modular",
  slug: "bento-modular",
  name: "Bento",
  nameZh: "模块便当",
  group: "expressive",
  primaryTone: "dark",
  scenarios: ["landing", "dashboard", "commerce"],
  swatch: ["#0D0F14", "#7C3AED"],
  summaryEn:
    "Interlocking 2×2, 2×1, 1×2, and 1×1 keynote bento compartments with concentric 16px/10px corner radii, subtle top inner rim highlights, and electric-violet focal callouts.",
  summaryZh:
    "源于硬件发布会规格矩阵：跨行跨列严密咬合的模块化分格卡片、外 16px 内 10px 同心圆角与电光紫焦点舱，一格打透一个核心卖点。",
  defaultRadius: 16,
  radiusLabelEn: "16px Concentric Cell",
  radiusLabelZh: "16px 同心分格圆角",
  borderSpec: "1px solid #262B3B",
  shadowSpec: "inset 0 1px 0 rgba(255,255,255,.06)",
  surfaceEffect: "bento-ring",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  dark: {
    canvas: "#0D0F14",
    surface: "#151821",
    elevated: "#1D212E",
    border: "#262B3B",
    ink: "#F4F5F8",
    muted: "#949BB0",
    accent: "#7C3AED",
    accentFg: "#FFFFFF"
  },
  light: {
    canvas: "#F2F4F8",
    surface: "#FFFFFF",
    elevated: "#E8ECF4",
    border: "#DCE1ED",
    ink: "#11131A",
    muted: "#555D70",
    accent: "#6D28D9",
    accentFg: "#FFFFFF"
  },
  goodForEn: [
    "Flagship hardware launch pages, camera/audio spec walls, and keynote summaries",
    "Multi-feature product overviews, personal portfolios, and modular dashboards",
    "Changelog highlights and AI capability matrices needing instant visual scannability"
  ],
  goodForZh: [
    "旗舰硬件新品发布页、精密影像/声学规格展示墙与年度亮点总览",
    "多功能模块产品首页、创作者作品集名片墙与紧凑概览工作台",
    "需要一眼扫完核心指标的版本更新日志与功能矩阵页"
  ],
  notForEn: [
    "Continuous long-form literary essays or narrative book chapters",
    "Multi-step wizard forms requiring strict single-column top-to-bottom focus"
  ],
  notForZh: [
    "需要沉浸连贯阅读的万字长文散文或在线书籍章节",
    "强调严格单列线性填写顺序的复杂长表单审批流"
  ],
  dosEn: [
    "Keep outer tile radius (16px) and nested inner radius (10px) strictly concentric with uniform 12–16px gutters.",
    "Dedicate each bento cell to one focal number, studio visual, or micro-interaction so every row closes flush."
  ],
  dosZh: [
    "严格保持外层卡片（16px）与内嵌图片/按钮（10px）同心圆角及均匀槽距。",
    "坚持「一格一焦点」纪律，确保跨行跨列拼装后每行严丝合缝不留残缺空洞。"
  ],
  dontsEn: [
    "Never cram three unrelated widgets into a single cell or leave awkward orphan grid holes at row ends.",
    "Avoid mixing 0px sharp inner corners inside 16px rounded bento tiles."
  ],
  dontsZh: [
    "严禁往单个便当盒里硬塞多个杂乱主题，或在行尾留下缺角空洞。",
    "禁止在外层 16px 圆角卡片内部直接放置突兀的 0px 尖角色块。"
  ],
  references: [
    "apple.com",
    "chroniclehq.com",
    "framer.com",
    "linear.app"
  ],
  relatedBrandIds: ["framer", "linear", "raycast", "flighty"],
  tags: ["bento", "modular", "apple-keynote", "concentric", "violet", "hardware"],
  covers: {
    dark: "/styles/bento-modular/cover-dark.jpg",
    light: "/styles/bento-modular/cover-light.jpg",
    enDark: "/styles/bento-modular/cover-en-dark.jpg",
    enLight: "/styles/bento-modular/cover-en-light.jpg"
  },
  specimenUniverse: bentoModularSpecimenUniverse,
  Showcase: BentoModularShowcase
};
