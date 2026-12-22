import type { CatalogBrandSpec } from "@/core/design-md";
import { blenderScrapedData } from "./scraped";

export const blenderSpec: CatalogBrandSpec = {
  id: "blender",
  slug: "blender.org",
  siteUrl: "https://docs.blender.org/manual/en/4.5/modeling/meshes/structure.html",
  name: "Blender 4.5 LTS Manual",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/blender/cover.jpg",
  logoUrl: "/catalog/blender/mark.svg",
  platformLabel: "Web · 3D design reference",
  category: "Design",
  tags: [
    "3D modeling",
    "reference manual",
    "mesh structure",
    "diagram caption",
    "responsive documentation"
  ],
  shortTagsZh: [
    "三维手册",
    "网格图示",
    "三栏阅读",
    "曲面建模"
  ],
  shortTagsEn: [
    "3D manual",
    "Mesh figures",
    "Reading rails",
    "NURBS surfaces"
  ],
  goodForZh: [
    "结构图解",
    "技术手册",
    "操作参考"
  ],
  goodForEn: [
    "Labeled diagrams",
    "Technical manuals",
    "Procedure references"
  ],
  notForZh: [
    "营销首屏",
    "摄影画廊",
    "商品货架"
  ],
  notForEn: [
    "Marketing heroes",
    "Photo galleries",
    "Product shelves"
  ],
  summaryZh: "这里收录的是 Blender 4.5 LTS 建模手册，不是营销首页或软件编辑器。左侧章节树和右侧页内目录给模型图和正文留出同一阅读栏，手机使用原站菜单。深浅均来自原站，截图使用原生深色。文档署名与许可：/catalog/blender/ATTRIBUTION.txt。",
  summaryEn: "This is the Blender 4.5 LTS modeling manual, not the marketing homepage or the editor. Chapter and page navigation sit outside a unified column for modeling diagrams and prose. Mobile uses the original site drawers. Both palettes come from the site; screenshots use native dark mode. Sources and attribution: /catalog/blender/ATTRIBUTION.txt.",
  openFontAlt: "Inter + Source Code Pro",
  fonts: {
    display: "System sans-serif",
    body: "System sans-serif",
    mono: "System monospace",
    tracking: "normal",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px"
  ],
  defaultRadius: "4px",
  spacingScale: [
    8,
    12,
    16,
    20,
    24,
    28,
    32,
    48
  ],
  archetype: "illustrated-modeling-manual",
  ctaLabel: "Mesh Primitives",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F9FB",
    elevated: "#EFEFF4",
    border: "#EEEBEE",
    ink: "#000000",
    muted: "#5A5C63",
    accent: "#265787",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#131416",
    surface: "#1A1C1E",
    elevated: "#1E2124",
    border: "#303335",
    ink: "#CFD0D0",
    muted: "#9CA0A5",
    accent: "#5CA5FF",
    accentFg: "#131416"
  },
  rulesZh: [
    "桌面为正文与模型示意留 736px，同一篇的目录不要挤进正文。",
    "用图注给顶点、法线和循环线的空间关系命名，别要求读者从图片猜含义。",
    "基元共享参数先讲一次，再按对象分成可锚定的小节。",
    "手机保留原有章节与页内目录开关，标题与图注允许自然换行。"
  ],
  rules: [
    "Reserve the measured 736px desktop column for prose and modeling specimens, with independent chapter and outline rails.",
    "Pair geometry specimens with captions so vertices, normals and loops are named rather than guessed.",
    "Describe shared primitive options once, then anchor each object in its own section.",
    "Keep the original chapter and page-outline controls on mobile; let titles and captions wrap."
  ],
  antiAiRulesZh: [
    "不要把法线、边和面都画成同一类营销插画；示意应点名正在解释的一处结构。",
    "不要将共通参数复制粘贴到每种基本体。",
    "不要用高亮蓝铺满正文；蓝色留给链接和导航强调。",
    "不要为了让手机像桌面而缩放全页；保留真实响应式列宽。"
  ],
  antiAiRulesEn: [
    "Do not reuse decorative art for edges, faces and normals; identify the specific feature each specimen explains.",
    "Do not repeat common options under every primitive.",
    "Do not flood the prose with accent blue; reserve it for links and orientation.",
    "Do not scale a desktop crop down to imitate a phone; keep the native responsive column."
  ],
  scraped: blenderScrapedData
};
