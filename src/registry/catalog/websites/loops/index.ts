import type { CatalogBrandSpec } from "@/core/design-md";
import { loopsScrapedData } from "./scraped";

export const loopsSpec: CatalogBrandSpec = {
  id: "loops",
  slug: "loops.so",
  siteUrl: "https://loops.so",
  name: "Loops",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/loops/cover.webp",
  logoUrl: "/catalog/loops/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "editorial", "serif", "email", "warm"],
  shortTagsZh: ["桌面网站", "开发工具", "暖纸衬线", "邮件平台"],
  shortTagsEn: ["Website", "DevTools", "Warm Serif", "Email SaaS"],
  goodForZh: ["邮件工具", "工作流页", "定价方案", "更新日志"],
  goodForEn: ["Email Platforms", "Workflow Tools", "SaaS Pricing", "Release Notes"],
  notForZh: ["硬核电竞", "医疗监测", "暗黑终端"],
  notForEn: ["Hardcore Gaming", "Medical Telemetry", "Dark Terminal"],
  summaryZh:
    "温润米白纸感画布（#F9F9F8 / #FDFDFC）结合 Newsreader 人文衬线标题、1px #E9E8E6 暖灰细框与焦橙至深栗红（#C84B11 → #2E0B04）首尾呼应弧线，极富温度感的现代 SaaS 邮件基础设施官网。",
  summaryEn:
    "Warm alabaster canvas (#F9F9F8 / #FDFDFC) pairing Newsreader editorial serif headings, 1px #E9E8E6 warm hairlines, and signature burnt-orange to deep-espresso (#C84B11 to #2E0B04) hero and footer framing.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Newsreader",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "devtools-saas",
  ctaLabel: "Get started",
  light: {
    canvas: "#F9F9F8",
    surface: "#FDFDFC",
    elevated: "#F1F0EF",
    border: "#E9E8E6",
    ink: "#21201C",
    muted: "#63635E",
    accent: "#C84B11",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141210",
    surface: "#1E1B18",
    elevated: "#2A2521",
    border: "#38322C",
    ink: "#F9F9F8",
    muted: "#ABA59C",
    accent: "#F27438",
    accentFg: "#141210"
  },
  rules: [
    "Anchor primary content on warm paper neutrals (#F9F9F8 canvas, #FDFDFC cards, #21201C espresso ink) rather than sterile cold blue-white.",
    "Pair literary Newsreader serif headings (44px H1, 30px H2, -0.02em tracking) with crisp 15px Inter UI copy and subtle tabular monospace timestamps.",
    "Reserve high-energy burnt orange (#C84B11 / #F27438) and deep espresso (#2E0B04) strictly for the framing hero curves, slider handles, and closing footer.",
    "Structure workflow nodes, pricing rows, and changelog entries using 1px #E9E8E6 warm hairlines and crisp 8px–12px corners."
  ],
  rulesZh: [
    "全站基底采用温润米白与暖象牙色系（#F9F9F8 画布、#FDFDFC 卡片、#21201C 暖炭黑字），杜绝冰冷刺眼的纯蓝白。",
    "主副标题采用 Newsreader 人文衬线（44px / 30px，字距 -0.02em），搭配干练 15px Inter 正文与等宽时间戳。",
    "焦橙（#C84B11 / #F27438）与深栗红（#2E0B04）仅克制地落在首屏弧线、定价滑块与底部收尾大卡上。",
    "工作流节点、定价表与更新日志统一用 1px #E9E8E6 暖灰细线分隔，维持 8px–12px 克制圆角。"
  ],
  antiAiRulesEn: [
    "NEVER swap Loops' warm editorial serif + burnt-orange craft for generic cold-indigo Inter SaaS templates.",
    "NEVER saturate the middle workflow cards in bright orange backgrounds; keep cards calm #FDFDFC ivory.",
    "NEVER add heavy floating drop shadows under changelog rows or filter tabs; rely on 1px #E9E8E6 borders.",
    "NEVER use white text on bright light-orange accents; deepen light-mode orange to #C84B11 (>= 4.5:1) or pair #F27438 with #141210."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的冷靛紫无衬线 SaaS 模板覆盖 Loops 的暖纸衬线与焦橙人文气质。",
    "严禁把中段工作流节点铺满高饱和橙底，保持 #FDFDFC 象牙白留白质感。",
    "严禁给更新日志列表或切签按钮叠加厚重投影，只靠 1px #E9E8E6 细线区分层次。",
    "严禁在亮橙色按钮上直接写白字，浅色模式加深至 #C84B11，深色模式配 #141210 深墨字。"
  ],
  scraped: loopsScrapedData
};
