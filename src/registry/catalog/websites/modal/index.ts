import type { CatalogBrandSpec } from "@/core/design-md";
import { modalScrapedData } from "./scraped";

export const modalSpec: CatalogBrandSpec = {
  id: "modal",
  slug: "modal.com",
  siteUrl: "https://modal.com",
  name: "Modal",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/modal/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 4L22.5 9V19L14 24L5.5 19V9L14 4Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 4V14M14 14L22.5 9M14 14L5.5 9" stroke="currentColor" stroke-width="1.8"/></svg>',
  platformLabel: "Web · Serverless Cloud Compute for Production AI",
  category: "AI & LLM",
  tags: ["ai", "dark", "voxel-green", "moss-black", "serverless-gpu"],
  shortTagsZh: ["桌面网站", "人工智能", "深色主调", "苔黑体素荧光"],
  shortTagsEn: ["Website", "AI & LLM", "Dark-First", "Moss-Black Voxel Green"],
  goodForZh: ["无服务器 GPU 云平台", "极客暗苔绿基础设施", "体素 3D 硬件感官网", "Python 算力工具站"],
  goodForEn: ["Serverless GPU Clouds", "Moss-Dark Dev Infra", "Voxel-Green 3D Tech Sites", "Python Compute Platforms"],
  notForZh: ["暖白杂志风博客", "甜美粉彩消费应用", "传统金融浅蓝站"],
  notForEn: ["Warm Editorial Blogs", "Pastel Consumer Apps", "Traditional Light-Blue Banks"],
  summaryZh:
    "以独具辨识度的 #040804 / #10120F 深邃苔绿炭黑替代泛滥的纯黑蓝紫，中央以 60px ABC Diatype 500 浅石白与 #7EE787 嫩绿撞色标题配 48px 浅石胶囊按钮，下方横向悬浮四枚发光体素荧光绿 3D 积木立方体，将无服务器 AI 算力演绎出极致的极客雕塑感。",
  summaryEn:
    "Signature #040804/#10120F moss-charcoal darkness pairing 60px ABC Diatype pale-stone and #7EE787 voxel-green typography, tactile 48px stone pill CTAs, and four glowing isometric voxel-green 3D building blocks.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "ABC Diatype",
    body: "Inter Variable",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "24px", "48px"],
  defaultRadius: "48px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "moss-black-voxel-compute-dark",
  ctaLabel: "Get started",
  light: {
    canvas: "#E3E5E1",
    surface: "#DADED7",
    elevated: "#FFFFFF",
    border: "#C3C8BF",
    ink: "#10120F",
    muted: "#575C55",
    accent: "#16A34A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#040804",
    surface: "#10120F",
    elevated: "#181818",
    border: "#262B25",
    ink: "#E3E5E1",
    muted: "#A8ABA6",
    accent: "#7EE787",
    accentFg: "#040804"
  },
  rules: [
    "Tint every dark neutral subtly toward organic moss (#040804 / #10120F / #262B25) and every light neutral toward pale stone (#E3E5E1 / #A8ABA6) so the palette breathes as one family.",
    "Reserve #7EE787 electric voxel green strictly for the hero punchline phrase, code syntax highlights, and the four iconic 3D voxel compute cubes.",
    "Use full 48px pale-stone #E3E5E1 primary pills with crisp #10120F ink that flip cleanly into #7EE787 on hover.",
    "Keep Python decorator snippets (`@app.function`) and per-second compute figures front-and-center with zero enterprise fluff."
  ],
  rulesZh: [
    "所有暗底均微调偏向深苔绿黑（#040804 / #10120F / #262B25），文字采用温润浅石白（#E3E5E1 / #A8ABA6），避开生硬刺眼的纯黑白反差。",
    "高能量 #7EE787 荧光嫩绿严格用于首屏关键词（production AI）、代码高亮与四枚标志性 3D 体素立方模块。",
    "主按钮采用 48px 全圆角浅石白胶囊（#E3E5E1 底 / #10120F 字），悬停时干脆切换为 #7EE787 荧光绿。",
    "围绕纯 Python 装饰器与按秒弹性扩缩容展开技术叙事，克制而直击工程师痛点。"
  ],
  antiAiRulesEn: [
    "NEVER swap Modal's organic #040804 moss-black and #7EE787 voxel-green palette for generic purple-cyan AI gradients.",
    "NEVER flood the dark canvas with full-screen neon green glows or Matrix falling text.",
    "NEVER replace the four bespoke 3D voxel cubes with flat cartoon cloud-server icons.",
    "NEVER use sharp rectangular corporate buttons instead of Modal's signature 48px pale-stone pills."
  ],
  antiAiRulesZh: [
    "严禁把独树一帜的苔绿炭黑与体素荧光绿配色替换成泛滥的紫青 AI 渐变。",
    "严禁在暗底铺满刺眼的全屏霓虹绿泛光或黑客代码雨特效。",
    "严禁把极具雕塑感的四枚 3D 体素绿立方体换成平庸扁平云图标。",
    "严禁把标志性的 48px 浅石白胶囊按钮改回生硬直角传统企业按钮。"
  ],
  scraped: modalScrapedData
};
