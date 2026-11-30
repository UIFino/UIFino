import type { CatalogBrandSpec } from "@/core/design-md";
import { flyIoScrapedData } from "./scraped";

export const flyIoSpec: CatalogBrandSpec = {
  id: "fly-io",
  slug: "fly.io",
  siteUrl: "https://fly.io",
  name: "Fly.io",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/fly-io/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 3C9.92 3 5 7.7 5 13.5c0 4.9 3.45 9.02 8.15 10.18L14.5 28h3l1.35-4.32C23.55 22.52 27 18.4 27 13.5 27 7.7 22.08 3 16 3Z" fill="#7C3AED"/><path d="M16 6.2c-4.2 0-7.5 3.1-7.5 7.3 0 3.7 2.55 6.8 6.1 7.65h2.8c3.55-.85 6.1-3.95 6.1-7.65 0-4.2-3.3-7.3-7.5-7.3Z" fill="#C4B5FD"/><circle cx="16" cy="13.5" r="3" fill="#281950"/></svg>',
  platformLabel: "Web · Edge Compute",
  category: "Infra",
  tags: ["infra", "light", "serif", "illustrated", "lavender"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "插画衬线"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Editorial Serif"],
  goodForZh: ["边缘云站", "技术长文", "算价定价", "开发平台"],
  goodForEn: ["Edge Cloud", "Technical Essays", "Usage Pricing", "Agent Sandboxes"],
  notForZh: ["严肃金融", "极简黑白", "电商促销"],
  notForEn: ["Strict Banking", "Monochrome Minimal", "Flash-Sale E-Commerce"],
  summaryZh:
    "淡丁香紫云海画布（#F1F2F9 / #FAF8FF）配温暖 Mackinac 衬线标题、手绘热气球科幻插画、悬浮白胶囊导航与珊瑚红（#F86D60）主按钮，兼具复古书卷幽默感与硬核微虚机工程气质。",
  summaryEn:
    "Airy periwinkle-lavender canvas (#F1F2F9/#FAF8FF) paired with Mackinac serif headlines, whimsical hand-drawn sky illustrations, floating nav pill, and coral-red (#F86D60) CTAs.",
  openFontAlt: "Fraunces + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Mackinac",
    body: "Fricolage Grotesque",
    mono: "ui-monospace",
    tracking: "-0.03em",
    serif: true
  },
  radiusScale: ["8px", "16px", "24px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "edge-cloud",
  ctaLabel: "Start free",
  light: {
    canvas: "#FAF8FF",
    surface: "#FFFFFF",
    elevated: "#F1F2F9",
    border: "#E4DEF7",
    ink: "#281950",
    muted: "#5B4F78",
    accent: "#F86D60",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191034",
    surface: "#1E1442",
    elevated: "#281C54",
    border: "#382A6B",
    ink: "#FAF8FF",
    muted: "#A39AC1",
    accent: "#F86D60",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Use #281950 deep plum-indigo instead of neutral black for headings and body anchors across #FAF8FF/#F1F2F9 lavender grounds.",
    "Pair expressive medium-weight editorial serif display headings (Mackinac / Fraunces, 52px & 44px, -0.03em tracking) with crisp geometric sans body copy.",
    "Reserve #F86D60 coral-red with a subtle #FCB9B2 inset highlight ring strictly for primary pill CTAs (Start free / Sign Up).",
    "Contrast airy illustrated light hero bands against deep #191034 midnight-indigo hardware-security sections further down the page."
  ],
  rulesZh: [
    "浅色画布统一采用 #FAF8FF 与 #F1F2F9 柔和淡紫调，正文与主标题使用深靛紫 #281950 替代生硬纯黑。",
    "大标题（52px / 44px）采用温和书卷衬线体（开源平替 Fraunces），收紧至 -0.03em 字距，辅以斜体紫高亮关键词。",
    "珊瑚红 #F86D60 仅用于全圆角主行动按钮（配 1.5px #FCB9B2 内高光描边），与全站柔和紫阶形成明快对比。",
    "页面上半段保持云端轻盈插画质感，下半段自然切入 #191034 深午夜紫硬件隔离架构带增强工程分量。"
  ],
  antiAiRulesEn: [
    "NEVER replace the warm editorial serif + hand-drawn ink-wash aesthetic with generic dark neon gradients or glossy 3D isometric servers.",
    "NEVER use pure #000000 black shadows on lavender cards; tint card shadows with rgba(40, 25, 80, 0.14).",
    "NEVER clutter the floating center navbar pill with search bars or multi-row mega badges; keep 6 clean single-word links.",
    "NEVER hide per-second vCPU/RAM pricing behind sales gates; keep tabular pricing tables transparent and scannable."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的赛博紫黑霓虹渐变或光滑 3D 机房插画替代复古手绘墨线插画与人文衬线字阶。",
    "严禁在淡紫卡片上叠加脏灰纯黑阴影，卡片投影统一掺入 #281950 靛紫色相（rgba(40,25,80,0.14)）。",
    "严禁给居中悬浮胶囊导航塞入繁杂搜索框与角标，保持 6 枚干脆单词链接与右侧双键胶囊。",
    "严禁隐藏底层算力单价，定价页必须透明呈现按秒计费与等宽对齐的资源价目表。"
  ],
  scraped: flyIoScrapedData
};
