import type { CatalogBrandSpec } from "@/core/design-md";
import { campsiteBioScrapedData } from "./scraped";

export const campsiteBioSpec: CatalogBrandSpec = {
  id: "campsite-bio",
  slug: "campsite.bio",
  siteUrl: "https://campsite.bio",
  name: "Campsite.bio",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/campsite-bio/cover.webp",
  logoUrl: "/catalog/campsite-bio/logo.png",
  platformLabel: "Web · Bio Link",
  category: "Content & Community",
  tags: ["light", "earthy", "pastel", "creator", "color-block"],
  shortTagsZh: ["桌面网站", "内容社区", "自然露营", "撞色板块"],
  shortTagsEn: ["Website", "Bio Link", "Earthy Palette", "Color Block"],
  goodForZh: ["个人链接页", "创作者主页", "轻品牌官网", "会员定价页"],
  goodForEn: ["Link-in-Bio", "Creator Pages", "Indie Brands", "Pricing Page"],
  notForZh: ["冷峻终端", "量化金融", "暗黑赛博"],
  notForEn: ["CLI Tools", "Trading Apps", "Dark Cyber"],
  summaryZh:
    "以独树一帜的户外露营自然色系（鼠尾草绿 #C2D4A1、陶土橙 #E48D5C、湖水蓝 #8CCCD6 与森林灰绿 #465049）划分内容模块，辅以双手机主页预览与圆润胶囊按钮。",
  summaryEn:
    "Distinctive campground-inspired palette—sage green (#C2D4A1), terracotta (#E48D5C), aqua teal (#8CCCD6), and forest slate (#465049)—structuring mobile bio-link demos and crisp pill CTAs.",
  openFontAlt: "Plus Jakarta Sans + DM Sans",
  fonts: {
    display: "Visby CF",
    body: "Open Sans",
    mono: "IBM Plex Mono",
    tracking: "0.01em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Sign Up Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F4",
    elevated: "#EBF0E4",
    border: "#DCE2D6",
    ink: "#222222",
    muted: "#505050",
    accent: "#465049",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1B1F1C",
    surface: "#232925",
    elevated: "#2E3630",
    border: "#3D473F",
    ink: "#F4F6F4",
    muted: "#A9B5AA",
    accent: "#C2D4A1",
    accentFg: "#1B241D"
  },
  rules: [
    "Structure long creator landing scrolls with flat earthy color blocks—sage (#C2D4A1), terracotta (#E48D5C), and aqua teal (#8CCCD6)—over clean white (#FFFFFF) breathing zones.",
    "Pair cheerful geometric headings (Plus Jakarta Sans 700, slight +0.01em tracking) with approachable DM Sans body copy.",
    "Anchor top navigation CTAs and the closing footer in deep forest slate (#465049) with generous full-pill corners.",
    "Keep creator mobile mockups crisp and unshadowed so diverse user themes stand out cleanly."
  ],
  rulesZh: [
    "以扁平自然色块（鼠尾草绿 #C2D4A1、陶土橙 #E48D5C、湖水蓝 #8CCCD6）分段叙事，并与纯白（#FFFFFF）呼吸区形成节奏。",
    "标题采用圆润亲和的几何无衬线体（Plus Jakarta Sans 700、微正字距 +0.01em），正文搭配易读的 DM Sans。",
    "导航按钮与页脚统一沉淀至深森林灰绿（#465049），按钮使用饱满全胶囊圆角。",
    "保持手机样机边缘干脆清爽，让不同创作者的主页主题成为色彩焦点。"
  ],
  antiAiRulesEn: [
    "NEVER replace the warm earthy outdoors palette with cold neon-blue SaaS gradients.",
    "NEVER slap heavy drop-shadows onto flat color-block sections.",
    "NEVER pair white body text with light #C2D4A1 sage backgrounds; use deep #222222 ink.",
    "NEVER overcrowd hero mobile mockups with decorative 3D badges."
  ],
  antiAiRulesZh: [
    "严禁将自然露营色系替换为冰冷的紫蓝霓虹渐变。",
    "严禁给扁平色块分区叠加厚重发黑的悬浮阴影。",
    "严禁在浅鼠尾草绿（#C2D4A1）背景上放置低对比白字，必须使用深墨色（#222222）。",
    "严禁在手机样机周围堆砌多余 3D 装饰角标。"
  ],
  scraped: campsiteBioScrapedData
};
