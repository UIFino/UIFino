import type { CatalogBrandSpec } from "@/core/design-md";
import { turborepoScrapedData } from "./scraped";

export const turborepoSpec: CatalogBrandSpec = {
  id: "turborepo",
  slug: "turborepo.dev",
  siteUrl: "https://turborepo.dev/docs/crafting-your-repository/developing-applications",
  name: "Turborepo Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/turborepo/cover.jpg",
  logoSvg: "<svg class=\"uifino-turborepo-mark\" aria-label=\"Turborepo logomark\" height=\"80\" role=\"img\" viewBox=\"0 0 77 77\" width=\"80\"><style>.uifino-turborepo-mark .uifino-turborepo-ring{fill:#000}html[data-theme=\"dark\"] .uifino-turborepo-mark .uifino-turborepo-ring{fill:#fff}</style><defs><linearGradient id=\"turborepo-logo-gradient-_S_1_\" x1=\"41.443\" y1=\"11.5372\" x2=\"10.5567\" y2=\"42.4236\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0096FF\"></stop><stop offset=\"1\" stop-color=\"#FF1E56\"></stop></linearGradient></defs><path class=\"fill-black dark:fill-white uifino-turborepo-ring\" d=\"M38.5017 18.0956C27.2499 18.0956 18.0957 27.2498 18.0957 38.5016C18.0957 49.7534 27.2499 58.9076 38.5017 58.9076C49.7535 58.9076 58.9077 49.7534 58.9077 38.5016C58.9077 27.2498 49.7535 18.0956 38.5017 18.0956ZM38.5017 49.0618C32.6687 49.0618 27.9415 44.3346 27.9415 38.5016C27.9415 32.6686 32.6687 27.9414 38.5017 27.9414C44.3347 27.9414 49.0619 32.6686 49.0619 38.5016C49.0619 44.3346 44.3347 49.0618 38.5017 49.0618Z\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M40.2115 14.744V7.125C56.7719 8.0104 69.9275 21.7208 69.9275 38.5016C69.9275 55.2824 56.7719 68.989 40.2115 69.8782V62.2592C52.5539 61.3776 62.3275 51.0644 62.3275 38.5016C62.3275 25.9388 52.5539 15.6256 40.2115 14.744ZM20.5048 54.0815C17.233 50.3043 15.124 45.4935 14.7478 40.2115H7.125C7.5202 47.6025 10.4766 54.3095 15.1088 59.4737L20.501 54.0815H20.5048ZM36.7916 69.8782V62.2592C31.5058 61.883 26.695 59.7778 22.9178 56.5022L17.5256 61.8944C22.6936 66.5304 29.4006 69.483 36.7878 69.8782H36.7916Z\" fill=\"currentColor\"></path></svg>",
  platformLabel: "Web · Developer documentation",
  category: "DevTools",
  tags: [
    "build documentation",
    "monorepo",
    "development workflow",
    "light technical reading",
    "responsive docs"
  ],
  shortTagsZh: [
    "构建文档",
    "三栏导航",
    "代码示例",
    "学习卡片"
  ],
  shortTagsEn: [
    "Build docs",
    "Reading rails",
    "Code examples",
    "Learning cards"
  ],
  goodForZh: [
    "工具文档",
    "开发手册",
    "学习路径"
  ],
  goodForEn: [
    "Tool docs",
    "Engineering guides",
    "Learning paths"
  ],
  notForZh: [
    "促销落地",
    "实时监控",
    "商品陈列"
  ],
  notForEn: [
    "Sales pages",
    "Live dashboards",
    "Product grids"
  ],
  summaryZh: "收录 Turborepo 官方的应用开发、快速上手与包类型三篇。桌面三栏、手机原生折叠菜单；浅色实拍，深色为适配。独立设计参考，非官方合作。署名：/catalog/turborepo/ATTRIBUTION.txt。",
  summaryEn: "Turborepo’s development, getting started, and package-type guides. Desktop has three reading columns; mobile uses the native collapsed menu. Light is captured; dark is adapted. Independent design reference, not affiliated. Attribution: /catalog/turborepo/ATTRIBUTION.txt.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "GeistSans",
    body: "GeistSans",
    mono: "GeistMono",
    tracking: "-2px",
    serif: false
  },
  radiusScale: [
    "0px",
    "5px",
    "6px",
    "12px"
  ],
  defaultRadius: "6px",
  spacingScale: [
    3,
    6,
    8,
    12,
    16,
    24,
    32,
    36,
    40
  ],
  archetype: "monorepo-docs",
  ctaLabel: "Search",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#E6E6E6",
    ink: "#0A0A0A",
    muted: "#4D4D4D",
    accent: "#171717",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101010",
    surface: "#181818",
    elevated: "#242424",
    border: "#3D3D3D",
    ink: "#FAFAFA",
    muted: "#B3B3B3",
    accent: "#EAEAEA",
    accentFg: "#101010"
  },
  rulesZh: [
    "桌面和手机的全局顶栏均为 64px，把手机章节菜单放在其下。",
    "桌面正文栏为 780px，左右各留 32px，实际正文宽 716px。",
    "正文用 16px/28px，一级标题用 40px/48px 和 -2px 字距。",
    "12px 圆角的学习卡在桌面两列排，在手机自然堆为一列。"
  ],
  rules: [
    "Keep the global bar at 64px on both viewports; put the phone chapter disclosure underneath.",
    "Use a 780px article with 32px side padding and a 716px text measure.",
    "Use 16px/28px prose and a 40px/48px title with -2px letter spacing.",
    "Give learning cards a 12px radius; use two columns on desktop and stack them on phones."
  ],
  antiAiRulesZh: [
    "不在文档正文上方插入营销主视觉；先给标题和当前章节。",
    "不把三栏硬缩进 390px；保留原生章节菜单和可读行长。",
    "不为搜索、复制与全文操作另造一排大按钮；维持紧凑工具位。",
    "不把正文、代码、页脚全做成厚重投影卡；用浅底与细线区分。"
  ],
  antiAiRulesEn: [
    "Do not put a promotional hero above the reference article; lead with the title and chapter.",
    "Do not squeeze three columns into 390px; keep the native chapter menu and readable measure.",
    "Do not replace search, copy, or article actions with a row of oversized buttons.",
    "Do not add heavy card shadows to prose, code, or the footer; use quiet fills and hairlines."
  ],
  scraped: turborepoScrapedData
};
