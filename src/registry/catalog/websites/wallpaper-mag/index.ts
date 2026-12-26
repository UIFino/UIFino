import type { CatalogBrandSpec } from "@/core/design-md";
import { wallpaperMagScrapedData } from "./scraped";

export const wallpaperMagSpec: CatalogBrandSpec = {
  id: "wallpaper-mag",
  slug: "wallpaper.com",
  siteUrl: "https://www.wallpaper.com",
  name: "Wallpaper*",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/wallpaper-mag/cover.webp",
  logoUrl: "/catalog/wallpaper-mag/logo.png",
  platformLabel: "Web · Architecture & Design Journal",
  category: "Media",
  tags: ["media", "light", "editorial", "serif", "minimal", "architecture"],
  shortTagsZh: ["桌面网站", "媒体出版", "经典纸媒风", "黑白衬线调"],
  shortTagsEn: ["Website", "Media", "Luxury Print", "Mono Serif"],
  goodForZh: ["建筑杂志站", "艺术出版网", "设计资讯页", "高端图集站"],
  goodForEn: ["Design Press", "Art Journals", "Arch Portals", "Lookbooks"],
  notForZh: ["科技控制台", "闪购电商页", "霓虹娱乐站"],
  notForEn: ["SaaS Consoles", "Flash Retail", "Neon Gaming"],
  summaryZh:
    "以极致纯净白底（#FFFFFF / 85.8%）托起高清建筑、室内与时尚摄影矩阵，配合经典 Palatino 衬线栏目头、1px #CCCCCC 印刷细线与深石墨（#18181B）全幅页脚，延续全球顶级设计杂志的纸本秩序。",
  summaryEn:
    "Gallery-pure white editorial canvas (#FFFFFF, 85.8%) organizing global architecture, interiors, and fashion photography with classic Palatino serif section heads, 1px #CCCCCC print rules, and a deep #18181B masthead footer.",
  openFontAlt: "Newsreader + Inter",
  fonts: {
    display: "Palatino",
    body: "Arial",
    mono: "JetBrains Mono",
    tracking: "0.02em",
    serif: true
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "luxury-monochrome-print-magazine",
  ctaLabel: "Subscribe",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F5",
    elevated: "#ECECEA",
    border: "#CCCCCC",
    ink: "#18181B",
    muted: "#555555",
    accent: "#18181B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111113",
    surface: "#18181B",
    elevated: "#242428",
    border: "#38383E",
    ink: "#FFFFFF",
    muted: "#A6A6AD",
    accent: "#FFFFFF",
    accentFg: "#18181B"
  },
  rules: [
    "Keep 85%+ of the viewport in crisp #FFFFFF gallery white so editorial architecture and design photography deliver every drop of color.",
    "Structure multi-channel grids (Latest News, Editor's Picks, Design, Travel) strictly with horizontal 1px #CCCCCC hairline rules and 0px corners.",
    "Set section headers in authoritative serif typography (Newsreader fallback, 28px bold, +0.6px tracking) over neutral sans body copy (Inter).",
    "Anchor the bottom of the magazine with a full-width #18181B obsidian footer bearing the signature Wallpaper* asterisk lockup."
  ],
  rulesZh: [
    "保持 85% 以上视口为画廊级纯白（#FFFFFF），让建筑、室内与时尚摄影本身承担全部色彩表现。",
    "所有频道栏目（Latest News、Editor's Picks、Design）严格依赖 1px #CCCCCC 印刷细线与 0px 直角网格切分。",
    "栏目主标采用经典出版衬线体（开源平替 Newsreader，28px 粗体配 +0.6px 微松字距），正文保持克制无衬线体（Inter）。",
    "页面底部以整块 #18181B 深石墨页脚收束，醒目呼应标志性的 Wallpaper* 星号徽标。"
  ],
  antiAiRulesEn: [
    "NEVER add colorful neon pills or floating glassmorphic badges on top of Wallpaper*'s timeless print photography.",
    "NEVER round photograph thumbnails past 0px; print editorial integrity relies on crisp square cuts.",
    "NEVER inject purple-blue SaaS gradients into newsletter boxes or navigation dividers.",
    "NEVER drop the serif-sans editorial contrast in favor of monotonous all-Inter UI typography."
  ],
  antiAiRulesZh: [
    "严禁在经典纸媒建筑摄影上叠加霓虹胶囊或花哨玻璃拟态角标。",
    "严禁给新闻缩略图加圆角，高端设计杂志必须坚守锋利 0px 直切裁幅。",
    "严禁在订阅框或分割线处混入俗套紫蓝 SaaS 渐变。",
    "严禁抹平衬线栏目头与无衬线正文之间的出版级字阶反差。"
  ],
  scraped: wallpaperMagScrapedData
};
