import type { CatalogBrandSpec } from "@/core/design-md";
import { tanaScrapedData } from "./scraped";

export const tanaSpec: CatalogBrandSpec = {
  id: "tana",
  slug: "tana.inc",
  siteUrl: "https://tana.inc",
  name: "Tana",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tana/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 240 300" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M120 120V180H0V0L120 120Z" fill="currentColor" fill-opacity="0.22"/><path d="M120 120L0 0H240L120 120Z" fill="currentColor" fill-opacity="0.45"/><path d="M120 300L0 180H240L120 300Z" fill="currentColor" fill-opacity="0.45"/><path d="M120 120V300L240 180V0L120 120Z" fill="currentColor"/></svg>',
  platformLabel: "Web · SaaS",
  category: "Productivity",
  tags: ["light", "warm-editorial", "meetings", "espresso", "photography"],
  shortTagsZh: ["桌面网站", "效率办公", "浅色主调", "暖调纪实"],
  shortTagsEn: ["Website", "Productivity", "Light-First", "Warm Editorial"],
  goodForZh: ["知识工作台", "会议代理", "企业协作", "四档定价"],
  goodForEn: ["AI Knowledge Workspaces", "Meeting Agent Platforms", "B2B Team Alignment", "4-Tier SaaS Pricing"],
  notForZh: ["荧光赛博", "电商大促", "游戏社区"],
  notForEn: ["Neon Cyberpunk", "Flash-Sale Retail", "Gaming Communities"],
  summaryZh:
    "暖白纸感画布（#FBFBFB）与亚麻米色（#EDEAE4）托底，穿插深咖黑（#1A1816）纪实会议摄影舞台、反色主推定价卡与紧实 600 字重 Tana Grotesk 编辑排版，高级人文 B2B 效率美学。",
  summaryEn:
    "Warm paper #FBFBFB and linen #EDEAE4 surfaces balanced by rich #1A1816 dark-espresso editorial photography, inverted dark highlight tiers, and poised 600-weight grotesque typography.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Tana Grotesk",
    body: "Tana Grotesk",
    mono: "ui-monospace",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "20px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Get started free",
  light: {
    canvas: "#FBFBFB",
    surface: "#FFFEFE",
    elevated: "#EDEAE4",
    border: "#DFDBD3",
    ink: "#0C0805",
    muted: "#5E5852",
    accent: "#1A1816",
    accentFg: "#FFFEFE"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#1A1816",
    elevated: "#2C2A28",
    border: "#3A3734",
    ink: "#FFFEFE",
    muted: "#A8A29A",
    accent: "#EDEAE4",
    accentFg: "#0C0805"
  },
  rules: [
    "Anchor the light interface in warm neutrals (#FBFBFB canvas, #EDEAE4 linen blocks, #0C0805 espresso ink) instead of cold pure gray and clinical blue.",
    "Lead the hero and closing pilot chapters with atmospheric warm-toned editorial photography overlaid with crisp #FFFEFE display type and floating dark product widgets.",
    "Set H1 (44px) and H2 (40px) in 600-weight grotesque (DM Sans fallback) at -0.01em tracking, keeping section hierarchy restrained rather than oversized.",
    "Distinguish featured pricing tiers (Business) and the closing footer via complete surface inversion (#1A1816 dark espresso card with #FFFEFE CTA) and clean 1px #DFDBD3 matrix hairlines."
  ],
  rulesZh: [
    "浅色界面坚持使用暖白（#FBFBFB）、亚麻米（#EDEAE4）与深咖墨（#0C0805）暖色阶，避免生冷工程灰蓝。",
    "首屏与团队场景段采用高质感暖棕纪实会议摄影作为大圆角底图，正面叠加纯白大标题与暗色实时软件浮窗。",
    "H1（44px）与 H2（40px）采用克制的 600 字重无衬线（开源平替 DM Sans）配 -0.01em 微收字距，凸显杂志专栏般的沉稳节奏。",
    "定价页通过将 Business 推荐档整卡反转为 #1A1816 深咖黑卡配合 1px #DFDBD3 细线对账表制造焦点，零多余徽章装饰。"
  ],
  antiAiRulesEn: [
    "NEVER apply cold purple-cyan AI gradients, glowing robot badges, or neon sparkles onto the warm #FBFBFB editorial canvas.",
    "NEVER use generic blue SaaS primary buttons where crisp #1A1816 espresso or #FFFEFE inverse 10px-radius buttons define the brand.",
    "NEVER swap authentic editorial meeting photography for flat pastel corporate Memphis illustrations.",
    "NEVER bloat section headings to 80px+ shouting scales; preserve Tana's calm 40px–44px editorial proportion."
  ],
  antiAiRulesZh: [
    "严禁在暖白纪实画布（#FBFBFB）上套用冷冰冰的紫青 AI 渐变、发光机器人图标或闪星装饰。",
    "严禁用千篇一律的科技蓝按钮替代品牌标志性的 #1A1816 深咖黑与 #FFFEFE 反差纯白 10px 圆角按钮。",
    "严禁用扁平孟菲斯卡通插画取代真实温暖的人物会议纪实摄影。",
    "严禁把章节标题盲目放大至 80px 以上喧宾夺主，保持 40px–44px 的克制出版物字阶比例。"
  ],
  scraped: tanaScrapedData
};
