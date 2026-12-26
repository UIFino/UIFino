import type { CatalogBrandSpec } from "@/core/design-md";
import { posthogScrapedData } from "./scraped";

export const posthogSpec: CatalogBrandSpec = {
  id: "posthog",
  slug: "posthog.com",
  siteUrl: "https://posthog.com",
  name: "PostHog",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/posthog/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 5L9 5L14 20H7L2 5Z" fill="#1D4AFF"/><path d="M9 5L16 5L21 20H14L9 5Z" fill="#F54E00"/><path d="M16 5L23 5L28 20H21L16 5Z" fill="#F9BD2B"/><path d="M23 5L38 20H28L23 5Z" fill="#111111"/><circle cx="30.5" cy="15.5" r="1.4" fill="#FFFFFF"/></svg>',
  platformLabel: "Web · Product OS & Context Layer",
  category: "DevTools",
  tags: ["devtools", "light", "retro-os", "playful", "analytics"],
  shortTagsZh: ["复古桌面", "暖纸琥珀", "品红标签", "实感按键"],
  shortTagsEn: ["Retro OS", "Warm Parchment", "Magenta Tabs", "Tactile Keys"],
  goodForZh: ["产品分析", "开源工具", "创意官网", "极客社区"],
  goodForEn: ["Product Analytics", "Open-Source Tools", "Playful Brands", "Dev Communities"],
  notForZh: ["严肃银行", "高冷奢品", "暗黑终端"],
  notForEn: ["Formal Banking", "Luxury Fashion", "Stealth Dark Terminals"],
  summaryZh:
    "以复古操作系统桌面与青草壁纸包裹鼠尾草主窗（#D3DAC6）与暖羊皮纸卡片（#FDFDF8 / #EEEFE9），搭配 36px/800 RoundHog 圆润粗标题、实体按压琥珀金按钮（#CD8407）、亮品红标签窗（#B62AD9）与 90 年代光盘盒彩蛋，是开发者工具中极具辨识度的反套路暖色设计语言。",
  summaryEn:
    "Frames a #D3DAC6 sage OS window and warm-parchment (#FDFDF8 / #EEEFE9) cards over meadow wallpaper and desktop shortcut icons, combining 36px/800 RoundHog headlines, tactile #CD8407 amber buttons, vivid #B62AD9 demo tabs, and nostalgic PostHog 3000 box art.",
  openFontAlt: "Plus Jakarta Sans + Source Code Pro",
  fonts: {
    display: "RoundHog",
    body: "RoundHog",
    mono: "Source Code Pro",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 80],
  archetype: "retro-os-devtools",
  ctaLabel: "Get started – free",
  light: {
    canvas: "#EEEFE9",
    surface: "#FDFDF8",
    elevated: "#D3DAC6",
    border: "#BFC1B7",
    ink: "#111827",
    muted: "#65675E",
    accent: "#CD8407",
    accentFg: "#111111"
  },
  dark: {
    canvas: "#141416",
    surface: "#1D1F1B",
    elevated: "#262823",
    border: "#383B33",
    ink: "#F4F1EA",
    muted: "#A6A89E",
    accent: "#EB9D2A",
    accentFg: "#111111"
  },
  rules: [
    "Wrap marketing content inside a warm sage/parchment desktop window (#D3DAC6 / #EEEFE9 / #FDFDF8) flanked by OS shortcut icons and topped by a 56px floating menu bar.",
    "Give primary CTAs tactile mechanical presence: #CD8407 amber fill, #111111 dark ink, 8px radius, and a solid #B17816 bottom border lip that brightens to #EB9D2A on hover.",
    "Use punchy highlighter blocks (sky blue, sage green, warm yellow) and saturated #B62AD9 magenta tabs sparingly to anchor scanning without turning the canvas neon.",
    "Pair candid, self-aware developer copy and real interactive product telemetry (live event tables, AI box plots, GitHub PR diffs) with nostalgic 1990s software box art."
  ],
  rulesZh: [
    "以鼠尾草桌面主窗（#D3DAC6）与暖羊皮纸卡片（#FDFDF8 / #EEEFE9）包裹内容，外侧保留复古桌面快捷图标与 56px 悬浮 OS 顶栏。",
    "核心按钮坚持实体按压机械感：#CD8407 琥珀金底配 #111111 深黑字、8px 圆角及 #B17816 深琥珀底边，悬停提亮至 #EB9D2A。",
    "用荧光笔色块（浅蓝/浅绿/暖黄）高亮关键短语，并以亮品红（#B62AD9）标签窗承接核心交互演示，其余区域保持高可读纸感底板。",
    "把真实可交互的产品遥测界面（实时事件流、AI 箱线图、自动 PR 差异窗）与 90 年代 PostHog 3000 光盘盒彩蛋及直白工程文案融为一体。"
  ],
  antiAiRulesEn: [
    "NEVER swap PostHog's warm #EEEFE9/#FDFDF8 parchment surfaces for cold sterile #FFFFFF or generic dark SaaS gradients.",
    "NEVER flatten primary amber buttons into generic borderless pills; the #B17816 border and tactile bottom lip are core to the retro-hardware feel.",
    "NEVER replace candid, specific developer copy ('97% of companies use PostHog for free') with generic corporate marketing buzzwords.",
    "NEVER remove the crisp #BFC1B7 structural hairlines separating dense tables, box-plot telemetry cards, and OS window chrome."
  ],
  antiAiRulesZh: [
    "严禁把 #EEEFE9 / #FDFDF8 暖羊皮纸与鼠尾草窗口替换成冰冷纯白或千篇一律的暗黑渐变 SaaS 模板。",
    "严禁把琥珀金主按钮抹平为无边框圆胶囊，#B17816 深色边框与机械底边厚度是复古手感的核心锚点。",
    "严禁用空洞的企业级营销黑话替代 PostHog 直白透明的工程师口语与具体免费额度数字。",
    "严禁去掉 #BFC1B7 橄榄灰结构细线，高密度事件流、箱线图与 PR 卡片必须靠清晰边框维持秩序。"
  ],
  scraped: posthogScrapedData
};
