import type { CatalogBrandSpec } from "@/core/design-md";
import { exaScrapedData } from "./scraped";

export const exaSpec: CatalogBrandSpec = {
  id: "exa",
  slug: "exa.ai",
  siteUrl: "https://exa.ai",
  name: "Exa",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/exa/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" stroke=\"#0137E1\" stroke-width=\"1.8\"/><path d=\"M7 7L17 17M17 7L7 17M7 12H17\" stroke=\"#0137E1\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>",
  platformLabel: "Web · Search API for AI Agents",
  category: "AI & LLM",
  tags: [
    "ai",
    "light",
    "serif",
    "cobalt",
    "benchmarks"
  ],
  shortTagsZh: [
    "科研白底",
    "人文衬线",
    "钴蓝数据",
    "搜索接口"
  ],
  shortTagsEn: [
    "Research Paper",
    "Editorial Serif",
    "Cobalt Data",
    "Search API"
  ],
  goodForZh: [
    "搜索接口",
    "研究笔记",
    "数据评测",
    "开发平台"
  ],
  goodForEn: [
    "Search APIs",
    "Research Products",
    "Benchmark Pages",
    "AI Infra"
  ],
  notForZh: [
    "潮流电商",
    "娱乐社交",
    "重彩游戏"
  ],
  notForEn: [
    "Fashion Retail",
    "Social Apps",
    "Heavy Gaming"
  ],
  summaryZh: "学术研究笔记风纯白画布（#FFFFFF / #FAF9F7），以 63px 常规字重 Arizona 人文衬线大标题、高纯度克莱因钴蓝数据柱状图（#0137E1）、4px 纯黑按钮与深炭黑评测对照块（#181815）平衡出版质感与硬核检索性能。",
  summaryEn: "Research-notebook #FFFFFF / #FAF9F7 canvas pairing 63px Arizona editorial serif headlines, vivid #0137E1 cobalt-blue benchmark bars, sharp 4px black CTAs, and high-contrast #181815 dark evaluation blocks.",
  openFontAlt: "Newsreader + Inter + Geist Mono",
  fonts: {
    display: "Arizona",
    body: "ABCDiatype",
    mono: "GeistMono",
    tracking: "-0.03em",
    serif: true
  },
  radiusScale: [
    "4px",
    "8px",
    "12px"
  ],
  defaultRadius: "4px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    64,
    96
  ],
  archetype: "research-serif-api",
  ctaLabel: "Try API for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAF9F7",
    elevated: "#F2F0EC",
    border: "#E4E2DF",
    ink: "#101321",
    muted: "#444444",
    accent: "#0137E1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#181815",
    surface: "#22221E",
    elevated: "#2D2D28",
    border: "#383836",
    ink: "#FFFFFF",
    muted: "#A8A6A0",
    accent: "#2957F0",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Pair 63px regular-weight editorial serif display titles (Newsreader fallback, -0.03em tracking) with clean neo-grotesque body copy on a crisp #FFFFFF canvas.",
    "Embed an interactive Search/Agent API playground right under the hero CTA with latency/category toggles and real structured output tabs.",
    "Use vivid cobalt blue (#0137E1) strictly for submit arrows, Exa's leading benchmark bars, and icon accents; keep primary buttons sharp 4px #000000.",
    "Contrast the airy white editorial sections with a full-bleed #181815 dark left-split benchmark panel to dramatize evaluation leads."
  ],
  rulesZh: [
    "纯白 #FFFFFF 画布上采用 63px 常规字重人文衬线标题（平替 Newsreader，-0.03em 字距）搭配利落现代无衬线正文。",
    "首屏核心按钮下方直接嵌入可切换 Search / Agent 与延迟档位的实时 API 演练窗。",
    "高纯度钴蓝 #0137E1 仅用于提交箭头、品牌图标与基准柱状图领先项；主转化按钮坚持 4px 纯黑锐角。",
    "客户 2×6 细线方格墙下方切入深炭黑 #181815 对照区块，凸显 Exa 在公开评测中的柱状图优势。"
  ],
  antiAiRulesEn: [
    "NEVER drown the white research canvas in saturated gradients; #0137E1 cobalt only shines when surrounded by #FFFFFF and #FAF9F7.",
    "NEVER use rounded bubbly buttons; 4px crisp corners preserve technical paper precision.",
    "NEVER omit concrete numeric benchmark percentages next to visual bars.",
    "NEVER replace editorial serif display headings with generic rounded geometric sans."
  ],
  antiAiRulesZh: [
    "严禁在纯白学术画布上铺设大面积彩底渐变，#0137E1 钴蓝只有在白底与 #FAF9F7 暖灰中才足够锐利。",
    "严禁使用大圆角胶囊主钮，4px 锐角纯黑按钮是学术工程风的关键锚点。",
    "严禁绘制无具体百分比数字标注的装饰性柱状图。",
    "严禁把人文衬线大标题替换成千篇一律的圆润几何无衬线体。"
  ],
  scraped: exaScrapedData
};
