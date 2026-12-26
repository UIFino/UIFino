import type { CatalogBrandSpec } from "@/core/design-md";
import { tursoScrapedData } from "./scraped";

export const tursoSpec: CatalogBrandSpec = {
  id: "turso",
  slug: "turso.tech",
  siteUrl: "https://turso.tech",
  name: "Turso",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/turso/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 202 170" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M171.765 0V30.78L157.225 34.53L148.115 23.56L143.305 33.02C133.385 30.32 119.725 28.58 100.935 28.58C82.1451 28.58 68.4851 30.33 58.5651 33.02L53.7551 23.56L44.6451 34.53L30.1051 30.78V0C30.1051 0 5.61507 20.67 0.945068 48.61L33.0851 59.73C34.1351 79.16 42.8751 131.61 45.3751 136.37C48.0351 141.44 62.1551 155.93 73.2051 161.5C73.2051 161.5 77.2051 157.27 79.6451 153.54C82.7451 157.19 98.7551 169.99 100.945 169.99C103.135 169.99 119.145 157.19 122.245 153.54C124.685 157.27 128.685 161.5 128.685 161.5C139.735 155.93 153.855 141.44 156.515 136.37C159.015 131.61 167.755 79.16 168.805 59.73L200.945 48.61C196.255 20.67 171.765 0 171.765 0ZM154.725 93.36L132.975 95.3L134.885 121.97C134.885 121.97 121.655 132.92 100.925 132.92C80.1951 132.92 66.9651 121.97 66.9651 121.97L68.8751 95.3L47.1251 93.36L43.4051 63.32L79.4551 75.8L76.6551 113.19C83.3551 114.89 90.4051 116.58 100.935 116.58C111.465 116.58 118.505 114.89 125.205 113.19L122.405 75.8L158.455 63.32L154.735 93.36H154.725Z" fill="#4FF8D2"/></svg>',
  platformLabel: "Web · Edge SQLite Fleet",
  category: "DevTools",
  tags: ["devtools", "dark", "sqlite", "mint", "edge"],
  shortTagsZh: ["桌面网站", "开发工具", "深海青黑", "竖轨网格"],
  shortTagsEn: ["Website", "DevTools", "Slate-Teal", "Rail Grid"],
  goodForZh: ["边缘数据", "多租架构", "代码首屏", "分档定价"],
  goodForEn: ["Edge Databases", "Multi-Tenant Infra", "Code-First Heroes", "Tiered Pricing"],
  notForZh: ["柔和暖白", "时尚画册", "社交电商"],
  notForEn: ["Warm Cream UI", "Fashion Editorial", "Social Commerce"],
  summaryZh:
    "深海墨青底板（#0D1318）配贯穿全页的 1px #283944 建筑竖轨与荧光青绿（#4FF8D2）焦点胶囊，结合 60px Inter 800 极粗标题、左文右码首屏与简洁多租户拓扑图，呈现极高工程清晰度。",
  summaryEn:
    "Deep slate-teal (#0D1318) canvas bounded by continuous 1px #283944 vertical rails, vivid #4FF8D2 mint pills, 60px 800-weight Inter headlines, and split SDK code/architecture diagrams.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 64, 84],
  archetype: "deploy-grid",
  ctaLabel: "Start for free now",
  light: {
    canvas: "#F3F8F7",
    surface: "#FFFFFF",
    elevated: "#E6F2F0",
    border: "#C4DCD7",
    ink: "#0D1318",
    muted: "#475A66",
    accent: "#0E9F84",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D1318",
    surface: "#101317",
    elevated: "#152029",
    border: "#283945",
    ink: "#FFFFFF",
    muted: "#C5CACE",
    accent: "#4FF8D2",
    accentFg: "#0D1318"
  },
  rules: [
    "Frame every full-width band inside continuous left/right 1px #283944 rail rules on a cool #0D1318 slate-teal backdrop rather than neutral gray.",
    "Pair 60px 800-weight Inter headlines (line-height 1.0, white + #4FF8D2 second line) with a live syntax-highlighted SDK code block above the fold.",
    "Use vivid #4FF8D2 strictly with deep #0D1318 ink on full-pill CTAs, active billing toggles, and short 2px category underlines.",
    "Keep architecture diagrams minimal with #101317 fill, 1px #283945 strokes, and clean monospaced tenant labels instead of heavy 3D illustrations."
  ],
  rulesZh: [
    "以冷调深海墨青 #0D1318 替代普通纯灰，并用贯穿全页的左右 1px #283944 建筑竖轨统一所有章节宽度与对齐感。",
    "首屏采用 60px Inter 800 极粗紧凑标题（1.0 行高，白+青绿撞色），右侧直接并列真实 SDK 代码窗口传递开发者效率。",
    "高饱和荧光青绿 #4FF8D2 仅搭配深色 #0D1318 墨字用于主胶囊按钮、月年切换高亮与卡片顶部细短装饰线。",
    "多租户与分布式拓扑图坚持 #101317 暗面配 1px #283945 细框与清晰编号标签，杜绝冗余渐变炫光。"
  ],
  antiAiRulesEn: [
    "NEVER place white text directly on #4FF8D2 mint buttons; always invert to deep #0D1318 ink for crisp WCAG contrast.",
    "NEVER break the outer 1280px vertical rail borders with floating unaligned blobs or oversized drop shadows.",
    "NEVER soften the 800-weight Inter hero into thin light typography; Turso's punch comes from tight heavy display type.",
    "NEVER paint entire sections bright cyan; let #0D1318/#0F1317 dominate >85% of viewport area so #4FF8D2 stays electric."
  ],
  antiAiRulesZh: [
    "严禁在 #4FF8D2 荧光青绿按钮上使用白色文字，必须配深黑 #0D1318 墨字保证高可读对比度。",
    "严禁在 1280px 通栏竖轨外部乱加悬浮光斑或厚重扩散投影破坏网格秩序。",
    "严禁把首屏 800 极粗标题改成细体字，紧致粗体与轻量细框图的反差是 Turso 的核心气质。",
    "严禁大面积铺满青绿背景块，深海墨青系需占据 85% 以上面积才能凸显青绿焦点张力。"
  ],
  scraped: tursoScrapedData
};
