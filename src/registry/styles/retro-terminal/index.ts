import type { UiStyleSpec } from "@/core/styles";
import { RetroTerminalShowcase } from "./showcase";
import { retroTerminalSpecimenUniverse } from "./specimen-data";

export const retroTerminalStyle: UiStyleSpec = {
  id: "retro-terminal",
  slug: "retro-terminal",
  name: "Terminal",
  nameZh: "复古终端",
  group: "expressive",
  primaryTone: "dark",
  scenarios: ["dashboard", "docs", "ai-workspace"],
  swatch: ["#050A06", "#22C55E"],
  summaryEn:
    "P31 green-phosphor CRT console (#050A06) paired with continuous greenbar teletype paper in daylight, 0px orthogonal frames, full-monospace cells, and bracketed CLI controls.",
  summaryZh:
    "复刻实验室 P31 磷绿阴极射线屏与白昼绿格电传走纸：0px 直角线框、全等宽字符对齐、微弱扫描线栅格与方括号命令交互。",
  defaultRadius: 0,
  radiusLabelEn: "0px Orthogonal Cell",
  radiusLabelZh: "0px 终端硬直角",
  borderSpec: "1px solid #1C4528",
  shadowSpec: "0 0 0 1px rgba(34,197,94,.14)",
  surfaceEffect: "retro-terminal",
  fonts: {
    display: "JetBrains Mono",
    body: "JetBrains Mono",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  dark: {
    canvas: "#050A06",
    surface: "#09120B",
    elevated: "#0F1E13",
    border: "#1C4528",
    ink: "#D8FBE2",
    muted: "#6BA87D",
    accent: "#22C55E",
    accentFg: "#041208"
  },
  light: {
    canvas: "#EFF5F0",
    surface: "#F8FBF8",
    elevated: "#E3EEE5",
    border: "#B7D1BE",
    ink: "#0B2212",
    muted: "#3F634A",
    accent: "#15803D",
    accentFg: "#FFFFFF"
  },
  goodForEn: [
    "CLI developer tools, compiler docs, and radio/observatory telemetry consoles",
    "Security audit logs, hardware diagnostics, and keyboard-first workspaces",
    "Monospace engineering manifestos and technical research archives"
  ],
  goodForZh: [
    "命令行开发工具、编译器文档与天文/硬件测控终端",
    "安全审计电报流、底层协议诊断台与全键盘极客工作区",
    "追求硬核仪器秩序的工程实验室与技术研究门户"
  ],
  notForEn: [
    "Warm lifestyle e-commerce, wedding photography, or infant care brands",
    "Consumer apps targeting non-technical mainstream audiences"
  ],
  notForZh: [
    "母婴护理、婚庆摄影或温情生活方式消费品牌",
    "面向大众非技术人群的日常政务或通用生活服务应用"
  ],
  dosEn: [
    "Set every heading, control, and readout in fixed-pitch monospace with tabular numbers and [STATUS] tokens.",
    "Cap CRT scanline overlays strictly below 3.5% opacity and use tractor-feed greenbar paper tones in light mode."
  ],
  dosZh: [
    "标题、按钮与状态统一采用全等宽字体、等宽数字对齐与 [方括号] 命令语义。",
    "扫描线纹理严格压在 3.5% 透明度以内，浅色模式切换为护眼淡绿连续电传打印纸。"
  ],
  dontsEn: [
    "Never add heavy neon text-shadow bloom that blurs small monospace characters.",
    "Avoid mixing proportional serif fonts, pastel gradients, or fake decorative serial prefixes."
  ],
  dontsZh: [
    "严禁给正文小字叠加浓重荧光外发光导致字符糊边。",
    "禁止混入衬线字体、粉彩弥散渐变或无实际含义的伪造编号前缀。"
  ],
  references: [
    "usgraphics.com",
    "ghostty.org",
    "planetscale.com",
    "axiom.co"
  ],
  relatedBrandIds: ["planetscale", "axiom", "clickhouse", "nothing"],
  tags: ["retro-terminal", "crt", "phosphor", "monospace", "cli", "greenbar"],
  covers: {
    dark: "/styles/retro-terminal/cover-dark.jpg",
    light: "/styles/retro-terminal/cover-light.jpg",
    enDark: "/styles/retro-terminal/cover-en-dark.jpg",
    enLight: "/styles/retro-terminal/cover-en-light.jpg"
  },
  specimenUniverse: retroTerminalSpecimenUniverse,
  Showcase: RetroTerminalShowcase
};
