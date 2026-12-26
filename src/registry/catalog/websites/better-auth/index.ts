import type { CatalogBrandSpec } from "@/core/design-md";
import { betterAuthScrapedData } from "./scraped";

export const betterAuthSpec: CatalogBrandSpec = {
  id: "better-auth",
  slug: "better-auth.com",
  siteUrl: "https://www.better-auth.com",
  name: "Better Auth",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/better-auth/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.39v17.22h5.783V15.06h6.434V8.939H5.783V3.39ZM12.217 8.94h5.638v6.122h-5.638v5.548H24V3.391H12.217Z"/></svg>',
  platformLabel: "Web · Auth Framework",
  category: "DevTools",
  tags: ["devtools", "auth", "monochrome", "geist", "minimal-docs"],
  shortTagsZh: ["桌面网站", "开发工具", "黑白网格风", "极简文档"],
  shortTagsEn: ["Website", "DevTools", "Mono Grid", "README Docs"],
  goodForZh: ["认证框架", "开源SDK", "开发者文档", "基础设施"],
  goodForEn: ["Auth Frameworks", "Open-Source SDKs", "Tech Docs", "Dev Infra"],
  notForZh: ["彩妆时尚", "娱乐游戏", "重彩营销"],
  notForEn: ["Beauty DTC", "Gaming", "Loud Marketing"],
  summaryZh:
    "以 README 建筑网格诠释极简开发者审美：纯白（#FFFFFF）与炭黑（#0C0A09）严守 1px 细线秩序，克制的 36px 400 字重 Geist 标题搭配 Geist Mono 微小标签，横跨首页、定价、日志与文档保持毫厘一致的理性气质。",
  summaryEn:
    "Architectural README minimalism for TypeScript auth: pure #FFFFFF and #0C0A09 ruled by 1px hairlines, restrained 36px 400-weight Geist headings, and Geist Mono metadata unified across home, pricing, changelog, and docs.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "6px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "readme-monochrome-devtools",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F5F5F5",
    border: "#E5E5E5",
    ink: "#0C0A09",
    muted: "#525252",
    accent: "#0C0A09",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0A09",
    surface: "#171717",
    elevated: "#262626",
    border: "#363636",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#FAFAFA",
    accentFg: "#0C0A09"
  },
  rules: [
    "Build strictly inside a crisp monochrome #FFFFFF / #0C0A09 system divided by ultra-fine 1px neutral hairlines.",
    "Use calm 400-weight Geist display headings (36px) rather than oversized shouty marketing type.",
    "Apply Geist Mono for uppercase metadata tags, plugin names, and inline TypeScript snippets.",
    "Maintain strict visual parity across home, pricing tables, changelog timelines, and three-column docs."
  ],
  rulesZh: [
    "全站严守 #FFFFFF 纯白与 #0C0A09 曜石黑单色体系，仅用 1px 细灰边框划分结构层次。",
    "采用克制的 36px 400 字重 Geist 标题，避免浮夸放大的营销字体。",
    "以 Geist Mono 呈现大写元标签、插件标识与内联 TypeScript 示例。",
    "首页、定价表、更新日志与三栏文档保持高度统一的建筑网格秩序。"
  ],
  antiAiRulesEn: [
    "NEVER paint rainbow or purple AI gradients over the stark monochrome README canvas.",
    "NEVER inflate buttons into soft drop-shadowed pills—keep crisp 4px corners and flat borders.",
    "NEVER bloat restrained 36px technical headings into loud 96px billboard slogans.",
    "NEVER break the 1px grid rhythm with floating glassmorphic blobs."
  ],
  antiAiRulesZh: [
    "严禁在冷峻黑白 README 画布上叠涂紫蓝发光或彩虹 AI 渐变。",
    "严禁把利落 4px 扁平按钮改成带阴影的大圆胶囊。",
    "严禁把克制的 36px 工程标题夸张放大成营销口号。",
    "严禁添加悬浮毛玻璃气泡破坏 1px 细线网格节奏。"
  ],
  scraped: betterAuthScrapedData
};
