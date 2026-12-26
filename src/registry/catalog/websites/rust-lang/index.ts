import type { CatalogBrandSpec } from "@/core/design-md";
import { rustLangScrapedData } from "./scraped";

export const rustLangSpec: CatalogBrandSpec = {
  id: "rust-lang",
  slug: "rust-lang.org",
  siteUrl: "https://www.rust-lang.org",
  name: "Rust",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/rust-lang/cover.webp",
  logoUrl: "/catalog/rust-lang/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "systems-language", "color-block", "editorial", "open-source"],
  shortTagsZh: ["开发工具", "系统语言", "高饱撞色带", "工业粗衬线"],
  shortTagsEn: ["DevTools", "Systems Lang", "Color Blocks", "Slab Serif"],
  goodForZh: ["编程语言站", "开源基金会", "文档门户页", "社区宣言页"],
  goodForEn: ["Language Sites", "OSS Foundations", "Docs Portals", "Manifestos"],
  notForZh: ["柔粉美妆网", "暗黑毛玻璃", "霓虹电竞风"],
  notForEn: ["Pastel Beauty", "Glassmorphic", "Neon Gaming"],
  summaryZh:
    "以纯白画布串联深松绿（#0B7261）、深靛紫（#2E2459）与绯红（#A72145）三块平铺高饱和通栏，搭配明黄（#FFC832）饰线与 96px 工业粗衬线大标，打造极具辨识度的开源语言经典海报结构。",
  summaryEn:
    "Sequences bold flat color-blocked bands — emerald (#0B7261), deep indigo (#2E2459), and crimson (#A72145) — across a crisp white canvas lit by #FFC832 rules and 96px slab-serif authority.",
  openFontAlt: "Libre Baskerville + IBM Plex Sans + Inter",
  fonts: {
    display: "Alfa Slab One",
    body: "Fira Sans",
    mono: "Inter",
    tracking: "normal",
    serif: true
  },
  radiusScale: ["0px", "4px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "flat-poster-color-blocked-systems-language",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#FFFFFF",
    border: "#DCDCDC",
    ink: "#1C2327",
    muted: "#4D5960",
    accent: "#A72145",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1A2024",
    surface: "#242C31",
    elevated: "#2E383F",
    border: "#425059",
    ink: "#FFFFFF",
    muted: "#B5C2CA",
    accent: "#FFC832",
    accentFg: "#1A2024"
  },
  rules: [
    "Structure narrative pacing through crisp flat full-bleed color bands (#0B7261 emerald, #2E2459 indigo, #A72145 crimson) alternating cleanly with #FFFFFF breathing bands.",
    "Anchor the top masthead with heavy slab-serif typography paired directly against a flat #FFC832 Get Started CTA using pure black ink.",
    "Keep corners razor-disciplined (0px on bands, 4px on buttons) and avoid gradients, blur halos, or drop shadows completely.",
    "Underline section headings with short golden-yellow (#FFC832) accent bars to tie distinct color chapters into one cohesive identity."
  ],
  rulesZh: [
    "用纯色平铺通栏（#0B7261 深松绿、#2E2459 深靛紫、#A72145 绯红）与纯白留白交替构建海报级阅读节奏。",
    "首屏标题采用厚重工业粗衬线字型，右侧搭配高对比亮黄（#FFC832）按钮配纯黑墨字。",
    "严格维持 0px 通栏与 4px 按钮的克制几何，零渐变、零模糊光晕、零厚重投影。",
    "各级章节标下统一使用短促明黄（#FFC832）下划饰线，将撞色块串联为统一品牌系统。"
  ],
  antiAiRulesEn: [
    "NEVER dissolve Rust's crisp flat color bands into hazy pastel or neon AI gradients.",
    "NEVER add glossy drop shadows or glassmorphic blur overlays over clean editorial columns.",
    "NEVER place white text over bright #FFC832 yellow buttons where contrast collapses.",
    "NEVER swap disciplined 4px rectangular buttons for bubbly 999px lifestyle pills."
  ],
  antiAiRulesZh: [
    "严禁将扎实纯粹的撞色平铺带糊化成雾面渐变或霓虹光效。",
    "严禁在清爽排版栏上叠加毛玻璃模糊框或浮夸黑灰投影。",
    "严禁在明亮黄 #FFC832 按钮上铺设低对比度小号白字。",
    "严禁将硬朗的 4px 工业矩形按钮软化成软萌全圆角胶囊。"
  ],
  scraped: rustLangScrapedData
};
