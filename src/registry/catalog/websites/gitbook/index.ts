import type { CatalogBrandSpec } from "@/core/design-md";
import { gitbookScrapedData } from "./scraped";

export const gitbookSpec: CatalogBrandSpec = {
  id: "gitbook",
  slug: "gitbook.com",
  siteUrl: "https://www.gitbook.com",
  name: "GitBook",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/gitbook/cover.webp",
  logoUrl: "/catalog/gitbook/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "docs", "ai-agent", "vermilion", "clean"],
  shortTagsZh: ["桌面网站", "效率办公", "纯白极简", "朱砂橙色"],
  shortTagsEn: ["Website", "Productivity", "Pure White", "Vermilion"],
  goodForZh: ["技术文档", "开发者站", "AI代理页", "产品手册"],
  goodForEn: ["Tech Docs", "Dev Portal", "AI Agent", "Manuals"],
  notForZh: ["暗黑游戏", "奢侈腕表", "金融行情"],
  notForEn: ["Dark Gaming", "Luxury Watch", "Stock Ticker"],
  summaryZh:
    "以 96.9% 纯白纸感画布配深暖炭黑（#1C1917）90px 紧字距粗体标题，仅用一抹极具雕塑张力的 #FE551B 朱砂橙丝带贯穿首屏，呈现面向人类与 AI 代理的现代文档平台官网。",
  summaryEn:
    "96.9% pure white canvas anchored by 90px bold warm-obsidian (#1C1917) typography and a sweeping sculptural #FE551B vermilion ribbon for an AI-ready documentation platform.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "General Sans Variable",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#EFEEED",
    border: "#E5E2DF",
    ink: "#1C1917",
    muted: "#57534D",
    accent: "#C93808",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1C1917",
    surface: "#25211E",
    elevated: "#312C28",
    border: "#443D38",
    ink: "#FAFAF9",
    muted: "#B5ACA6",
    accent: "#FE6E3B",
    accentFg: "#1C1917"
  },
  rules: [
    "Preserve >95% crisp white and warm alabaster neutrals (#FFFFFF / #FAFAFA) so documentation UI shines.",
    "Use bold 90px tight-tracked display headlines in warm obsidian (#1C1917) rather than flat #000000.",
    "Reserve vermilion orange (#FE551B graphic / #C93808 accessible button fill) for focal ribbons and primary CTAs.",
    "Balance generous vertical whitespace with fine #E5E2DF hairline dividers across pricing matrices and feature grids."
  ],
  rulesZh: [
    "保持 95% 以上面积为纯净白与浅暖石中性底（#FFFFFF / #FAFAFA），衬托清晰文档界面。",
    "主标题采用 90px 紧字距粗体与深暖炭黑（#1C1917），避免生硬纯黑。",
    "朱砂橙（视觉丝带 #FE551B、按钮加深至 #C93808 确保 AA 对比）仅聚焦于关键视觉锚点与主按钮。",
    "在定价矩阵与特性网格中使用舒朗留白搭配 #E5E2DF 细线分隔，杜绝厚重边框。"
  ],
  antiAiRulesEn: [
    "NEVER swap GitBook's crisp vermilion ribbon aesthetic for generic purple-blue AI gradients.",
    "NEVER render white text on raw #FE551B buttons below AA contrast; darken solid CTA fills to #C93808.",
    "NEVER clutter documentation previews with floating neon stickers or heavy dark drop shadows.",
    "NEVER crowd pricing comparison rows; keep airy vertical padding and subtle warm-stone rules."
  ],
  antiAiRulesZh: [
    "严禁用泛滥的紫蓝 AI 渐变替代标志性的纯白加朱砂橙丝带视觉语言。",
    "严禁在未加深 #FE551B 橙底上直接放置白字，浅色模式主按钮须收敛至 #C93808 达标 AA。",
    "严禁在文档界面预览上叠加霓虹贴纸或厚重暗黑投影。",
    "严禁压缩定价对比表行距，必须保留轻盈行高与暖灰细线秩序。"
  ],
  scraped: gitbookScrapedData
};
