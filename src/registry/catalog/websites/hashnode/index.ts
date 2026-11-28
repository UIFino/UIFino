import type { CatalogBrandSpec } from "@/core/design-md";
import { hashnodeScrapedData } from "./scraped";

export const hashnodeSpec: CatalogBrandSpec = {
  id: "hashnode",
  slug: "hashnode",
  siteUrl: "https://hashnode.com",
  name: "Hashnode",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/hashnode/cover.jpg",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10.1 2.8a2.7 2.7 0 0 1 3.8 0l7.3 7.3a2.7 2.7 0 0 1 0 3.8l-7.3 7.3a2.7 2.7 0 0 1-3.8 0l-7.3-7.3a2.7 2.7 0 0 1 0-3.8l7.3-7.3Zm1.9 6.1a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Z\" fill=\"#0F172A\"/></svg>",
  platformLabel: "Developer Blogging & AI-Cited Publishing",
  category: "Content & Community",
  tags: [
    "Developer Blog",
    "Editorial SaaS",
    "Pastel Hero",
    "Writing UI",
    "Community"
  ],
  shortTagsZh: [
    "冰蓝柔和渐变首屏卡",
    "88px 紧密粗体大标",
    "左侧纤细图标工具轨",
    "嵌入式 Markdown 编辑器"
  ],
  shortTagsEn: [
    "Ice-Blue Soft Hero Frame",
    "88px Tight Bold Headline",
    "Slim Icon Rail",
    "Embedded Editor UI"
  ],
  goodForZh: [
    "开发者技术博客、文档发布与知识库平台",
    "强调内容写作体验与 AI 搜索可引用性的 SaaS 产品",
    "以真实编辑器与引用浮卡为核心视觉的出版工具"
  ],
  goodForEn: [
    "Developer blogging, engineering docs, and technical publishing platforms",
    "Writing tools emphasizing clean reading hierarchy & AI citation",
    "Editor-first SaaS landing pages built around live document previews"
  ],
  notForZh: [
    "重暗黑硬件工业风或高密度实时交易大盘",
    "纯视觉画廊型极少文字作品站"
  ],
  notForEn: [
    "Industrial dark hardware portals or high-frequency trading dashboards",
    "Purely image-led wordless art portfolios"
  ],
  summaryZh: "Hashnode 官网以左侧纤细图标工具栏配大圆角浅冰蓝柔光画布 (#E6EEFF -> #FFFFFF) 构成首屏舞台，88px 极紧字距 (-3.96px) 的深墨黑与冷灰双色大标居于核心，下方实景呈现 Rich/Markdown 编辑器与悬浮 AI 引用卡片，兼具技术理性与轻松可读性。",
  summaryEn: "Hashnode frames its landing hero inside a rounded soft ice-blue wash beside a slim vertical icon rail, anchoring an 88px ultra-tight (-3.96px) two-tone Inter headline above a live Rich/Markdown editor mockup flanked by floating Google, ChatGPT, and Perplexity citation cards.",
  openFontAlt: "Inter / JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.045em",
    serif: false
  },
  radiusScale: [
    "16px",
    "9999px",
    "8px",
    "6px"
  ],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 20, 24, 36, 64],
  archetype: "editor-showcase",
  ctaLabel: "Start your blog, free",
  light: {
    canvas: "#FFFFFF",
    surface: "#EEF3FF",
    elevated: "#FFFFFF",
    border: "#E2E8F0",
    ink: "#0F172A",
    muted: "#64748B",
    accent: "#111827",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090D16",
    surface: "#111827",
    elevated: "#1E293B",
    border: "#293548",
    ink: "#F8FAFC",
    muted: "#94A3B8",
    accent: "#3B82F6",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Pair a crisp pure white (#FFFFFF) outer shell and slim icon rail with a large rounded soft ice-blue gradient hero canvas (#E6EEFF).",
    "Set hero H1 at 88px / 600 weight with tight -3.96px tracking, stepping down tone from #0F172A on line 1 to muted #64748B on line 2.",
    "Anchor primary action in a single high-contrast obsidian pill button (#111827, 56px height, full radius) centered above a realistic live editor canvas.",
    "Use crisp white elevated citation cards with subtle borders and dark floating formatting toolbars (#18181B) to convey writing precision."
  ],
  rulesZh: [
    "外层保持纯净白底 (#FFFFFF) 与纤细左侧图标导航条，首屏内部嵌入大圆角浅冰蓝柔光背景卡，形成柔和空间包裹感。",
    "首屏主标采用 88px / 600 字重配极紧 -3.96px 字距，并用深墨黑 (#0F172A) 与冷灰 (#64748B) 双行明度对比突出节奏。",
    "主行动按钮聚焦于居中单枚炭黑大胶囊 (#111827，高度 56px)，下方直接落入真实可感的技术文章编辑器与深色富文本浮条。",
    "周围错落排布轻投影白色引用卡片，严控色彩数量，仅在代码/链接处引入克制技术蓝。"
  ],
  antiAiRulesEn: [
    "Do not use saturated electric-purple neon glows—keep the hero wash whisper-soft sky/ice blue over pure white.",
    "Avoid fake abstract squiggles; show real readable developer prose ('SQLite in production') inside the hero preview.",
    "Keep the floating formatting toolbar compact and monochrome (#18181B), never rainbow-colored."
  ],
  antiAiRulesZh: [
    "禁止使用高饱和电光紫霓虹光晕，首屏背景保持轻盈透气的天空冰蓝过渡。",
    "不要用抽象几何线团占位，首屏预览应展示真实可读的开发者技术文章与引用片段。",
    "编辑器悬浮工具栏保持紧凑炭黑单色，不堆叠多余彩色装饰图标。"
  ],
  scraped: hashnodeScrapedData
};
