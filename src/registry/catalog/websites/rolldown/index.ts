import type { CatalogBrandSpec } from "@/core/design-md";
import { rolldownScrapedData } from "./scraped";

export const rolldownSpec: CatalogBrandSpec = {
  id: "rolldown",
  slug: "rolldown.rs",
  siteUrl: "https://rolldown.rs",
  name: "Rolldown",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/rolldown/cover.webp",
  logoUrl: "/catalog/rolldown/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "rust", "bundler", "solar-orange", "voidzero"],
  shortTagsZh: ["开发工具", "打包引擎", "暗炭紫黑", "烈焰橙光"],
  shortTagsEn: ["DevTools", "Rust Bundler", "Obsidian", "Solar Orange"],
  goodForZh: ["构建工具站", "编译器官网", "开源生态页", "基准评测页"],
  goodForEn: ["Bundlers", "CLI Tooling", "OSS Suites", "Benchmarks"],
  notForZh: ["母婴生活网", "柔粉美妆页", "餐饮指南站"],
  notForEn: ["Family Blogs", "Pastel Beauty", "Dining Guides"],
  summaryZh:
    "与 Oxc 同属 VoidZero 设计家族：以 92.5% 暗炭紫黑（#16171D）与 1px #3B3440 细线搭建硬核工程网格，用 7.1% 烈焰橙（#ED4D01）放射光束精准烘托代码配置、速度柱状图与等轴模块插画。",
  summaryEn:
    "Shares VoidZero's sibling system with Oxc: a 92.5% obsidian-slate (#16171D) grid sliced by 1px #3B3440 hairlines, lit up by 7.1% solar-orange (#ED4D01) beams behind live config snippets and benchmarks.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "APK Protocol",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "voidzero-obsidian-solar-orange-rust-bundler",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FAFAFC",
    surface: "#F2F1F5",
    elevated: "#FFFFFF",
    border: "#D9D6E0",
    ink: "#16171D",
    muted: "#565363",
    accent: "#BD3B00",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#16171D",
    surface: "#1E1F28",
    elevated: "#282935",
    border: "#3B3440",
    ink: "#FFFFFF",
    muted: "#98989F",
    accent: "#FF7A38",
    accentFg: "#16171D"
  },
  rules: [
    "Anchor layout structure in #16171D obsidian surfaces subdivided strictly by crisp 1px #3B3440 hairline borders.",
    "Reserve radiant #ED4D01 solar-orange bursts strictly for code-config hero backdrops, benchmark highlights, and the closing CTA band.",
    "Keep headlines tight (-0.05em tracking, 48–60px Space Grotesk fallback) alongside clean JetBrains Mono hooks and speed tables.",
    "Always pair luminous #FF7A38 orange buttons with dark #16171D ink for razor-sharp WCAG contrast."
  ],
  rulesZh: [
    "以暗炭紫黑（#16171D）为主画布，全局严格依托 1px #3B3440 细线构建高精密双栏网格。",
    "烈焰橙（#ED4D01）放射光束克制聚焦于配置代码背板、基准柱状图高亮与底部收尾通栏。",
    "大标题统一保持 -0.05em 紧字距（48–60px），配合 JetBrains Mono 清晰呈现钩子清单与耗时指标。",
    "亮橙按钮（#FF7A38）必须配深炭黑（#16171D）文字以确保高对比度可读性。"
  ],
  antiAiRulesEn: [
    "NEVER drown Rolldown's surgical #16171D and #ED4D01 contrast in generic purple-pink AI gradients.",
    "NEVER place pure white small text over bright #FF7A38 orange buttons below WCAG AA.",
    "NEVER soften disciplined 8px developer controls into oversized bubbly pills.",
    "NEVER replace real Rollup hook checklists and speed benchmarks with vague stock illustrations."
  ],
  antiAiRulesZh: [
    "严禁用泛滥的紫粉 AI 渐变冲淡暗炭黑 #16171D 与烈焰橙 #ED4D01 的硬朗对比。",
    "严禁在明亮橙色 #FF7A38 按钮上使用对比度不足的小号白字。",
    "严禁将克制利落的 8px 开发者按钮软化成浮夸大圆角胶囊。",
    "严禁用空洞装饰插画替代真实的钩子兼容表与打包基准图表。"
  ],
  scraped: rolldownScrapedData
};
