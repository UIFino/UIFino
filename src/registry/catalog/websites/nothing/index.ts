import type { CatalogBrandSpec } from "@/core/design-md";
import { nothingScrapedData } from "./scraped";

export const nothingSpec: CatalogBrandSpec = {
  id: "nothing",
  slug: "nothing",
  siteUrl: "https://nothing.tech",
  name: "Nothing",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/nothing/cover.jpg",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"5\" cy=\"18\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"5\" cy=\"14\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"5\" cy=\"10\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"5\" cy=\"6\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"9.5\" cy=\"9.5\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"14.5\" cy=\"14.5\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"19\" cy=\"18\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"19\" cy=\"14\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"19\" cy=\"10\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"19\" cy=\"6\" r=\"1.4\" fill=\"currentColor\"/></svg>",
  platformLabel: "Transparent Industrial Consumer Electronics",
  category: "Consumer & Travel",
  tags: [
    "Dot-Matrix",
    "Industrial Hardware",
    "Editorial Serif",
    "Transparent Tech",
    "Grid"
  ],
  shortTagsZh: [
    "点阵像素 Ndot 品牌标识",
    "冷灰工业货架网格",
    "NType82 锐利衬线标题",
    "透明硬件高对比摄影"
  ],
  shortTagsEn: [
    "Dot-Matrix Ndot Wordmark",
    "Industrial Gray Grid",
    "NType82 Editorial Serif",
    "Transparent Hardware"
  ],
  goodForZh: [
    "消费电子、智能穿戴与工业透明美学硬件官网",
    "追求复古像素点阵与当代精致衬线碰撞的科技品牌",
    "以硬朗对称产品棚拍网格驱动转化的 DTC 商城"
  ],
  goodForEn: [
    "Consumer electronics, audio wearables, and transparent-hardware DTC stores",
    "Tech brands contrasting dot-matrix nostalgia with refined editorial serifs",
    "Product-forward retail grids built on neutral industrial gray shelves"
  ],
  notForZh: [
    "圆润可爱插画风格的儿童或轻量生活社交产品",
    "极度低对比度的温柔莫兰迪渐变网页"
  ],
  notForEn: [
    "Playful rounded cartoon consumer apps",
    "Low-contrast pastel gradient lifestyle sites"
  ],
  summaryZh: "Nothing 官网以 48.7% 冷调浅工业灰画布 (#F4F4F4) 承托高对比透明硬件微距摄影与纯黑 (#000000) 过渡段落，独树一帜地将点阵像素字体 `Ndot-Bold`（眉标与徽标）与冷峻新闻衬线体 `NType82-Regular`（48px 大标）混排，辅以 4px 锐利微圆角白钮与工业警示黄 (#FFC700) 点睛。",
  summaryEn: "Nothing pairs a 48.7% cool industrial gray canvas (#F4F4F4) with dramatic macro transparent-hardware photography and pure #000000 contrast bands, distinctively contrasting dot-matrix `Ndot-Bold` labels against crisp `NType82-Regular` editorial serif headlines (48px), sharp 4px buttons, and industrial yellow (#FFC700) accents.",
  openFontAlt: "Newsreader / Space Mono",
  fonts: {
    display: "Newsreader",
    body: "Space Mono",
    mono: "Space Mono",
    tracking: "-0.01em",
    serif: true
  },
  radiusScale: [
    "4px",
    "2px"
  ],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 20, 24, 36, 64],
  archetype: "hardware-dtc",
  ctaLabel: "SHOP NOW",
  light: {
    canvas: "#F4F4F4",
    surface: "#EAEAEA",
    elevated: "#FFFFFF",
    border: "#D8D9D9",
    ink: "#040404",
    muted: "#595A5A",
    accent: "#FFC700",
    accentFg: "#040404"
  },
  dark: {
    canvas: "#000000",
    surface: "#121212",
    elevated: "#1C1C1C",
    border: "#2E2E2E",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#FFC700",
    accentFg: "#040404"
  },
  rules: [
    "Alternate cool industrial light gray (#F4F4F4, 48.7% area) product shelves with full-bleed #000000 macro hardware photography bands.",
    "Pair dot-matrix / monospaced uppercase eyebrows and navigation (Ndot / Space Mono) with crisp 48px editorial serif headlines (NType82 / Newsreader).",
    "Maintain tight, machined 4px corners on buttons and product category tiles—zero soft oversized pills.",
    "Use high-visibility industrial yellow (#FFC700) or hardware red sparingly for top announcements and product accents."
  ],
  rulesZh: [
    "交替排布冷调浅工业灰 (#F4F4F4，占比 48.7%) 产品货架与纯黑 (#000000) 全幅透明硬件摄影段，形成凌厉明暗节奏。",
    "用点阵像素/等宽大写眉标与导航（Ndot / Space Mono）撞击 48px 锐利编辑衬线大标（NType82 / Newsreader），塑造独一无二的品牌识别。",
    "按钮与品类卡片统一维持 4px 精密机械微圆角，严格拒绝圆胖 SaaS 大胶囊。",
    "工业警示黄 (#FFC700) 与硬件点缀红仅克制地用于顶部公告条与硬件细节焦点。"
  ],
  antiAiRulesEn: [
    "Never replace the dot-matrix + editorial serif tension with plain Inter/Roboto across all levels.",
    "Do not wrap industrial product cutouts in blurry drop shadows or colored gradient cards—place them cleanly on flat #EAEAEA/#F4F4F4 tiles.",
    "Avoid rounded pill CTAs; keep rectangular machined white/black buttons with crisp uppercase monospace labels."
  ],
  antiAiRulesZh: [
    "禁止用千篇一律的无衬线体抹平点阵像素字与优雅衬线大标之间的张力。",
    "不要给硬件棚拍图加彩色渐变底或大弥散阴影，直接落于平坦冷灰网格块中。",
    "避免大圆角胶囊按钮，坚持矩形直角/4px 微圆角黑白硬朗按键与大写等宽标注。"
  ],
  scraped: nothingScrapedData
};
