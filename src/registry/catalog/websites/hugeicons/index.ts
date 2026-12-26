import type { CatalogBrandSpec } from "@/core/design-md";
import { hugeiconsScrapedData } from "./scraped";

export const hugeiconsSpec: CatalogBrandSpec = {
  id: "hugeicons",
  slug: "hugeicons.com",
  siteUrl: "https://hugeicons.com",
  name: "Hugeicons",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/hugeicons/cover.webp",
  logoUrl: "/catalog/hugeicons/logo.svg",
  platformLabel: "Web · Multi-Style Icon System",
  category: "Design",
  tags: ["light", "icons", "lime-green", "pastel", "clean", "docs"],
  shortTagsZh: ["桌面网站", "设计创意", "青柠图标", "文档清晰"],
  shortTagsEn: ["Website", "Design", "Lime Icons", "Clean Docs"],
  goodForZh: ["图标资产站", "组件文档站", "软件定价页", "更新日志页"],
  goodForEn: ["Icon Libraries", "UI Docs Portals", "SaaS Pricing", "Release Logs"],
  notForZh: ["暗黑游戏站", "新闻门户站", "奢品画报"],
  notForEn: ["Dark Gaming", "News Portals", "Luxury Print"],
  summaryZh:
    "清爽克制的青柠植物系图标库官网：纯净白底（#FFFFFF）搭配淡绿/浅粉/暖米微彩演示卡、紧字距 54px 几何粗体标题，并以 #AFE67F 青柠绿配 #79BD3D 细描边与 #1D3208 深墨绿字构成标志性主按钮。",
  summaryEn:
    "Botanical light-first icon platform pairing #FFFFFF clarity, soft pastel showcase cards, tight 54px geometric bold headlines, and #AFE67F lime buttons framed in crisp #79BD3D borders with #1D3208 ink.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Cera",
    body: "Cera",
    mono: "JetBrains Mono",
    tracking: "-0.031em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "botanical-lime-icon-library",
  ctaLabel: "Explore 66,000+ icons",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F6EE",
    elevated: "#FCFCFC",
    border: "#D2D7CE",
    ink: "#141812",
    muted: "#4B5563",
    accent: "#AFE67F",
    accentFg: "#1D3208"
  },
  dark: {
    canvas: "#11140E",
    surface: "#1A1F16",
    elevated: "#232A1E",
    border: "#343E2D",
    ink: "#F4F7F1",
    muted: "#A6B09E",
    accent: "#AFE67F",
    accentFg: "#141F0A"
  },
  rules: [
    "Keep primary surfaces pure #FFFFFF with ultra-light botanical tint tiles (#F3F6EE sage, #F7EFEE blush, #F1F7FD ice) so stroke-rounded icons read cleanly at small sizes.",
    "Always frame #AFE67F lime primary buttons with a crisp 1px #79BD3D border and deep #1D3208 forest ink (>9:1 WCAG AAA contrast) rather than white text.",
    "Use 8px utility corners on actions and 16px corners on feature specimen cards, maintaining consistent `150ms cubic-bezier(0.4, 0, 0.2, 1)` hover transitions.",
    "Organize technical docs around a 64px top bar and persistent left framework tree covering React, Vue, Flutter, and Figma imports."
  ],
  rulesZh: [
    "主画布稳守 #FFFFFF 纯白，仅在演示卡片上轻敷极浅植物色阶（鼠尾草 #F3F6EE、浅粉 #F7EFEE、冰蓝 #F1F7FD），确保小号图标描边锐利。",
    "#AFE67F 青柠绿主按钮统一搭配 1px #79BD3D 细绿描边与 #1D3208 深林墨绿前景字（对比度超 9:1），严禁配白字融底。",
    "按钮保持 8px 利落圆角，示例容器保持 16px 圆角，悬停统一使用 `150ms cubic-bezier(0.4, 0, 0.2, 1)` 平滑过渡。",
    "技术文档采用 64px 紧凑顶栏配左侧多框架索引树，清晰覆盖 React、Vue、Flutter 与 Figma 接入。"
  ],
  antiAiRulesEn: [
    "NEVER pair bright #AFE67F lime button fills with unreadable white text; always use deep #1D3208 forest ink.",
    "NEVER drown the white icon canvas in heavy purple-blue mesh gradients or drop shadows.",
    "NEVER swap the crisp 1px #79BD3D outlined lime CTAs for flat neon gradient pills.",
    "NEVER mix bloated 28px rounded promo bubbles into the structured docs and changelog timelines."
  ],
  antiAiRulesZh: [
    "严禁在明亮青柠绿 #AFE67F 按钮上叠白字，必须配深墨绿 #1D3208 前景字。",
    "严禁在纯净白底图标库上涂抹蓝紫雾气渐变或脏重黑投影。",
    "严禁把带 1px 翠绿描边的标志性青柠按钮换成廉价发光渐变大胶囊。",
    "严禁在文档与更新日志时间流中插入夸张圆润的营销气泡。"
  ],
  scraped: hugeiconsScrapedData
};
