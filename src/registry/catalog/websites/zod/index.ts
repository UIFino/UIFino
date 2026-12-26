import type { CatalogBrandSpec } from "@/core/design-md";
import { zodScrapedData } from "./scraped";

export const zodSpec: CatalogBrandSpec = {
  id: "zod",
  slug: "zod.dev",
  siteUrl: "https://zod.dev",
  name: "Zod",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/zod/cover.webp",
  logoUrl: "/catalog/zod/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "typescript", "docs", "fumadocs", "minimal"],
  shortTagsZh: ["开发工具", "类型校验", "极简文档", "洋红点睛"],
  shortTagsEn: ["DevTools", "Schema Lib", "Minimal Docs", "Magenta Accent"],
  goodForZh: ["开源文档站", "SDK手册页", "开发者文档", "技术指南页"],
  goodForEn: ["OSS Docs", "SDK Manuals", "Dev Guides", "API Reference"],
  notForZh: ["电商促销页", "美食杂志网", "暗黑游戏站"],
  notForEn: ["Promo Retail", "Food Zines", "Dark Gaming"],
  summaryZh:
    "采用现代 Fumadocs 三栏极简架构，以 83.5% 纸白（#FAFAFA）与 13.7% 纯白（#FFFFFF）构建零干扰高密度文档阅读环境，仅在版本角标与重点链接处轻点一抹克制的洋红（#B81481）。",
  summaryEn:
    "Built on a serene Fumadocs three-column layout spanning 83.5% soft paper (#FAFAFA) and 13.7% crisp #FFFFFF surfaces, reserving rare #B81481 magenta highlights strictly for version chips and active states.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "10px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "serene-fumadocs-minimal-typescript-validation",
  ctaLabel: "Search Ctrl K",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#E5E5E5",
    ink: "#0A0A0A",
    muted: "#666666",
    accent: "#B81481",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0B",
    surface: "#141416",
    elevated: "#1F1F23",
    border: "#323238",
    ink: "#FAFAFA",
    muted: "#A3A3AB",
    accent: "#F264C1",
    accentFg: "#0A0A0B"
  },
  rules: [
    "Anchor reading ergonomics in a quiet #FAFAFA outer shell framing crisp #FFFFFF code cards with 1px #E5E5E5 hairlines and zero drop shadows.",
    "Reserve magenta (#B81481) strictly for small version badges (Zod 4), active nav highlights, and subtle hover affordances.",
    "Keep typography restrained (30px H1, 24px H2, 14px Inter prose) paired with clean JetBrains Mono keyboard chips and syntax blocks.",
    "Offer immediate Ctrl+K search inside the sidebar/header rather than cluttering documentation pages with oversized marketing hero banners."
  ],
  rulesZh: [
    "以柔和纸白（#FAFAFA）外框衬托纯白（#FFFFFF）代码卡与 1px #E5E5E5 发丝边，零多余阴影干扰阅读。",
    "洋红（#B81481）严格克制用于版本徽标、侧栏激活态与轻量悬停反馈。",
    "保持冷静紧凑的文档字阶（30px H1 / 24px H2 / 14px 正文），快捷键与代码统一采用 JetBrains Mono。",
    "将 Ctrl+K 搜索直接嵌入工具栏，摒弃浮夸营销大首屏，实现零摩擦查阅。"
  ],
  antiAiRulesEn: [
    "NEVER bloat Zod's quiet docs-first shell with giant gradient hero banners or animated 3D blobs.",
    "NEVER flood full sections with saturated #B81481 magenta — keep accent share under 1%.",
    "NEVER wrap documentation callouts or sponsor tiles in heavy dark drop shadows.",
    "NEVER substitute crisp Inter + JetBrains Mono hierarchy with decorative display serifs."
  ],
  antiAiRulesZh: [
    "严禁用浮夸渐变营销大首屏或动态 3D 气泡破坏冷静克制的文档架构。",
    "严禁大面积铺满洋红 #B81481，全站强调色面积须严格控制在极低比例。",
    "严禁给代码提示框与赞助商徽标区堆叠沉重黑灰投影。",
    "严禁在工具文档的 Inter + JetBrains Mono 秩序中混入花哨装饰衬线体。"
  ],
  scraped: zodScrapedData
};
