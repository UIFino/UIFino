import type { CatalogBrandSpec } from "@/core/design-md";
import { notionScrapedData } from "./scraped";

export const notionSpec: CatalogBrandSpec = {
  id: "notion",
  slug: "notion.com",
  siteUrl: "https://www.notion.com",
  name: "Notion",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/notion/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3\" stroke=\"currentColor\" stroke-width=\"1.9\"/><path d=\"M8.5 16.5V7.5L15.5 16.5V7.5\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  platformLabel: "Web · Team Knowledge & AI Workspace",
  category: "Productivity",
  tags: [
    "productivity",
    "light",
    "monochrome",
    "docs",
    "clean"
  ],
  shortTagsZh: [
    "桌面网站",
    "效率办公",
    "纯白黑白",
    "知识协作"
  ],
  shortTagsEn: [
    "Website",
    "Productivity",
    "Clean Paper",
    "Knowledge Docs"
  ],
  goodForZh: [
    "知识协作",
    "文档空间",
    "项目管理",
    "团队工具"
  ],
  goodForEn: [
    "Team Wikis",
    "Doc Workspaces",
    "Project Hubs",
    "Clean SaaS"
  ],
  notForZh: [
    "重彩电商",
    "暗黑游戏",
    "金融交易"
  ],
  notForEn: [
    "Loud Retail",
    "Dark Gaming",
    "Trading Desks"
  ],
  summaryZh: "92.6% 极净纯白画布（#FFFFFF）配 80px Die Grotesk 500 居中醒目大标题、黑白双全胶囊主次按钮（#000000 / #F6F5F4）与油画自然底景托起的块级斜杠编辑器实景窗，定义极简知识协作产品的视觉黄金标准。",
  summaryEn: "92.6% pure #FFFFFF canvas anchored by 80px Die Grotesk 500 display titles, crisp monochrome pill CTAs (#000000 / #F6F5F4), and painterly backdrops framing live slash-command document workspaces.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Die Grotesk",
    body: "Die Grotesk",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: [
    "6px",
    "10px",
    "16px",
    "9999px"
  ],
  defaultRadius: "9999px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    64,
    96
  ],
  archetype: "doc-workspace",
  ctaLabel: "Get Notion free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F5F4",
    elevated: "#EFEFED",
    border: "#E6E6E3",
    ink: "#000000",
    muted: "#6F6E69",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191919",
    surface: "#202020",
    elevated: "#2A2A2A",
    border: "#333333",
    ink: "#F1F1EF",
    muted: "#9B9A97",
    accent: "#FFFFFF",
    accentFg: "#191919"
  },
  rules: [
    "Keep 90%+ of the viewport pure #FFFFFF with whisper-soft #F6F5F4 warm-stone secondary surfaces and zero visual noise.",
    "Center monumental 80px 500-weight grotesque headlines above a paired pair of 44px full-pill CTAs (solid #000000 Get Notion free + #F6F5F4 Request a demo).",
    "Showcase real Notion slash-command menus and multi-app workflow cards over rich painterly canvas art inside 16px rounded hero frames.",
    "Center the iconic square N mark cleanly inside the 64px top navbar flanked symmetrically by product links and account actions."
  ],
  rulesZh: [
    "保持 90% 以上纯白 #FFFFFF 画布与 #F6F5F4 暖浅石面，让文档内容与真实界面成为唯一焦点。",
    "首屏居中排布 80px 500 字重几何大标题，下方成对放置 44px 全胶囊主次按钮（纯黑 Get Notion free 与浅石 Request a demo）。",
    "用自然艺术画布托起真实的斜杠命令编辑窗与多工具集成数据表，以 16px 大圆角柔化硬朗界面。",
    "64px 顶栏把标志性方块 N 图标置于视觉中心，左右对称排布导航与试用入口。"
  ],
  antiAiRulesEn: [
    "NEVER paint Notion's monochrome white canvas with bright blue gradients or heavy outer shadows.",
    "NEVER over-complicate navigation; keep top-level menu groups sparse and airy.",
    "NEVER replace crisp black/stone pill buttons with boxy heavy-bordered boxes.",
    "NEVER obscure live document tables or slash-command menus behind dark frosted overlays."
  ],
  antiAiRulesZh: [
    "严禁在 Notion 纯白画布上添加浮夸蓝紫渐变或厚重卡片投影。",
    "严禁把极简 64px 对称顶栏塞成多行复杂菜单。",
    "严禁用生硬粗框方钮取代标志性的纯黑与暖石全胶囊按钮。",
    "严禁用暗色毛玻璃遮罩掩盖真实的块级文档与多工具数据表界面。"
  ],
  scraped: notionScrapedData
};
