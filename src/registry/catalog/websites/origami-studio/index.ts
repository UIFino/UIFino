import type { CatalogBrandSpec } from "@/core/design-md";
import { origamiStudioScrapedData } from "./scraped";

export const origamiStudioSpec: CatalogBrandSpec = {
  id: "origami-studio",
  slug: "origami.design",
  siteUrl: "https://origami.design",
  name: "Origami Studio",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/origami-studio/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 440 440" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M220 440C341.503 440 440 341.503 440 220C440 98.4974 341.503 0 220 0C98.4974 0 0 98.4974 0 220C0 341.503 98.4974 440 220 440Z" fill="#046CF4"/><path fill-rule="evenodd" clip-rule="evenodd" d="M235 101L336 206L249 186L235 101Z" fill="#E8F5FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M275.401 338.588L235.401 101L136.607 219.794L275.401 338.588Z" fill="#7AC2FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M126 392L42 184L98 118L275.786 338.893L126 392Z" fill="#FFFFFF"/></svg>',
  platformLabel: "Web · Interactive Prototyping Tool",
  category: "Design",
  tags: ["light", "design", "prototyping", "apple-hig", "minimal", "blue"],
  shortTagsZh: ["桌面网站", "设计创意", "苹果风极简", "原型工具"],
  shortTagsEn: ["Website", "Design", "Apple HIG", "Prototyping"],
  goodForZh: ["桌面工具站", "原型软件页", "技术文档站", "开源项目页"],
  goodForEn: ["Desktop Toolkits", "Prototyping Apps", "Developer Docs", "Open-Source Pages"],
  notForZh: ["霓虹潮玩站", "促销电商页", "重图文社区"],
  notForEn: ["Neon Gaming Sites", "Flash-Sale Retail", "Dense Social Feeds"],
  summaryZh:
    "克制纯粹的苹果工业说明书质感：纯白（#FFFFFF）与冷灰（#ECECEC）交替穿插深炭黑（#1F2225）原生硬件接口模块，以 78px 粗体 SF UI Display、黑灰双色引导句与 #008EF4 理性蓝按钮构建清晰规范的交互原型官网。",
  summaryEn:
    "Restrained Apple-calibrated desktop tool aesthetic alternating #FFFFFF and #ECECEC bands with #1F2225 dark hardware API sections, 78px bold SF UI Display headlines, two-tone black/gray lead sentences, and crisp blue actions.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SF UI Display",
    body: "SF Pro Display",
    mono: "SF Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "8px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 16, 24, 32, 48, 88, 120],
  archetype: "apple-spec-sheet-tool-portal",
  ctaLabel: "Download",
  light: {
    canvas: "#FFFFFF",
    surface: "#ECECEC",
    elevated: "#F5F6F8",
    border: "#D9DDE1",
    ink: "#1B2127",
    muted: "#5A626A",
    accent: "#0072CE",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1F2225",
    surface: "#2A2E32",
    elevated: "#343739",
    border: "#44494E",
    ink: "#F5F7FA",
    muted: "#A6AEB5",
    accent: "#3AA8FF",
    accentFg: "#0B1117"
  },
  rules: [
    "Alternate clean #FFFFFF and #ECECEC feature bands with dedicated full-bleed #1F2225 charcoal sections (using #343739 cards) when highlighting native hardware APIs and closing downloads.",
    "Employ two-tone editorial lead typography (`#1B2127` / `#000000` opening phrase followed by muted gray continuation in 54px–36px bold sans, `Inter` fallback) for scannable technical storytelling.",
    "Keep interactive triggers crisply utilitarian with 8px corners, solid Origami blue (`#0072CE` / `#008EF4`) fills, and clean `150ms ease` transitions without decorative glow.",
    "Structure documentation around a persistent left patch/layer tree paired with a calm 900px reading column and 1px `#D9DDE1` horizontal dividers."
  ],
  rulesZh: [
    "通过 #FFFFFF 纯白与 #ECECEC 浅灰节奏铺陈产品叙事，并在原生硬件接口矩阵与页脚处整段切入 #1F2225 深炭黑（配 #343739 卡片）制造层次张力。",
    "章节导语采用标志性的黑灰双色排印（核心半句纯黑，延展说明退为中灰，54px/36px 粗体无衬线，开源平替 Inter），提升长页扫读效率。",
    "主操作按钮保持克制实用的 8px 小圆角与高纯度理性蓝实心填充（配 150ms ease 平滑色阶过渡），杜绝装饰性霓虹发光。",
    "技术文档采用左全量补丁/图层索引树配右侧 900px 舒展阅读栏，仅以 1px #D9DDE1 细横线清晰区隔段落。"
  ],
  antiAiRulesEn: [
    "NEVER embellish Origami Studio's Apple-grade neutral surfaces with glowing multi-color mesh gradients or floating 3D blobs.",
    "NEVER swap the disciplined 8px utility buttons for bloated 999px glossy pills across documentation or download bars.",
    "NEVER break the two-tone black/muted-gray heading rhythm by applying rainbow text-clip gradients.",
    "NEVER cram marketing banners inside the documentation reading column; keep the left tree and main guide strictly functional."
  ],
  antiAiRulesZh: [
    "严禁在苹果说明书式的纯净灰白表面添加彩色极光背景雾或悬浮 3D 装饰球体。",
    "严禁把克制利落的 8px 功能下载钮改成圆鼓鼓的发光大胶囊，维持桌面工具软件的理性克制。",
    "严禁给黑灰双色章节大标题套用彩色渐变文字，破坏清晰的信息主次层级。",
    "严禁在文档阅读区堆砌营销横幅与弹窗卡片，保持左侧索引树与主图解栏的极简功能主义。"
  ],
  scraped: origamiStudioScrapedData
};
