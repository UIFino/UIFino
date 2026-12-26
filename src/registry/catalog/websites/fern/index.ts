import type { CatalogBrandSpec } from "@/core/design-md";
import { fernScrapedData } from "./scraped";

export const fernSpec: CatalogBrandSpec = {
  id: "fern",
  slug: "buildwithfern.com",
  siteUrl: "https://buildwithfern.com",
  name: "Fern",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/fern/cover.webp",
  logoUrl: "/catalog/fern/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "minimal", "docs", "openapi", "editorial"],
  shortTagsZh: ["桌面网站", "开发工具", "浅灰人文", "文档SDK"],
  shortTagsEn: ["Website", "DevTools", "Light Mist", "API Docs"],
  goodForZh: ["API 文档", "SDK 平台", "定价方案", "开源官网"],
  goodForEn: ["API Docs", "SDK Platforms", "SaaS Pricing", "Dev Portals"],
  notForZh: ["夜店潮流", "电竞赛事", "促销大促"],
  notForEn: ["Nightlife Promo", "Esports Events", "Flash Sale Retail"],
  summaryZh:
    "浅雾灰建筑画布（#F7F7F7 / #F0F0F3）嵌套古典油画风光插画框定现代 API 文档与 SDK 界面，搭配 48px 轻字重 GT Planar 负字距大字与陶土橙（#B3441E）代码点缀，人文气质出众的新一代开发文档官网。",
  summaryEn:
    "Calm mist-gray architectural canvas (#F7F7F7 / #F0F0F3) contrasting pastoral oil-painting backdrops with live OpenAPI docs UI, light 400-weight GT Planar headlines, and subtle #B3441E terracotta code accents.",
  openFontAlt: "DM Sans + Inter + JetBrains Mono",
  fonts: {
    display: "gtPlanar",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "8px", "10px", "12px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "devtools-docs",
  ctaLabel: "Start for free",
  light: {
    canvas: "#F7F7F7",
    surface: "#FFFFFF",
    elevated: "#F0F0F3",
    border: "#D9D9E0",
    ink: "#202020",
    muted: "#5A5A5A",
    accent: "#B3441E",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141413",
    surface: "#1E1E1C",
    elevated: "#292927",
    border: "#3B3B38",
    ink: "#F7F7F7",
    muted: "#A6A6A2",
    accent: "#E3764D",
    accentFg: "#141413"
  },
  rules: [
    "Anchor the page on calm mist-gray neutrals (#F7F7F7 canvas, #FFFFFF cards, #F0F0F3 nested wells) framed by 1px #D9D9E0 borders and generous whitespace.",
    "Pair light 400-weight geometric display headings (48px GT Planar / DM Sans, -0.04em tracking) with understated #5A5A5A body prose.",
    "Use classic landscape artwork exclusively inside inset media stages behind crisp live API documentation previews for memorable human warmth.",
    "Reserve terracotta (#B3441E light / #E3764D dark) for syntax accents, micro-labels, and inline documentation links."
  ],
  rulesZh: [
    "全页基底锁定浅雾灰与纯白中性层次（#F7F7F7 画布、#FFFFFF 卡片、#F0F0F3 嵌套槽），辅以 1px #D9D9E0 细边框与舒朗留白。",
    "主标题采用 48px 轻字重 400 的几何无衬线（GT Planar / 开源平替 DM Sans）并收紧 -0.04em 负字距，正文克制冷静。",
    "古典油画风光插画仅克制嵌入首屏与文档舞台内框，衬托清晰现代的交互式 OpenAPI 文档界面。",
    "陶土橙（浅色 #B3441E / 深色 #E3764D）仅用于代码高亮、微标点与内联文档链接，保持高可读对比。"
  ],
  antiAiRulesEn: [
    "NEVER swap Fern's calm pastoral-meets-minimalist craft for generic glowing purple developer templates.",
    "NEVER cover cards with thick drop shadows; rely on subtle #F7F7F7 / #FFFFFF surface shifts and 1px #D9D9E0 hairlines.",
    "NEVER overload hero bands with cluttered bullet checklists or floating 3D robot mascots.",
    "NEVER pair light terracotta backgrounds with low-contrast white labels; keep #B3441E for >= 4.5:1 AA compliance."
  ],
  antiAiRulesZh: [
    "严禁用浮夸蓝紫发光科技模板破坏 Fern 人文风景与极简工程碰撞的独特气质。",
    "严禁给白底卡片强加厚重投影，只靠 #F7F7F7 / #FFFFFF 微弱面差与 1px #D9D9E0 细线建立秩序。",
    "严禁在极简左对齐首屏里堆砌冗长卖点列表或 3D 卡通机器人插画。",
    "严禁在浅陶土色上使用低对比白字，浅色主强调色保持 #B3441E 以确保可读性。"
  ],
  scraped: fernScrapedData
};
