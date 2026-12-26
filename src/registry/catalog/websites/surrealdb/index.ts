import type { CatalogBrandSpec } from "@/core/design-md";
import { surrealdbScrapedData } from "./scraped";

export const surrealdbSpec: CatalogBrandSpec = {
  id: "surrealdb",
  slug: "surrealdb.com",
  siteUrl: "https://surrealdb.com",
  name: "SurrealDB",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/surrealdb/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="m12 6.314 5.714 3.165v-1.27L12 5.054c-.85.47-4.957 2.74-5.714 3.157.703.39 8.085 4.467 12.572 6.946v1.264L12 20.209c-1.71-.943-5.15-2.844-6.858-3.79v-3.788L12 16.42l1.144-.632-9.146-5.05v6.316L12 21.472l8-4.42v-2.526L8.57 8.21Zm-8.002.632v2.528l11.428 6.316-3.428 1.896-5.714-3.165v1.27l5.714 3.156c.85-.47 4.957-2.74 5.714-3.157-.703-.39-8.083-4.467-12.57-6.948V7.578L12 3.789c1.707.945 5.148 2.846 6.858 3.789v3.789L12 7.577l-1.144.633L20 13.263V6.946L12 2.526c-.791.438-7.416 4.1-8.002 4.42zM12 0 1.713 5.685v12.63L12 24l10.287-5.682V5.685Zm9.14 17.683L12 22.736l-9.143-5.053V6.317L12 1.264l9.143 5.053z"/></svg>',
  platformLabel: "Web · Multi-Model DB",
  category: "Infra",
  tags: ["infra", "database", "electric-purple", "dark-theme", "geist"],
  shortTagsZh: ["桌面网站", "数据基建", "电紫暗黑风", "多模数据库"],
  shortTagsEn: ["Website", "Infra", "Electric Purple", "Multi-Model"],
  goodForZh: ["多模数据库", "AI记忆库", "文档中心", "发布日志"],
  goodForEn: ["Multi-Model DB", "Agent Memory", "Developer Docs", "Release Logs"],
  notForZh: ["柔和生活", "复古报纸", "医疗问诊"],
  notForEn: ["Soft Lifestyle", "Vintage Print", "Clinical Health"],
  summaryZh:
    "标志性电紫（#651DDD）全幅首屏配 88px 紧排 Geist 大标题与反白胶囊按钮，中段切入纯净白（#FFFFFF）多模架构说明，末段回归深紫黑（#13121A）基准测试与文档中心，充满先锋数据库工程张力。",
  summaryEn:
    "Bold #651DDD electric-purple hero with tight 88px Geist typography and inverted white pills, balanced by bright #FFFFFF architecture chapters and a sleek #13121A dark docs and benchmark frame.",
  openFontAlt: "Geist + JetBrains Mono",
  fonts: {
    display: "Geist Variable",
    body: "Geist Variable",
    mono: "JetBrains Mono Variable",
    tracking: "-0.035em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "electric-purple-multimodel-db",
  ctaLabel: "Explore database",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F5FA",
    elevated: "#ECE8F8",
    border: "#D9D4E8",
    ink: "#061B31",
    muted: "#54586E",
    accent: "#5A18C9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#13121A",
    surface: "#1C1A26",
    elevated: "#272336",
    border: "#3D3852",
    ink: "#FFFFFF",
    muted: "#B8B5C9",
    accent: "#A67DFF",
    accentFg: "#13121A"
  },
  rules: [
    "Lead with confident #651DDD electric-purple full-bleed hero bands anchored by inverted pure-white full-pill CTAs.",
    "Alternate sharp #FFFFFF architectural query modules with sleek #13121A obsidian benchmark and documentation views.",
    "Set monumental 88px 400-weight Geist headlines with tight -0.035em tracking rather than bulky bold fonts.",
    "Pair authentic SurrealQL and CLI commands in JetBrains Mono with fine translucent white borders on dark panels."
  ],
  rulesZh: [
    "首屏以高饱和 #651DDD 电紫全幅压场，搭配反白全圆角胶囊主按钮形成强烈视觉识别。",
    "在纯净白（#FFFFFF）多模架构章节与深紫黑（#13121A）性能/文档视图间利落切换。",
    "采用 400 细重紧字距 88px Geist 大标题（-0.035em），告别厚重臃肿粗黑字。",
    "在暗色面板内以半透明细线边框托起真实的 SurrealQL 与 JetBrains Mono 终端命令。"
  ],
  antiAiRulesEn: [
    "NEVER muddy SurrealDB's crisp #651DDD flat violet bands with washed-out pastel pink blobs.",
    "NEVER replace the light 400-weight tight Geist headlines with heavy shouty sans.",
    "NEVER place low-contrast dark purple text over #13121A obsidian cards.",
    "NEVER drop the pure-white multi-model explanation breaks in long technical scrolls."
  ],
  antiAiRulesZh: [
    "严禁用甜腻浅粉渐变冲淡锐利的 #651DDD 电紫工程块面。",
    "严禁用厚重粗黑体替代标志性的 400 细重紧凑 Geist 大标题。",
    "严禁在深紫黑卡片上直接使用低对比度深紫文字。",
    "严禁省略长技术页面中用来呼吸切换的纯白架构解释章。"
  ],
  scraped: surrealdbScrapedData
};
