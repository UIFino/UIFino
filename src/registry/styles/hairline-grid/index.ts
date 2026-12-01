import type { UiStyleSpec } from "@/core/styles";
import { HairlineGridShowcase } from "./showcase";
import { hairlineGridSpecimenUniverse } from "./specimen-data";

export const hairlineGridStyle: UiStyleSpec = {
  id: "hairline-grid",
  slug: "hairline-grid",
  name: "Hairline",
  nameZh: "细线网格",
  group: "minimal",
  primaryTone: "dark",
  scenarios: ["landing", "dashboard", "docs"],
  swatch: ["#09090B", "#D4FF33"],
  summaryEn:
    "Collapsed 1px architectural blueprint seams, 45° hatched engineering gutters, crosshair registration marks, monochrome CTAs, and precision optical lime signals.",
  summaryZh:
    "以共享 1px 坍缩细线、45° 斜纹工程边距轨道与精密十字准星构筑建筑图纸秩序，搭配高反差单色主按钮与微面积激光信号色。",
  defaultRadius: 0,
  radiusLabelEn: "0px Architectural Sharp",
  radiusLabelZh: "0px 建筑直角",
  borderSpec: "1px solid #232730",
  shadowSpec: "inset 0 1px 0 rgba(255,255,255,0.04)",
  surfaceEffect: "hairline",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.03em",
    serif: false
  },
  dark: {
    canvas: "#09090B",
    surface: "#0E1014",
    elevated: "#161920",
    border: "#232730",
    ink: "#F4F5F7",
    muted: "#8B92A2",
    accent: "#D4FF33",
    accentFg: "#09090B"
  },
  light: {
    canvas: "#F6F7F8",
    surface: "#FFFFFF",
    elevated: "#EFEFF2",
    border: "#DFE2E7",
    ink: "#09090B",
    muted: "#525866",
    accent: "#C8F916",
    accentFg: "#09090B"
  },
  goodForZh: ["精密仪器与工业硬件官网", "研发基础设施门户", "工程实测工作台", "高密度技术规范手册"],
  goodForEn: [
    "Precision Hardware & Optics",
    "Engineering Infrastructure",
    "Live Telemetry Workbenches",
    "Technical Spec Manuals"
  ],
  notForZh: ["节日促销大促会场", "儿童游戏娱乐社区", "强情绪化潮流海报"],
  notForEn: ["Festive Flash-Sale Campaigns", "Playful Kids Communities", "Loud Streetwear Posters"],
  dosZh: [
    "相邻模块采用 gap-px 共享 1px 结构细线严丝合缝拼接，并在图纸过梁交点放置 9px 十字准星与等宽坐标。",
    "采用「高对比主句 + 柔和次色副句」双色阶内联大标题，搭配影棚级器物视觉或精细 1px 等轴测线框图。",
    "主操作按钮保持纯粹黑白高反差，将高明度荧光激光色严格收束在 2%～4% 的锁相焦点与微标牌上。"
  ],
  dosEn: [
    "Collapse adjacent cells into shared 1px blueprint seams flanked by 45° hatched rails and 9px corner crosshairs.",
    "Pair dual-tone inline display headlines with studio hardware renders or precision 1px isometric CAD schematics.",
    "Keep primary CTAs strictly monochrome and confine luminous laser lime to 2%–4% lock indicators and micro pills."
  ],
  dontsZh: [
    "严禁在亮色模式下把荧光激光绿压暗成浑浊泥巴绿并涂满大按钮或整块背景。",
    "严禁拿十几个空白小方格或粗糙的灰条充当页面视觉主角，也不要叠加廉价霓虹外发光。"
  ],
  dontsEn: [
    "Never muddy luminous signal lime into olive green to fill large primary buttons or chart backgrounds in Light mode.",
    "Avoid using empty CSS placeholder squares as focal points or adding blurry neon drop shadows behind structural grids."
  ],
  tags: ["hairline", "blueprint", "architectural", "0px", "precision", "hardware"],
  references: ["tailwindcss.com", "linear.app", "nothing.tech", "planetscale.com"],
  relatedBrandIds: ["linear", "vercel", "nothing", "planetscale"],
  covers: {
    dark: "/styles/hairline-grid/cover-dark.jpg",
    light: "/styles/hairline-grid/cover-light.jpg",
    enDark: "/styles/hairline-grid/cover-en-dark.jpg",
    enLight: "/styles/hairline-grid/cover-en-light.jpg"
  },
  specimenUniverse: hairlineGridSpecimenUniverse,
  Showcase: HairlineGridShowcase
};
