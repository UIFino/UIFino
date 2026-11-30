import type { CatalogBrandSpec } from "@/core/design-md";
import { cloudflareWorkersScrapedData } from "./scraped";

export const cloudflareWorkersSpec: CatalogBrandSpec = {
  id: "cloudflare-workers",
  slug: "workers.cloudflare.com",
  siteUrl: "https://workers.cloudflare.com",
  name: "Cloudflare Workers",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cloudflare-workers/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 19.5H21.5C23.4 19.5 25 18 25 16.1C25 14.4 23.8 13 22.1 12.7C21.5 9.4 18.6 7 15.1 7C11.7 7 8.9 9.3 8.2 12.5C6 12.7 4.2 14.5 4.2 16.8C4.2 18.3 5.2 19.5 6.5 19.5Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Global Edge Serverless Compute",
  category: "Infra",
  tags: ["infra", "light", "orange", "blueprint", "serverless"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "暖橙蓝图"],
  shortTagsEn: ["Website", "Infra", "Light-First", "White & Edge Orange"],
  goodForZh: ["边缘计算云官网", "无服务器产品页", "极简工程蓝图站", "API 基础设施门户"],
  goodForEn: ["Edge Compute Sites", "Serverless Product Pages", "Engineering Blueprints", "API Infra Portals"],
  notForZh: ["深暗赛博朋克站", "浓烈艺术画廊", "重投影卡片电商"],
  notForEn: ["Dark Cyberpunk Sites", "Heavy Art Galleries", "Shadow-Heavy Retail"],
  summaryZh:
    "在极度克制的 #FFFFFF / #FDFDFC 工程细格白底上，以 #0A95FF 天蓝虚线节点图直观勾勒全球边缘路由，下方居中 56px 紧凑字阶标题搭配标志性 #FF5E1F 暖橙全胶囊按钮与 1px #F0F0F0 角标网格三列价值条，干净利落宛如精密云网络蓝图。",
  summaryEn:
    "Crisp #FFFFFF / #FDFDFC engineering dot-grid canvas topped by a #0A95FF blue dashed Workers node diagram, centered 56px STK Bureau Sans 500 typography, #FF5E1F warm-orange pill CTAs, and 1px hairline grids.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "STK Bureau Sans",
    body: "STK Bureau Sans",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "edge-blueprint-orange-light",
  ctaLabel: "Start building for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#FDFDFC",
    elevated: "#FFFBF5",
    border: "#F0F0F0",
    ink: "#262626",
    muted: "#666666",
    accent: "#FF5E1F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1B1B1B",
    elevated: "#242424",
    border: "#323232",
    ink: "#F7F7F7",
    muted: "#A3A3A3",
    accent: "#FF5E1F",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Keep the layout predominantly pure #FFFFFF with feather-light 1px #F0F0F0 architectural grid borders and tiny square corner anchor markers.",
    "Pair #FF5E1F Cloudflare warm orange exclusively on full-pill primary CTAs and brand marks with #0A95FF blueprint blue strictly for dashed node-routing diagrams.",
    "Set headlines in 500 medium-weight humanist grotesque (56px H1, -0.025em tracking) with #262626 deep charcoal ink rather than harsh #000000.",
    "Avoid heavy card shadows entirely; rely on hairline rules, #FFFBF5 subtle cream tints, and clean line iconography for visual hierarchy."
  ],
  rulesZh: [
    "页面保持大面积极净 #FFFFFF 白底，以 1px #F0F0F0 细线与微型方形角标锚点编织工程图纸网格。",
    "色彩分工极其清晰：#FF5E1F 暖橙专用于全胶囊主行动键与云标，#0A95FF 蓝图蓝专用于虚线边缘路由节点图示。",
    "标题使用 500 中等字重与 #262626 深炭灰墨色（56px / -0.025em），避免过重黑体带来的压迫感。",
    "彻底抛弃厚重悬浮阴影，凭借细线网格、#FFFBF5 淡暖底色与单色线性图标完成层级划分。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Cloudflare Workers' crisp white blueprint canvas with dark purple gradients or glowing neon meshes.",
    "NEVER mix #FF5E1F orange and #0A95FF blue into a muddy gradient; keep orange on solid pill CTAs and blue inside schematic lines.",
    "NEVER swap the iconic 9999px orange pill primary CTA for a boxy dark rectangle.",
    "NEVER add heavy drop shadows to the 1px #F0F0F0 hairline three-column feature strip."
  ],
  antiAiRulesZh: [
    "严禁在极净工程蓝图白底上叠加大面积暗紫渐变或炫彩光球。",
    "严禁把 #FF5E1F 暖橙与 #0A95FF 蓝图蓝混成渐变色，二者必须在实心按钮与拓扑虚线中各自独立发声。",
    "严禁把标志性的 9999px 暖橙胶囊按钮替换成沉重深黑方框。",
    "严禁给 1px #F0F0F0 三列细线特性条添加厚重模糊阴影。"
  ],
  scraped: cloudflareWorkersScrapedData
};
