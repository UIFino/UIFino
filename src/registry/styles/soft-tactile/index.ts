import type { UiStyleSpec } from "@/core/styles";
import { SoftTactileShowcase } from "./showcase";
import { softTactileSpecimenUniverse } from "./specimen-data";

export const softTactileStyle: UiStyleSpec = {
  id: "soft-tactile",
  slug: "soft-tactile",
  name: "Tactile",
  nameZh: "微浮雕",
  group: "expressive",
  primaryTone: "light",
  scenarios: ["ai-workspace", "dashboard", "landing"],
  swatch: ["#EEF1F5", "#0369A1"],
  summaryEn:
    "Matte ceramic industrial surfaces (#EEF1F5) with crisp 1px seam borders, top-edge bevel highlights, recessed readout wells, and 12px keycap controls.",
  summaryZh:
    "素烧哑光陶瓷工业表面，每枚控件兼具 1px 清晰轮廓边、顶边微白倒角高光与内凹槽光影，配合 12px 键帽圆角还原真实指尖按压触感。",
  defaultRadius: 12,
  radiusLabelEn: "12px Ergonomic Keycap",
  radiusLabelZh: "12px 键帽触感圆角",
  borderSpec: "1px solid #D2DCE8",
  shadowSpec: "inset 0 1px #fff, 0 6px 14px",
  surfaceEffect: "soft-tactile",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  light: {
    canvas: "#EEF1F5",
    surface: "#F7F9FC",
    elevated: "#FFFFFF",
    border: "#D2DCE8",
    ink: "#162030",
    muted: "#516178",
    accent: "#0369A1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#12161D",
    surface: "#191F29",
    elevated: "#222A37",
    border: "#2D3748",
    ink: "#EDF2F7",
    muted: "#8FA0B8",
    accent: "#38BDF8",
    accentFg: "#081420"
  },
  goodForEn: [
    "Smart home climate consoles, audio synthesizers, and companion hardware apps",
    "Focused AI workspaces, timer utilities, and tactile desktop control centers",
    "Industrial design brands showcasing physical rotary dials and mechanical switches"
  ],
  goodForZh: [
    "建筑微气候温控、桌面声学合成器与智能硬件配套控制中心",
    "注重实体按键反馈感的智能工作台、专注计时器与效率工具",
    "强调材料肌理与精密工艺的现代工业硬件品牌官网"
  ],
  notForEn: [
    "Long-form newspaper archives or dense multi-thousand-row accounting spreadsheets",
    "Ultra-flat print posters requiring zero elevation cues"
  ],
  notForZh: [
    "超长篇严肃新闻文献库或上千行高密度财务审计大表",
    "追求绝对平面印刷感、彻底排斥光影厚度的纯纸本海报"
  ],
  dosEn: [
    "Always pair top-white inner bevels with a crisp 1px border so controls never blur into the background.",
    "Use convex raised highlights for pressable buttons and recessed inset shadows for gauges and inputs."
  ],
  dosZh: [
    "顶边微白倒角高光必须搭配 1px 清晰边界线，确保任何屏幕下轮廓利落分明。",
    "严格遵守凹凸语义：可按压键帽外凸带轻落地影，读数窗与输入槽内凹带顶部暗影。"
  ],
  dontsEn: [
    "Never revert to mushy, borderless 2020 neumorphism that fails WCAG contrast.",
    "Avoid exaggerated thick drop shadows that make ceramic surfaces look like cheap plastic."
  ],
  dontsZh: [
    "严禁做成无边界、灰蒙蒙糊成一片的旧式拟态。",
    "避免过度夸张的厚重深黑阴影，防止温润陶瓷退化为廉价塑料感。"
  ],
  references: [
    "teenage.engineering",
    "lu.ma",
    "flighty.app",
    "craft.do"
  ],
  relatedBrandIds: ["teenage-engineering", "luma", "flighty", "craft"],
  covers: {
    dark: "/styles/soft-tactile/cover-dark.jpg",
    light: "/styles/soft-tactile/cover-light.jpg",
    enDark: "/styles/soft-tactile/cover-en-dark.jpg",
    enLight: "/styles/soft-tactile/cover-en-light.jpg"
  },
  tags: ["tactile", "ceramic", "hardware", "bevel", "keycap", "industrial"],
  specimenUniverse: softTactileSpecimenUniverse,
  Showcase: SoftTactileShowcase
};
