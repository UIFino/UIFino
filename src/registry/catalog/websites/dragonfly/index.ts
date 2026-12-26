import type { CatalogBrandSpec } from "@/core/design-md";
import { dragonflyScrapedData } from "./scraped";

export const dragonflySpec: CatalogBrandSpec = {
  id: "dragonfly",
  slug: "dragonflydb.io",
  siteUrl: "https://www.dragonflydb.io",
  name: "Dragonfly",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/dragonfly/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="22" height="22" rx="6" fill="currentColor"/><path d="M14 8V20M8 11.5L14 13.5L20 11.5M9.5 15.5L14 14.5L18.5 15.5" stroke="#05040C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · Multi-Threaded In-Memory Data Store",
  category: "Infra",
  tags: ["infra", "dark", "violet", "benchmark", "cache"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "紫黑基准"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Obsidian & Violet"],
  goodForZh: ["高性能缓存官网", "数据库基准对比页", "暗黑网格技术站", "底层引擎发布页"],
  goodForEn: ["In-Memory DB Sites", "Benchmark Hero Pages", "Dark-Grid Infra Sites", "Performance Engines"],
  notForZh: ["极简暖纸博客", "轻快粉彩消费站", "高留白摄影画廊"],
  notForEn: ["Warm Paper Blogs", "Pastel Consumer Sites", "Minimalist Galleries"],
  summaryZh:
    "在 #05040C 深渊紫黑微方格纸与左上角深紫光晕之上，采用极具工业冲击力的 64px Archivo 700 粗体大标题、靛蓝至品红（#5465FF → #A838FF）6px 渐变主按钮，并在首屏右侧直接置入 25× QPS 与 30% 内存效率横向对比柱状卡，以硬核数据直击性能痛点。",
  summaryEn:
    "Obsidian-violet #05040C micro-grid canvas with a directional purple corner glow, punchy 64px Archivo 700 headlines, #5465FF-to-#A838FF 6px CTAs, and immediate above-the-fold 25× QPS and 30% memory benchmark cards.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Archivo",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 88],
  archetype: "benchmark-cache-grid-dark",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#F6F5FA",
    surface: "#FFFFFF",
    elevated: "#ECE9F6",
    border: "#D8D4E8",
    ink: "#0D0B1A",
    muted: "#595570",
    accent: "#7C3AED",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#05040C",
    surface: "#12111D",
    elevated: "#1B192B",
    border: "#28263A",
    ink: "#FFFFFF",
    muted: "#A6A3BC",
    accent: "#A838FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor the dark background in #05040C obsidian overlaid with a faint architectural square grid and a single directional deep-violet upper-left light wash.",
    "Use punchy bold grotesque display type (Archivo / Space Grotesk 700, 64px) paired with crisp 6px violet-magenta primary CTAs.",
    "Lead visually with real quantitative bar-chart benchmark cards (25× QPS, 30% memory efficiency) using indigo-violet for Dragonfly and muted red (#C83E37) for legacy baselines.",
    "Keep card containers translucent dark (#12111D) with 12px corners and sharp 1px #28263A hairlines so the grid faintly breathes behind them."
  ],
  rulesZh: [
    "主画布采用 #05040C 深渊紫黑叠细微方格图纸，仅在左上角施以克制的深紫定向辉光。",
    "标题选用厚重干脆的 700 字重几何无衬线体（64px / 44px），搭配 6px 靛蓝至品红渐变主行动键。",
    "首屏视觉核心直接放上 25× QPS 与 30% 内存效率横向对比柱状卡，以电光紫蓝凸显优势、暗红 #C83E37 标示传统基线。",
    "所有数据卡片保持 12px 圆角、#12111D 半透暗底与 1px #28263A 细描边，让底层微网格若隐若现。"
  ],
  antiAiRulesEn: [
    "NEVER swap the above-the-fold quantitative benchmark bar cards for abstract decorative 3D spheres.",
    "NEVER flood the entire page with saturated neon purple; keep #05040C deep obsidian dominant across 60%+ of the viewport.",
    "NEVER soften Dragonfly's bold 700 Archivo headlines into thin hairline typography.",
    "NEVER round the 6px industrial action buttons into oversized 9999px glossy capsules."
  ],
  antiAiRulesZh: [
    "严禁把首屏硬核量化基准柱状对比卡替换成华而不实的抽象 3D 光球。",
    "严禁让高饱和荧光紫漫溢全屏，#05040C 深渊黑底必须占据 60% 以上视觉空间。",
    "严禁把 700 粗体工业大标弱化成轻飘细体字。",
    "严禁将 6px 扎实矩形行动按钮改成大圆角胶囊。"
  ],
  scraped: dragonflyScrapedData
};
