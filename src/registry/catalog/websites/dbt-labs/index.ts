import type { CatalogBrandSpec } from "@/core/design-md";
import { dbtLabsScrapedData } from "./scraped";

export const dbtLabsSpec: CatalogBrandSpec = {
  id: "dbt-labs",
  slug: "getdbt.com",
  siteUrl: "https://www.getdbt.com",
  name: "dbt Labs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/dbt-labs/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.9004 9.3763a8.1488 8.1488 0 0 0-3.0421-3.1206l1.7708.8385a10.2874 10.2874 0 0 1 3.74 3.0007l3.234-5.9295a2.8546 2.8546 0 0 0-.0611-2.9604C22.7566.0371 21.2112-.3409 19.9754.3327l-5.8749 3.2101a4.3612 4.3612 0 0 1-4.1761 0L4.1769.408a2.8545 2.8545 0 0 0-2.9592.0632c-1.1673.7853-1.5452 2.33-.8723 3.5655L3.55 9.9106a4.3612 4.3612 0 0 1 0 4.1772l-3.1272 5.743a2.86 2.86 0 0 0 .085 2.9974c.794 1.1438 2.3225 1.5054 3.5448.8385l6.0581-3.3049a10.2877 10.2877 0 0 1-3.0051-3.7454l-.8374-1.7708a8.148 8.148 0 0 0 3.1206 3.0421l10.5832 5.779c1.2213.666 2.7481.3055 3.5426-.8363a2.8699 2.8699 0 0 0 .0796-3.0018L17.9004 9.3763zm3.3801-7.7351c.6022 0 1.0904.4882 1.0904 1.0904s-.4882 1.0904-1.0904 1.0904-1.0904-.4882-1.0904-1.0904.4882-1.0904 1.0904-1.0904zM2.7442 3.822c-.6022 0-1.0904-.4882-1.0904-1.0904s.4882-1.0904 1.0904-1.0904 1.0904.4882 1.0904 1.0904S3.3464 3.822 2.7442 3.822zm0 18.5363c-.6022 0-1.0904-.4882-1.0904-1.0904 0-.6022.4882-1.0904 1.0904-1.0904s1.0904.4882 1.0904 1.0904c0 .6022-.4882 1.0904-1.0904 1.0904zm10.3585-11.4489c-1.2008-.0035-2.177.9672-2.1805 2.1679a2.1738 2.1738 0 0 0 .7052 1.6091c-1.4872-.2091-2.5234-1.5843-2.3142-3.0716.2091-1.4872 1.5843-2.5234 3.0716-2.3142a2.7194 2.7194 0 0 1 2.3142 2.3142 2.1623 2.1623 0 0 0-1.5963-.7054zm8.1778 11.4489c-.6022 0-1.0904-.4882-1.0904-1.0904 0-.6022.4882-1.0904 1.0904-1.0904s1.0904.4882 1.0904 1.0904c0 .6022-.4882 1.0904-1.0904 1.0904z"/></svg>',
  platformLabel: "Web · Data Transformation",
  category: "Infra",
  tags: ["infra", "light", "data-pipeline", "orange-cobalt", "sql"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "亮橙群青撞"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Orange & Cobalt"],
  goodForZh: ["数据转换", "数仓建模", "血缘分析", "ETL平台"],
  goodForEn: ["Data Transformation", "Warehouse Modeling", "Lineage Platforms", "Analytics Engineering"],
  notForZh: ["极简黑白", "古典画册", "暗黑游戏"],
  notForEn: ["Monochrome Print", "Classical Luxury", "Dark Gaming"],
  summaryZh:
    "以纯净白底（#FFFFFF）与深墨黑（#030711）为骨架，大胆穿插标志性 dbt 品牌橙（#FE6703 / #FF8C00）与群青电光蓝（#062AE0）高能色块，清晰呈现 SQL 数据建模与列级血缘拓扑。",
  summaryEn:
    "Crisp #FFFFFF and #030711 canvas energized by focused #FE6703 / #FF8C00 dbt-orange and #062AE0 cobalt showcase bands highlighting modern SQL modeling and column-level lineage.",
  openFontAlt: "Plus Jakarta Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "polymath",
    body: "polymath-text",
    mono: "ibm-plex-mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "data-transformation",
  ctaLabel: "Get started with dbt",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F1F3F6",
    border: "#E5E7EB",
    ink: "#030711",
    muted: "#4A5565",
    accent: "#FE6703",
    accentFg: "#030711"
  },
  dark: {
    canvas: "#030711",
    surface: "#0F1623",
    elevated: "#1A2234",
    border: "#283247",
    ink: "#F9FAFB",
    muted: "#9CA3AF",
    accent: "#FE6703",
    accentFg: "#030711"
  },
  rules: [
    "Anchor >= 65% of the page in crisp #FFFFFF light neutrality so #FE6703 orange and #062AE0 cobalt feature bands carry sharp visual momentum.",
    "Always pair #FE6703 brand orange primary buttons (12px radius) with deep #030711 obsidian ink rather than white text for high WCAG contrast.",
    "Set H1 (64px) and H2 (32px) in confident 600-weight grotesque type (Plus Jakarta Sans alt) alongside clean 18px Inter body copy and IBM Plex Mono labels.",
    "Contrast bright color-blocked story banners against a grounded #030711 midnight footer and flat 1px #E5E7EB pricing matrices."
  ],
  rulesZh: [
    "保持 65% 以上主区域为纯净白底（#FFFFFF），让 #FE6703 亮橙与 #062AE0 群青蓝功能带形成强烈视觉推进力。",
    "#FE6703 品牌橙主按钮（12px 圆角）严格搭配 #030711 深墨黑文字而非白字，确保高对比度清晰可读。",
    "大标题（64px / 32px）采用 600 字重几何无衬线体（开源平替 Plus Jakarta Sans），正文配 18px Inter，标签统一用 IBM Plex Mono。",
    "高饱和撞色展示带之间以 1px #E5E7EB 极简白底定价表与 #030711 深墨黑页脚稳重压阵。"
  ],
  antiAiRulesEn: [
    "NEVER place white text directly on #FE6703 or #FF8C00 orange fills; always use #030711 dark ink for legibility.",
    "NEVER blur dbt's confident flat #062AE0 cobalt and #FE6703 orange showcases into muddy pastel fog.",
    "NEVER replace concrete SQL modeling IDEs and column-level lineage DAGs with generic abstract 3D database cylinders.",
    "NEVER stack heavy dark shadows onto flat #FFFFFF pricing comparison tables."
  ],
  antiAiRulesZh: [
    "严禁在 #FE6703 或 #FF8C00 亮橙底上使用白色文字，必须配 #030711 深墨黑前景。",
    "严禁将标志性的 #062AE0 群青蓝与 #FE6703 暖橙展示区糊成低质感雾气渐变。",
    "严禁用抽象 3D 圆柱数据库插画替代真实 SQL IDE 代码框与列级血缘 DAG 拓扑。",
    "严禁给清爽扁平的白底定价矩阵添加厚重弥散阴影。"
  ],
  scraped: dbtLabsScrapedData
};
