import type { UiStyleSpec } from "@/core/styles";
import { CarbonModularShowcase } from "./showcase";
import { carbonModularSpecimenUniverse } from "./specimen-data";

export const carbonModularStyle: UiStyleSpec = {
  id: "carbon-modular",
  slug: "carbon-modular",
  name: "Carbon Modular",
  nameZh: "碳素栅格",
  group: "system",
  primaryTone: "light",
  scenarios: ["dashboard", "docs", "ai-workspace"],
  swatch: ["#F4F4F4", "#0F62FE"],
  summaryEn:
    "Strict 16-column 0px modular neutral-gray tiles, high-trust #0F62FE cobalt primary actions, contextual batch-action toolbars, and dense tabular data grids.",
  summaryZh:
    "严整十六列零圆角无色相灰阶模块、高信任度标准钴蓝主操作色与批量复选数据大表，代表大型工业制造与企业级系统的工程秩序。",
  defaultRadius: 0,
  radiusLabelEn: "0px Modular Tile",
  radiusLabelZh: "0px 严整直角",
  borderSpec: "1px solid #C6C6C6",
  shadowSpec: "0 1px 2px rgba(15,23,42,0.05)",
  surfaceEffect: "dense-console",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.01em",
    serif: false
  },
  light: {
    canvas: "#F4F4F4",
    surface: "#FFFFFF",
    elevated: "#E8E8E8",
    border: "#C6C6C6",
    ink: "#161616",
    muted: "#525252",
    accent: "#0F62FE",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#161616",
    surface: "#262626",
    elevated: "#333333",
    border: "#474747",
    ink: "#F4F4F4",
    muted: "#A8A8A8",
    accent: "#78A9FF",
    accentFg: "#0B1224"
  },
  goodForZh: ["大型制造 MES 与轨交调度台", "云原生数据库与运维控制台", "企业级 ERP 与资产审计系统", "多层级技术标准文档库"],
  goodForEn: [
    "Industrial MES & Fleet Consoles",
    "Database & Cloud Operations",
    "Enterprise Asset & Audit ERPs",
    "Engineering Standard Portals"
  ],
  notForZh: ["潮流音乐节活动海报", "手工香氛与高定时装画册", "低龄游戏化卡通应用"],
  notForEn: [
    "Indie Music Festival Posters",
    "Haute Couture Lookbooks",
    "Playful Preschool Games"
  ],
  dosZh: [
    "严守 #F4F4F4 画布、#FFFFFF 瓷砖与 #E8E8E8 输入槽的无色相明度阶梯，让 #0F62FE 钴蓝主操作一眼聚焦。",
    "所有模块、工具栏与表格采用 0px 直角与共享 1px 细边框对齐，支持多行勾选浮现批量操作条。",
    "工单编号、物理量纲与时限列全部启用等宽数字右对齐。"
  ],
  dosEn: [
    "Step neutral achromatic layers (#F4F4F4 → #FFFFFF → #E8E8E8) so #0F62FE cobalt actions command clear hierarchy.",
    "Snap tiles, toolbars, and tables to 0px sharp seams with contextual cobalt batch-action headers on row selection.",
    "Right-align numeric SLA windows and sensor tolerances in tabular monospace."
  ],
  dontsZh: [
    "严禁混用大圆角胶囊卡片或大面积彩色渐变背景破坏工业模块拼缝。",
    "严禁在同一页面堆砌多种互相竞争的品牌强调色。"
  ],
  dontsEn: [
    "Never mix bubbly pill cards or decorative pastel gradients into strict 0px modular grids.",
    "Avoid competing secondary accent hues that dilute semantic status indicators."
  ],
  tags: ["system", "carbon", "0px", "enterprise", "modular", "data-table"],
  references: ["carbondesignsystem.com", "clickhouse.com", "twenty.com"],
  relatedBrandIds: ["clickhouse", "cockroachdb", "twenty", "mintlify"],
  covers: {
    dark: "/styles/carbon-modular/cover-dark.jpg",
    light: "/styles/carbon-modular/cover-light.jpg",
    enDark: "/styles/carbon-modular/cover-en-dark.jpg",
    enLight: "/styles/carbon-modular/cover-en-light.jpg"
  },
  specimenUniverse: carbonModularSpecimenUniverse,
  Showcase: CarbonModularShowcase
};
