import type { CatalogBrandSpec } from "@/core/design-md";
import { supabaseScrapedData } from "./scraped";

export const supabaseSpec: CatalogBrandSpec = {
  id: "supabase",
  slug: "supabase.com",
  siteUrl: "https://supabase.com",
  name: "Supabase",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/supabase/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 109 113" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M63.708 110.284c-2.86 3.601-8.658 1.628-8.727-2.97l-1.007-67.251h45.22c8.19 0 12.758 9.46 7.665 15.874L63.708 110.284Z" fill="#3ECF8E"/><path d="M45.317 2.071c2.86-3.601 8.657-1.628 8.726 2.97l.442 67.251H9.83c-8.19 0-12.759-9.46-7.665-15.875L45.317 2.071Z" fill="#3ECF8E"/></svg>',
  platformLabel: "Web · Postgres Cloud",
  category: "DevTools",
  tags: ["devtools", "light", "emerald", "bento", "code"],
  shortTagsZh: ["桌面网站", "开发工具", "浅色主调", "翡翠绿标"],
  shortTagsEn: ["Website", "DevTools", "Light-First", "Emerald Accent"],
  goodForZh: ["数据平台", "开发官网", "云定价页", "技术文档"],
  goodForEn: ["Database Platforms", "Developer Landing", "Cloud Pricing", "Technical Docs"],
  notForZh: ["重图门户", "促销电商", "奢华杂志"],
  notForEn: ["Image-Heavy Portals", "Flash-Sale E-Commerce", "Luxury Magazines"],
  summaryZh:
    "通透纯白工程画布（#FDFDFD / #FFFFFF）配克制森林翡翠绿（#0E7E4E）主动作、Manrope 500 字重几何标题与线框便当格，兼顾开源开发者亲和力与生产级数据库信任感。",
  summaryEn:
    "Crisp #FDFDFD/#FFFFFF engineering canvas paired with #0E7E4E forest emerald CTAs, 500-weight Manrope headlines, and hairline wireframe bento cards.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Manrope",
    body: "Inter",
    mono: "Source Code Pro",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "9px", "12px", "9999px"],
  defaultRadius: "9px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "schema-console",
  ctaLabel: "Start your project",
  light: {
    canvas: "#FDFDFD",
    surface: "#FFFFFF",
    elevated: "#F7F7F7",
    border: "#EAEAEA",
    ink: "#030303",
    muted: "#696969",
    accent: "#0E7E4E",
    accentFg: "#FAFCFB"
  },
  dark: {
    canvas: "#121212",
    surface: "#1C1C1C",
    elevated: "#242424",
    border: "#2E2E2E",
    ink: "#EDEDED",
    muted: "#898989",
    accent: "#3FCF8E",
    accentFg: "#0F1713"
  },
  rules: [
    "Keep >= 95% of the page in #FDFDFD canvas and #FFFFFF cards; reserve #0E7E4E forest emerald for primary CTAs and the second half of the hero split headline.",
    "Use 1px hairline borders (rgba(0,0,0,0.08) / #EAEAEA) with delicate inset top-light rings on buttons rather than blurred elevation shadows.",
    "Pair 500-weight Manrope headlines with 16px Inter body copy (#696969) and 13px Source Code Pro monospace for CLI snippets and pricing numbers.",
    "Illustrate backend capabilities inside bento cards using monochrome wireframe schematics rather than glossy 3D renders."
  ],
  rulesZh: [
    "保持 95% 以上页面为 #FDFDFD 浅白底与 #FFFFFF 卡片，仅在主行动按钮与首屏双色标题后半句点亮 #0E7E4E 森林翡翠绿。",
    "按钮与便当卡统一使用 1px 极淡细描边（#EAEAEA）叠加 1px 细微内高光，绝不堆叠重模糊外阴影。",
    "大标题采用 500 字重 Manrope（平替 Plus Jakarta Sans），正文用 16px Inter 中性灰（#696969），CLI 命令与定价数字统一等宽字体。",
    "便当格内部用单色细线架构图与真实命令行胶囊表达数据库、鉴权与边缘函数，避免浮夸 3D 插画。"
  ],
  antiAiRulesEn: [
    "NEVER flood light backgrounds with neon #3FCF8E gradients or glowing green drop-shadows; reserve #3FCF8E for the logo mark and dark-mode highlights.",
    "NEVER turn the 4-column pricing matrix into heavy dark glass cards on a light page; keep all tiers pure white with a single #0E7E4E CTA on Pro.",
    "NEVER use thick 2px colored borders around every bento feature card; maintain crisp 1px neutral hairlines.",
    "NEVER omit real CLI/SQL code blocks or monospace tabular alignment on pricing figures."
  ],
  antiAiRulesZh: [
    "严禁在浅色背景上大面积铺设荧光绿 #3FCF8E 渐变或发散绿光阴影，浅色主动作统一压稳至高对比 #0E7E4E 森林翡翠绿。",
    "严禁给每个定价档位都上彩色高亮背景，四档均保持纯白卡片，仅在 Pro 档突出一枚主色按钮与浅绿徽标。",
    "严禁给所有便当格加上粗彩色描边，保持 1px 中性浅灰细框与大留白呼吸感。",
    "严禁使用虚构营销图标替代真实 CLI 指令、表结构示意图与等宽定价数字。"
  ],
  scraped: supabaseScrapedData
};
