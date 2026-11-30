import type { CatalogBrandSpec } from "@/core/design-md";
import { xataScrapedData } from "./scraped";

export const xataSpec: CatalogBrandSpec = {
  id: "xata",
  slug: "xata.io",
  siteUrl: "https://xata.io",
  name: "Xata",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/xata/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 7L12 14L5 21V7Z" fill="currentColor"/><path d="M23 7L16 14L23 21V7Z" fill="currentColor" opacity="0.65"/></svg>',
  platformLabel: "Web · Branch-Native Postgres for Agents",
  category: "Infra",
  tags: ["infra", "dark", "serif", "pixel", "postgres"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "衬线像素"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Editorial Serif & Pixel"],
  goodForZh: ["数据库分支平台", "开发工具建筑风站", "智能体基建官网", "极客编辑感产品站"],
  goodForEn: ["Branching Database Sites", "Architectural DevTools", "Agentic Infra Portals", "Editorial Tech Landings"],
  notForZh: ["高圆角消费社交", "暖色复古零售站", "柔和粉彩营销页"],
  notForEn: ["Bubbly Social Apps", "Warm Retail Stores", "Pastel Marketing Pages"],
  summaryZh:
    "在深炭黑 #111113 全贯通 1px 建筑细线网格中，大胆将 72px Season Mix 400 人文衬线与发光像素点阵词混排，右侧嵌以靛紫 #7C5CFF 与翠绿 #22C55E 状态点标识的实时 Postgres 分支拓扑树，全站贯彻 0px 绝对锐角与反白按钮，冷峻又极具辨识度。",
  summaryEn:
    "Deep charcoal #111113 1px architectural hairline grid colliding 72px Season Mix 400 editorial serifs with pixel-dot highlights, an indigo-emerald live Postgres branch tree, and razor-sharp 0px geometry.",
  openFontAlt: "Newsreader + Geist + Geist Mono",
  fonts: {
    display: "seasonMix",
    body: "GeistSans",
    mono: "GeistMono",
    tracking: "-0.025em",
    serif: true
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "branch-postgres-architectural-dark",
  ctaLabel: "Get started",
  light: {
    canvas: "#F7F7F8",
    surface: "#FFFFFF",
    elevated: "#EFEFF3",
    border: "#DCDCE2",
    ink: "#111113",
    muted: "#5C5C68",
    accent: "#6142E6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111113",
    surface: "#19191D",
    elevated: "#24242B",
    border: "#27272D",
    ink: "#F5F5F7",
    muted: "#9A9AA6",
    accent: "#7C5CFF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Structure the entire dark #111113 page inside an unbroken 1px #27272D architectural grid with 0px sharp corners on every cell, button, and branch row.",
    "Contrast refined 400-weight editorial serif display titles (Newsreader / Season Mix, 72px) against crisp pixel-dot accents and Geist Mono technical identifiers.",
    "Reserve #7C5CFF electric indigo and #22C55E emerald strictly for live active-branch states and selection outlines while keeping CTA buttons stark monochrome (#F5F5F7 / #111113).",
    "Use subtle square background graph paper behind architectural diagrams to reinforce database topology precision."
  ],
  rulesZh: [
    "全站所有模块、按钮与数据行严格遵循 0px 绝对锐角与贯穿页面的 1px #27272D 深炭建筑细线网格。",
    "用 400 常规字重的优雅人文衬线大标题（72px）与像素点阵词、Geist Mono 分支代号形成强烈跨时代撞击。",
    "将 #7C5CFF 电光靛紫与 #22C55E 活跃翠绿克制在数据库分支状态高亮内，主次行动按钮则坚持高反差黑白单色。",
    "在拓扑图区域底层铺设极低透明度的微型方格图纸底纹，强化工程制图精密感。"
  ],
  antiAiRulesEn: [
    "NEVER round Xata's 0px sharp architectural grid cells or buttons into 12px–24px bubbly SaaS cards.",
    "NEVER replace the 400-weight editorial serif + pixel hybrid headline with generic bold sans-serif gradients.",
    "NEVER flood the dark canvas with purple aurora blurs; confine #7C5CFF strictly to active branch borders and focus highlights.",
    "NEVER break the 1px continuous vertical and horizontal hairline alignment across sections."
  ],
  antiAiRulesZh: [
    "严禁把 Xata 的 0px 锐利建筑网格单元与按钮圆角化为 12px–24px 常规卡片。",
    "严禁把 400 字重衬线混像素点阵主标题替换成平庸的渐变粗无衬线体。",
    "严禁在深炭画布上铺满大面积紫雾弥散光斑，#7C5CFF 仅用于活跃分支边框与状态点亮。",
    "严禁打断贯穿全页的 1px 横纵细线对齐秩序。"
  ],
  scraped: xataScrapedData
};
