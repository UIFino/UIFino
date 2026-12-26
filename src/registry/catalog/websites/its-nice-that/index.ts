import type { CatalogBrandSpec } from "@/core/design-md";
import { itsNiceThatScrapedData } from "./scraped";

export const itsNiceThatSpec: CatalogBrandSpec = {
  id: "its-nice-that",
  slug: "itsnicethat.com",
  siteUrl: "https://www.itsnicethat.com",
  name: "It's Nice That",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/its-nice-that/cover.webp",
  logoUrl: "/catalog/its-nice-that/logo.png",
  platformLabel: "Web · Creative Culture Magazine",
  category: "Media",
  tags: ["media", "light", "editorial", "pastel", "playful", "design"],
  shortTagsZh: ["桌面网站", "媒体出版", "粉彩撞色风", "创意文化志"],
  shortTagsEn: ["Website", "Media", "Pastel Editorial", "Creative Mag"],
  goodForZh: ["文化杂志站", "插画资讯网", "创意社区页", "专题刊物站"],
  goodForEn: ["Culture Mags", "Art Blogs", "Creative Feeds", "Feature Issues"],
  notForZh: ["银行核心页", "安全合规台", "严肃政企站"],
  notForEn: ["Banking Apps", "Security UI", "Gov Portals"],
  summaryZh:
    "以纯净纸白（#FFFFFF）为基础穿插柔粉、薄荷、奶油杏（#FFEDD1）与电紫（#6219FF）等欢快粉彩色块，搭配个性几何标题 Labil 与 Bradford 书卷正文字体，树立全球最具影响力的创意文化刊物辨识度。",
  summaryEn:
    "Crisp white magazine canvas (#FFFFFF) punctuated by joyful pastel chapter bands—blush pink, mint, warm apricot (#FFEDD1)—and #6219FF electric violet accents, pairing characterful Labil display headlines with Bradford serif prose.",
  openFontAlt: "Space Grotesk + Newsreader",
  fonts: {
    display: "LabilVariable",
    body: "Bradford",
    mono: "JetBrains Mono",
    tracking: "0.02em",
    serif: false
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "pastel-band-creative-culture-mag",
  ctaLabel: "Read features",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9F7F4",
    elevated: "#FFEDD1",
    border: "#DEDAD4",
    ink: "#141414",
    muted: "#525252",
    accent: "#6219FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1E1E1E",
    elevated: "#2A2A2A",
    border: "#3D3D3D",
    ink: "#FFFFFF",
    muted: "#A8A8A8",
    accent: "#B593FF",
    accentFg: "#141414"
  },
  rules: [
    "Alternate stark #FFFFFF story feeds with playful pastel chapter washes (warm apricot #FFEDD1, blush pink, lilac) across the masthead scroll.",
    "Pair quirky geometric display headlines (Space Grotesk fallback, 40px, +1px tracking) with refined editorial serif body prose (Newsreader).",
    "Keep every media thumbnail and newsletter box crisp and flat at 0px corners with zero drop-shadows.",
    "Anchor the playful publication with a grounded charcoal-black (#2B2B2B) footer sitemap and newsletter banner."
  ],
  rulesZh: [
    "在纯净纸白（#FFFFFF）故事流中大胆穿插暖杏（#FFEDD1）、柔粉与淡紫等粉彩章节底色，制造鲜明杂志翻页节奏。",
    "标题选用富有个性的几何无衬线体（开源平替 Space Grotesk，40px 配 +1px 微松字距），正文搭配书卷感衬线体（Newsreader）。",
    "所有艺术插画缩略图与订阅栏均保持 0px 利落直角与纯粹平面质感，绝不堆叠立体阴影。",
    "底部以沉稳深炭黑（#2B2B2B）多栏页脚与订阅横幅收尾，稳住活泼的视觉基调。"
  ],
  antiAiRulesEn: [
    "NEVER flatten It's Nice That's joyful pastel editorial bands into sterile monochrome SaaS grids.",
    "NEVER swap the sharp 0px magazine cuts for rounded pill-heavy social cards.",
    "NEVER replace the warm Bradford/Newsreader body prose with cramped 12px system sans.",
    "NEVER add neon glow shadows around pastel feature cards or brand logos."
  ],
  antiAiRulesZh: [
    "严禁把鲜活的粉彩杂志章节压平成枯燥冷淡的黑白 SaaS 卡片墙。",
    "严禁把锋利的 0px 印刷裁幅改成圆角气泡社交媒体卡片。",
    "严禁将温润易读的衬线正文降级成拥挤的 12px 系统小号无衬线体。",
    "严禁给粉彩专题卡片添加发光霓虹阴影。"
  ],
  scraped: itsNiceThatScrapedData
};
