import type { CatalogBrandSpec } from "@/core/design-md";
import { bunScrapedData } from "./scraped";
export const bunSpec: CatalogBrandSpec = {
  id: "bun",
  slug: "bun.com",
  name: "Bun",
  kind: "website",
  defaultTheme: "light",
  siteUrl: "https://bun.com/reference",
  coverImg: "/catalog/bun/cover.jpg",
  logoUrl: "/catalog/bun/bun-mark.svg",
  platformLabel: "Web · API reference and press kit",
  category: "DevTools",
  tags: ["Module directory", "Brand kit", "Editorial grid", "Developer reference"],
  shortTagsZh: ["模块索引", "品牌手册", "开发工具", "排版网格"],
  shortTagsEn: ["Module atlas", "Press kit", "DevTools", "Ruled grids"],
  goodForZh: ["接口目录", "品牌色卡", "资源下载"],
  goodForEn: ["API directories", "Brand swatches", "Asset downloads"],
  notForZh: ["在线运行", "代码编辑", "模型对话"],
  notForEn: ["Live runtimes", "Code editors", "AI chats"],
  summaryZh:
    "同一个工具站，用同一套细线网格做两种目录：API 页面把七个 Bun 模块与 Node.js 兼容模块分开；媒体包页面换成三种标志样式和四张色卡。手机端不缩小桌面卡片，而是把模块和标志分别排成一列、色卡保留两列。本例采集公开参考索引与品牌页，不是运行时性能测评。来源与说明：https://uifino.com/catalog/bun/ATTRIBUTION.txt",
  summaryEn:
    "One ruled grid serves two directories: seven Bun modules sit above a separate Node.js list; the press kit swaps the entries for three logo variants and four colour chips. On phones the module and mark grids become lists while the palette retains two columns. An editorial study of the reference and press kit, not a runtime benchmark. Sources: https://uifino.com/catalog/bun/ATTRIBUTION.txt",
  openFontAlt: "Archivo + Inter + IBM Plex Mono",
  fonts: {
    display: "Archivo",
    body: "ui-sans-serif",
    mono: "Martian Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "3px", "4px", "6px"],
  defaultRadius: "0px",
  spacingScale: [8, 16, 20, 40, 48],
  archetype: "ruled-reference-and-press-index",
  ctaLabel: "Download press kit",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#FFFFFF",
    border: "#E2E2E2",
    ink: "#0A0A0A",
    muted: "#525252",
    accent: "#FF1F8F",
    accentFg: "#0A0A0A"
  },
  dark: {
    canvas: "#111111",
    surface: "#1C1C1C",
    elevated: "#282828",
    border: "#404040",
    ink: "#FAFAFA",
    muted: "#BDBDBD",
    accent: "#FF70BA",
    accentFg: "#111111"
  },
  rulesZh: [
    "索引页保留 65px 高的顶栏。桌面侧栏约 313px，手机把模块列表收入菜单，主栏只留 20px 页边。",
    "本地模块与兼容模块分开编号和排版，不给每条接口增加独立圆角徽章。桌面三列，手机单列。",
    "媒体包里原标、字标、小图标各占一格；三列改一列时，图样区仍为 224px 高，文件名留在格子底部。",
    "四张色卡在桌面并排，在手机上变为二乘二；颜色名和十六进制值都可直接看到，不依赖悬浮。"
  ],
  rules: [
    "Keep the header at 65px. Use a roughly 313px reference sidebar on desktop; on a phone put that navigation away and leave 20px page gutters.",
    "Separate Bun modules from the Node.js compatibility set. Use a three-column rule on desktop and a one-column rule on phones, not a pill per API.",
    "Give the logo, wordmark and small icon their own slots. Keep the 224px sample stage and place each filename in its caption below.",
    "Align four labelled swatches across desktop; preserve a two-by-two palette on phones, with names and hex values visible without hover."
  ],
  antiAiRulesZh: [
    "不要把实测的模块兼容清单改成跑分快慢榜；本例没有安装或运行 Bun。",
    "不把手机侧栏强塞到正文左侧，也不要用横向截屏冒充一列重排。",
    "不要给每个品牌样式添渐变、外发光或胶囊；真实样式靠边线和留白相互区分。",
    "不改色或拉伸官方标志；不要把 UI 参考截图误称为 MIT 授权的整套网站素材。"
  ],
  antiAiRulesEn: [
    "Do not recast the compatibility index as a performance league table: no benchmark or install was run.",
    "Do not squeeze the sidebar next to mobile text or crop a desktop grid to simulate the single-column layout.",
    "Do not add gradients, glow or pills to individual brand samples. The source separates them with rules and open space.",
    "Do not stretch or recolour the mark, or describe the complete photographed website as an MIT-licensed asset collection."
  ],
  scraped: bunScrapedData
};
