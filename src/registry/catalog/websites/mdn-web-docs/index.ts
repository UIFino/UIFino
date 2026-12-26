import type { CatalogBrandSpec } from "@/core/design-md";
import { mdnWebDocsScrapedData } from "./scraped";

export const mdnWebDocsSpec: CatalogBrandSpec = {
  id: "mdn-web-docs",
  slug: "developer.mozilla.org",
  siteUrl: "https://developer.mozilla.org",
  name: "MDN Web Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/mdn-web-docs/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 83 24" fill="currentColor"><path d="M9.4 0 2.81 21.17H.12L6.69 0H9.4Zm2.38 0v21.17H9.4V0h2.4Zm9.27 0-6.56 21.17H11.8L18.36 0h2.69Zm2.39 0v21.17h-2.4V0h2.4Z"/><path d="M45.55 16.83h-3.93v-1.27h.87v-3.63c0-.85-.16-1.45-.48-1.82a1.65 1.65 0 0 0-1.3-.52c-.74 0-1.3.25-1.66.78a2.98 2.98 0 0 0-.58 1.58v3.59h1.38v1.26h-3.93v-1.26h.87v-3.6c0-.88-.16-1.48-.48-1.83a1.7 1.7 0 0 0-1.29-.52 1.93 1.93 0 0 0-1.65.75 2.85 2.85 0 0 0-.58 1.6v3.62h1.59v1.27h-4.64v-1.27h1.37V9.75h-1.4V8.46h3.08v1.47c.28-.48.62-.87 1.08-1.2a3 3 0 0 1 1.68-.45c.67 0 1.22.16 1.73.48.5.32.85.8 1.03 1.47.25-.57.62-1.03 1.13-1.4.5-.37 1.1-.55 1.81-.55.8 0 1.5.25 2.05.75.55.51.85 1.3.85 2.35v4.18h1.4v1.27Zm9.77 0H52.3v-1.66c-.27.51-.66.95-1.13 1.29-.56.4-1.23.59-1.9.55-1.11 0-2-.37-2.67-1.12a4.41 4.41 0 0 1-1-3.06c0-1.15.3-2.2.93-3.15.6-.94 1.58-1.43 2.94-1.43 1.36 0 2.25.5 2.83 1.5V5.22h-2V3.93h3.63v11.63h1.38v1.27Zm-3.06-3.86v-1.02a2.28 2.28 0 0 0-.73-1.67 2.4 2.4 0 0 0-1.66-.65 2.18 2.18 0 0 0-1.88.9 3.63 3.63 0 0 0-.65 2.2c0 .95.23 1.68.7 2.19.45.5 1.03.76 1.7.76.73 0 1.33-.3 1.79-.88.48-.6.71-1.21.73-1.83Zm14.14 3.86h-4.43v-1.27h1.37v-3.63c0-.85-.16-1.45-.5-1.82a1.68 1.68 0 0 0-1.31-.52c-.71 0-1.29.23-1.7.69a2.52 2.52 0 0 0-.67 1.6v3.66h1.38v1.26H56.1v-1.26h1.38v-5.8h-1.42V8.47h3.12V9.9c.6-1.06 1.57-1.6 2.92-1.6.83 0 1.54.26 2.12.77.57.5.85 1.28.85 2.34v4.19h1.38v1.24h-.05Z"/><path d="M67.71 21.98H83V24H67.71v-2.02Z"/></svg>',
  platformLabel: "Web · Developer Docs",
  category: "Education",
  tags: ["education", "docs", "web-standards", "open-source", "reference"],
  shortTagsZh: ["桌面网站", "教育科研", "权威文档风", "深浅对比流"],
  shortTagsEn: ["Website", "Education", "Open Web Docs", "Reference"],
  goodForZh: ["开发者文档", "技术百科站", "标准规范页", "社区贡献站"],
  goodForEn: ["Dev Docs", "Tech Wikis", "Spec Portals", "OSS Learning"],
  notForZh: ["奢侈品画册", "重度营销页", "游戏宣传站"],
  notForEn: ["Luxury Print", "Loud Promos", "Game Sites"],
  summaryZh:
    "开放 Web 权威技术百科 MDN Web Docs 官网：深炭灰（#212426）首屏与贡献者聚焦带搭档清爽浅灰（#F7F7F8）/ 纯白（#FFFFFF）阅读内容区，以高对比天蓝（#A4CEFE）与深海蓝（#044C9F）承载检索与链接秩序。",
  summaryEn:
    "Authoritative open-web reference MDN Web Docs anchors its #F7F7F8 and #FFFFFF reading sheets between #212426 charcoal hero and spotlight bands, using high-contrast #A4CEFE and #044C9F blues for instant link legibility.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["4px", "6px", "8px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "open-web-reference-portal",
  ctaLabel: "Search MDN",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F8",
    elevated: "#FFFFFF",
    border: "#C3C7CB",
    ink: "#000000",
    muted: "#51565D",
    accent: "#044C9F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1B1E20",
    surface: "#212426",
    elevated: "#2C3034",
    border: "#444A50",
    ink: "#FFFFFF",
    muted: "#B3B9C0",
    accent: "#A4CEFE",
    accentFg: "#1B1E20"
  },
  rules: [
    "Frame bright #F7F7F8 / #FFFFFF technical reading sections between disciplined #212426 dark charcoal hero and contributor spotlight bands.",
    "Use high-contrast paired link blues (#A4CEFE on dark, #044C9F on light) so HTML/CSS/API references remain immediately scannable.",
    "Place global search prominently inside the hero above structured 2x2 Featured Articles and hairline-ruled Latest News lists.",
    "Maintain strict utilitarian Inter hierarchy (40px H1, 24px H2, 16px body) with zero decorative shadows or noisy gradients."
  ],
  rulesZh: [
    "使用克制深炭灰（#212426）首屏与贡献者聚焦带，上下夹持清爽浅灰（#F7F7F8）/ 纯白（#FFFFFF）技术阅读区。",
    "深浅模式采用配对高对比链接蓝（暗底 #A4CEFE、亮底 #044C9F），确保 HTML/CSS/API 条目一眼可辨。",
    "在首屏显眼位置提供全局搜索入口，紧接规整双列精选文章与细线分割最新动态列表。",
    "坚持实用主义 Inter 字阶（40px H1、24px H2、16px 正文），彻底剔除冗余投影与花哨渐变。"
  ],
  antiAiRulesEn: [
    "NEVER drown open-web reference typography inside neon cyberpunk glow blobs.",
    "NEVER replace crisp 1px #C3C7CB borders with blurry SaaS elevation shadows.",
    "NEVER bury the global documentation search bar below long marketing slogans.",
    "NEVER lower text contrast on contributor spotlight or article index rows."
  ],
  antiAiRulesZh: [
    "严禁在开放 Web 文档排版中堆砌刺眼霓虹赛博光晕。",
    "严禁用模糊悬浮投影替代清晰克制的 1px #C3C7CB 边框。",
    "严禁把全局文档检索入口埋没在冗长营销口号下方。",
    "严禁降低贡献者聚焦区与最新文章索引行的文字对比度。"
  ],
  scraped: mdnWebDocsScrapedData
};
