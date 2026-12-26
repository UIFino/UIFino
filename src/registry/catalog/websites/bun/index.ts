import type { CatalogBrandSpec } from "@/core/design-md";
import { bunScrapedData } from "./scraped";

export const bunSpec: CatalogBrandSpec = {
  id: "bun",
  slug: "bun.sh",
  siteUrl: "https://bun.sh",
  name: "Bun",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bun/cover.webp",
  logoSvg:
    '<svg viewBox="20 18 262 82" fill="currentColor" aria-hidden="true"><path d="M68.014 97.942c-26.4 0-40.947-3.678-41.6-4.495a1050.447 1050.447 0 0 1 0-68.081c.653-.735 15.12-3.433 41.6-3.433 24.6 0 33.999 9.072 33.999 19.943 0 7.028-4.25 13.403-12.75 17.081v1.226c10.217.736 15.202 7.437 15.202 15.038 0 11.688-11.85 22.721-36.451 22.721ZM51.259 55.606l15.937.082c5.231-.817 8.746-3.678 8.746-8.091 0-5.558-4.169-8.582-11.606-8.582-6.375 0-11.197 1.062-12.995 2.452-.082 4.659-.082 9.48-.082 14.14Zm13.159 23.457c7.437 0 11.932-3.351 11.932-9.072 0-4.659-3.678-7.438-9.154-7.601l-15.937-.082c0 4.74 0 9.48.082 14.14 1.716 1.47 6.62 2.615 13.077 2.615Zm116.861-42.909c.654 19.86.654 38.74 0 58.192-7.519 1.226-15.528 1.226-23.047 0l-2.289-13.812h-1.471c-2.942 12.014-9.317 15.774-19.207 15.774-20.023 0-23.701-16.346-23.701-36.452 0-5.067.163-12.014.163-23.702a90.967 90.967 0 0 1 26.644 0V65.25c0 8.337 4.25 11.442 9.317 11.442 3.596 0 7.356-1.798 9.236-4.822V36.154a76.09 76.09 0 0 1 24.355 0Zm10.109 58.192c-.654-19.86-.654-38.74 0-58.192 7.519-1.226 15.528-1.226 23.048 0l2.288 13.813h1.471c2.942-12.014 9.317-15.774 19.207-15.774 20.024 0 23.701 16.346 23.701 36.451 0 5.068-.163 12.015-.163 23.702a90.974 90.974 0 0 1-26.644 0V65.25c0-8.336-4.25-11.442-9.317-11.442-3.596 0-7.356 1.798-9.236 4.822v35.716a76.095 76.095 0 0 1-24.355 0Z"></path></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "runtime", "brutalist", "color-block", "archivo"],
  shortTagsZh: ["JS运行时", "直角撞色", "重黑标题", "明暗切段"],
  shortTagsEn: ["JS Runtime", "Color Blocks", "Heavy Archivo", "Sharp 0px"],
  goodForZh: ["命令行工具", "开源运行时", "性能跑分站", "开发者官网"],
  goodForEn: ["CLI Tooling", "OSS Runtime", "Benchmarks", "Dev Landing"],
  notForZh: ["奢品官网页", "柔和医疗站", "古典出版风"],
  notForEn: ["Luxury Brand", "Soft Health", "Classic Print"],
  summaryZh:
    "鲜明的新粗野直角撞色工程美学：以纯白（#FFFFFF）与深炭（#0D0A0C）交替切段，全部按钮与容器严格 0px 直角，用 Archivo 900 极粗大标搭配洋红、亮青、紫藤与暖橙功能色块逐一拆解八合一工具链。",
  summaryEn:
    "Bold neo-brutalist color-blocked engineering aesthetic alternating #FFFFFF and #0D0A0C bands with strict 0px sharp corners, massive Archivo 900 headlines, and vivid pink, cyan, lavender, and amber modules highlighting each tool in one binary.",
  openFontAlt: "Archivo + Inter + JetBrains Mono",
  fonts: {
    display: "Archivo",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "neo-brutalist-color-block-js-runtime",
  ctaLabel: "Install",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#FFFFFF",
    border: "#E2E2E2",
    ink: "#0A0A0A",
    muted: "#525252",
    accent: "#C41664",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D0A0C",
    surface: "#151214",
    elevated: "#201B1E",
    border: "#2E2A2D",
    ink: "#F0F0F0",
    muted: "#A8A8A5",
    accent: "#FF5EA8",
    accentFg: "#0D0A0C"
  },
  rules: [
    "Enforce strict 0px sharp geometry across every header, button, benchmark card, and color block with zero drop shadows.",
    "Set hero and module headings in ultra-heavy Archivo 900 with tight negative tracking (-1.14px hero, -0.58px card titles).",
    "Alternate stark #FFFFFF documentation/overview bands with a sudden #0D0A0C dark code showcase for visual pacing.",
    "Assign each built-in CLI tool a distinct flat chromatic block (pink, cyan, yellow, lavender, orange) while keeping prose strictly #0A0A0A."
  ],
  rulesZh: [
    "全局严格保持 0px 锐利直角（导航栏、按钮、模块卡与跑分条），零模糊阴影。",
    "主标题与工具模块标一律使用超粗 Archivo 900 并收紧字距（首屏 -1.14px / 卡片 -0.58px）。",
    "以纯白（#FFFFFF）说明区与深炭（#0D0A0C）内置 API 代码带交替切段，制造强烈阅读节奏。",
    "八合一工具各自匹配独立扁平撞色块（洋红、亮青、黄、紫藤、暖橙），正文字色严格锁死 #0A0A0A。"
  ],
  antiAiRulesEn: [
    "NEVER soften Bun's razor-sharp 0px brutalist aesthetic with generic 12px–24px rounded SaaS cards.",
    "NEVER apply blurry drop shadows or glowing gradients beneath flat chromatic feature blocks.",
    "NEVER water down the Archivo 900 headline contrast with thin 300/400 display weights.",
    "NEVER dilute text legibility inside colorful modules by placing pale gray copy over saturated fills."
  ],
  antiAiRulesZh: [
    "严禁用平庸的 12px–24px 圆角 SaaS 卡片削弱 Bun 锐利的 0px 新粗野气质。",
    "严禁给扁平撞色模块叠加模糊投影或霓虹光晕渐变。",
    "严禁用轻飘飘的 300/400 字重取代厚重的 Archivo 900 视觉锚点。",
    "严禁在饱和色块内放置浅灰文字降低可读性，必须保持 #0A0A0A 高对比黑字。"
  ],
  scraped: bunScrapedData
};
