import type { CatalogBrandSpec } from "@/core/design-md";
import { kolideScrapedData } from "./scraped";

export const kolideSpec: CatalogBrandSpec = {
  id: "kolide",
  slug: "kolide.com",
  siteUrl: "https://www.kolide.com",
  name: "Kolide",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/kolide/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 466 464" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,464) scale(0.1,-0.1)" fill="#7450F6"><path d="M2280 4614 c-48 -22 -201 -171 -1143 -1112 -799 -799 -1093 -1099 -1110 -1132 -14 -29 -23 -69 -25 -115 -4 -75 -7 -62 163 -695 36 -135 86 -321 111 -415 25 -93 55 -192 66 -218 24 -54 102 -130 151 -146 18 -6 680 -184 1471 -396 l1440 -385 101 0 c94 0 104 2 146 29 24 16 254 240 510 497 439 443 467 472 482 523 30 96 36 64 -136 706 -48 176 -109 403 -136 505 -49 182 -107 399 -217 808 -30 114 -107 400 -170 636 -63 236 -124 446 -135 467 -23 46 -78 103 -119 124 -28 14 -126 41 -930 256 -382 102 -426 107 -520 63z m40 -1914 l0 -390 103 0 104 0 243 390 243 390 379 0 c301 0 378 -3 372 -12 -7 -13 -124 -184 -307 -453 -53 -77 -130 -189 -171 -250 -41 -60 -111 -163 -155 -228 -45 -65 -81 -120 -81 -123 0 -3 139 -226 308 -497 170 -271 332 -529 361 -575 l51 -82 -382 0 -383 1 -289 484 -288 485 -199 0 c-110 0 -199 -3 -199 -7 0 -5 65 -51 145 -103 l145 -95 0 -382 0 -383 -335 0 -335 0 0 920 0 920 -190 95 -190 95 0 95 0 95 525 0 525 0 0 -390z"/></g></svg>',
  platformLabel: "Web · Device Trust",
  category: "Security",
  tags: ["security", "device-trust", "dark-navy", "editorial-art", "human"],
  shortTagsZh: ["安全合规", "设备信任", "深夜靛蓝", "插画叙事"],
  shortTagsEn: ["Security", "Device Trust", "Deep Navy", "Illustrated"],
  goodForZh: ["端点安全官网", "员工安全产品", "技术说明文档", "品牌整合公告"],
  goodForEn: ["Device Trust Sites", "Human-First Security", "Product Docs Hubs", "Acquisition Notices"],
  notForZh: ["冷峻黑客终端", "数据大屏监控", "电商秒杀页"],
  notForEn: ["Dark Hacker Consoles", "Telemetry Wallboards", "Flash-Sale Stores"],
  summaryZh:
    "以深夜蓝（#0D1122）与亮钴蓝（#0364D3）托举极具亲和力的手绘安全插画与珊瑚红撞色首屏，正文回落至清爽 #F6F7F9 浅灰蓝展示 Slack 员工自助修复界面，配 48px 粗体系统无衬线与 10px 圆角按钮，打造温暖人性化的零信任设备安全标杆。",
  summaryEn:
    "Balances a deep-navy (#0D1122) and cobalt (#0364D3) editorial hero featuring coral-red device artwork against airy #F6F7F9 Slack remediation walkthroughs, 48px bold grotesk headlines, and approachable 10px button corners.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "-apple-system",
    body: "-apple-system",
    mono: "JetBrains Mono",
    tracking: "-0.017em",
    serif: false
  },
  radiusScale: ["0px", "8px", "10px", "12px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "human-navy-illustrated-trust",
  ctaLabel: "Try Kolide",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F7F9",
    elevated: "#F4F7FB",
    border: "#DDE5F0",
    ink: "#181B29",
    muted: "#4F5A6E",
    accent: "#0364D3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D1122",
    surface: "#171D35",
    elevated: "#232B4A",
    border: "#364063",
    ink: "#FFFFFF",
    muted: "#B4BED6",
    accent: "#5D3ECE",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Pair a confident deep-navy (#0D1122) hero and footer with generous airy #F6F7F9 / #F4F7FB mid-page stages so security feels respectful, not punitive.",
    "Use bold illustrated storytelling and authentic Slack message screenshots to humanize device-trust compliance workflows.",
    "Keep primary buttons friendly and structured at 10px corner radius and 48px height, alternating cobalt blue (#0364D3) on light and violet (#5D3ECE) on dark.",
    "Maintain relaxed 1.75 body line-height (16px / 28px) across feature explanations and documentation articles."
  ],
  rulesZh: [
    "深夜蓝（#0D1122）首屏页脚搭配大面积柔和浅灰蓝（#F6F7F9 / #F4F7FB）中段，传递尊重员工的友善安全气质。",
    "用大胆插画叙事和真实 Slack 弹窗提醒截图拆解端点合规检查，消解冷冰冰的企业管控压迫感。",
    "主行动按钮统一采用 10px 友好圆角与 48px 高度，浅底配钴蓝（#0364D3）、暗底配电紫（#5D3ECE）。",
    "正文与文档说明保持 1.75 舒朗行高（16px / 28px），显著提升安全政策阅读舒适度。"
  ],
  antiAiRulesEn: [
    "NEVER swap Kolide's friendly editorial illustrations for ominous glowing padlocks or red warning skulls.",
    "NEVER compress the generous 1.75 body line-height into cramped dense SaaS marketing paragraphs.",
    "NEVER replace #0D1122 deep navy with generic flat #000000 black or neon purple blur gradients.",
    "NEVER drop the crisp #0364D3 blue announcement and docs header rhythm that binds marketing to documentation."
  ],
  antiAiRulesZh: [
    "严禁用阴森红色骷髅或发光挂锁替代亲切幽默的手绘安全插画语言。",
    "严禁把舒展的 1.75 正文行高压缩成逼仄拥挤的营销短句堆砌。",
    "严禁把沉稳深夜蓝（#0D1122）替换成死黑纯黑或刺眼霓虹紫渐变背景。",
    "严禁去掉贯穿官网与文档页的 #0364D3 亮钴蓝导航识别锚点。"
  ],
  scraped: kolideScrapedData
};
