import type { CatalogBrandSpec } from "@/core/design-md";
import { everyToScrapedData } from "./scraped";

export const everyToSpec: CatalogBrandSpec = {
  id: "every-to",
  slug: "every.to",
  siteUrl: "https://every.to",
  name: "Every",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/every-to/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 166 225" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M118.73 86.77v72.35L96.66 129H55.59v80.17h70.12l39.67-47.21-11.74 59.5H0V209.13h28.77V41H0V28.67h133.81l15.09-8.1v59.22L120.12 41H55.59v75.7h41.07Z" fill="currentColor"/></svg>',
  platformLabel: "Web · AI Publication & Software Collective",
  category: "Media",
  tags: ["media", "dark", "broadsheet", "editorial", "serif", "woodcut"],
  shortTagsZh: ["暗黑报刊", "雕版插画", "衬线大标", "冰蓝点缀"],
  shortTagsEn: ["Dark Broadsheet", "Woodcut Art", "Editorial Serif", "Ice Cyan"],
  goodForZh: ["科技专栏站", "深度杂志页", "内容订阅站", "媒体产品阵"],
  goodForEn: ["Tech Publications", "Editorial Grids", "Paid Newsletters", "Media Collectives"],
  notForZh: ["工业后台表", "高密度仪表", "促销电商站"],
  notForEn: ["Admin Consoles", "BI Dashboards", "Flash Retail"],
  summaryZh:
    "纯黑报刊主画布（#000000 / #020202）以 1px 炭灰细线搭起三栏与四栏经典报纸版式，用复古铜版雕画配 Signifier 衬线标题与高反差冰天蓝订阅按钮（#C0F0FB 配黑字），将深度出版美学与现代 AI 软件发行合二为一。",
  summaryEn:
    "Pure-black broadsheet canvas (#000000 / #020202) ruled by 1px charcoal hairlines into 3- and 4-column editorial grids, uniting vintage woodcut artwork, Signifier serif titles, and high-contrast ice-cyan CTAs (#C0F0FB with black ink).",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Signifier",
    body: "Switzer",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "6px", "12px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 36, 48, 72],
  archetype: "obsidian-broadsheet-media",
  ctaLabel: "Subscribe",
  light: {
    canvas: "#FAF8F4",
    surface: "#FFFFFF",
    elevated: "#F2EFE9",
    border: "#D8D3C8",
    ink: "#121212",
    muted: "#57534E",
    accent: "#0E6B8A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#1A1A1A",
    elevated: "#262626",
    border: "#3C3C3C",
    ink: "#FFFFFF",
    muted: "#D6D3D1",
    accent: "#C0F0FB",
    accentFg: "#000000"
  },
  rules: [
    "Structure editorial sections like a nocturnal newspaper on pure #000000 using crisp 1px #3C3C3C horizontal and vertical column dividers.",
    "Pair expressive 400-weight serif article headlines (Newsreader fallback) with restrained uppercase Switzer/Inter channel eyebrows.",
    "Use #C0F0FB ice-cyan exclusively with #000000 black text (> 15:1 contrast) on primary Subscribe actions so conversion stays effortless without clashing with colorful woodcut art.",
    "Keep article thumbnails sharp-edged (0px radius) inside editorial grids, reserving rounded 12px cards strictly for the Built by Every software showcase."
  ],
  rulesZh: [
    "在纯黑主画布（#000000）上用 1px 炭灰横竖细线（#3C3C3C）切分经典三栏与四栏报刊结构，拒绝厚重发光卡片。",
    "文章标题全部使用优雅 400 字重人文衬线（开源平替 Newsreader），栏目眉标配全大写克制无衬线（Inter）。",
    "冰天蓝主按钮（#C0F0FB）严配纯黑文字（#000000，对比度 > 15:1），既醒目又不与高饱和铜版插画争抢视觉。",
    "专栏与指南配图保持干脆直角裁切（0px），圆角容器仅保留给自研产品矩阵与订阅表单。"
  ],
  antiAiRulesEn: [
    "NEVER place white text on Every's #C0F0FB ice-cyan Subscribe button; always pair it with crisp #000000 ink.",
    "NEVER swap bespoke high-contrast woodcut/collage editorial artwork for generic purple AI 3D spheres.",
    "NEVER wrap newspaper-grid essay items in heavy glowing glass cards; keep column separators razor-thin at 1px #3C3C3C.",
    "NEVER flatten the serif/sans hierarchy into uniform bold sans-serif blog cards."
  ],
  antiAiRulesZh: [
    "严禁在 #C0F0FB 冰天蓝按钮上使用白字，必须配纯黑（#000000）保证报刊级高清晰度。",
    "严禁用千篇一律的紫蓝发光 3D 球替代极具辨识度的复古雕版与拼贴艺术插画。",
    "严禁给报刊专栏文章套厚重发光毛玻璃外框，坚持 1px #3C3C3C 纯粹报业分隔线。",
    "严禁丢弃衬线标题 + 全大写无衬线眉标的经典出版层级，避免沦为平庸博客模板。"
  ],
  scraped: everyToScrapedData
};
