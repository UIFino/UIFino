import type { CatalogBrandSpec } from "@/core/design-md";
import { puddingCoolScrapedData } from "./scraped";

export const puddingCoolSpec: CatalogBrandSpec = {
  id: "pudding-cool",
  slug: "pudding.cool",
  siteUrl: "https://pudding.cool",
  name: "The Pudding",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pudding-cool/cover.webp",
  logoUrl: "/catalog/pudding-cool/logo.svg",
  platformLabel: "Web · Visual Essays Publication",
  category: "Media",
  tags: ["media", "data-journalism", "visual-essays", "colorful", "editorial", "bold-cards"],
  shortTagsZh: ["数据新闻刊", "糖果色卡片", "手写立体标", "锐利细黑框"],
  shortTagsEn: ["Data Essays", "Candy Cards", "3D Wordmark", "Ink Borders"],
  goodForZh: ["数据新闻站", "视觉专题页", "互动长文集", "独立数字刊"],
  goodForEn: ["Data Stories", "Visual Zines", "Essay Hubs", "Indie Press"],
  notForZh: ["企业财务台", "医疗挂号网", "严肃政务站"],
  notForEn: ["Finance Apps", "Clinic Portals", "Gov Portals"],
  summaryZh:
    "享誉全球的视觉数据新闻刊物 The Pudding：纯白底板搭配标志性 3D 手写体刊头与锋利细黑框三列卡片墙，每篇深度专题独享红、钴蓝、荧光绿、明黄、洋红等高饱和糖果色块，活力充沛且秩序井然。",
  summaryEn:
    "Acclaimed visual essay publication The Pudding pairs a pure white archive grid and iconic 3D hand-lettered wordmark with razor-thin ink borders and bold primary-color story blocks (cobalt, crimson, acid green, marigold).",
  openFontAlt: "Fraunces + DM Sans + Space Mono",
  fonts: {
    display: "Gooper SemiCondensed",
    body: "Atlas Grotesk",
    mono: "Atlas Typewriter",
    tracking: "-0.025em",
    serif: true
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "bold-colorblock-visual-essay-archive",
  ctaLabel: "See More Stories",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F3",
    elevated: "#EAEAE4",
    border: "#CFCFC9",
    ink: "#262626",
    muted: "#5A5A5A",
    accent: "#4045F3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111113",
    surface: "#1A1A1E",
    elevated: "#26262C",
    border: "#3D3D46",
    ink: "#F5F5F2",
    muted: "#B3B3AC",
    accent: "#FBCD51",
    accentFg: "#111113"
  },
  rules: [
    "Keep the page canvas stark #FFFFFF so every story card can own a distinct high-saturation editorial swatch without visual muddiness.",
    "Frame visual essay thumbnails with sharp 2px corners and crisp 1px #262626 ink borders instead of soft shadows.",
    "Pair plump condensed editorial titles (Gooper / Fraunces) with compact 14px sans-serif teasers and monospace story metadata.",
    "Anchor top and bottom navigation with the signature hand-lettered wordmark and a minimal centered 1280px 3-column grid."
  ],
  rulesZh: [
    "底板严守纯净 #FFFFFF，让每篇专题独享的高饱和编辑色块在白纸上干净跳跃。",
    "专题封面统一采用 2px 微锐圆角与 1px #262626 细黑框线，完全舍弃柔和弥散阴影。",
    "丰润紧缩衬线标题（Gooper / Fraunces 平替）搭配 14px 干练无衬线导语与等宽刊期元数据。",
    "首尾以标志性 3D 手写体刊头呼应，正文围绕 1280px 居中三列画廊网格展开。"
  ],
  antiAiRulesEn: [
    "NEVER blur vibrant essay cards with neon outer glows or glossy glassmorphic overlays.",
    "NEVER wash all cards into the same monochrome gradient; each story deserves its own editorial ink color.",
    "NEVER round card corners above 6px or add thick floating SaaS drop shadows.",
    "NEVER place white text over bright #FBCD51 marigold surfaces; always maintain dark #111113 / #262626 ink."
  ],
  antiAiRulesZh: [
    "严禁为高饱和专题卡片添加霓虹外发光或浮夸玻璃拟态蒙层。",
    "严禁把所有专题刷成千篇一律的紫蓝渐变，应保留一文一色的编辑性格。",
    "严禁将卡片圆角放大超过 6px 或叠加厚重 SaaS 投影。",
    "严禁在明亮明黄 #FBCD51 背景上排白字，必须使用深黑 #111113 / #262626。"
  ],
  scraped: puddingCoolScrapedData
};
