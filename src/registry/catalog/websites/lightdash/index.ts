import type { CatalogBrandSpec } from "@/core/design-md";
import { lightdashScrapedData } from "./scraped";

export const lightdashSpec: CatalogBrandSpec = {
  id: "lightdash",
  slug: "lightdash.com",
  siteUrl: "https://www.lightdash.com",
  name: "Lightdash",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/lightdash/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 4L7.5 15.5H14L12 24L20.5 12.5H14L16 4Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Agentic BI & Semantic Analytics",
  category: "Infra",
  tags: ["infra", "dark", "indigo", "dot-grid", "agentic-bi"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "暗夜靛蓝电光"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Obsidian Indigo Grid"],
  goodForZh: ["智能体商业分析站", "深色点阵数据底座", "语义层工程产品", "现代暗黑 BI 官网"],
  goodForEn: ["Agentic BI Platforms", "Dark Dot-Grid Infra", "Semantic Layer Tools", "Modern Dark Analytics"],
  notForZh: ["复古暖纸博客站", "高饱和电商促销页", "低对比柔和粉彩站"],
  notForEn: ["Vintage Paper Blogs", "Loud Retail Promos", "Low-Contrast Pastel Sites"],
  summaryZh:
    "以深邃沉静的 #0D0D12 黑曜石点阵画布承载 72px 常规字重 Inter 400 左对齐大标题与电光靛紫 #6366F1 主行动键，右侧以精细暗灰网格雕塑 3D 线框闪电符号并衔接 1px 格栅化客户徽标墙，呈现极具现代感与治理可信度的 Agentic BI 暗黑标杆。",
  summaryEn:
    "Dot-matrix #0D0D12 obsidian canvas pairing a 72px regular-weight Inter headline, #6366F1 electric indigo and pure white 6px buttons, a sculpted wireframe lightning emblem, and a hairline-grid enterprise logo bar.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "6px", "10px", "14px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-indigo-bi-dark",
  ctaLabel: "Start for free",
  light: {
    canvas: "#F8FAFB",
    surface: "#FFFFFF",
    elevated: "#F1F3F7",
    border: "#DFE1E7",
    ink: "#0D0D12",
    muted: "#666D80",
    accent: "#6366F1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D0D12",
    surface: "#161722",
    elevated: "#1E202E",
    border: "#36394A",
    ink: "#F8FAFB",
    muted: "#9499AD",
    accent: "#6366F1",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor the dark experience in #0D0D12 obsidian dot-matrix backgrounds separated by ultra-clean 1px #262835/#36394A structural borders.",
    "Use crisp regular-weight 72px Inter 400 hero typography in #FFFFFF rather than heavy condensed fonts, accented by animated agent icons.",
    "Pair solid #6366F1 electric indigo and pure #FFFFFF 6px buttons side-by-side for immediate primary/secondary clarity.",
    "Frame enterprise trust strips inside hairline-divided cells and alternate dark narrative bands with #F8FAFB bright product showcases."
  ],
  rulesZh: [
    "以 #0D0D12 黑曜石微点阵底板配 1px #262835 / #36394A 精密结构线框奠定现代暗黑基建秩序。",
    "首屏标题采用 72px 常规字重（400）纯白 Inter 排版，搭配左侧电光星标切换 Claude / ChatGPT / Cursor 场景。",
    "主次按钮采用 6px 利落圆角的电光靛紫 #6366F1 与纯白 #FFFFFF 并排对比，零冗余渐变。",
    "客户背书墙严格使用 1px 细线格栅独立分格，并在长页中穿插 #F8FAFB 浅色实景区块形成节奏反差。"
  ],
  antiAiRulesEn: [
    "NEVER drown Lightdash's restrained #0D0D12 dot-grid canvas in blurry rainbow neon blurs.",
    "NEVER turn the crisp 6px #6366F1 and #FFFFFF buttons into glossy 3D beveled pills.",
    "NEVER replace the monochrome wireframe 3D lightning sculpture with generic cartoon AI robots.",
    "NEVER break the 1px hairline cell alignment of the enterprise logo strip."
  ],
  antiAiRulesZh: [
    "严禁在克制的 #0D0D12 微点阵暗底上铺满俗套的彩虹弥散光斑。",
    "严禁把利落平直的 6px 电光靛蓝与纯白按钮改成带高光浮雕的拟物大胶囊。",
    "严禁把冷峻克制的暗灰 3D 线框闪电雕塑替换成廉价卡通 AI 机器人插画。",
    "严禁破坏底部客户徽标墙严谨的 1px 细线分格对齐结构。"
  ],
  scraped: lightdashScrapedData
};
