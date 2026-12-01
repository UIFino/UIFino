import type { UiStyleSpec } from "@/core/styles";
import { FrostedGlassShowcase } from "./showcase";
import { frostedGlassSpecimenUniverse } from "./specimen-data";

export const frostedGlassStyle: UiStyleSpec = {
  id: "frosted-glass",
  slug: "frosted-glass",
  name: "Glass",
  nameZh: "毛玻璃态",
  group: "expressive",
  primaryTone: "dark",
  scenarios: ["ai-workspace", "landing", "commerce"],
  swatch: ["#090E1A", "#38BDF8"],
  summaryEn:
    "Optical spatial glass surfaces with high-vibrancy backdrop diffusion, crisp 1px specular top rim highlights, and real-world Arctic aurora depth.",
  summaryZh:
    "源于空间计算光学材质：高饱和背景模糊折射叠加 1px 顶部镜面内高光细边与真实极光景深，兼顾轻盈悬浮感与全天候清晰可读。",
  defaultRadius: 16,
  radiusLabelEn: "16px Spatial Capsule",
  radiusLabelZh: "16px 空间流光圆角",
  borderSpec: "1px solid rgba(255,255,255,.18)",
  shadowSpec: "inset 0 1px #fff3, 0 16px 32px",
  surfaceEffect: "frosted-glass",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  dark: {
    canvas: "#090E1A",
    surface: "#121A2E",
    elevated: "#1B2642",
    border: "#2B3B63",
    ink: "#F0F6FF",
    muted: "#94A7C6",
    accent: "#38BDF8",
    accentFg: "#061320"
  },
  light: {
    canvas: "#EDF4FF",
    surface: "#FFFFFF",
    elevated: "#E0ECFF",
    border: "#C3D6F7",
    ink: "#0B1528",
    muted: "#475B7A",
    accent: "#0369A1",
    accentFg: "#FFFFFF"
  },
  goodForEn: [
    "Spatial computing apps, ambient audio sanctuaries, and focus companions",
    "Desktop launcher overlays, media players, and creative AI studios",
    "Modern hardware companion portals showcasing translucent industrial craft"
  ],
  goodForZh: [
    "空间计算界面、自然声景冥想与桌面专注伴侣应用",
    "悬浮命令启动器、无损音乐播放器与创意工作台浮窗",
    "强调光学通透材质的智能音频硬件与穿戴设备官网"
  ],
  notForEn: [
    "Long-form legal contracts or 10,000-row accounting spreadsheets",
    "Low-power e-ink readers or legacy devices without GPU compositing"
  ],
  notForZh: [
    "超长篇幅严肃法律条文或万行级高密财务核算报表",
    "无硬件加速的低功耗墨水屏或老旧办公终端"
  ],
  dosEn: [
    "Float single-pass blurred windows (blur 16–24px, saturate 165%) over rich photographic or aurora depth with a 1px specular top rim.",
    "Modulate glass background tint opacity so foreground text maintains >= 4.5:1 contrast across bright and dark zones."
  ],
  dosZh: [
    "在有色彩层次的真实景深底图上悬浮单层模糊玻璃面板，并配 1px 顶部内高光勾勒镜面边缘。",
    "严格控制玻璃底层明度阻尼，确保文字在极光亮斑或冰川白底上均保持 4.5:1 以上清晰对比。"
  ],
  dontsEn: [
    "Never stack more than two backdrop-filter layers, which causes muddy edges and frame drops.",
    "Avoid flat gray semi-transparent boxes over plain solid backgrounds—glass needs light behind it to refract."
  ],
  dontsZh: [
    "严禁超过两层的毛玻璃嵌套叠加，防止边缘发脏发灰与滚动掉帧。",
    "禁止在纯黑纯白死板底色上硬画半透明灰块，玻璃材质必须有背后光影可折射。"
  ],
  references: [
    "raycast.com",
    "apple.com/visionos",
    "lu.ma",
    "flighty.app"
  ],
  relatedBrandIds: ["raycast", "luma", "flighty", "framer"],
  tags: ["glassmorphism", "frosted-glass", "spatial", "visionos", "aurora", "specular"],
  covers: {
    dark: "/styles/frosted-glass/cover-dark.jpg",
    light: "/styles/frosted-glass/cover-light.jpg",
    enDark: "/styles/frosted-glass/cover-en-dark.jpg",
    enLight: "/styles/frosted-glass/cover-en-light.jpg"
  },
  specimenUniverse: frostedGlassSpecimenUniverse,
  Showcase: FrostedGlassShowcase
};
