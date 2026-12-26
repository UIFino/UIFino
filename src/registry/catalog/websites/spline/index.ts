import type { CatalogBrandSpec } from "@/core/design-md";
import { splineScrapedData } from "./scraped";

export const splineSpec: CatalogBrandSpec = {
  id: "spline",
  slug: "spline.design",
  siteUrl: "https://spline.design",
  name: "Spline",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/spline/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="M32 6C17.64 6 6 17.64 6 32s11.64 26 26 26 26-11.64 26-26S46.36 6 32 6Z" fill="currentColor" fill-opacity="0.18"/><path d="M45.8 14.2C38.4 8.5 26.7 8.9 18.8 16.8c-7.9 7.9-8.3 19.6-2.6 27 5.2-1.8 11.4-6.1 17.3-12 5.9-5.9 10.2-12.1 12.3-17.6Z" fill="currentColor" fill-opacity="0.62"/><path d="M49.2 21.6c-2.6 6.4-7.4 13.1-13.7 19.4-6.3 6.3-13 11.1-19.4 13.7 7.6 4.9 18.2 4.1 25.8-3.5 7.6-7.6 8.4-18.2 7.3-29.6Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Design",
  category: "Design",
  tags: ["dark", "design", "3d", "webgl", "interactive", "capsule-ui"],
  shortTagsZh: ["桌面网站", "设计创意", "纯黑三维风", "胶囊工具栏"],
  shortTagsEn: ["Website", "Design", "3D Viewport Stage", "Capsule Chrome"],
  goodForZh: ["三维设计站", "创意引擎页", "智能代理台", "数字画廊站"],
  goodForEn: ["3D Design Platforms", "WebGPU Creative Tools", "Agentic Scene Builders", "Interactive Showcases"],
  notForZh: ["政务申报台", "传统银行端", "医药说明书"],
  notForEn: ["Government Tax Portals", "Legacy Banking Systems", "Medical Monographs"],
  summaryZh:
    "以 75% 纯黑（#000000）无边宇宙衬托实时三维点云与网格舞台，用 -0.06em 超紧字距 Geist 标题、蓝色三维顶点选中框与 999px 亮白胶囊按钮构建灵动空间创作台。",
  summaryEn:
    "Expansive #000000 stage framing live WebGL/WebGPU 3D viewports with -0.06em tight Geist display headlines, 3D bounding-box text handles, and crisp 999px #EEEEEE pill CTAs.",
  openFontAlt: "Geist + Inter + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.06em",
    serif: false
  },
  radiusScale: ["8px", "16px", "24px", "999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 64, 112],
  archetype: "dark-3d-viewport-capsule-stage",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#F7F7F8",
    surface: "#FFFFFF",
    elevated: "#EEEEF1",
    border: "#DCDCE2",
    ink: "#0A0A0C",
    muted: "#52525B",
    accent: "#0A0A0C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#101010",
    elevated: "#1D1D1D",
    border: "#2E2E2E",
    ink: "#FFFFFF",
    muted: "#8A8A8A",
    accent: "#EEEEEE",
    accentFg: "#000000"
  },
  rules: [
    "Set the outer canvas to pure #000000 and step elevated editor windows cleanly through #101010 cards, #1D1D1D inspector bars, and 1px #2E2E2E borders without heavy drop shadows.",
    "Pair 56px–72px `Geist` 450-weight headlines at ultra-tight `-0.06em` letter-spacing (#FFFFFF on active nouns, #8A8A8A on connecting prepositions) with subtle 3D selection-handle accents around key words.",
    "Use full 999px capsule pills (`height: 44px`) in #EEEEEE with #000000 ink for primary actions and transparent pills with `1px solid #2E2E2E` for secondary agent/MCP actions.",
    "Frame every feature band around live 3D editor chrome—axis gizmos, point-cloud grids, material layer stacks, and multi-target WebGPU/Metal/Vulkan export cards."
  ],
  rulesZh: [
    "外层画布锁定 #000000 纯黑，通过 #101010 卡片底、#1D1D1D 工具栏浮层与 1px #2E2E2E 暗灰描边建立清晰层级，摒弃厚重投影。",
    "56px～72px Geist 标题采用 450 字重与 -0.06em 超紧字距，核心名词用 #FFFFFF 纯白并点缀三维顶点控制框，连接介词退至 #8A8A8A 中灰。",
    "主按钮统一采用 999px 全圆角胶囊（高 44px，#EEEEEE 亮白底配纯黑字），次按钮采用透明底配 1px #2E2E2E 细边并内嵌代理小图标。",
    "每个核心特性区均嵌入真实三维视口元素——红绿蓝坐标轴陀螺仪、点云网格、材质图层栈与 WebGPU/Metal/Vulkan 原生渲染卡片。"
  ],
  antiAiRulesEn: [
    "NEVER drown the #000000 canvas in neon purple-cyan SaaS aurora blobs; chromatic color belongs exclusively inside the 3D scene and prismatic brand orb.",
    "NEVER loosen headline tracking to 0em; Spline's editorial sharpness depends on `-0.06em` tight Geist display type and two-tone white/gray phrasing.",
    "NEVER mix sharp 0px square buttons with rounded cards; keep interactive triggers consistently pill-shaped (`999px`) and bento shells softly rounded (`16px–24px`).",
    "NEVER use generic flat vector illustrations to explain 3D workflows; show authentic wireframe grids, bounding-box handles, and inspector properties."
  ],
  antiAiRulesZh: [
    "严禁在 #000000 背景上铺满廉价紫青极光渐变雾，高饱和色彩只允许出现在三维场景模型与品牌球标内部。",
    "严禁把大标题字距放宽到常规 0em，必须保持 -0.06em 紧凑字距与主词纯白、虚词中灰的双色明暗对比。",
    "严禁混用 0px 直角方钮，所有主次操作触发器统一保持 999px 圆润胶囊形态，功能容器保持 16px～24px 圆角。",
    "严禁用扁平二维商业插画代替产品界面，必须呈现真实的三维网格透视线、顶点包围盒与右侧材质参数面板。"
  ],
  scraped: splineScrapedData
};
