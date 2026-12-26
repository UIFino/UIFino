import type { CatalogBrandSpec } from "@/core/design-md";
import { auth0ScrapedData } from "./scraped";

export const auth0Spec: CatalogBrandSpec = {
  id: "auth0",
  slug: "auth0.com",
  siteUrl: "https://auth0.com",
  name: "Auth0",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/auth0/cover.webp",
  logoUrl: "/catalog/auth0/logo.svg",
  platformLabel: "Web · Developer Identity & Auth",
  category: "DevTools",
  tags: ["devtools", "dark", "violet", "enterprise", "auth", "api"],
  shortTagsZh: ["桌面网站", "开发工具", "深茄紫暗调", "开发者文档"],
  shortTagsEn: ["Website", "DevTools", "Deep Aubergine", "Identity API"],
  goodForZh: ["鉴权平台站", "开发者官网", "API文档", "更新日志页"],
  goodForEn: ["Auth Platforms", "Dev Portals", "API Docs", "Changelogs"],
  notForZh: ["生鲜电商站", "萌系娱乐页", "纸媒画册站"],
  notForEn: ["Grocery Retail", "Playful Games", "Print Lookbooks"],
  summaryZh:
    "以深邃茄紫（#20003A / 98%）作为全站标志性画布，搭配极简 4px 微圆角纯白按钮、轻盈 400 字重 Aeonik 大标题（64px）、柔薰衣草辅字（#EBD3FF / #D4A1FF）与 20% 透明细边卡片，同时配备清爽明亮的文档子站。",
  summaryEn:
    "Signature deep-aubergine canvas (#20003A, 98%) paired with crisp 4px white CTAs, airy 400-weight 64px Aeonik display headlines, soft lavender metadata (#EBD3FF/#D4A1FF), and 20%-white hairline cards alongside crisp light docs.",
  openFontAlt: "Space Grotesk + Inter",
  fonts: {
    display: "Aeonik",
    body: "Aeonik",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "deep-aubergine-developer-auth-platform",
  ctaLabel: "Sign up",
  light: {
    canvas: "#F9F6FC",
    surface: "#FFFFFF",
    elevated: "#EFE8F7",
    border: "#D9CBEB",
    ink: "#20003A",
    muted: "#5C4473",
    accent: "#4F1A85",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#20003A",
    surface: "#160028",
    elevated: "#2B0B47",
    border: "#4E2A6E",
    ink: "#FFFEFA",
    muted: "#C9A8E6",
    accent: "#FFFFFF",
    accentFg: "#20003A"
  },
  rules: [
    "Establish unmistakable identity presence by anchoring marketing routes on rich deep aubergine (#20003A) instead of generic pure black.",
    "Use crisp 4px architectural radii on buttons and subtle 20% lavender-white hairlines across workflow and pricing comparison cards.",
    "Set oversized headlines in calm regular-weight (400) geometric sans (64px H1 / 56px H2, -1px tracking, Space Grotesk fallback).",
    "Switch documentation routes cleanly to bright white reading surfaces while preserving cohesive Auth0 purple links and header tokens."
  ],
  rulesZh: [
    "营销主站采用极具品牌辨识度的深茄紫画布（#20003A），彻底区别于千篇一律的纯黑或冷灰开发工具页。",
    "主按钮保持克制 4px 锐利微圆角，卡片边框采用 20% 透明薰衣草白细线维持精致纵深感。",
    "大标题选用轻盈 400 字重几何无衬线体（64px / 56px，-1px 紧字距，开源平替 Space Grotesk）。",
    "技术文档路由贴心切换为纯净明亮阅读底色，同时保留一致的紫色品牌链接与导航锚点。"
  ],
  antiAiRulesEn: [
    "NEVER replace Auth0's iconic #20003A aubergine canvas with muddy generic black-blue gradients.",
    "NEVER round its disciplined 4px rectangular primary buttons into puffy oversized SaaS pills.",
    "NEVER scatter loud orange or green neon glow shadows over lavender hairline cards.",
    "NEVER turn developer documentation pages into hard-to-read dark purple walls of code."
  ],
  antiAiRulesZh: [
    "严禁把标志性的 #20003A 深茄紫画布替换成毫无辨识度的蓝黑渐变。",
    "严禁把克制利落的 4px 直角微圆按钮改成膨胀大胶囊。",
    "严禁在薰衣草细线卡片周围堆叠杂色霓虹发光阴影。",
    "严禁将长篇技术文档强行压在深紫背景上损害阅读清晰度。"
  ],
  scraped: auth0ScrapedData
};
