import type { CatalogBrandSpec } from "@/core/design-md";
import { ollamaScrapedData } from "./scraped";

export const ollamaSpec: CatalogBrandSpec = {
  id: "ollama",
  slug: "ollama.com",
  siteUrl: "https://ollama.com",
  name: "Ollama",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ollama/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 11V6.5C10 5.5 11.5 5.5 11.8 6.8L12.5 10H15.5L16.2 6.8C16.5 5.5 18 5.5 18 6.5V11C20 12 21 14 21 16.5C21 20 18 22.5 14 22.5C10 22.5 7 20 7 16.5C7 14 8 12 10 11Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="11.5" cy="15" r="1.1" fill="currentColor"/><circle cx="16.5" cy="15" r="1.1" fill="currentColor"/></svg>',
  platformLabel: "Web · Local & Open-Weight Model Runtime",
  category: "AI & LLM",
  tags: ["ai", "light", "ultra-minimal", "monochrome", "open-source"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "极致纯白极简"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Ultra-Minimal Pure White"],
  goodForZh: ["开源工具极简首页", "零装饰宣言式落地页", "开发者 CLI 产品站", "纯粹黑白留白美学"],
  goodForEn: ["Minimal Open-Source Tools", "Zero-Fluff Manifesto Pages", "Developer CLI Products", "Pure Monochrome Whitespace"],
  notForZh: ["重视觉特效营销页", "多色卡片 SaaS 门户", "暗黑霓虹 AI 模板"],
  notForEn: ["Heavy Visual Promo Sites", "Colorful Multi-Card SaaS", "Dark Neon AI Landers"],
  summaryZh:
    "堪称 AI 时代最具反叛精神的极简纯白标杆：超过 91% 绝对 #FFFFFF 空白画布，摒弃一切大字海报、渐变光斑与功能长卷，仅以原生系统字体 22px 冷静陈述、一枚纯黑 #000000 胶囊 Get started 按钮、9M+ / 1B+ / 200T+ 三枚无框指标与单线羊驼简笔标完成全部叙事。",
  summaryEn:
    "The ultimate anti-hype AI minimalism benchmark: over 91% pure #FFFFFF whitespace, zero illustrations or gradients, relying solely on calm 22px system typography, a single pure #000000 pill CTA, frameless 9M+/1B+/200T+ stats, and the line-art llama mark.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "-apple-system",
    body: "-apple-system",
    mono: "SF Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "ultra-minimal-monochrome-ai-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F5F5F5",
    border: "#E5E5E5",
    ink: "#000000",
    muted: "#737373",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141414",
    elevated: "#1F1F1F",
    border: "#2A2A2A",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#FFFFFF",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Exercise extreme typographic restraint: keep the entire homepage inside a single serene 540px centered reading column on pure #FFFFFF white.",
    "Use strictly monochrome #000000 / #525252 / #A3A3A3 ink—zero brand accent colors, zero gradients, zero drop shadows.",
    "Let massive real-world adoption numbers (181K stars, 9M+ users, 1B+ downloads) speak cleanly without bounding boxes or icon badges.",
    "Maintain a whisper-quiet 22px system-font statement paired with a single crisp #000000 full-pill CTA."
  ],
  rulesZh: [
    "贯彻极致减法哲学：整张首页收纳在 540px 居中窄栏与 91% 纯白 #FFFFFF 留白之内，一屏见底。",
    "全站严格限定黑白灰单色系（#000000 / #525252 / #A3A3A3），零彩色强调、零渐变、零阴影。",
    "让 181K GitHub 星标与 9M+ / 1B+ / 200T+ 硬核规模数字以纯排版裸奔呈现，不加任何卡片外框或装饰图标。",
    "以克制冷静的 22px 系统体宣言配合全页唯一的 #000000 纯黑全圆角胶囊按钮建立极高信任。"
  ],
  antiAiRulesEn: [
    "NEVER add glowing purple gradients, floating 3D neural nets, or dark-mode cyber effects to Ollama's pure white canvas.",
    "NEVER blow the restrained 22px statement up into an 84px shouting gradient marketing billboard.",
    "NEVER wrap the frameless 9M+ / 1B+ / 200T+ stats inside bordered bento cards with icons.",
    "NEVER stretch the single-screen manifesto into a 10-section enterprise sales funnel."
  ],
  antiAiRulesZh: [
    "严禁在纯净如纸的 #FFFFFF 画布上添加紫色发光渐变、3D 神经网络或暗黑赛博特效。",
    "严禁把克制冷静的 22px 宣言字号放大成 84px 喧闹营销渐变大标题。",
    "严禁给裸排的 9M+ / 1B+ / 200T+ 指标强行套上带图标的 Bento 边框卡片。",
    "严禁把一屏到底的极简开源入口拉长成十屏企业销售漏斗页。"
  ],
  scraped: ollamaScrapedData
};
