import type { CatalogBrandSpec } from "@/core/design-md";
import { weaviateScrapedData } from "./scraped";

export const weaviateSpec: CatalogBrandSpec = {
  id: "weaviate",
  slug: "weaviate.io",
  siteUrl: "https://weaviate.io",
  name: "Weaviate",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/weaviate/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 9.5L8.5 7L14 10L19.5 7L24 9.5V18.5L19.5 21L14 18L8.5 21L4 18.5V9.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 10V18M8.5 14L14 18L19.5 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Open-Source AI Vector Database",
  category: "Infra",
  tags: ["infra", "dark", "emerald", "serif", "vector"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "墨黑翠绿"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Obsidian & Emerald"],
  goodForZh: ["向量数据库官网", "AI 检索框架门户", "开源基建品牌站", "科技艺术首屏页"],
  goodForEn: ["Vector Database Sites", "AI Retrieval Portals", "Open-Source Infra", "Editorial Tech Heroes"],
  notForZh: ["纯白极简财务表", "暖米纸质博客", "轻快零售电商站"],
  notForEn: ["Light Accounting Tables", "Warm Paper Blogs", "Retail E-Commerce"],
  summaryZh:
    "在深邃墨黑 #090B10 画布中将 68px Fields Display 强对比粗衬线大标题嵌入钴蓝翠绿 3D 线框晶格圆角画幅，与 Plus Jakarta Sans 工程正文、#6BE38C 亮翠绿 8px 行动键及深紫发布通告条构成兼具科学感与出版美学的 AI 数据库形象。",
  summaryEn:
    "Obsidian #090B10 canvas framing a 68px Fields Display bold serif headline inside a 3D cobalt-emerald wireframe artwork card, balanced by Plus Jakarta Sans body copy and crisp 8px #6BE38C emerald CTAs.",
  openFontAlt: "Fraunces + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Fields Display",
    body: "Plus Jakarta Sans",
    mono: "SFMono-Regular",
    tracking: "-0.025em",
    serif: true
  },
  radiusScale: ["0px", "8px", "14px", "20px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "vector-db-serif-dark",
  ctaLabel: "Try now",
  light: {
    canvas: "#F6F8FA",
    surface: "#FFFFFF",
    elevated: "#ECF4F8",
    border: "#D4DFEA",
    ink: "#090B10",
    muted: "#4F6072",
    accent: "#1AA355",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090B10",
    surface: "#12151C",
    elevated: "#1A1F2B",
    border: "#262D3D",
    ink: "#F5F7FA",
    muted: "#B9C8DE",
    accent: "#6BE38C",
    accentFg: "#081012"
  },
  rules: [
    "Anchor the dark UI shell in #090B10 obsidian and #12151C charcoal cards while confining lush 3D cobalt-emerald wireframe visuals inside a bounded 20px hero frame.",
    "Pair expressive bold serif display headlines (Fields Display / Fraunces, 68px) strictly with crisp Plus Jakarta Sans section headings and JetBrains Mono SDK code blocks.",
    "Use #6BE38C bright emerald with dark #081012 ink for primary header conversion buttons and #FFFFFF solid buttons inside rich visual hero frames.",
    "Maintain 8px medium-crisp button corners across navigation and hero actions to harmonize with the geometric wireframe motif."
  ],
  rulesZh: [
    "全站外框保持 #090B10 墨黑与 #12151C 深炭灰沉稳基底，将高饱和钴蓝翠绿 3D 晶格艺术收敛于 20px 圆角首屏画幅之内。",
    "首屏大标采用富有出版张力的 68px 粗衬线体（Fields Display / Fraunces），下层功能标题切换至 Plus Jakarta Sans 与等宽代码体。",
    "顶栏主行动键统一采用 #6BE38C 亮翠绿配 #081012 深墨字色，深彩图画框内则改用高反差纯白主按钮与暗半透次按钮。",
    "所有交互按钮保持 8px 利落圆角，与立体网格品牌标识形成几何呼应。"
  ],
  antiAiRulesEn: [
    "NEVER bleed busy 3D wireframe backgrounds underneath dense documentation or pricing grids; keep them strictly inside the framed hero showcase.",
    "NEVER put white text on #6BE38C emerald buttons; always pair bright emerald with #081012 deep ink for crisp legibility.",
    "NEVER replace the Fields Display serif H1 with generic Inter bold, which flattens Weaviate's distinctive editorial-science voice.",
    "NEVER wash out the #090B10 canvas into muddy gray or low-contrast teal backgrounds."
  ],
  antiAiRulesZh: [
    "严禁把繁复的 3D 线框图案直接平铺到正文卡片与价格表背后，仅限于首屏独立画框内呈现。",
    "严禁在 #6BE38C 亮翠绿按钮上使用白色文字，必须配 #081012 深墨黑字体确保清晰对比度。",
    "严禁把首屏 68px 粗衬线体替换成平庸的 Inter 粗体，以免抹平 Weaviate 独特的科研出版辨识度。",
    "严禁将 #090B10 墨黑画布弱化成低对比灰绿底板。"
  ],
  scraped: weaviateScrapedData
};
