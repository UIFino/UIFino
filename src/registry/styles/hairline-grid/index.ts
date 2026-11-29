import type { UiStyleSpec } from "@/core/styles";
import { HairlineGridShowcase } from "./showcase";
import { HairlineGridThumbnail } from "./thumbnail";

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
    "Architectural 1px collapsed structural dividers, 0px sharp corners, crosshair registration marks, monochrome actions, and micro-area acid lime signals.",
  summaryZh:
    "以共享 1px 贯穿细线与十字准星搭建建筑网格，配合 0px 利落直角、黑白高反差主按钮与极小面积荧光信号色，适合精密工程与开发者平台。",
  defaultRadius: 0,
  radiusLabelEn: "0px Architectural Sharp",
  radiusLabelZh: "0px 建筑直角",
  borderSpec: "1px solid #23252C (collapsed structural seams)",
  shadowSpec: "none (pure 1px planar grid hierarchy)",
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
    surface: "#0F1013",
    elevated: "#16171C",
    border: "#23252C",
    ink: "#F4F4F6",
    muted: "#8A8F9E",
    accent: "#D4FF33",
    accentFg: "#09090B"
  },
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F4F4F5",
    border: "#E4E4E7",
    ink: "#09090B",
    muted: "#52525B",
    accent: "#C9F81E",
    accentFg: "#09090B"
  },
  goodForZh: ["开发者基础设施官网", "边缘计算与 API 文档", "工程基准展示页", "精密技术更新日志"],
  goodForEn: ["Developer Infra Landing", "Edge & API Docs", "Engineering Benchmarks", "Technical Changelogs"],
  notForZh: ["情绪化艺术海报", "促销秒杀电商", "亲子娱乐消费应用"],
  notForEn: ["Festive Promo Banners", "Flash-Sale E-commerce", "Playful Consumer Apps"],
  dosZh: [
    "相邻模块采用共享 1px 贯穿分割线无缝拼接，并在关键交点放置 9px 十字准星。",
    "主按钮保持纯粹黑白高反差，将荧光信号色严格控制在 2%～5% 的微徽章与状态点。",
    "所有延迟、版本号与指标数字强制开启等宽数字对齐（tabular-nums）。"
  ],
  dosEn: [
    "Collapse adjacent cells into shared 1px structural seams anchored by subtle 9px corner crosshairs.",
    "Keep primary CTAs strictly monochrome and confine signal lime to 2%–5% micro badges and status dots.",
    "Enable tabular-nums on every latency metric, release hash, and SLA figure."
  ],
  dontsZh: [
    "禁止在亮色模式下把荧光绿压暗成浑浊军绿色并大面积涂满按钮或图表。",
    "禁止将卡片拆散成带阴影的圆角孤岛，或叠加多层彩色背景渐变。"
  ],
  dontsEn: [
    "Never darken signal lime into muddy olive green to fill large buttons or charts in Light mode.",
    "Avoid floating rounded shadow cards or stacking decorative gradients behind structural grids."
  ],
  tags: ["hairline", "grid", "architectural", "0px", "devtools"],
  references: ["vercel.com", "getdesign.md", "linear.app"],
  Showcase: HairlineGridShowcase,
  Thumbnail: HairlineGridThumbnail
};
