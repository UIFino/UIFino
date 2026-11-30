import type { CatalogBrandSpec } from "@/core/design-md";
import { dagsterScrapedData } from "./scraped";

export const dagsterSpec: CatalogBrandSpec = {
  id: "dagster",
  slug: "dagster.io",
  siteUrl: "https://dagster.io",
  name: "Dagster",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/dagster/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7.5" cy="14" r="3" stroke="currentColor" stroke-width="2"/><circle cx="20.5" cy="8.5" r="3" stroke="currentColor" stroke-width="2"/><circle cx="20.5" cy="19.5" r="3" stroke="currentColor" stroke-width="2"/><path d="M10.3 12.8L17.7 9.7M10.3 15.2L17.7 18.3" stroke="currentColor" stroke-width="1.8"/></svg>',
  platformLabel: "Web · Data Asset Orchestration Platform",
  category: "Infra",
  tags: ["infra", "dark", "plum-black", "lineage", "orchestration"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "深梅紫黑DAG"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Deep Plum Asset Lineage"],
  goodForZh: ["数据资产编排平台", "深梅暗夜工程官网", "血缘 DAG 可视化站", "现代 DataOps 门户"],
  goodForEn: ["Data Orchestration Platforms", "Deep Plum Dark Infra", "Lineage DAG Consoles", "Modern DataOps Sites"],
  notForZh: ["高饱和糖果配色站", "轻快消费电商页", "复古印刷博客"],
  notForEn: ["Candy-Colored Consumer Sites", "Retail Promo Stores", "Vintage Print Blogs"],
  summaryZh:
    "以深邃独到的 #06000E / #0F0818 深梅紫黑暗夜画布承托 64px Articulat 500 居中纯白大标题，点缀克制的 #FACD96 暖杏金眉标与反白 8px 主行动键，首屏下方无缝展现高密度数据资产依赖图（Asset Lineage）与实时新鲜度监控台，确立现代 DataOps 的精密视觉标杆。",
  summaryEn:
    "Distinctive #06000E deep plum-black canvas centering 64px Articulat 500 white typography accented with #FACD96 warm apricot metadata, crisp 8px white CTAs, and a live dark-mode data asset lineage graph.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "articulat",
    body: "articulat",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "deep-plum-orchestration-dark",
  ctaLabel: "Start for free",
  light: {
    canvas: "#EEF2F6",
    surface: "#FFFFFF",
    elevated: "#E4EAF1",
    border: "#D1D9E4",
    ink: "#06000E",
    muted: "#4E4A5C",
    accent: "#4F43DD",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#06000E",
    surface: "#0F0818",
    elevated: "#140C20",
    border: "#2A1F3D",
    ink: "#FFFFFF",
    muted: "#B8AFCB",
    accent: "#4F43DD",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Ground the dark visual language in #06000E deep plum-black and #0F0818 violet-charcoal surfaces rather than flat generic #000000.",
    "Use calm centered 64px Articulat 500 headlines in #FFFFFF paired with compact #FACD96 apricot uppercase eyebrows.",
    "Contrast crisp solid #FFFFFF 8px primary CTAs against #140C20 hairline-bordered secondary buttons.",
    "Showcase authentic asset-lineage DAG panels and freshness status indicators right below the fold."
  ],
  rulesZh: [
    "采用极具辨识度的 #06000E 深梅紫黑与 #0F0818 暗紫炭层级，而非千篇一律的生硬纯黑。",
    "首屏以居中 64px Articulat 500 纯白大标搭配精致的 #FACD96 暖杏金全大写眉标建立专业秩序。",
    "行动键坚持纯白 #FFFFFF 实心与 #140C20 暗框 8px 利落圆角双轨对比，零多余荧光投影。",
    "首屏紧贴真实暗黑数据资产血缘依赖图与实时状态告警，直观传达软件定义资产理念。"
  ],
  antiAiRulesEn: [
    "NEVER drown Dagster's poised #06000E plum-black canvas in loud magenta-cyan cyberpunk glows.",
    "NEVER replace the real asset-lineage DAG interface with generic floating 3D spheres.",
    "NEVER turn the sharp 8px pure white CTA into an animated rainbow-bordered pill.",
    "NEVER lose the subtle #FACD96 warm apricot accent that humanizes the dark plum palette."
  ],
  antiAiRulesZh: [
    "严禁在沉稳的 #06000E 深梅紫黑画布上堆砌刺眼的品红青色赛博霓虹光晕。",
    "严禁把真实可信的数据资产 DAG 血缘面板换成浮夸的 3D 发光球体插画。",
    "严禁给干练的 8px 纯白反色主按钮套上跑马灯彩色流光边框。",
    "严禁丢失点亮整体暗调气质的 #FACD96 暖杏金微标细节。"
  ],
  scraped: dagsterScrapedData
};
