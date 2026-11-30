import type { CatalogBrandSpec } from "@/core/design-md";
import { devinScrapedData } from "./scraped";

export const devinSpec: CatalogBrandSpec = {
  id: "devin",
  slug: "devin.ai",
  siteUrl: "https://devin.ai",
  name: "Devin",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/devin/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="9.5" stroke="currentColor" stroke-width="2"/><circle cx="11" cy="12.5" r="1.5" fill="currentColor"/><circle cx="17" cy="12.5" r="1.5" fill="currentColor"/><path d="M10.5 17H17.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Autonomous AI Software Engineer (Cognition)",
  category: "AI & LLM",
  tags: ["ai", "light", "minimal", "monochrome", "agentic"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "极净黑白工作台"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Minimal Monochrome UI"],
  goodForZh: ["自主编程智能体官网", "反浮夸产品直出首屏", "极简黑白效率工具站", "实景工作台展示页"],
  goodForEn: ["Autonomous Coding Agents", "Product-First Minimal Heroes", "Monochrome Dev Tools", "Live Workspace Showcases"],
  notForZh: ["重炫酷光效营销页", "高饱和彩绘游戏站", "情绪浓烈品牌故事站"],
  notForEn: ["Flashy Neon Landing Pages", "Saturated Gaming Portals", "High-Drama Brand Stories"],
  summaryZh:
    "以反浮夸的极致克制定义下一代自主研发智能体审美：纯白 #FFFFFF / #FCFCFC 画布与 52px 超轻量顶栏下，不靠巨幅标题喧哗，而是用左对齐 36px skandia 常规体宣言与纯黑 #000000 全圆角胶囊按钮，将绝大部分首屏留给清爽三栏实景浅色 Devin 任务、Slack 与 PR 差异工作台，仅以微末 #317CFF 状态蓝精准提亮交互。",
  summaryEn:
    "Anti-hype monochrome precision for an autonomous software engineer: a #FFFFFF/#FCFCFC canvas and 52px whisper-light header pair a calm 36px regular left-aligned headline and #000000 pill CTA with a full-bleed live light-mode Devin workspace, accented only by surgical #317CFF utility blue.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "skandia",
    body: "skandia",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "anti-hype-monochrome-agent-workspace-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FCFCFC",
    elevated: "#F4F4F5",
    border: "#E5E7EB",
    ink: "#191919",
    muted: "#363636",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0E10",
    surface: "#17171A",
    elevated: "#222226",
    border: "#2E2E34",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Embrace deliberate anti-hype scale: use a calm 36px regular-weight left-aligned hero headline instead of shouting 80px bold display text, letting the live software UI do the convincing.",
    "Keep the entire chrome monochrome (#FFFFFF, #FCFCFC, #191919, #000000) and reserve #317CFF utility blue strictly for live status indicators or interactive accents inside the product preview.",
    "Pair a whisper-quiet 52px header and 9999px full-pill #000000 primary buttons with crisp 12px hairline-bordered (#E5E7EB) workspace frames.",
    "Show authentic multi-pane engineering workflows (Slack threads, PR diffs, enterprise SSO tasks) directly above the fold instead of abstract marketing graphics."
  ],
  rulesZh: [
    "刻意反浮夸控制字号：首屏仅以 36px 常规字重左对齐标题沉稳发声，不堆砌 80px 粗体口号，让真实智能体工作台本身说话。",
    "外围页面严格贯彻黑白纯度（#FFFFFF / #FCFCFC / #191919 / #000000），仅在产品预览内部微末使用 #317CFF 状态蓝标识活跃节点。",
    "52px 超轻量顶栏配 9999px 纯黑全胶囊按钮，与 12px 细灰框（#E5E7EB）实景工作台形成干脆利落的几何对照。",
    "首屏即刻露出 Slack 协作、PR 代码差异与企业任务卡等真实工程切片，绝不用抽象科幻插画敷衍。"
  ],
  antiAiRulesEn: [
    "NEVER replace Devin's calm 36px left-aligned monochrome restraint with booming dark-mode neon-purple AI hype.",
    "NEVER swap the authentic light-mode task/PR workspace preview for generic glowing robot illustrations.",
    "NEVER introduce rainbow gradients or heavy drop shadows onto the #FFFFFF / #FCFCFC canvas.",
    "NEVER bloat the 52px header with megamenus, promo banners, or noisy badges."
  ],
  antiAiRulesZh: [
    "严禁把克制冷静的 36px 左对齐黑白美学改成喧闹的暗黑霓虹紫 AI 营销模板。",
    "严禁把真实浅色任务与 PR 工作台预览换成俗套发光机器人或抽象粒子特效。",
    "严禁在极净 #FFFFFF / #FCFCFC 画布上添加彩色渐变背景或浓重投影。",
    "严禁在 52px 超轻顶栏上堆砌巨型下拉菜单、促销横幅或花哨角标。"
  ],
  scraped: devinScrapedData
};
