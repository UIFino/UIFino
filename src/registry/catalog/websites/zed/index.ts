import type { CatalogBrandSpec } from "@/core/design-md";
import { zedScrapedData } from "./scraped";

export const zedSpec: CatalogBrandSpec = {
  id: "zed",
  slug: "zed.dev",
  siteUrl: "https://zed.dev/docs/reference/cli",
  name: "Zed Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/zed/cover.jpg",
  logoSvg: "<svg width=\"90\" viewBox=\"0 0 90 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M8.4375 5.625C6.8842 5.625 5.625 6.8842 5.625 8.4375V70.3125H0V8.4375C0 3.7776 3.7776 0 8.4375 0H83.7925C87.551 0 89.4333 4.5442 86.7756 7.20186L40.3642 53.6133H53.4375V47.8125H59.0625V55.0195C59.0625 57.3495 57.1737 59.2383 54.8438 59.2383H34.7392L25.0712 68.9062H68.9062V33.75H74.5312V68.9062C74.5312 72.0128 72.0128 74.5312 68.9062 74.5312H19.4462L9.60248 84.375H81.5625C83.1158 84.375 84.375 83.1158 84.375 81.5625V19.6875H90V81.5625C90 86.2224 86.2224 90 81.5625 90H6.20749C2.44898 90 0.566723 85.4558 3.22438 82.7981L49.46 36.5625H36.5625V42.1875H30.9375V35.1562C30.9375 32.8263 32.8263 30.9375 35.1562 30.9375H55.085L64.9288 21.0938H21.0938V56.25H15.4688V21.0938C15.4688 17.9871 17.9871 15.4688 21.0938 15.4688H70.5538L80.3975 5.625H8.4375Z\" fill=\"white\"/>\n</svg>",
  platformLabel: "Web · Developer documentation",
  category: "DevTools",
  tags: [
    "developer documentation",
    "editor reference",
    "paper-toned canvas",
    "command examples",
    "chapter navigation"
  ],
  shortTagsZh: [
    "编辑器文档",
    "暖白底板",
    "衬线标题",
    "双侧索引"
  ],
  shortTagsEn: [
    "Editor docs",
    "Warm canvas",
    "Serif titles",
    "Reading rails"
  ],
  goodForZh: [
    "开发文档",
    "终端参考",
    "配置说明"
  ],
  goodForEn: [
    "Developer docs",
    "CLI reference",
    "Configuration guides"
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
  summaryZh: "Zed 官方入门、命令行和外观文档。暖白画布以蓝色衬线标题配合章节树与提纲，手机用折叠菜单。实拍为浅色，深色为适配。GPL 和对应源：/catalog/zed/ATTRIBUTION.txt。",
  summaryEn: "Official Zed guides to getting started, the CLI, and appearance. Blue serif titles lead a warm canvas, with chapter and outline rails on desktop. Light is captured; dark is adapted. GPL and corresponding source: /catalog/zed/ATTRIBUTION.txt.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "IBM Plex Serif Var",
    body: "iA Writer Quattro V",
    mono: "Lilex",
    tracking: "normal",
    serif: true
  },
  radiusScale: [
    "0px",
    "3px",
    "4px"
  ],
  defaultRadius: "4px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    32,
    48
  ],
  archetype: "paper-serif-documentation",
  ctaLabel: "Download",
  light: {
    canvas: "#F7F7F2",
    surface: "#F4F2EC",
    elevated: "#FFFFFF",
    border: "#D9DEE7",
    ink: "#252C3B",
    muted: "#4B5362",
    accent: "#094ACE",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#161A21",
    surface: "#20252F",
    elevated: "#2A3140",
    border: "#445167",
    ink: "#F2F3F6",
    muted: "#AFBACF",
    accent: "#91B2FF",
    accentFg: "#111A2D"
  },
  rulesZh: [
    "桌面顶栏高约 53px；搜索置中，下载放右，不压缩正文。",
    "约 690px 的正文列给命令、表格和段落一个公共左边缘。",
    "主标题用 34px 衬线体，正文按 16px/26px，代码与快捷键切换等宽。",
    "以 280px 左侧章节与 200px 右侧提纲支撑桌面长文；手机使用章节菜单。"
  ],
  rules: [
    "Keep the desktop bar around 53px high. Center search and put download on the right.",
    "Give commands, tables, and prose one left edge within the approximately 690px article column.",
    "Use a 34px serif title, 16px/26px reading text, and monospaced code and shortcut tokens.",
    "Use a 280px chapter rail and 200px outline for desktop, and the native menu on phones."
  ],
  antiAiRulesZh: [
    "不要用重阴影强调文档组件，保持暖白与清楚的细线。",
    "不要给整套正文套用品牌蓝，只保留链接、正文首标题等焦点。",
    "不要把三栏等比例缩到手机；保留手机原生章节菜单。",
    "不要在代码、表格之间加入非技术营销卡片。"
  ],
  antiAiRulesEn: [
    "Do not add heavy shadows to the documentation. Keep its warm canvas and light rule lines.",
    "Do not tint all prose blue. Reserve blue for links and major cues.",
    "Do not shrink the three columns onto phones. Use the native chapter menu.",
    "Do not insert promotional cards between code and reference tables."
  ],
  scraped: zedScrapedData
};
