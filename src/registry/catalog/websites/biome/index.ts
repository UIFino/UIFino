import type { CatalogBrandSpec } from "@/core/design-md";
import { biomeScrapedData } from "./scraped";

export const biomeSpec: CatalogBrandSpec = {
  id: "biome",
  slug: "biomejs.dev",
  siteUrl: "https://biomejs.dev/installation/quick-start/",
  name: "Biome Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/biome/cover.jpg",
  logoSvg:
    '<svg width="64" height="55.425" viewBox="0 0 64 55.425" xmlns="http://www.w3.org/2000/svg" > <rect id="background" width="100%" height="100%" fill="none" /> <path id="emblem" d="m32 0-14.255 24.69c5.409-1.6676 11.228-1.9148 16.869-0.58434l4.8177 1.1372-4.5328 19.22-4.8247-1.1372c-5.9293-1.3987-11.628 1.716-14.036 6.6851l-4.4595-2.1575c3.4034-7.0291 11.424-11.285 19.636-9.3476l2.2595-9.579c-8.0938-1.9081-16.624-9e-3 -23.145 5.153-6.5204 5.1607-10.329 13.028-10.329 21.344l64 7.9e-4z" fill="#60a5fa" stroke-linecap="square" stroke-width="4.8768" style="paint-order:markers fill stroke" /> </svg>',
  platformLabel: "Web · Developer documentation",
  category: "DevTools",
  tags: ["developer documentation", "formatter", "linter", "code tabs", "documentation rails"],
  shortTagsZh: ["上手文档", "三栏阅读", "命令标签", "蓝色锚点"],
  shortTagsEn: ["Getting started", "Reading rails", "Command tabs", "Blue anchors"],
  goodForZh: ["工具手册", "配置教程", "接口说明"],
  goodForEn: ["Tool manuals", "Setup tutorials", "API references"],
  notForZh: ["品牌海报", "商品货架", "实时仪表"],
  notForEn: ["Brand campaigns", "Retail shelves", "Live dashboards"],
  summaryZh:
    "收录 Biome 文档的快速入门、格式化和检查指南，不是营销首页。桌面用章节树、720px 正文和页内提纲区分任务；手机用折叠导航和一行提纲接续正文。浅色为实测、深色为适配。源码、截图加工与署名：https://uifino.com/catalog/biome/ATTRIBUTION.txt。",
  summaryEn:
    "Biome Quick start, Formatter and Linter documentation—not the marketing homepage. On desktop a chapter tree and page outline flank a measured 720px article; mobile condenses both indexes above the article. Light was measured; dark is a companion palette. Sources and credits: https://uifino.com/catalog/biome/ATTRIBUTION.txt.",
  openFontAlt: "Geist + JetBrains Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 40],
  archetype: "three-rail-configuration-docs",
  ctaLabel: "Quick start",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F6F8",
    elevated: "#FFFFFF",
    border: "#C0C2C7",
    ink: "#17181C",
    muted: "#545861",
    accent: "#0065DA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14171C",
    surface: "#1E2228",
    elevated: "#272D36",
    border: "#49515D",
    ink: "#F4F5F8",
    muted: "#B0B7C3",
    accent: "#60A5FA",
    accentFg: "#11161E"
  },
  rulesZh: [
    "使用 64px 桌面顶栏，左侧章节树、720px 正文、右侧页内提纲；手机把第三栏改为页首折叠提纲。",
    "桌面一级标题用 Geist 42px / 50.4px、600 字重，说明正文为 16px / 28px，代码为 JetBrains Mono 14px / 24.5px。",
    "把包管理器选择集中到 36px 标签行，一个命令容器服务当前语言环境，版本提示紧接相关安装命令。",
    "深色标题和正文是主轴，#0065DA 留给链接与章节选中状态；配置片段使用 #F5F6F8 底和细边界。"
  ],
  rules: [
    "Keep a 64px desktop header, a chapter tree and a page outline around the 720px article; collapse the outline into a row on mobile.",
    "Use Geist at 42px/50.4px and weight 600 for the desktop H1, 16px/28px for prose, and JetBrains Mono at 14px/24.5px for code.",
    "Use one 36px package-manager tab row rather than duplicating terminal blocks, and put the version tip immediately after its command.",
    "Reserve #0065DA for links and selected navigation, and use a #F5F6F8 code surface with a fine border below the dark typographic hierarchy."
  ],
  antiAiRulesZh: [
    "不要用 3 张大卡重做快速入门；保留一列连续步骤，编号沿正文左边对齐。",
    "不要把页面提纲涂成全蓝；仅用浅蓝选中底和蓝边，13px 其余提纲项可安静退后。",
    "不要用渐变代码框争夺注意力；用 14px 等宽字、浅灰底与颜色区分关键字和文本。",
    "不要用多列磁贴解释规则配置；用连贯的二三级标题与前后示例，让手机页面仍可顺读。"
  ],
  antiAiRulesEn: [
    "Do not turn the three getting-started steps into hero cards; keep the numbers aligned beside one continuous article.",
    "Do not flood the outline in blue; reserve a pale selection and blue rail for the current anchor, leaving other 13px links quiet.",
    "Do not add a gradient to code panels; use 14px monospace, a neutral surface and token colors.",
    "Do not arrange rule settings as feature tiles; use a sequential heading hierarchy with paired examples that still reads on mobile."
  ],
  scraped: biomeScrapedData
};
