import type { CatalogBrandSpec } from "@/core/design-md";
import { duckdbScrapedData } from "./scraped";

export const duckdbSpec: CatalogBrandSpec = {
  id: "duckdb",
  slug: "duckdb.org",
  siteUrl: "https://duckdb.org",
  name: "DuckDB",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/duckdb/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M50,1C22.9,1,1,22.9,1,50c0,27.1,21.9,49,49,49s49-21.9,49-49C99,22.9,77.1,1,50,1z M38.3,70.3C27.1,70.3,18,61.2,18,50s9.1-20.3,20.3-20.3S58.6,38.8,58.6,50S49.5,70.3,38.3,70.3z M74.7,57.2h-9.6V42.7h9.6c4,0,7.3,3.2,7.3,7.2S78.7,57.2,74.7,57.2z"/></svg>',
  platformLabel: "Web · Analytical SQL Database",
  category: "Infra",
  tags: ["infra", "light", "database", "yellow", "docs", "open-source"],
  shortTagsZh: ["桌面网站", "数据基建", "亮黄工业风", "开源数据库"],
  shortTagsEn: ["Website", "Infra", "Signal Yellow", "SQL OLAP"],
  goodForZh: ["数据库官网", "开源项目站", "技术文档站", "CLI安装页"],
  goodForEn: ["Database Sites", "Open Source", "Tech Docs", "CLI Install"],
  notForZh: ["奢侈品电商", "摄影作品集", "娱乐短视频"],
  notForEn: ["Luxury Retail", "Photo Gallery", "Video Social"],
  summaryZh:
    "以高纯净浅灰白（#FCFCFC / 60.9%）与紧凑 1150px 工程版心承载开源 OLAP 数据库官网，全局点缀极具辨识度的信号黄（#FFF100）公告条、胶囊主按钮与社区横幅，并配以清晰紧凑的多端文档索引。",
  summaryEn:
    "Ultra-clean off-white canvas (#FCFCFC, 60.9%) and disciplined 1150px engineering container spotlighting an open-source SQL OLAP database, punctuated by unmistakable signal yellow (#FFF100) banners, pill CTAs, and crisp documentation indexes.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SuisseIntl",
    body: "SuisseIntl",
    mono: "monospace",
    tracking: "-0.004em",
    serif: false
  },
  radiusScale: ["8px", "12px", "999px"],
  defaultRadius: "999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "signal-yellow-minimal-open-source-database",
  ctaLabel: "Support",
  light: {
    canvas: "#FCFCFC",
    surface: "#FAFAFA",
    elevated: "#E6E6E6",
    border: "#D9D9D9",
    ink: "#0D0D0D",
    muted: "#525252",
    accent: "#FFF100",
    accentFg: "#0D0D0D"
  },
  dark: {
    canvas: "#0F0F0F",
    surface: "#1A1A1A",
    elevated: "#262626",
    border: "#383838",
    ink: "#F5F5F5",
    muted: "#A3A3A3",
    accent: "#FFF100",
    accentFg: "#0D0D0D"
  },
  rules: [
    "Anchor documentation and marketing flows on neutral #FCFCFC paper (60%+) with flat #FAFAFA cards and 1px #D9D9D9 borders.",
    "Reserve unmistakable signal yellow (#FFF100 with #EDDD0C hairline) strictly for the top announcement bar, primary 999px pill CTAs, blog cover graphics, and the community banner.",
    "Keep typography ultra-compact and utility-first (44px H1, 34px H2, 13px dense prose, 15px monospace install snippets).",
    "Frame the entire desktop experience inside a disciplined 1150px centered column rather than sprawling full-bleed hero banners."
  ],
  rulesZh: [
    "主站与文档保持纯净浅灰白底（#FCFCFC / 60%+），搭配无阴影 #FAFAFA 平面卡片与 1px #D9D9D9 细描边。",
    "标志性信号黄（#FFF100 配 #EDDD0C 边线）严格聚焦于顶部公告条、999px 胶囊按钮、工程博客封面与底部社区横幅。",
    "字体层级克制紧凑且高度实用（44px 主标 / 34px 章节标 / 13px 密集正文 / 15px 等宽安装命令）。",
    "桌面端收束于 1150px 居中工程版心，拒绝铺张无意义的全屏营销海报。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on DuckDB's bright #FFF100 yellow pills — always pair signal yellow strictly with #0D0D0D black ink.",
    "NEVER flood neutral #FCFCFC documentation pages with heavy drop shadows, glassmorphism, or dark neon gradients.",
    "NEVER stretch body copy past the disciplined 1150px technical grid into sloppy edge-to-edge prose.",
    "NEVER replace the compact multi-language install tab switcher (pip/CLI/R/Java) with oversized decorative illustrations."
  ],
  antiAiRulesZh: [
    "严禁在明亮 #FFF100 信号黄按钮上使用白字，亮黄底必须严格搭配 #0D0D0D 深黑文字。",
    "严禁在素净 #FCFCFC 技术文档页堆叠厚重投影、毛玻璃或暗黑霓虹渐变。",
    "严禁把正文撑破 1150px 紧凑工程版心拉成松散满屏长行。",
    "严禁把实用多语言安装切换块替换成空洞装饰插画。"
  ],
  scraped: duckdbScrapedData
};
