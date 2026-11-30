import type { CatalogBrandSpec } from "@/core/design-md";
import { convexScrapedData } from "./scraped";

export const convexSpec: CatalogBrandSpec = {
  id: "convex",
  slug: "convex.dev",
  siteUrl: "https://www.convex.dev",
  name: "Convex",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/convex/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.6 4.2a12 12 0 0 0-12.1 6.4l6.2 3.4a5.6 5.6 0 0 1 7.3-2.6l-1.4-7.2Z" fill="#F3B01C"/><path d="M5.6 12.6a12 12 0 0 0 4.5 13.3l3.6-6.1a5.6 5.6 0 0 1-1.9-7.5l-6.2.3Z" fill="#EE342F"/><path d="M12.2 27.1a12 12 0 0 0 13.7-3.4l-5.7-4.1a5.6 5.6 0 0 1-7.8 1.4l-.2 6.1Z" fill="#8D2676"/></svg>',
  platformLabel: "Web · Reactive Backend",
  category: "Infra",
  tags: ["infra", "light", "warm-sand", "retro-stripe", "typescript"],
  shortTagsZh: ["桌面网站", "数据基建", "暖沙复古", "全栈后端"],
  shortTagsEn: ["Website", "Infra", "Warm Sand", "Retro Stripe"],
  goodForZh: ["实时后端", "开发平台", "全栈工具", "技术官网"],
  goodForEn: ["Reactive Backend", "Developer Cloud", "Full-Stack Tools", "Agent Platforms"],
  notForZh: ["冷淡医疗", "极简纯白", "严肃政务"],
  notForEn: ["Clinical Healthcare", "Sterile White", "Government Portals"],
  summaryZh:
    "深咖首屏舞台（#281D1D）与暖沙米黄主画布（#F6EEDB）强反差拼接，配 900 超粗紧排大标题、黄橙红紫复古赛道色带与全圆角胶囊按钮，兼具复古硬件活力与全栈 TypeScript 工程锐气。",
  summaryEn:
    "High-contrast espresso hero (#281D1D) meeting warm sand canvas (#F6EEDB), anchored by ultra-bold 900-weight tight headlines, a retro amber-crimson-plum stripe, and full-pill CTAs.",
  openFontAlt: "Plus Jakarta Sans + IBM Plex Mono",
  fonts: {
    display: "Neue Haas Grotesk Display",
    body: "GT America",
    mono: "IBM Plex Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["4px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "reactive-backend",
  ctaLabel: "Start building",
  light: {
    canvas: "#F6EEDB",
    surface: "#FFFFF9",
    elevated: "#EDE3CC",
    border: "#D8CEB8",
    ink: "#141414",
    muted: "#473E36",
    accent: "#EE342F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191919",
    surface: "#281D1D",
    elevated: "#362726",
    border: "#4A3A38",
    ink: "#FFFFF9",
    muted: "#C6B9A6",
    accent: "#F3B01C",
    accentFg: "#141414"
  },
  rules: [
    "Stage the hero on deep #281D1D espresso and transition cleanly via the 4-band retro stripe (#F3B01C / #EE342F / #8D2676) onto #F6EEDB warm sand.",
    "Set uppercase hero display type in 900 ultra-bold grotesque with tight 0.85 line-height and -0.04em tracking for poster-like punch.",
    "Use full-pill (9999px) buttons with generous 46px height (#F1F1F1 solid on dark, #141414 solid on sand) alongside crisp 1px bordered CLI prompt boxes.",
    "Render CLI commands, setup prompts, and small boxed section kickers in IBM Plex Mono."
  ],
  rulesZh: [
    "首屏以 #281D1D 深咖为舞台，借由黄橙红紫复古赛道条带自然切入下半程 #F6EEDB 暖沙纸面主画布。",
    "首屏主标采用 900 超粗无衬线全大写字形，行高极度收紧至 0.85、字距 -0.04em，形成工业海报级冲击力。",
    "主行动按钮统一采用 46px 高全圆角胶囊（暗底配 #F1F1F1 浅白，暖沙底配 #141414 炭黑），与 1px 细框 CLI 命令盒并置。",
    "终端安装命令、Agent 提示词与小号方框眉标统一使用 IBM Plex Mono 等宽体。"
  ],
  antiAiRulesEn: [
    "NEVER swap the warm #F6EEDB sand + #281D1D espresso palette for generic cold SaaS indigo-on-white.",
    "NEVER blur the iconic retro racing stripe into a muddy neon mesh gradient; keep each color band razor-crisp.",
    "NEVER use generic lightweight 300-weight headlines in the hero; the 900 ultra-bold compressed silhouette defines Convex.",
    "NEVER bury the copyable CLI command and agent setup prompt below the fold; keep them front-and-center in the hero."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的冷蓝白 SaaS 模板色替换 #F6EEDB 暖沙纸面与 #281D1D 深咖底板。",
    "严禁把复古三色弯带糊化成模糊霓虹光晕渐变，每条色带边缘必须锐利清晰。",
    "严禁在首屏使用纤细轻量标题字重，900 超粗紧排结构是品牌视觉的核心辨识度。",
    "严禁把一键复制 CLI 指令与 Agent 接入命令藏在折叠页下方，首屏即刻可复制上手。"
  ],
  scraped: convexScrapedData
};
