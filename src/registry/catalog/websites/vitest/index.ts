import type { CatalogBrandSpec } from "@/core/design-md";
import { vitestScrapedData } from "./scraped";

export const vitestSpec: CatalogBrandSpec = {
  id: "vitest",
  slug: "vitest.dev",
  siteUrl: "https://vitest.dev",
  name: "Vitest",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/vitest/cover.webp",
  logoUrl: "/catalog/vitest/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "testing", "emerald", "vitepress", "voidzero"],
  shortTagsZh: ["测试框架", "暗黑翠绿", "等距线框", "发丝边框"],
  shortTagsEn: ["Test Runner", "Dark Emerald", "Isometric Art", "Hairline Grid"],
  goodForZh: ["测试工具站", "开源文档页", "构建生态网", "技术发布页"],
  goodForEn: ["Testing Site", "OSS Docs", "Tooling Hub", "Release Notes"],
  notForZh: ["暖调生活站", "奢品画报页", "白纸书店风"],
  notForEn: ["Warm Lifestyle", "Luxury Zine", "Paper Books"],
  summaryZh:
    "与 Vite 共享同一套 VoidZero 工业骨架：全局 99.9% 沉浸于深曜炭黑（#16171D），以 1px #3B3440 细线分割模块，将视觉主光换为荧光翠绿（#4ADE80）等距线框，搭配超紧字距（-3px）几何大标。",
  summaryEn:
    "Shares Vite's VoidZero dark engineering skeleton across a 99.9% #16171D obsidian canvas with 1px #3B3440 hairlines, shifting the signature isometric accent to crisp emerald (#4ADE80) alongside ultra-tight -3px display type.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "APK Protocol",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-emerald-isometric-test-runner",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F7",
    elevated: "#FFFFFF",
    border: "#E2E2E3",
    ink: "#16171D",
    muted: "#585863",
    accent: "#15803D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#16171D",
    surface: "#1E1F27",
    elevated: "#272834",
    border: "#3B3440",
    ink: "#FFFFFF",
    muted: "#98989F",
    accent: "#4ADE80",
    accentFg: "#0A0A0F"
  },
  rules: [
    "Anchor the dark UI on deep #16171D obsidian-slate canvas framed exclusively by 1px #3B3440 hairline borders.",
    "Reserve electric emerald (#4ADE80 on dark with #0A0A0F ink, #15803D on light with #FFFFFF ink) for primary CTAs and isometric graphics.",
    "Keep display headings tight-tracked (60px H1 at -3px, 48px H2 at -1.2px) to reinforce instant test-runner velocity.",
    "Pair dramatic dark marketing landing pages with calm, high-contrast light documentation subpages."
  ],
  rulesZh: [
    "暗黑画布统一锁死深曜炭黑（#16171D），模块边界严格依赖 1px #3B3440 细线。",
    "翠绿强调色（暗色 #4ADE80 配深黑字 #0A0A0F，浅色 #15803D 配白字）仅点亮主按钮与等距线框。",
    "大标题采用超紧字距（60px H1 / -3px，48px H2 / -1.2px），传达毫秒级测试反馈速度。",
    "营销首页采用极黑沉浸风格，文档与发布日志子页则切换至高可读浅色 VitePress 布局。"
  ],
  antiAiRulesEn: [
    "NEVER place white text directly on bright emerald #4ADE80 buttons — always use crisp #0A0A0F dark ink.",
    "NEVER flood reading-heavy docs sections with neon green background glows.",
    "NEVER loosen headline tracking back to 0px or swap geometric titles for decorative serifs.",
    "NEVER add heavy drop shadows around #16171D feature cards; stick to 1px #3B3440 rules."
  ],
  antiAiRulesZh: [
    "严禁在亮绿（#4ADE80）按钮上放白字，暗色模式必须使用深黑 #0A0A0F 前景字。",
    "严禁在阅读密集区域铺满霓虹绿光渐变背景。",
    "严禁放宽标题负字距或用花哨衬线体取代利落几何标题。",
    "严禁给暗色卡片堆叠厚重投影，必须保持 1px #3B3440 发丝边。"
  ],
  scraped: vitestScrapedData
};
