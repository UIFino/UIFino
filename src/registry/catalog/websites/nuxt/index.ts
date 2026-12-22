import type { CatalogBrandSpec } from "@/core/design-md";
import { nuxtScrapedData } from "./scraped";

export const nuxtSpec: CatalogBrandSpec = {
  id: "nuxt",
  slug: "nuxt.com",
  siteUrl: "https://nuxt.com/docs/4.x/getting-started/introduction",
  name: "Nuxt Docs",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/nuxt/cover.jpg",
  logoSvg: "<svg width=\"512\" height=\"512\" viewBox=\"0 0 512 512\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"> <path d=\"M281.44 397.667H438.32C443.326 397.667 448.118 395.908 452.453 393.427C456.789 390.946 461.258 387.831 463.76 383.533C466.262 379.236 468.002 374.36 468 369.399C467.998 364.437 466.266 359.563 463.76 355.268L357.76 172.947C355.258 168.65 352.201 165.534 347.867 163.053C343.532 160.573 337.325 158.813 332.32 158.813C327.315 158.813 322.521 160.573 318.187 163.053C313.852 165.534 310.795 168.65 308.293 172.947L281.44 219.587L227.733 129.13C225.229 124.834 222.176 120.307 217.84 117.827C213.504 115.346 208.713 115 203.707 115C198.701 115 193.909 115.346 189.573 117.827C185.238 120.307 180.771 124.834 178.267 129.13L46.8267 355.268C44.3208 359.563 44.0022 364.437 44 369.399C43.9978 374.36 44.3246 379.235 46.8267 383.533C49.3288 387.83 53.7979 390.946 58.1333 393.427C62.4688 395.908 67.2603 397.667 72.2667 397.667H171.2C210.401 397.667 238.934 380.082 258.827 346.787L306.88 263.4L332.32 219.587L410.053 352.44H306.88L281.44 397.667ZM169.787 352.44H100.533L203.707 174.36L256 263.4L221.361 323.784C208.151 345.387 193.089 352.44 169.787 352.44Z\" fill=\"#00DC82\"/> </svg>",
  platformLabel: "Web · Framework documentation",
  category: "DevTools",
  tags: [
    "developer documentation",
    "framework",
    "code tabs",
    "three columns"
  ],
  shortTagsZh: [
    "框架文档",
    "章节树",
    "绿色索引",
    "代码标签"
  ],
  shortTagsEn: [
    "Framework docs",
    "Chapter tree",
    "Green anchors",
    "Code tabs"
  ],
  goodForZh: [
    "入门指南",
    "安装步骤",
    "代码参考"
  ],
  goodForEn: [
    "Getting started",
    "Installation steps",
    "Code reference"
  ],
  notForZh: [
    "营销首屏",
    "零售货架",
    "实时报表"
  ],
  notForEn: [
    "Marketing heroes",
    "Retail shelves",
    "Live dashboards"
  ],
  summaryZh: "收录 Nuxt 4 官方简介、安装及路由文档，非营销首页。桌面将章节树与页内提纲放在正文两侧，手机采用单列。暗色来自实测，浅色为适配。来源与署名：https://uifino.com/catalog/nuxt/ATTRIBUTION.txt。",
  summaryEn: "Nuxt 4 Introduction, Installation and Routing, not the marketing homepage. Desktop places a chapter tree and an outline around the article; mobile uses one column. Dark is measured; light is a companion palette. Provenance: https://uifino.com/catalog/nuxt/ATTRIBUTION.txt.",
  openFontAlt: "Outfit + Inter + JetBrains Mono",
  fonts: {
    display: "Outfit",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "normal",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px",
    "6px",
    "8px"
  ],
  defaultRadius: "6px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    32,
    48
  ],
  archetype: "neutral-framework-docs",
  ctaLabel: "Get Started",
  dark: {
    canvas: "#0A0A0A",
    surface: "#171717",
    elevated: "#262626",
    border: "#404040",
    ink: "#E5E5E5",
    muted: "#A1A1A1",
    accent: "#00DC82",
    accentFg: "#0A0A0A"
  },
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#FFFFFF",
    border: "#D4D4D4",
    ink: "#171717",
    muted: "#525252",
    accent: "#00784A",
    accentFg: "#FFFFFF"
  },
  rulesZh: [
    "保持桌面 112px 双排顶栏，移动缩成 64px。章节树、810px 正文与提纲从左到右分列。",
    "Outfit 一级标题为 36px/40px、500 字重；Inter 正文保持 16px/28px。",
    "正文在 #0A0A0A 底上用 #E5E5E5；#00DC82 留给链接和当前项，次要提纲采用 #A1A1A1。",
    "安装流程用编号与标签切换包管理器；路由示例紧跟其标题，不包装成营销卡。"
  ],
  rules: [
    "Use a 112px two-row desktop header and a 64px mobile header. Place the 810px desktop article between the chapter tree and the outline.",
    "Set the H1 in Outfit 36px/40px and weight 500; keep Inter prose at 16px/28px.",
    "Use #E5E5E5 on #0A0A0A. Reserve #00DC82 for links and selections, leaving the outline at #A1A1A1.",
    "Put package-manager tabs into numbered installation steps and keep routing examples below their related headings."
  ],
  antiAiRulesZh: [
    "不要用霓虹渐变铺底；保留接近中性黑的整页画布。",
    "不要将 16px 正文挤进首屏三联卡；用单一正文轴组织上下文。",
    "不要用整片绿色替代锚点；只在当前项、提示和文字链接使用强调绿。",
    "不要把手机提纲做成等比缩小的桌面侧栏；保留折叠控制和单列正文。"
  ],
  antiAiRulesEn: [
    "Avoid neon gradients; keep the near-neutral black reading canvas.",
    "Do not replace 16px prose with tile hero cards; keep one reading axis.",
    "Do not flood navigation in green; reserve it for active items, notes and text links.",
    "Do not shrink both desktop rails onto the phone; keep the disclosure control and single article column."
  ],
  scraped: nuxtScrapedData
};
