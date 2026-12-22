import type { CatalogBrandSpec } from "@/core/design-md";
import { viteScrapedData } from "./scraped";

export const viteSpec: CatalogBrandSpec = {
  id: "vite",
  slug: "v6.vite.dev",
  siteUrl: "https://v6.vite.dev/guide/env-and-mode",
  name: "Vite 6 Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/vite/cover.jpg",
  logoUrl: "/catalog/vite/mark.svg",
  platformLabel: "Web · Archived developer documentation",
  category: "DevTools",
  tags: [
    "archived Vite 6",
    "VitePress",
    "engineering documentation",
    "reading rails"
  ],
  shortTagsZh: [
    "旧版文档",
    "代码示例",
    "三栏目录",
    "手机折叠"
  ],
  shortTagsEn: [
    "Vite 6 archive",
    "Code examples",
    "Reading rails",
    "Mobile menu"
  ],
  goodForZh: [
    "技术手册",
    "版本归档",
    "文档目录"
  ],
  goodForEn: [
    "Tech manuals",
    "Version archives",
    "Docs navigation"
  ],
  notForZh: [
    "促销落地",
    "收益看板",
    "工具编辑"
  ],
  notForEn: [
    "Sales pages",
    "Metrics walls",
    "Tool editors"
  ],
  summaryZh: "Vite 6 官方归档文档，选录环境变量与模式、为何使用 Vite、设计哲学。浅色实拍，深色为适配。归因：/catalog/vite/ATTRIBUTION.txt。",
  summaryEn: "Official Vite 6 archive: variables and modes, why Vite, and project philosophy. Light captured; dark adapted. Credits: /catalog/vite/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "UI monospace",
    tracking: "-0.64px",
    serif: false
  },
  radiusScale: [
    "0px",
    "8px",
    "0px 0px 8px 8px"
  ],
  defaultRadius: "8px",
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
  archetype: "archived-vitepress-docs",
  ctaLabel: "Search",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F7",
    elevated: "#FFFFFF",
    border: "#E2E2E3",
    ink: "#3C3C43",
    muted: "#67676C",
    accent: "#3451B2",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1B1B1F",
    surface: "#202127",
    elevated: "#252529",
    border: "#3C3F48",
    ink: "#DFE0E5",
    muted: "#AEAEB8",
    accent: "#A8B1FF",
    accentFg: "#171822"
  },
  rulesZh: [
    "64px 原生顶栏与旧版说明分开量，别吞下方标题留白。",
    "桌面正文约 688px 居中，两侧留给章节和提纲。",
    "标题用 32px/40px，正文用 16px/28px，代码等宽。",
    "390px 手机保留章节展开和上翻入口，不硬缩桌面三栏。"
  ],
  rules: [
    "Measure the 64px bar separately from the archive strip and heading gap.",
    "Keep the desktop article at about 688px between the two reading rails.",
    "Use a 32px/40px H1, 16px/28px prose and a monospace code stack.",
    "At 390px, use the native chapter and return controls, not squeezed desktop rails."
  ],
  antiAiRulesZh: [
    "不把旧版警示换成营销首屏。",
    "不将所有文案做成等高圆角卡片。",
    "不用荧光渐变覆盖安静的文档背景。",
    "不抹去原生代码块或文章尾的章节方向。"
  ],
  antiAiRulesEn: [
    "Never substitute a campaign hero for the archive notice.",
    "Avoid treating every documentation paragraph as a same-height card.",
    "Do not cover the quiet document canvas with neon brand gradients.",
    "Keep the code blocks, source action and prev/next navigation in context."
  ],
  scraped: viteScrapedData
};
