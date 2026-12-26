import type { CatalogBrandSpec } from "@/core/design-md";
import { v0ScrapedData } from "./scraped";

export const v0Spec: CatalogBrandSpec = {
  id: "v0",
  slug: "v0.dev",
  siteUrl: "https://v0.dev",
  name: "v0",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/v0/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 40 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M23.39 0H32.92C36.83 0 40 3.17 40 7.08V16.61H35.38V7.08C35.38 5.72 34.28 4.62 32.92 4.62H23.39V0ZM0 3.39H5.16L13.41 13.73V3.39H18.03V16.61C18.03 18.48 16.51 20 14.64 20C13.61 20 12.64 19.53 12 18.73L0 3.39ZM23.39 16.61V7.08H28.01V16.61H32.92V20H26.78C24.91 20 23.39 18.48 23.39 16.61Z\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · AI Full-Stack App Builder",
  category: "AI & LLM",
  tags: [
    "ai",
    "light",
    "vercel",
    "geist",
    "minimal"
  ],
  shortTagsZh: [
    "桌面网站",
    "人工智能",
    "黑白极简",
    "界面生成"
  ],
  shortTagsEn: [
    "Website",
    "AI & LLM",
    "Monochrome",
    "UI Generator"
  ],
  goodForZh: [
    "界面生成",
    "提示词台",
    "组件画廊",
    "工程工具"
  ],
  goodForEn: [
    "UI Builders",
    "Prompt Studios",
    "Template Galleries",
    "Dev Tools"
  ],
  notForZh: [
    "暖色复古",
    "情感插画",
    "重彩媒体"
  ],
  notForEn: [
    "Warm Retro",
    "Editorial Art",
    "Loud Media"
  ],
  summaryZh: "承袭 Vercel Geist 设计体系的极简浅灰白画布（#FAFAFA / #FFFFFF），以 1px #EBEBEB 精准细框居中提示词输入台、Geist 600 紧凑标题、快捷模板胶囊与下方高保真社区作品画廊构筑零干扰 AI 编程入口。",
  summaryEn: "Vercel-crafted monochrome #FAFAFA / #FFFFFF studio combining 1px #EBEBEB hairline prompt composers, tight Geist 600 typography, quick-start template pills, and a clean community showcase grid.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "GeistSans",
    body: "Inter",
    mono: "Geist Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: [
    "6px",
    "10px",
    "14px",
    "9999px"
  ],
  defaultRadius: "6px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    32,
    48,
    64
  ],
  archetype: "prompt-studio-monochrome",
  ctaLabel: "Sign Up",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#EBEBEB",
    ink: "#171717",
    muted: "#4D4D4D",
    accent: "#171717",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#111111",
    elevated: "#1C1C1C",
    border: "#262626",
    ink: "#FAFAFA",
    muted: "#A1A1A1",
    accent: "#FFFFFF",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Keep the canvas monochrome (#FAFAFA background, #FFFFFF composer & cards, #EBEBEB 1px borders) so generated UI previews supply all color.",
    "Set hero prompts in tight-tracked GeistSans 600 (-0.04em) centered above a crisp 12px-radius white composer box.",
    "Style top-bar actions with sharp 6px corners (#171717 solid Sign Up / #FFFFFF bordered Log In) and quick-starter chips as subtle bordered pills.",
    "Display community app thumbnails directly below the prompt fold in uniform 16:10 bordered frames with creator avatars and fork/view counters."
  ],
  rulesZh: [
    "保持极致黑白灰中性舞台（#FAFAFA 底板、#FFFFFF 卡片与 1px #EBEBEB 细框），让用户生成的 UI 预览图成为唯一色彩来源。",
    "主标题采用紧字距 Geist 600（-0.04em），垂直居中在 12px 圆角纯白提示词输入台之上。",
    "顶栏主次按钮统一 6px 利落圆角（#171717 实黑 Sign Up 与白底细框 Log In），模板快捷标签使用轻量描边胶囊。",
    "首屏下半区直接接轨社区作品 16:10 缩略图画廊，配头像与访问量微指标，即看即用。"
  ],
  antiAiRulesEn: [
    "NEVER decorate the monochrome prompt canvas with purple/blue AI glow meshes.",
    "NEVER inflate border widths past 1px or substitute heavy shadows for #EBEBEB hairlines.",
    "NEVER bury the prompt textarea below marketing hero copy."
  ],
  antiAiRulesZh: [
    "严禁在黑白极简提示词画布上添加紫蓝 AI 光晕渐变。",
    "严禁使用超过 1px 的粗边框或浓重投影破坏 Geist 建筑细线秩序。",
    "严禁把提示词输入框压在冗长营销大段文案下方。"
  ],
  scraped: v0ScrapedData
};
