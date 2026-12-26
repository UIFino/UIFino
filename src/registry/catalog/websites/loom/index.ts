import type { CatalogBrandSpec } from "@/core/design-md";
import { loomScrapedData } from "./scraped";

export const loomSpec: CatalogBrandSpec = {
  id: "loom",
  slug: "loom.com",
  siteUrl: "https://www.loom.com",
  name: "Loom",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/loom/cover.webp",
  logoSvg:
    '<svg fill="none" viewBox="0 0 196 196" xmlns="http://www.w3.org/2000/svg"><path d="m0 39.2c0-21.6496 17.5504-39.2 39.2-39.2h117.6c21.65 0 39.2 17.5504 39.2 39.2v117.6c0 21.65-17.55 39.2-39.2 39.2h-117.6c-21.6496 0-39.2-17.55-39.2-39.2z" fill="#1868DB"/><path d="m167.317 90.291h-40.538l35.108-20.2699-7.71-13.3579-35.108 20.2697 20.265-35.1056-13.358-7.7146-20.265 35.1056v-40.5357h-15.4213v40.5395l-20.2731-35.1094-13.3538 7.7107 20.2692 35.1056-35.1084-20.2658-7.7105 13.3541 35.1084 20.2698h-40.5384v15.4219h40.5345l-35.1045 20.269 7.7105 13.358 35.1045-20.266-20.2691 35.106 13.3576 7.711 20.2692-35.11v40.54h15.4212v-40.536l20.265 35.106 13.358-7.711-20.269-35.109 35.108 20.269 7.711-13.358-35.105-20.266h40.534v-15.421zm-69.3168 28.682c-11.6278 0-21.0527-9.424-21.0527-21.0528 0-11.6281 9.4249-21.0532 21.0527-21.0532s21.0528 9.4251 21.0528 21.0532c0 11.6288-9.425 21.0528-21.0528 21.0528z" fill="#FFFFFF"/></svg>',
  platformLabel: "Web · SaaS",
  category: "Productivity",
  tags: ["light", "color-block", "video", "atlassian-blue", "pill"],
  shortTagsZh: ["桌面网站", "效率办公", "浅色主调", "大块色区"],
  shortTagsEn: ["Website", "Productivity", "Light-First", "Color-Blocked"],
  goodForZh: ["异步录屏", "协同办公", "企业方案", "功能对表"],
  goodForEn: ["Async Video SaaS", "Team Collaboration", "Enterprise Pricing", "Interactive Demo Hubs"],
  notForZh: ["暗黑终端", "报纸出版", "复古像素"],
  notForEn: ["Dark CLI Terminals", "Editorial Newspapers", "Retro Pixel Sites"],
  summaryZh:
    "纯白画布（#FFFFFF）节奏穿插高纯度皇室蓝（#1868DB）、深海蓝（#123263）与深炭（#101214）大圆角色块舞台，配合 Charlie Display 粗体大标题、冰蓝/薰衣草柔和衬底与全圆角胶囊按钮。",
  summaryEn:
    "Crisp #FFFFFF canvas punctuated by oversized rounded royal-blue (#1868DB), deep-navy (#123263), and charcoal (#101214) color blocks, bold Charlie Display headings, soft pastel media frames, and full-pill CTAs.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Charlie Display",
    body: "Charlie Text",
    mono: "ui-monospace",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["12px", "16px", "32px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "visual-workspace",
  ctaLabel: "Get Loom for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#E9F2FE",
    elevated: "#F5F7FA",
    border: "#D8E2F0",
    ink: "#101214",
    muted: "#505258",
    accent: "#1868DB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101214",
    surface: "#1B1E23",
    elevated: "#292A2E",
    border: "#34373E",
    ink: "#F7F8F9",
    muted: "#9FA4AE",
    accent: "#579DFF",
    accentFg: "#101214"
  },
  rules: [
    "Alternate clean #FFFFFF breathing sections with oversized 32px-radius saturated royal-blue (#1868DB), deep-navy (#123263), and charcoal (#101214) anchor blocks to pace long marketing pages.",
    "Use 9999px full-pill buttons across every CTA (48px height, #1868DB rest darkening to #1558BC on 100ms hover) with zero drop shadows.",
    "Set H1 (63px) and H2 (44px) in bold 700 geometric-humanist sans (Plus Jakarta Sans fallback) with compact 1.03–1.14 line-height paired against #101214 near-black ink.",
    "Frame feature UI demos and FAQ rows inside flat ice-blue (#E9F2FE) or soft lavender (#EED7FC) tinted rounded surfaces instead of heavy gray shadows."
  ],
  rulesZh: [
    "在通透 #FFFFFF 留白章节之间，有节奏地穿插 32px 大圆角皇室蓝（#1868DB）、深海蓝（#123263）与深炭（#101214）整块色区建立长页停顿感。",
    "全站行动按钮统一采用 9999px 全圆角胶囊（高 48px，静态 #1868DB、悬停 100ms 过渡至 #1558BC），不添加浮夸外阴影。",
    "H1（63px）与 H2（44px）采用 700 粗体人文几何无衬线（开源平替 Plus Jakarta Sans）与 1.03–1.14 紧行高，正文使用 #292A2E 深石板灰。",
    "功能演示截图与定价问答行统一依托冰蓝（#E9F2FE）或柔雾紫（#EED7FC）平涂圆角色块托底，保持友好清晰的协作工具亲和力。"
  ],
  antiAiRulesEn: [
    "NEVER turn the bright Atlassian-Loom canvas into a dark neon-purple gradient page.",
    "NEVER apply sharp 0px brutalist buttons or thin ghost borders where bold #1868DB full-pill CTAs belong.",
    "NEVER overload the hero with floating 3D illustrations instead of a crisp real video player with a circular speaker bubble.",
    "NEVER place low-contrast medium blue text over #1868DB or #123263 dark-blue banners; always pair saturated blue blocks with pure #FFFFFF ink."
  ],
  antiAiRulesZh: [
    "严禁把清爽明快的纯白/皇室蓝节奏改造成深黑弥散霓虹紫渐变页。",
    "严禁把 9999px 胶囊主按钮退化成 0px 直角线框按钮或灰暗细边按钮。",
    "严禁在首屏堆砌抽象 3D 装饰插画，首屏核心必须展示带圆形人像气泡的真实录屏播控台。",
    "严禁在 #1868DB 或 #123263 蓝底大卡上使用低对比度蓝灰文字，深蓝块面内主文案必须坚持纯白（#FFFFFF）高反差排版。"
  ],
  scraped: loomScrapedData
};
