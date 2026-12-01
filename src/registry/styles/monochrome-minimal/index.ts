import type { UiStyleSpec } from "@/core/styles";
import { MonochromeMinimalShowcase } from "./showcase";
import { monochromeMinimalSpecimenUniverse } from "./specimen-data";

export const monochromeMinimalStyle: UiStyleSpec = {
  id: "monochrome-minimal",
  slug: "monochrome-minimal",
  name: "Monochrome",
  nameZh: "极简黑白",
  group: "minimal",
  primaryTone: "dark",
  scenarios: ["landing", "docs", "ai-workspace"],
  swatch: ["#000000", "#FFFFFF"],
  summaryEn:
    "Strictly achromatic #000000 to #FFFFFF contrast ladder with restrained 4px micro-radii, architectural negative space, and solid inverted primary actions.",
  summaryZh:
    "彻底零色相的纯黑白灰阶秩序：克制 4px 微圆角、大面积雕塑级留白与黑白反转实心主按钮，纯粹依靠字重跨度与明暗阶梯建立视觉张力。",
  defaultRadius: 4,
  radiusLabelEn: "4px Precision Micro",
  radiusLabelZh: "4px 克制微圆角",
  borderSpec: "1px solid #262626",
  shadowSpec: "none",
  surfaceEffect: "flat-mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  dark: {
    canvas: "#000000",
    surface: "#0A0A0A",
    elevated: "#141414",
    border: "#262626",
    ink: "#FAFAFA",
    muted: "#8E8E8E",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F2F2F2",
    border: "#E5E5E5",
    ink: "#0A0A0A",
    muted: "#595959",
    accent: "#0A0A0A",
    accentFg: "#FFFFFF"
  },
  goodForEn: [
    "Independent type foundries, architectural studios, and monochrome photography portfolios",
    "Developer platforms, AI workspaces, and technical documentation valuing zero visual noise",
    "Minimalist industrial hardware and luxury monograph storefronts"
  ],
  goodForZh: [
    "独立字体铸造厂、建筑设计事务所与银盐黑白摄影作品集",
    "追求零色彩噪音的开发者工具、智能工作台与技术规范文档",
    "极简工业硬件与限量艺术出版物品牌官网"
  ],
  notForEn: [
    "Multi-series financial heatmaps requiring 6+ distinct categorical colors",
    "Festive children's education or playful casual game portals"
  ],
  notForZh: [
    "必须依赖六种以上彩色图例区分的复杂多维监控热力图",
    "面向低龄儿童教育或节庆促销氛围的娱乐应用"
  ],
  dosEn: [
    "Build hierarchy strictly through font-size jumps, stroke weight, and pure R=G=B grayscale steps.",
    "Use solid inverted fills (#FFFFFF on #000000, #0A0A0A on #FFFFFF) exclusively for primary calls to action."
  ],
  dosZh: [
    "完全依靠字号跨度、字重反差与纯正中性灰阶拉开主次层级。",
    "主操作按钮直接使用黑白反转实心填充，次级按钮退居 1px 细线框。"
  ],
  dontsEn: [
    "Never sneak blue links, neon badges, or tinted shadows into neutral monochrome surfaces.",
    "Avoid low-contrast washed-out body gray below 4.5:1 legibility."
  ],
  dontsZh: [
    "严禁混入默认蓝色链接、彩色装饰徽章或带色相的弥散投影。",
    "禁止正文使用对比度低于 4.5:1 的发虚浅灰字。"
  ],
  references: [
    "vercel.com",
    "resend.com",
    "klim.co.nz",
    "abcdinamo.com"
  ],
  relatedBrandIds: ["vercel", "resend", "ollama", "linear"],
  covers: {
    dark: "/styles/monochrome-minimal/cover-dark.jpg",
    light: "/styles/monochrome-minimal/cover-light.jpg",
    enDark: "/styles/monochrome-minimal/cover-en-dark.jpg",
    enLight: "/styles/monochrome-minimal/cover-en-light.jpg"
  },
  tags: ["monochrome", "black-white", "achromatic", "type-foundry", "minimal"],
  specimenUniverse: monochromeMinimalSpecimenUniverse,
  Showcase: MonochromeMinimalShowcase
};
