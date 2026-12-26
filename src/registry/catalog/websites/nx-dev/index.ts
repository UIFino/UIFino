import type { CatalogBrandSpec } from "@/core/design-md";
import { nxDevScrapedData } from "./scraped";

export const nxDevSpec: CatalogBrandSpec = {
  id: "nx-dev",
  slug: "nx.dev",
  siteUrl: "https://nx.dev",
  name: "Nx",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/nx-dev/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 44.485 24" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M23.186 0h5.278a.66.66 0 0 1 .646.791l-3.825 18.763a5.556 5.556 0 0 1-10.522 1.144l-4.119-9.282c-.258-.58-1.108-.496-1.246.124L6.73 23.484a.66.66 0 0 1-.643.516H.808a.66.66 0 0 1-.646-.79L3.974 4.455a5.565 5.565 0 0 1 10.539-1.15l4.127 9.296c.258.582 1.11.497 1.247-.124L22.542.517A.66.66 0 0 1 23.186 0m11.447 11.992h-3.247a.66.66 0 0 1-.514-1.073l3.604-4.47a.66.66 0 0 0 .002-.825l-3.62-4.554A.66.66 0 0 1 31.374 0h3.128c.2 0 .39.09.514.247l1.711 2.132a.66.66 0 0 0 1.028.001L39.476.246A.66.66 0 0 1 39.99 0h3.129a.66.66 0 0 1 .516 1.07l-3.62 4.554a.66.66 0 0 0 .002.825l3.603 4.47a.66.66 0 0 1-.513 1.073H39.86a.66.66 0 0 1-.516-.249l-1.581-1.988a.66.66 0 0 0-1.033 0l-1.581 1.988a.66.66 0 0 1-.516.25"></path></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "monorepo", "monochrome", "instrument-sans", "minimal"],
  shortTagsZh: ["大仓构建台", "极黑配反白", "拓扑光网图", "单色工业风"],
  shortTagsEn: ["Monorepo CI", "Obsidian Dark", "Task Graph", "Monochrome"],
  goodForZh: ["开发平台站", "云CI官网", "开源工具页", "企业级定价"],
  goodForEn: ["Dev Platform", "Cloud CI", "OSS Landing", "B2B Pricing"],
  notForZh: ["暖调生活站", "甜美零售页", "纸感画报风"],
  notForEn: ["Warm Life", "Sweet Shop", "Paper Zine"],
  summaryZh:
    "冷峻克制的极黑工业构建平台美学：83% 哑光极黑（#0C0C0D）配合 1px #28282A 细线容器，选用 Instrument Sans 与 Public Sans 构建锐利排版，中段骤然切入纯白亮点带与底端电蓝地平线光束。",
  summaryEn:
    "Stark obsidian engineering minimalism across 83% #0C0C0D matte canvas and 1px #28282A hairlines, pairing Instrument Sans headlines with a dramatic mid-page white contrast slab and a razor-thin electric-blue horizon footer.",
  openFontAlt: "Instrument Sans + Public Sans + JetBrains Mono",
  fonts: {
    display: "Instrument Sans",
    body: "Public Sans",
    mono: "JetBrains Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-monochrome-contrast-monorepo-platform",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F5",
    elevated: "#FFFFFF",
    border: "#E4E4E7",
    ink: "#0C0C0D",
    muted: "#52525B",
    accent: "#0C0C0D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0C0D",
    surface: "#19191A",
    elevated: "#242426",
    border: "#28282A",
    ink: "#FAFAFA",
    muted: "#A3A3A8",
    accent: "#FAFAFA",
    accentFg: "#0C0C0D"
  },
  rules: [
    "Anchor the dark UI across #0C0C0D matte obsidian canvas and #19191A cards bordered strictly by 1px #28282A hairlines.",
    "Use high-contrast monochrome CTAs (#FAFAFA fill with #0C0C0D ink in dark mode; inverted in light mode) to preserve architectural calm.",
    "Punctuate long dark flows with a single deliberate pure-white contrast slab highlighting headline performance stats.",
    "Set hero display titles in tight-tracked Instrument Sans (64px / -1.28px) paired with crisp Public Sans UI and JetBrains Mono configs."
  ],
  rulesZh: [
    "暗黑画布由极黑（#0C0C0D）与抬升炭面（#19191A）构成，边界统一依赖 1px #28282A 细线。",
    "主按钮维持极简黑白反转（暗色 #FAFAFA 底配 #0C0C0D 字），杜绝多余杂色破坏秩序。",
    "在冗长暗色叙事流中穿插一屏锐利纯白反差带，放大核心加速数据冲击力。",
    "主标采用紧字距 Instrument Sans（64px / -1.28px），正文配 Public Sans、配置代码配 JetBrains Mono。"
  ],
  antiAiRulesEn: [
    "NEVER splatter rainbow accent tags across Nx's disciplined monochrome obsidian shell.",
    "NEVER lose crisp contrast by using soft blurry shadows around #19191A cards.",
    "NEVER overuse electric-blue glow gradients — save them strictly for the subtle horizon footer.",
    "NEVER replace sharp 6px–8px radii with puffy oversized pill containers."
  ],
  antiAiRulesZh: [
    "严禁在冷峻单色极黑界面中乱塞彩虹渐变小标签。",
    "严禁给 #19191A 暗色卡片叠加发脏模糊投影。",
    "严禁大面积铺设蓝光霓虹渐变，光束仅点缀在页脚地平线。",
    "严禁用臃肿大圆角气泡破坏 6px–8px 利落工业圆角。"
  ],
  scraped: nxDevScrapedData
};
