import type { UiStyleSpec } from "@/core/styles";
import { AmberRadarShowcase } from "./showcase";
import { amberRadarSpecimenUniverse } from "./specimen-data";

export const amberRadarStyle: UiStyleSpec = {
  id: "amber-radar",
  slug: "amber-radar",
  name: "Amber Radar",
  nameZh: "琥珀雷达",
  group: "cyber",
  primaryTone: "dark",
  scenarios: ["dashboard", "ai-workspace", "landing"],
  swatch: ["#080807", "#FFB020"],
  summaryEn:
    "Zero-glare obsidian cockpit decks, 590nm phosphor amber tabular monospace readouts, polar azimuth range rings, and crisp tactical avionics reticles.",
  summaryZh:
    "纯黑吸光战术底板配 590nm 暖琥珀橙等宽数字读数、极坐标方位扫描刻度环与高敏锁定准星，兼具暗夜护目与硬核航电秩序。",
  defaultRadius: 4,
  radiusLabelEn: "4px Bezel Chamfer",
  radiusLabelZh: "4px 航电倒角",
  borderSpec: "1px solid #30291D",
  shadowSpec: "inset 0 1px 0 rgba(255,176,32,0.14)",
  surfaceEffect: "amber-hud",
  fonts: {
    display: "Geist Mono",
    body: "Geist Mono",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: false
  },
  dark: {
    canvas: "#080807",
    surface: "#11100D",
    elevated: "#1B1813",
    border: "#30291D",
    ink: "#F6F1E7",
    muted: "#9E937E",
    accent: "#FFB020",
    accentFg: "#080807"
  },
  light: {
    canvas: "#F3F0E8",
    surface: "#FCFBF7",
    elevated: "#E8E3D6",
    border: "#CFC7B6",
    ink: "#14120E",
    muted: "#5A5347",
    accent: "#B85600",
    accentFg: "#FFFFFF"
  },
  goodForZh: ["航空航天与无人机领航台", "工业巡检与雷达遥测终端", "实时运维告警调度屏", "硬核硬件仪器官网"],
  goodForEn: [
    "Aviation & UAV Telemetry",
    "Radar & Robotics Consoles",
    "Incident Dispatch Wallboards",
    "Precision Defense & Sensor Hardware"
  ],
  notForZh: ["母婴生活消费电商", "婚庆摄影画廊", "轻松插画风儿童绘本"],
  notForEn: [
    "Baby & Lifestyle Retail",
    "Wedding Photography Galleries",
    "Soft Pastel Storybook Apps"
  ],
  dosZh: [
    "以纯黑暖炭灰底承载高对比银白主读数，将高明度琥珀色精准用于锁定准星、方位环与主触发器。",
    "所有航向、距离、频率与时刻统一启用 tabular-nums 等宽对位，确保数值跳变时不抖动。",
    "浅色模式切换为低眩光纸质航图暖白配深焦糖航电橙，避免浅底亮黄发虚。"
  ],
  dosEn: [
    "Anchor warm silver-ivory readouts on deep obsidian panels and reserve luminous 590nm amber for active reticles and locks.",
    "Enforce tabular-nums monospace alignment across every bearing, range, frequency, and timestamp column.",
    "Shift Light mode to low-glare aviation chart ivory with high-contrast burnt international orange."
  ],
  dontsZh: [
    "严禁混入刺眼荧光紫粉霓虹渐变或模糊大面积外发光污染仪器读数。",
    "严禁在标题上方堆砌无实际物理量纲的假编号前缀。"
  ],
  dontsEn: [
    "Never pollute tactical amber instrumentation with blurry magenta-cyan cyberpunk glow or decorative gradients.",
    "Avoid meaningless mechanical numbering prefixes above panel titles."
  ],
  tags: ["cyber", "radar", "amber", "avionics", "monospace", "telemetry"],
  references: ["flighty.com", "axiom.co", "planetscale.com"],
  relatedBrandIds: ["flighty", "axiom", "planetscale", "tailscale"],
  covers: {
    dark: "/styles/amber-radar/cover-dark.jpg",
    light: "/styles/amber-radar/cover-light.jpg",
    enDark: "/styles/amber-radar/cover-en-dark.jpg",
    enLight: "/styles/amber-radar/cover-en-light.jpg"
  },
  specimenUniverse: amberRadarSpecimenUniverse,
  Showcase: AmberRadarShowcase
};
