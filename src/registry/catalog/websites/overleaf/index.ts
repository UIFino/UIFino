import type { CatalogBrandSpec } from "@/core/design-md";
import { overleafScrapedData } from "./scraped";

export const overleafSpec: CatalogBrandSpec = {
  id: "overleaf",
  slug: "overleaf.com",
  siteUrl: "https://www.overleaf.com",
  name: "Overleaf",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/overleaf/cover.webp",
  logoUrl: "/catalog/overleaf/logo.png",
  platformLabel: "Web · Collaborative LaTeX Editor",
  category: "Education",
  tags: ["education", "latex", "academic", "science", "emerald", "light"],
  shortTagsZh: ["学术写作台", "翠绿主胶囊", "森林暗绿带", "等宽命令标"],
  shortTagsEn: ["LaTeX Studio", "Emerald Green", "Forest Band", "Mono Tokens"],
  goodForZh: ["论文协作站", "科研工具网", "学术模板库", "技术文档页"],
  goodForEn: ["LaTeX Apps", "Research SaaS", "Template Hubs", "Tech Docs"],
  notForZh: ["潮牌电商站", "娱乐社交网", "暗黑游戏页"],
  notForEn: ["Street Shops", "Pop Social", "Dark Gaming"],
  summaryZh:
    "全球科研写作与 LaTeX 协作平台典范：清爽 #FFFFFF / #F4F5F6 纸面配搭极具学科幽默感的等宽 \\begin{anything} 代码主标，学术翠绿（#098842）胶囊按钮与深森墨绿（#0F271A）背书横幅冷暖得宜，展现严谨亲切的学术工程气质。",
  summaryEn:
    "Benchmark collaborative LaTeX platform combining clean #FFFFFF / #F4F5F6 surfaces with playful IBM Plex Mono '\\begin{anything}' accents, #098842 emerald pill CTAs, and rich #0F271A forest-green quote bands.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Noto Sans",
    body: "Noto Sans",
    mono: "DM Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "12px", "999px"],
  defaultRadius: "999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "emerald-latex-academic-editor",
  ctaLabel: "Sign up for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F5F6",
    elevated: "#EAF6EF",
    border: "#D6DAE1",
    ink: "#1B222C",
    muted: "#495365",
    accent: "#098842",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F271A",
    surface: "#163324",
    elevated: "#1F4531",
    border: "#335E47",
    ink: "#F4F8F5",
    muted: "#B4C9BC",
    accent: "#4FD18A",
    accentFg: "#0F271A"
  },
  rules: [
    "Anchor light pages on clean #FFFFFF and #F4F5F6 planes so academic documents and LaTeX previews stay effortlessly readable.",
    "Reserve #098842 emerald green for pill CTAs and mono kicker tokens, breaking up white scrolls with grounded #0F271A forest bands.",
    "Sprinkle subtle mono command syntax ({features}, \\begin{now}) in IBM Plex Mono to delight technical and scientific audiences.",
    "Keep institutional logos, ORCID SSO logins, and template cards tidy with crisp 1px #D6DAE1 hairlines."
  ],
  rulesZh: [
    "主页面坚持纯净 #FFFFFF 与 #F4F5F6 纸感底板，让 LaTeX 公式与论文预览一目了然。",
    "学术翠绿（#098842）克制用于全胶囊主按钮与代码角标，并在长滚动中切入深森墨绿（#0F271A）背书横幅。",
    "适度点缀 {features} 与 \\begin{now} 等宽命令语法（IBM Plex Mono），精准击中科研群体共鸣。",
    "高校徽标、ORCID 登录与模板卡片统一采用干净 1px #D6DAE1 细边框。"
  ],
  antiAiRulesEn: [
    "NEVER swap grounded #098842 emerald for harsh electric neon green or purple AI gradients.",
    "NEVER bury real split-pane LaTeX previews behind generic stock imagery.",
    "NEVER over-decorate clean scholarly forms with heavy drop shadows.",
    "NEVER pair #4FD18A bright dark-mode accents with white text; use #0F271A ink."
  ],
  antiAiRulesZh: [
    "严禁用刺眼荧光绿或泛滥紫青渐变取代沉稳学术翠绿（#098842）。",
    "严禁用通用素材图替代真实的双栏 LaTeX 编译预览界面。",
    "严禁给清爽学术表单叠加浮夸重阴影。",
    "严禁在暗模式亮绿 #4FD18A 按钮上放白字，必须配深森绿 #0F271A。"
  ],
  scraped: overleafScrapedData
};
