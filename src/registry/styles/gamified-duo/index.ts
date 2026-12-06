import type { UiStyleSpec } from "@/core/styles";
import { GamifiedDuoShowcase } from "./showcase";
import { gamifiedDuoSpecimenUniverse } from "./specimen-data";

export const gamifiedDuoStyle: UiStyleSpec = {
  id: "gamified-duo",
  slug: "gamified-duo",
  name: "Gamified Lip",
  nameZh: "闯关厚边",
  group: "playful",
  primaryTone: "light",
  scenarios: ["landing", "community", "commerce"],
  swatch: ["#FFFFFF", "#15803D"],
  summaryEn:
    "Chunky 16px rounded cards, 2px crisp structural outlines, 4px 3D pressable bottom-lip buttons, sunny streak pills, and vibrant emerald quest mechanics.",
  summaryZh:
    "饱满 16px 圆角卡片、2px 利落轮廓线与底部 4px 立体可按压厚边按钮，搭配连胜火苗徽章与高亲和力翡翠绿闯关动线。",
  defaultRadius: 16,
  radiusLabelEn: "16px Bouncy Pill",
  radiusLabelZh: "16px 饱满圆角",
  borderSpec: "2px solid #CBD8E2",
  shadowSpec: "0 4px 0px #CBD8E2",
  surfaceEffect: "tactile-lip",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: false
  },
  light: {
    canvas: "#F6F9FB",
    surface: "#FFFFFF",
    elevated: "#EDF4F8",
    border: "#CBD8E2",
    ink: "#16222C",
    muted: "#4F6373",
    accent: "#15803D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E161D",
    surface: "#15212B",
    elevated: "#1E2E3B",
    border: "#2E4354",
    ink: "#F2F7FA",
    muted: "#95AAB9",
    accent: "#4ADE80",
    accentFg: "#0B2214"
  },
  goodForZh: ["互动教育与语言闯关应用", "习惯养成与健身打卡工具", "轻量化音乐与创意游乐场", "青少年科普互动社区"],
  goodForEn: [
    "Interactive Learning & STEM Quests",
    "Habit & Fitness Streak Apps",
    "Creative Music & Puzzle Toys",
    "Youth & Community Challenges"
  ],
  notForZh: ["严肃司法合同审阅后台", "私人银行高净值财富终端", "重症监护室临床病历台"],
  notForEn: [
    "Legal Contract Repositories",
    "Private Wealth Terminals",
    "Clinical ICU Monitoring"
  ],
  dosZh: [
    "主按钮与互动题卡统一使用零模糊 4px 深色实心底边，并绑定点击向下位移 2px 的物理按压反馈。",
    "用清爽高明度纯白卡片衬托立体 3D 微缩岛屿插画与明黄、天蓝、翠绿糖果色题垫。",
    "把复杂长流程拆解为可见进度条、连胜火苗徽章与即时加分反馈。"
  ],
  dosEn: [
    "Give primary CTAs and interactive pads a crisp 4px solid bottom lip that physically depresses on active tap.",
    "Pair bright airy card surfaces with tactile 3D miniature illustrations and candy-tinted option tiles.",
    "Frame multi-step workflows around visible progress bars, streak flames, and immediate XP feedback."
  ],
  dontsZh: [
    "严禁叠加脏灰高斯弥散阴影破坏实体积木按键的干脆利落感。",
    "严禁堆砌密集小字号长段落或冷冰冰的后台编号前缀。"
  ],
  dontsEn: [
    "Never muddy the crisp toy-key silhouette with blurry gray Gaussian drop shadows.",
    "Avoid walls of tiny body copy or cold mechanical engineering prefixes."
  ],
  tags: ["playful", "gamified", "tactile", "16px", "pressable", "education"],
  references: ["duolingo.com", "brilliant.org", "play.date"],
  relatedBrandIds: ["brilliant", "duolingo-app", "playdate", "partiful-app"],
  covers: {
    dark: "/styles/gamified-duo/cover-dark.jpg",
    light: "/styles/gamified-duo/cover-light.jpg",
    enDark: "/styles/gamified-duo/cover-en-dark.jpg",
    enLight: "/styles/gamified-duo/cover-en-light.jpg"
  },
  specimenUniverse: gamifiedDuoSpecimenUniverse,
  Showcase: GamifiedDuoShowcase
};
