import type { CatalogBrandSpec } from "@/core/design-md";
import { appleScrapedData } from "./scraped";

export const appleSpec: CatalogBrandSpec = {
  id: "apple",
  slug: "apple.com",
  siteUrl: "https://www.apple.com",
  name: "Apple",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/apple/cover.webp",
  logoSvg:
    '<svg viewBox="-1 11 16 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m13.0729 17.6825a3.61 3.61 0 0 0 -1.7248 3.0365 3.5132 3.5132 0 0 0 2.1379 3.2223 8.394 8.394 0 0 1 -1.0948 2.2618c-.6816.9812-1.3943 1.9623-2.4787 1.9623s-1.3633-.63-2.613-.63c-1.2187 0-1.6525.6507-2.644.6507s-1.6834-.9089-2.4787-2.0243a9.7842 9.7842 0 0 1 -1.6628-5.2776c0-3.0984 2.014-4.7405 3.9969-4.7405 1.0535 0 1.9314.6919 2.5924.6919.63 0 1.6112-.7333 2.8092-.7333a3.7579 3.7579 0 0 1 3.1604 1.5802zm-3.7284-2.8918a3.5615 3.5615 0 0 0 .8469-2.22 1.5353 1.5353 0 0 0 -.031-.32 3.5686 3.5686 0 0 0 -2.3445 1.2084 3.4629 3.4629 0 0 0 -.8779 2.1585 1.419 1.419 0 0 0 .031.2892 1.19 1.19 0 0 0 .2169.0207 3.0935 3.0935 0 0 0 2.1586-1.1368z" fill="currentColor"/></svg>',
  platformLabel: "Web · Consumer Hardware & Ecosystem Flagship",
  category: "Hardware",
  tags: ["hardware", "light", "minimal", "bento", "sf-pro", "apple-blue"],
  shortTagsZh: ["消费电子", "浅灰满幅", "双列橱窗", "苹果蓝钮"],
  shortTagsEn: ["Flagship HW", "Mist Canvas", "2-Col Grid", "Apple Blue"],
  goodForZh: ["消费硬件站", "旗舰发布页", "双列产品墙", "极简品牌网"],
  goodForEn: ["Consumer Tech", "Product Launches", "Promo Grids", "Hardware Specs"],
  notForZh: ["复古拼贴站", "重型数据表", "野兽粗框风"],
  notForEn: ["Retro Zines", "BI Dashboards", "Brutalist UI"],
  summaryZh:
    "44px 超薄毛玻璃顶栏统领 #F5F5F7 浅灰与 #000000 纯黑交替的满幅与双列 12px 白缝硬件舞台，以 SF Pro 紧距大标、单行极简副文与经典 #0071E3 苹果蓝实心/细框双全圆胶囊成就硬件官网工业标杆。",
  summaryEn:
    "Ultra-slim 44px translucent header leading alternating #F5F5F7 mist and #000000 pure-black full-bleed stages and 12px white-gutter 2-column promos, anchored by SF Pro typography and solid/outline #0071E3 blue pills.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SF Pro Display",
    body: "SF Pro Text",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "18px", "28px", "9999px"],
  defaultRadius: "18px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 84],
  archetype: "cupertino-hardware-gallery",
  ctaLabel: "Learn more",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F7",
    elevated: "#E8E8ED",
    border: "#D2D2D7",
    ink: "#1D1D1F",
    muted: "#58585D",
    accent: "#0066CC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#161617",
    elevated: "#1D1D1F",
    border: "#323236",
    ink: "#F5F5F7",
    muted: "#A1A1A6",
    accent: "#2997FF",
    accentFg: "#000000"
  },
  rules: [
    "Keep the global navigation locked at an iconic 44px height with 12px text and frosted backdrop blur so product photography commands the entire first viewport.",
    "Limit every hardware showcase module to strictly four elements: product title, one concise tagline, paired Learn more / Buy pill CTAs, and studio hardware photography.",
    "Separate full-bleed stages and 2-column promo tiles with crisp 12px pure-white gutters rather than borders or drop shadows.",
    "Use Apple signal blue (#0071E3 / #0066CC on light, #2997FF on dark) as the sole interactive accent against strictly neutral #FFFFFF / #F5F5F7 / #000000 canvases."
  ],
  rulesZh: [
    "全局顶栏严守 44px 超薄高度、12px 精炼字号与高饱和毛玻璃模糊，把 95% 首屏空间留给硬件产品主体。",
    "每个硬件模块克制压缩为四要素：产品名、单句核心卖点、实心/描边双胶囊按钮与超清棚拍主体，绝不堆砌冗长文案。",
    "满幅主舞台与双列推广网格之间仅用 12px 纯白间隙自然切分，彻底抛弃卡片边框与投影。",
    "全站以纯白、#F5F5F7 浅灰与纯黑为中性舞台，经典苹果蓝（浅底 #0066CC / 深底 #2997FF）作为唯一互动色。"
  ],
  antiAiRulesEn: [
    "NEVER write paragraph-length feature descriptions or bullet lists inside homepage product hero stages.",
    "NEVER add heavy drop shadows, rainbow gradients, or decorative borders around 2-column hardware promo tiles.",
    "NEVER inflate the global navbar past 56px with bloated search bars or promotional ribbons.",
    "NEVER dilute the #0071E3 blue CTA pairing with competing button colors in the same stage."
  ],
  antiAiRulesZh: [
    "严禁在首页产品大屏里塞入成段功能说明或图标卖点列表。",
    "严禁给双列硬件橱窗叠加投影、彩虹渐变或装饰性外框线。",
    "严禁把全局顶栏撑高至 56px 以上或堆塞厚重搜索框与促销条。",
    "严禁在同一产品舞台内混用除经典苹果蓝外的多种按钮强调色。"
  ],
  scraped: appleScrapedData
};
