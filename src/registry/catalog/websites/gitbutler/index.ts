import type { CatalogBrandSpec } from "@/core/design-md";
import { gitbutlerScrapedData } from "./scraped";

export const gitbutlerSpec: CatalogBrandSpec = {
  id: "gitbutler",
  slug: "gitbutler.com",
  siteUrl: "https://docs.gitbutler.com/parallel-branches",
  name: "GitButler Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/gitbutler/cover.jpg",
  logoSvg: "<svg width=\"115\" height=\"119\" viewBox=\"0 0 115 119\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M20 99V20L57.4411 54.5924L95 20V99L57.4411 64.5273L20 99Z\" fill=\"#74D3D1\"/>\n</svg>",
  platformLabel: "Web · Developer documentation",
  category: "DevTools",
  tags: [
    "developer documentation",
    "git branches",
    "terminal examples",
    "in-page outline",
    "compatibility tables"
  ],
  shortTagsZh: [
    "开发文档",
    "三栏阅读",
    "终端示例",
    "平台表格"
  ],
  shortTagsEn: [
    "Documentation",
    "Reading rails",
    "Terminal examples",
    "Platform tables"
  ],
  goodForZh: [
    "开发文档",
    "配置说明",
    "兼容表格"
  ],
  goodForEn: [
    "Developer docs",
    "Configuration guides",
    "Compatibility tables"
  ],
  notForZh: [
    "促销落地",
    "实时监控",
    "商品墙面"
  ],
  notForEn: [
    "Sales pages",
    "Live dashboards",
    "Product grids"
  ],
  summaryZh: "收录 GitButler 的并行分支、代理协作和发行文档。桌面将章节树、正文和提纲分栏，手机把它们折叠为上方控制。浅色实拍，深色为适配。来源与授权：/catalog/gitbutler/ATTRIBUTION.txt。",
  summaryEn: "GitButler guides on parallel branches, coding agents and releases. Chapter navigation and outline flank the desktop article and collapse into controls on mobile. Light is captured; dark is adapted. Sources and terms: /catalog/gitbutler/ATTRIBUTION.txt.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "But Head",
    body: "ui-sans-serif",
    mono: "JetBrainsMono Nerd Font",
    tracking: "-0.9px",
    serif: false
  },
  radiusScale: [
    "0px",
    "6px",
    "8px"
  ],
  defaultRadius: "6px",
  spacingScale: [
    4,
    6,
    8,
    12,
    16,
    24,
    32,
    48
  ],
  archetype: "chapter-and-outline-documentation",
  ctaLabel: "Search",
  light: {
    canvas: "#F5F5F3",
    surface: "#F1F1F1",
    elevated: "#FAFAFA",
    border: "#E5E5E5",
    ink: "#0A0A0A",
    muted: "#737373",
    accent: "#74D3D1",
    accentFg: "#0A0A0A"
  },
  dark: {
    canvas: "#151818",
    surface: "#212525",
    elevated: "#2B3030",
    border: "#404949",
    ink: "#F5F5F3",
    muted: "#B5BEBF",
    accent: "#74D3D1",
    accentFg: "#0A0A0A"
  },
  rulesZh: [
    "桌面用两条 268px 阅读侧栏夹住 860px 文章盒；不增设横跨页面的主导航。",
    "标题用 30px/36px，正文用 16px/28px，侧栏检索高 36px。",
    "终端输出用 16px/22px 等宽字；手机保留容器自身的横向滚动。",
    "窄屏先显示 56px 品牌搜索条，再放独立的页内提纲按钮。"
  ],
  rules: [
    "At this desktop width, flank the 860px article box with two 268px rails instead of a full-width primary bar.",
    "Use 30px/36px for article titles and 16px/28px for prose. Keep the search control 36px high.",
    "Set terminal output in 16px/22px monospace and let its container scroll horizontally on mobile.",
    "Put a 56px brand-and-search row above a separate on-page-outline control on narrow screens."
  ],
  antiAiRulesZh: [
    "不要给每篇文档加营销主视觉；让标题与导语先交代内容。",
    "不要在手机并列章节树和提纲，折叠为原生按钮。",
    "不要用高饱和底色铺满代码示例；颜色提醒留给命令和差异。",
    "不要把文章续读做成全站通栏；让更新时间与续读卡回到正文列。"
  ],
  antiAiRulesEn: [
    "Do not add a marketing lead to every article. Let the title and intro explain the content.",
    "Do not keep parallel chapter and outline rails on phones; fold them into their native controls.",
    "Do not give code blocks saturated backgrounds; reserve color for commands and diffs.",
    "Do not turn adjacent-article links into a site-wide band. Keep the date and cards aligned with the article."
  ],
  scraped: gitbutlerScrapedData
};
