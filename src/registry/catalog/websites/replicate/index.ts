import type { CatalogBrandSpec } from "@/core/design-md";
import { replicateScrapedData } from "./scraped";

export const replicateSpec: CatalogBrandSpec = {
  id: "replicate",
  slug: "replicate.com",
  siteUrl: "https://replicate.com",
  name: "Replicate",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/replicate/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 1000 1000" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><g><polygon points="1000,427.6 1000,540.6 603.4,540.6 603.4,1000 477,1000 477,427.6"/><polygon points="1000,213.8 1000,327 364.8,327 364.8,1000 238.4,1000 238.4,213.8"/><polygon points="1000,0 1000,113.2 126.4,113.2 126.4,1000 0,1000 0,0"/></g></svg>',
  platformLabel: "Web · Cloud Model API",
  category: "AI & LLM",
  tags: ["ai", "light", "brutalist-clean", "signal-red", "developer"],
  shortTagsZh: ["桌面网站", "人工智能", "高反差红", "开源模型"],
  shortTagsEn: ["Website", "AI & LLM", "Signal Red", "Model API"],
  goodForZh: ["模型市场", "开发者文档", "算力计费页", "接口演示页"],
  goodForEn: ["Model Registries", "Developer Docs", "GPU Pricing", "API Playgrounds"],
  notForZh: ["奢华时尚", "柔和手绘", "节日促销"],
  notForEn: ["Luxury Fashion", "Soft Pastel Craft", "Festive Promos"],
  summaryZh:
    "以纯白极净工程画布（#FCFCFC / #FFFFFF 占 84.4%）配直角纯黑边框（#202020）、信号红粗框章节（#EA2804）与品红琥珀渐变首屏，将 72px 粗体标题、JetBrains Mono 代码面板与透明 GPU 按秒单价表融为干脆犀利的开发者平台视觉。",
  summaryEn:
    "Crisp off-white engineering canvas (#FCFCFC / #FFFFFF at 84.4%) sharpened by 0px #202020 black borders, bold #EA2804 signal-red frames, and a vivid hero gradient—uniting 72px bold headings, JetBrains Mono code blocks, and transparent per-second GPU tables.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "rb-freigeist-neue",
    body: "basier-square",
    mono: "jetbrains-mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "8px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "developer-model-registry",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#F0F0F0",
    border: "#D8D8D8",
    ink: "#202020",
    muted: "#646464",
    accent: "#D62403",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1C1C1C",
    elevated: "#262626",
    border: "#363636",
    ink: "#FCFCFC",
    muted: "#A3A3A3",
    accent: "#FF5233",
    accentFg: "#121212"
  },
  rules: [
    "Keep containers and buttons razor-sharp (0px–2px border-radius) with 1px #202020 or #D8D8D8 borders instead of soft rounded SaaS cards.",
    "Confine vivid magenta-amber gradients strictly to the hero frame and thin footer divider bar; keep body sections high-contrast white or obsidian.",
    "Use #EA2804 / #D62403 signal red deliberately for structural section borders, active workflow headers, and telemetry chart lines.",
    "Set API code snippets, ctrl+k search hints, and GPU per-second pricing figures in JetBrains Mono with tabular numerals."
  ],
  rulesZh: [
    "坚持 0px–2px 硬朗直角按钮与容器，以 1px #202020 或 #D8D8D8 利落框线替代圆润柔和的常规 SaaS 卡片。",
    "将高饱和品红明黄渐变严格克制在首屏沙盒框与页脚顶条，其余正文模块保持极净白底或深炭暗底高反差。",
    "信号红（#EA2804 / #D62403）精准用于“How it works”整区粗边框、步骤标题与深色遥测折线。",
    "接口代码、ctrl+k 快捷键徽标与 GPU 按秒算力单价全部使用 JetBrains Mono 等宽数字精确对齐。"
  ],
  antiAiRulesEn: [
    "NEVER apply 16px+ pill corners or soft diffused box-shadows to Replicate's sharp brutalist-clean UI elements.",
    "NEVER smear gradients across every feature section—their punch depends on stark #FFFFFF and #181818 contrast.",
    "NEVER hide GPU hardware pricing behind vague enterprise-only buttons; lead with concrete per-second tables.",
    "NEVER swap authentic runnable prompt/output cards and Python/Node code blocks for abstract glowing orbs."
  ],
  antiAiRulesZh: [
    "严禁给按钮和卡片施加 16px 以上大圆角或模糊大阴影，破坏 Replicate 干脆的直角工业美感。",
    "严禁把首屏彩虹渐变滥用到各个正文板块，唯有在极净黑白衬托下才具爆发力。",
    "严禁把算力单价藏在“联系销售”背后，开发者导向需直给具体 GPU 型号与每秒价格。",
    "严禁用抽象发光球或概念插画替代可真实运行的提示词沙盒、代码片段与生成样图。"
  ],
  scraped: replicateScrapedData
};
