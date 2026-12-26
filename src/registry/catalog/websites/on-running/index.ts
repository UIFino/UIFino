import type { CatalogBrandSpec } from "@/core/design-md";
import { onRunningScrapedData } from "./scraped";

export const onRunningSpec: CatalogBrandSpec = {
  id: "on-running",
  slug: "on.com",
  siteUrl: "https://www.on.com",
  name: "On",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/on-running/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54" fill="currentColor"><path d="M36.281 11.384c-.056.058-.114.13-.17.188l-2.364 2.41-.057.058c-.057.072-.057.145.014.247a8.331 8.331 0 0 1 1.096 3.309c.257 2.409-.342 4.571-1.822 6.473-1.268 1.625-2.92 2.64-4.899 3.09-.911.204-1.837.218-2.762.117-1.524-.16-2.891-.726-4.116-1.655-1.766-1.335-2.862-3.105-3.318-5.311-.17-.813-.199-1.64-.128-2.453.171-1.901.883-3.585 2.15-5.022 1.21-1.379 2.692-2.278 4.443-2.685a8.03 8.03 0 0 1 2.635-.189 8.5 8.5 0 0 1 3.588 1.147c.142.087.2.029.285-.058l2.35-2.395c.056-.058.113-.13.185-.217l2.889 2.945.001.001Zm-5.342 7.4c.071-2.8-2.093-4.832-4.529-4.905-2.748-.073-4.798 2.25-4.798 4.76 0 2.57 2.122 4.79 4.67 4.746 2.507.03 4.6-2.076 4.656-4.6Zm3.605 19.391c.014 2.351 0 4.717 0 7.068v.32h-4.13v-.29c0-2.468.015-4.935 0-7.403 0-1.291-.44-2.423-1.366-3.323a3.827 3.827 0 0 0-2.208-1.06c-1.11-.16-2.121.117-3.018.799-.898.696-1.424 1.64-1.595 2.757-.086.537-.1 1.089-.1 1.64-.014 2.192 0 4.369 0 6.56v.305h-4.101v-.276c0-2.656-.029-5.326.014-7.982.029-1.408.47-2.743 1.196-3.962 1.21-2.032 2.934-3.338 5.198-3.875a8.414 8.414 0 0 1 2.178-.203c2.265.101 4.201 1.015 5.74 2.742 1.096 1.248 1.794 2.7 2.036 4.369.098.608.155 1.217.155 1.812"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "swiss-design", "sportswear", "monochrome", "editorial-commerce", "minimal"],
  shortTagsZh: ["瑞士运动", "黑白极简", "满幅大片", "无框货架"],
  shortTagsEn: ["Swiss Sport", "Monochrome", "Full-Bleed", "Clean Retail"],
  goodForZh: ["服饰电商站", "运动品牌网", "新品发布页", "画册式官网"],
  goodForEn: ["Apparel Store", "Athletic Brand", "Drop Landing", "Lookbook Site"],
  notForZh: ["多维数据表", "重交互后台", "荧光霓虹风"],
  notForEn: ["Data Tables", "Heavy Admin", "Neon Crypto"],
  summaryZh:
    "典型瑞士精密电商美学：以 #FFFFFF 极致留白与纯粹黑白体系退居幕后，让大幅户外跑姿摄影与零边框棚拍鞋款成为唯一主角，仅用 40px 圆角胶囊钮收束行动点。",
  summaryEn:
    "Quintessential Swiss retail restraint: stark #FFFFFF whitespace and pure monochrome typography step aside for edge-to-edge athletic photography, borderless studio shoe grids, and crisp `40px` pill CTAs.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "On",
    body: "On",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "4px", "40px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "swiss-monochrome-athletic-lookbook-commerce",
  ctaLabel: "Shop now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EAEAEA",
    border: "#E5E5E5",
    ink: "#000000",
    muted: "#4D4D4D",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0B0B",
    surface: "#161616",
    elevated: "#222222",
    border: "#2E2E2E",
    ink: "#FFFFFF",
    muted: "#A6A6A6",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Keep chrome strictly monochrome (`#FFFFFF` canvas, `#000000` ink, `#E5E5E5` hairlines) so photography supplies 100% of the page color.",
    "Frame category and editorial cards with razor-sharp `0px` corners and zero drop shadows to preserve authentic Swiss grid precision.",
    "Reserve high-contrast `40px` pill buttons (`#000000` on light, `#FFFFFF` over hero photography) as the lone curved affordances.",
    "Pair oversized `49.6px` bold category titles with airy whitespace and sparse left-aligned product captions free of promotional badges."
  ],
  rulesZh: [
    "界面框架严格维持纯黑白灰（#FFFFFF 画布、#000000 墨字、#E5E5E5 细线），将全部色彩交给实拍摄影。",
    "品类图卡与故事画廊统一采用锐利 0px 直角且零阴影，延续纯粹的瑞士国际主义网格秩序。",
    "仅在主要行动点使用 40px 全圆角胶囊按钮（亮底纯黑、暗图纯白），以几何反差明确点击层级。",
    "以 49.6px 粗体大标题搭配充足呼吸留白和克制的左对齐商品名，拒绝花哨促销角标堆砌。"
  ],
  antiAiRulesEn: [
    "NEVER splash loud neon sale badges or discount countdowns across calm product tiles.",
    "NEVER wrap minimalist shoe silhouettes in thick rounded card boxes or drop shadows.",
    "NEVER dilute the pure black-and-white UI system with arbitrary brand accent gradients.",
    "NEVER crowd full-bleed campaign photography with centered paragraphs or multiple competing buttons."
  ],
  antiAiRulesZh: [
    "严禁在克制的商品白底棚拍上贴满刺眼促销红标与倒计时。",
    "严禁用厚重圆角边框或投影包裹极简跑鞋侧影。",
    "严禁破坏纯粹黑白体系强行添加杂乱渐变强调色。",
    "严禁在满幅大片中央堆砌大段文案或多个相互抢戏的按钮。"
  ],
  scraped: onRunningScrapedData
};
