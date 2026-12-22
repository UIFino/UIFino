import type { CatalogBrandSpec } from "@/core/design-md";
import { svelteScrapedData } from "./scraped";

export const svelteSpec: CatalogBrandSpec = {
  id: "svelte",
  slug: "svelte.dev",
  siteUrl: "https://svelte.dev/docs/svelte/overview",
  name: "Svelte Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/svelte/cover.jpg",
  logoSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"107\" height=\"128\" viewBox=\"0 0 107 128\"><title>svelte-logo</title><path d=\"M94.1566,22.8189c-10.4-14.8851-30.94-19.2971-45.7914-9.8348L22.2825,29.6078A29.9234,29.9234,0,0,0,8.7639,49.6506a31.5136,31.5136,0,0,0,3.1076,20.2318A30.0061,30.0061,0,0,0,7.3953,81.0653a31.8886,31.8886,0,0,0,5.4473,24.1157c10.4022,14.8865,30.9423,19.2966,45.7914,9.8348L84.7167,98.3921A29.9177,29.9177,0,0,0,98.2353,78.3493,31.5263,31.5263,0,0,0,95.13,58.117a30,30,0,0,0,4.4743-11.1824,31.88,31.88,0,0,0-5.4473-24.1157\" style=\"fill:#ff3e00\"/><path d=\"M45.8171,106.5815A20.7182,20.7182,0,0,1,23.58,98.3389a19.1739,19.1739,0,0,1-3.2766-14.5025,18.1886,18.1886,0,0,1,.6233-2.4357l.4912-1.4978,1.3363.9815a33.6443,33.6443,0,0,0,10.203,5.0978l.9694.2941-.0893.9675a5.8474,5.8474,0,0,0,1.052,3.8781,6.2389,6.2389,0,0,0,6.6952,2.485,5.7449,5.7449,0,0,0,1.6021-.7041L69.27,76.281a5.4306,5.4306,0,0,0,2.4506-3.631,5.7948,5.7948,0,0,0-.9875-4.3712,6.2436,6.2436,0,0,0-6.6978-2.4864,5.7427,5.7427,0,0,0-1.6.7036l-9.9532,6.3449a19.0329,19.0329,0,0,1-5.2965,2.3259,20.7181,20.7181,0,0,1-22.2368-8.2427,19.1725,19.1725,0,0,1-3.2766-14.5024,17.9885,17.9885,0,0,1,8.13-12.0513L55.8833,23.7472a19.0038,19.0038,0,0,1,5.3-2.3287A20.7182,20.7182,0,0,1,83.42,29.6611a19.1739,19.1739,0,0,1,3.2766,14.5025,18.4,18.4,0,0,1-.6233,2.4357l-.4912,1.4978-1.3356-.98a33.6175,33.6175,0,0,0-10.2037-5.1l-.9694-.2942.0893-.9675a5.8588,5.8588,0,0,0-1.052-3.878,6.2389,6.2389,0,0,0-6.6952-2.485,5.7449,5.7449,0,0,0-1.6021.7041L37.73,51.719a5.4218,5.4218,0,0,0-2.4487,3.63,5.7862,5.7862,0,0,0,.9856,4.3717,6.2437,6.2437,0,0,0,6.6978,2.4864,5.7652,5.7652,0,0,0,1.602-.7041l9.9519-6.3425a18.978,18.978,0,0,1,5.2959-2.3278,20.7181,20.7181,0,0,1,22.2368,8.2427,19.1725,19.1725,0,0,1,3.2766,14.5024,17.9977,17.9977,0,0,1-8.13,12.0532L51.1167,104.2528a19.0038,19.0038,0,0,1-5.3,2.3287\" style=\"fill:#fff\"/></svg>",
  platformLabel: "Web · Developer documentation",
  category: "DevTools",
  tags: [
    "developer documentation",
    "serif editorial",
    "chapter tree",
    "page outline",
    "embedded code"
  ],
  shortTagsZh: [
    "衬线文档",
    "三栏阅读",
    "代码样例",
    "页内目录"
  ],
  shortTagsEn: [
    "Serif docs",
    "Three rails",
    "Inline code",
    "Page outline"
  ],
  goodForZh: [
    "框架手册",
    "上手教程",
    "组件文档"
  ],
  goodForEn: [
    "Framework manuals",
    "Getting-started guides",
    "Component documentation"
  ],
  notForZh: [
    "实时仪表",
    "商品货架",
    "推广海报"
  ],
  notForEn: [
    "Live dashboards",
    "Retail shelves",
    "Marketing posters"
  ],
  summaryZh: "收录 Svelte 官方文档的概览、快速开始和组件文件。桌面用章节树、窄正文与页内提纲分工，手机把章节入口与页内提纲折叠；衬线正文与等宽代码在浅色细线界面内交替。源码及截图说明：https://uifino.com/catalog/svelte/ATTRIBUTION.txt。",
  summaryEn: "Three official Svelte docs: Overview, Getting started and Component files. A chapter tree, narrow serif article and local outline share the desktop; mobile folds the indexes away. Code examples preserve the editorial rhythm. Sources and credits: https://uifino.com/catalog/svelte/ATTRIBUTION.txt.",
  openFontAlt: "Playfair Display + EB Garamond + Fira Code",
  fonts: {
    display: "Playfair Display",
    body: "EB Garamond",
    mono: "Fira Code",
    tracking: "normal",
    serif: true
  },
  radiusScale: [
    "0px",
    "2px",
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
    48,
    60,
    80
  ],
  archetype: "serif-three-rail-docs",
  ctaLabel: "Getting started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FDFDFD",
    elevated: "#FAFAFA",
    border: "#EBEBEB",
    ink: "#262626",
    muted: "#666666",
    accent: "#D43008",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1C1E22",
    surface: "#1F2228",
    elevated: "#23272F",
    border: "#303541",
    ink: "#CACBCE",
    muted: "#A1A4AA",
    accent: "#F96743",
    accentFg: "#1C1E22"
  },
  rulesZh: [
    "桌面用 60px 全局栏、左章节树、最大 760px 正文和右页内提纲，手机收起侧栏并保留短面包屑。",
    "一级标题用 54px / 64.8px 的 DM Serif Display，正文为 22px / 33px 的 EB Garamond，桌面二级标题为 30px / 36px。",
    "每个代码块把文件名、语言开关和复制控件放进同一外框；14px 等宽字和浅色 1px 细边区分样例。",
    "将 #D43008 留给少量文档强调与活动状态，阅读主要靠 #262626 墨色、节标题与下划线链接。"
  ],
  rules: [
    "Use a 60px global nav, chapter tree, 760px article cap and local outline on desktop; fold the rails on phones and retain compact breadcrumbs.",
    "Set the H1 in DM Serif Display at 54px/64.8px, prose in EB Garamond at 22px/33px and H2s at 30px/36px.",
    "Keep filename, language and copy controls in one code frame; 14px monospace and a 1px neutral border distinguish the example.",
    "Reserve #D43008 for sparse documentation emphasis and active cues; rely on #262626 ink, section headings and underlined links for reading."
  ],
  antiAiRulesZh: [
    "不要把入门步骤改成整页宣传首屏，先放章节面包屑与一列可顺读正文。",
    "不把代码块做成发光卡片；4px 转角和浅灰描边足以分开正文与样例。",
    "手机不强塞桌面三栏，保留文章顺序和可以展开的页内目录。",
    "不要把上一页、下一页、编辑和 Markdown 链接重复堆进多个尾部模块。"
  ],
  antiAiRulesEn: [
    "Do not turn onboarding into a promotional hero; start with breadcrumbs and one continuous reading column.",
    "Do not embellish snippets with glowing cards; a 4px corner and a neutral hairline separate code from prose.",
    "Do not shrink all three desktop columns onto a phone; preserve article order and one expandable outline.",
    "Do not duplicate the previous, next, edit or Markdown links in multiple footer blocks."
  ],
  scraped: svelteScrapedData
};
