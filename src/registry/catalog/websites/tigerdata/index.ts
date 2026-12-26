import type { CatalogBrandSpec } from "@/core/design-md";
import { tigerdataScrapedData } from "./scraped";

export const tigerdataSpec: CatalogBrandSpec = {
  id: "tigerdata",
  slug: "tigerdata.com",
  siteUrl: "https://www.tigerdata.com",
  name: "Tiger Data",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tigerdata/cover.webp",
  logoUrl: "/catalog/tigerdata/logo.svg",
  platformLabel: "Web · Infra",
  category: "Infra",
  tags: ["light", "infra", "postgres", "timeseries", "volt-yellow", "geist"],
  shortTagsZh: ["时序数据库", "黑白荧光黄", "工业硬朗风", "紧凑几何体"],
  shortTagsEn: ["Time-Series DB", "Volt Black", "Industrial Grid", "Geist Type"],
  goodForZh: ["数据库官网", "云基建平台", "开发者定价", "技术文档站"],
  goodForEn: ["Database Site", "Cloud Infra", "Dev Pricing", "Tech Docs"],
  notForZh: ["柔和母婴站", "古典出版网", "甜美零售页"],
  notForEn: ["Soft Care", "Classic Print", "Sweet Retail"],
  summaryZh:
    "硬核工业黑白荧光黄美学（Timescale 新品牌）：以 43.5% 纯白（#FFFFFF）与 20.1% 深炭黑（#101013）高频交替切段，配 80px GeistSans 超紧字距标题与 4px 锐利角，仅在焦点线框与巨标页脚释放荧光黄（#F1FF5C）。",
  summaryEn:
    "Hard-edged industrial PostgreSQL platform aesthetic (formerly Timescale) alternating 43.5% stark #FFFFFF with 20.1% #101013 dark bands, 80px tight-tracked GeistSans headlines, 4px crisp corners, and surgical #F1FF5C volt-yellow highlights.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "4px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "industrial-monochrome-volt-yellow-postgres-platform",
  ctaLabel: "Start a free trial",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#FFFFFF",
    border: "#CCCCD5",
    ink: "#0A0A0C",
    muted: "#52525B",
    accent: "#0A0A0C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101013",
    surface: "#1A1A1D",
    elevated: "#27272A",
    border: "#3F3F46",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#F1FF5C",
    accentFg: "#0A0A0C"
  },
  rules: [
    "Alternate stark #FFFFFF architectural documentation sections with dramatic #101013 dark industrial bands.",
    "Maintain razor-sharp 4px corners across buttons, cards, and brackets — zero puffy pill containers or soft ambient shadows.",
    "Pair ultra-bold tight-tracked GeistSans headlines (80px / -2.4px) with crisp GeistMono labels and metadata.",
    "Keep volt yellow (#F1FF5C) rare and unmistakable, paired exclusively with #0A0A0C dark ink in dark mode or as the signature footer glow."
  ],
  rulesZh: [
    "在纯白（#FFFFFF）技术阅读区与深炭黑（#101013）高反差展示带间凌厉交替。",
    "所有按钮、卡片与角标严格保持 4px 锐利小圆角，杜绝蓬松大圆角与模糊外投影。",
    "大标题采用粗黑紧字距 GeistSans（80px / -2.4px），菜单与数据指标统一配 GeistMono。",
    "荧光黄（#F1FF5C）严格克制点睛，暗色模式仅配 #0A0A0C 黑字或用于页脚品牌光带。"
  ],
  antiAiRulesEn: [
    "NEVER put white text atop bright #F1FF5C volt-yellow fills — contrast collapses instantly.",
    "NEVER soften Tiger Data's industrial 4px precision into bubbly 20px–24px cards.",
    "NEVER replace sharp #CCCCD5 / #3F3F46 hairlines with muddy drop shadows.",
    "NEVER drown light reading flows in continuous neon yellow gradients."
  ],
  antiAiRulesZh: [
    "严禁在亮荧光黄（#F1FF5C）表面上放白字，必须使用 #0A0A0C 深黑字。",
    "严禁用 20px–24px 臃肿圆角气泡破坏 4px 精密工业气质。",
    "严禁用发脏投影替代锐利的 #CCCCD5 / #3F3F46 细线边框。",
    "严禁在正文阅读区大面积铺满荧光黄渐变。"
  ],
  scraped: tigerdataScrapedData
};
