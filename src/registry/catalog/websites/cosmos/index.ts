import type { CatalogBrandSpec } from "@/core/design-md";
import { cosmosScrapedData } from "./scraped";

export const cosmosSpec: CatalogBrandSpec = {
  id: "cosmos",
  slug: "cosmos.so",
  siteUrl: "https://www.cosmos.so",
  name: "Cosmos",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cosmos/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm0 13a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM5.5 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm13 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM7.4 5.8a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Zm9.2 0a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2ZM7.4 15a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Zm9.2 0a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Z\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · Visual Inspiration & Curation",
  category: "Content & Community",
  tags: [
    "content",
    "light",
    "gallery",
    "minimal-white",
    "curated-moodboard"
  ],
  shortTagsZh: [
    "桌面网站",
    "内容社区",
    "极简留白",
    "灵感策展"
  ],
  shortTagsEn: [
    "Website",
    "Content & Community",
    "Gallery White",
    "Curated Moodboard"
  ],
  goodForZh: [
    "视觉灵感站",
    "策展收藏",
    "时尚编辑",
    "创意社区"
  ],
  goodForEn: [
    "Moodboard Apps",
    "Visual Curation",
    "Editorial Fashion",
    "Creative Discovery"
  ],
  notForZh: [
    "高密度报表",
    "传统企业后台",
    "重按钮表单"
  ],
  notForEn: [
    "Dense ERP Tables",
    "Legacy Admin",
    "Heavy Form Apps"
  ],
  summaryZh: "美术馆级纯白留白画布（#FFFFFF）漂浮微倾斜摄影图卡与居中 72px/700 紧字距无衬线大标（-2.88px），配全圆角柔和搜索胶囊与纯黑药丸主钮（#0B0B0B），下方暖灰圆角策展卡（#F5F4F2）极致突出视觉藏品本身。",
  summaryEn: "Museum-grade pure white canvas (#FFFFFF) orbited by tilted photography tiles around a tight 72px/700 display headline (-2.88px), pill search input, stark black pill CTAs (#0B0B0B), and warm gallery cards (#F5F4F2) letting curated imagery breathe.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Cosmos Oracle",
    body: "Cosmos Oracle",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: [
    "12px",
    "16px",
    "24px",
    "9999px"
  ],
  defaultRadius: "9999px",
  spacingScale: [
    4,
    8,
    16,
    24,
    36,
    56,
    72,
    92
  ],
  archetype: "editorial-saas",
  ctaLabel: "Join Cosmos for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F4F2",
    elevated: "#ECEAE6",
    border: "#E6E4DF",
    ink: "#0B0B0B",
    muted: "#716E6B",
    accent: "#0B0B0B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0B0B",
    surface: "#161616",
    elevated: "#222222",
    border: "#2E2E2E",
    ink: "#FFFFFF",
    muted: "#9E9B97",
    accent: "#FFFFFF",
    accentFg: "#0B0B0B"
  },
  rules: [
    "Keep 90% of chrome pure #FFFFFF and #0B0B0B monochrome so user-curated fashion, art, and photography carry all color.",
    "Use full 9999px pill geometry for the centered search bar, segmented Show/Blur/Hide filters, and primary Sign up / Join Cosmos CTAs.",
    "Set Cosmos Oracle (or Plus Jakarta Sans) hero display headings tightly at 72px/700 with 1.0 line-height and -2.88px tracking.",
    "Frame feature showcases in borderless warm-stone #F5F4F2 rounded cards (16px radius) with generous whitespace between sections."
  ],
  rulesZh: [
    "界面骨骼严守 90% 纯白（#FFFFFF）与深黑（#0B0B0B）无彩度克制，把全部色彩让位给用户收藏的艺术与摄影作品。",
    "搜索框、Show/Blur/Hide 滤镜分段条与核心注册按钮统一采用 9999px 极简全圆角胶囊形态。",
    "主标采用 72px/700 紧行高（1.0）与极紧 -2.88px 字距，居中悬浮于微倾斜散落灵感卡阵列中央。",
    "特性卡片采用无边框暖灰底面（#F5F4F2、16px 圆角），通过宽裕留白营造画廊策展节奏。"
  ],
  antiAiRulesEn: [
    "NEVER add colorful SaaS gradients or decorative blobs behind Cosmos's gallery photography.",
    "NEVER put heavy dark borders around #F5F4F2 feature cards—soft tonal separation keeps the curation tranquil.",
    "NEVER crowd the 92px transparent header with dropdown mega-menus; keep 3 quiet links left, wordmark center, 2 pills right.",
    "NEVER box curated art and fashion tiles inside rigid multi-button toolbars; keep imagery edge-to-edge and quiet."
  ],
  antiAiRulesZh: [
    "严禁在纯白画廊背景上叠加花哨科技渐变或装饰色块，以免干扰视觉作品本身。",
    "严禁给 #F5F4F2 暖灰特性卡片加粗描边，用极轻色阶差保持静谧感。",
    "92px 透明顶栏严禁堆砌复杂下拉菜单，维持左三轻链、居中字标、右二胶囊的极简对称。",
    "严禁在艺术与摄影藏品周围包裹繁杂按钮工具条，让图像以无干扰姿态呈现。"
  ],
  scraped: cosmosScrapedData
};
