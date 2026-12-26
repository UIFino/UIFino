import type { CatalogBrandSpec } from "@/core/design-md";
import { wakingUpScrapedData } from "./scraped";

export const wakingUpSpec: CatalogBrandSpec = {
  id: "waking-up",
  slug: "wakingup.com",
  siteUrl: "https://www.wakingup.com",
  name: "Waking Up",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/waking-up/cover.webp",
  logoUrl: "/catalog/waking-up/logo.png",
  platformLabel: "Web · Contemplative Meditation & Audio Platform",
  category: "Health",
  tags: ["health", "light", "meditation", "gallery-art", "sky-blue", "editorial"],
  shortTagsZh: ["正念冥想", "晴空云海", "艺作封面", "沉静蓝调"],
  shortTagsEn: ["Mindfulness", "Cloudscape", "Gallery Art", "Calm Blue"],
  goodForZh: ["身心健康站", "音频课程库", "导师画廊页", "会员转化页"],
  goodForEn: ["Wellness Apps", "Audio Libraries", "Teacher Directories", "Membership Sites"],
  notForZh: ["硬核开发台", "高密度交易", "大促折扣页"],
  notForEn: ["Dev Terminals", "Trading Desks", "Discount Stores"],
  summaryZh:
    "晴空云海首屏自然融入素雅暖灰白（#F4F4F4）画廊画布，穿插沉静钢蓝与深海夜蓝（#0E1529）叙事章节，以原创美术馆级方形插画、克制 Inter 字阶与钴蓝焦点（#0D5EC9）传递理性深邃的心智美学。",
  summaryEn:
    "Ethereal sky-blue cloudscape melting into a serene #F4F4F4 gallery canvas punctuated by slate-blue and midnight-navy (#0E1529) chapters, pairing commissioned painterly cover art with disciplined Inter typography and #0D5EC9 cobalt actions.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "8px", "10px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 80],
  archetype: "gallery-wellness-editorial",
  ctaLabel: "Become a Member",
  light: {
    canvas: "#F4F4F4",
    surface: "#FFFFFF",
    elevated: "#EDEDED",
    border: "#D8DCE2",
    ink: "#0E1529",
    muted: "#565E6E",
    accent: "#0D5EC9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E1529",
    surface: "#15203B",
    elevated: "#1E2D52",
    border: "#2E406B",
    ink: "#F4F4F4",
    muted: "#A6B4CC",
    accent: "#5AA2FF",
    accentFg: "#0E1529"
  },
  rules: [
    "Alternate serene #F4F4F4 off-white gallery sections with atmospheric slate-blue (#4E7D9E) and midnight-navy (#0E1529) chapters to pace long contemplative pages.",
    "Let square 1:1 commissioned artworks carry all color emotion; keep surrounding cards, typography, and dividers strictly neutral and restrained.",
    "Maintain disciplined 8px corner radius on primary buttons (#0D5EC9 cobalt or #FFFFFF inverted on sky hero) rather than overly bubbly wellness pills.",
    "Use tight -0.02em Inter 600 headlines (68px H1, 58px H2) paired with clean 16px/1.50 body copy and minimalist hairline accordions."
  ],
  rulesZh: [
    "以素雅灰白（#F4F4F4）画廊带交替沉静钢蓝（#4E7D9E）与深海夜蓝（#0E1529）章节，为长叙事正念页面建立呼吸节奏。",
    "让 1:1 原创油画与水彩艺术封面承担色彩情绪，周围排版、留白与 1px 细线保持极致中性克制。",
    "按钮严守 8px 稳重圆角（晴空底用白底钴蓝字，浅底用 #0D5EC9 钴蓝底白字），避开廉价幼稚的大圆胶囊。",
    "标题采用 -0.02em 紧凑 Inter 600（H1 68px / H2 58px），配 16px/1.50 清晰正文与极简细线手风琴。"
  ],
  antiAiRulesEn: [
    "NEVER drown wellness pages in pastel rainbow gradients or generic lotus/chakra stock icons; use authentic gallery artwork.",
    "NEVER inflate buttons to oversized neon gradients; keep CTAs crisp 8px rectangles in #0D5EC9 cobalt or stark white.",
    "NEVER crowd audio cards with ratings, play counts, and colored pills; limit each tile to artwork plus 3 quiet metadata lines.",
    "NEVER replace the deep contemplative #0E1529 midnight footer with bright cartoonish marketing banners."
  ],
  antiAiRulesZh: [
    "严禁用俗套彩虹柔彩渐变或廉价莲花图标堆砌，必须以美术馆级原创方形艺术画作构建心智调性。",
    "严禁把按钮做成臃肿发光渐变胶囊，坚守 8px 利落圆角与高对比钴蓝/纯白规范。",
    "严禁在音频课程卡上堆叠播放量、星级与彩色标签，每卡仅保留画作与三行克制元信息。",
    "严禁用喧闹促销横幅破坏 #0E1529 深海夜蓝收口页脚的静谧沉浸感。"
  ],
  scraped: wakingUpScrapedData
};
