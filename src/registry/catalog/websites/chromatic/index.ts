import type { CatalogBrandSpec } from "@/core/design-md";
import { chromaticScrapedData } from "./scraped";

export const chromaticSpec: CatalogBrandSpec = {
  id: "chromatic",
  slug: "chromatic.com",
  siteUrl: "https://www.chromatic.com",
  name: "Chromatic",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/chromatic/cover.webp",
  logoUrl: "/catalog/chromatic/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "ui-testing", "cobalt", "storybook", "enterprise"],
  shortTagsZh: ["UI测试平台", "深海石板蓝", "视觉对比流", "钴蓝点睛"],
  shortTagsEn: ["UI Testing", "Slate Navy", "Visual Diffs", "Cobalt Accent"],
  goodForZh: ["测试平台站", "开发者文档", "前端工具页", "软件定价页"],
  goodForEn: ["Testing SaaS", "Dev Docs", "UI Tooling", "B2B Pricing"],
  notForZh: ["复古画报站", "暖调生活网", "极简白纸风"],
  notForEn: ["Retro Zine", "Warm Life", "Plain Paper"],
  summaryZh:
    "由 Storybook 团队打造的深石板蓝测试平台美学：58% 深海蓝灰（#141C24）搭配冰川浅蓝文档（#F7FAFD / #FFFFFF），以克制的工程钴蓝（#006DEB）串联视觉快照对比面板与多维定价图表。",
  summaryEn:
    "Polished UI-testing platform design by the Storybook team blending 58% #141C24 slate-navy marketing surfaces with calm #F7FAFD/#FFFFFF docs, tied together by surgical #006DEB cobalt accents and visual diff previews.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Nunito Sans",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "slate-navy-cobalt-ui-visual-testing-platform",
  ctaLabel: "Get started",
  light: {
    canvas: "#F7FAFD",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#D9E5F2",
    ink: "#141C24",
    muted: "#4F5D6E",
    accent: "#006DEB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141C24",
    surface: "#232A35",
    elevated: "#2E3746",
    border: "#3B4759",
    ink: "#FFFFFF",
    muted: "#B2BECD",
    accent: "#3B9EFF",
    accentFg: "#0A131F"
  },
  rules: [
    "Pair deep slate-navy (#141C24) marketing pages with serene ice-tinted (#F7FAFD / #FFFFFF) documentation hubs.",
    "Reserve electric cobalt (#006DEB on light, #3B9EFF with #0A131F ink on dark) strictly for primary CTAs and focused diff borders.",
    "Showcase authentic UI regression diffs and snapshot charts inside crisp 6px–8px rounded panels with translucent hairlines.",
    "Keep typography balanced with tight-tracked 64px display titles over spacious 20px / 32px reading prose."
  ],
  rulesZh: [
    "营销首页铺设沉稳深石板蓝（#141C24），技术文档子页平滑切换至冰川浅蓝（#F7FAFD / #FFFFFF）。",
    "工程钴蓝（浅色 #006DEB 配白字，暗色 #3B9EFF 配深海黑字 #0A131F）仅点亮主按钮与对比焦点。",
    "用 6px–8px 圆角半透明细边卡片封装真实 UI 快照 Diff 界面与覆盖率曲线。",
    "保持 64px 紧字距大标题与宽裕 20px / 32px 正文行高的清晰阅读节奏。"
  ],
  antiAiRulesEn: [
    "NEVER drown light documentation pages in dark #141C24 slabs — honor the dual-surface docs ergonomics.",
    "NEVER drop white text directly onto light #3B9EFF sky-blue dark-mode buttons — enforce #0A131F dark ink.",
    "NEVER swap authentic UI diff cards for meaningless abstract neon blobs.",
    "NEVER attach thick pure-black shadows around #232A35 slate cards."
  ],
  antiAiRulesZh: [
    "严禁把文档阅读页强行涂黑，必须保留冰川白底的高可读工程体验。",
    "严禁在暗色模式亮蓝（#3B9EFF）按钮上放白字，必须配深黑 #0A131F 前景字。",
    "严禁用抽象霓虹气泡替代直观的组件快照对比界面。",
    "严禁给 #232A35 卡片堆叠沉重纯黑投影。"
  ],
  scraped: chromaticScrapedData
};
