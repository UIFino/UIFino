import type { CatalogBrandSpec } from "@/core/design-md";
import { focusriteScrapedData } from "./scraped";

export const focusriteSpec: CatalogBrandSpec = {
  id: "focusrite",
  slug: "focusrite.com",
  siteUrl: "https://focusrite.com",
  name: "Focusrite",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/focusrite/cover.webp",
  logoUrl: "/catalog/focusrite/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["dark", "audio-hardware", "studio-gear", "crimson-accent", "pro-audio", "high-contrast"],
  shortTagsZh: ["专业音频", "黑红硬件", "影棚摄影", "高对比度"],
  shortTagsEn: ["Pro Audio", "Black & Red", "Studio Shots", "High Contrast"],
  goodForZh: ["音频硬件站", "乐器设备店", "硬件导购页", "专业电商站"],
  goodForEn: ["Audio Hardware", "Instrument Stores", "Gear Showcases", "Pro Commerce"],
  notForZh: ["儿童玩具店", "轻甜美妆站", "资讯博客网"],
  notForEn: ["Kids Toy Shops", "Soft Beauty Sites", "Casual Blogs"],
  summaryZh:
    "以纯黑录音棚影棚幕布与纯白商品展厅强力交替，将 Scarlett 阳极氧化红硬件机身当作唯一视觉爆点，配合利落无投影网格与清晰选型导购动线。",
  summaryEn:
    "Alternates stark #000000 studio stages with clean #FFFFFF merchandising rows so crimson anodized Scarlett audio interfaces remain the unmistakable chromatic hero.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "TT Norms Pro Bold",
    body: "TT Norms Pro Regular",
    mono: "JetBrains Mono",
    tracking: "0.01em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "obsidian-crimson-pro-audio-flagship",
  ctaLabel: "Shop now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F7",
    elevated: "#EBEBEF",
    border: "#CECECE",
    ink: "#1D1D20",
    muted: "#5C5C63",
    accent: "#B51E23",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#111113",
    elevated: "#1D1D20",
    border: "#323236",
    ink: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#D9383E",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Alternate full-bleed #000000 studio storytelling bands with pure #FFFFFF merchandising carousels so dark hardware photography creates strong editorial rhythm.",
    "Reserve anodized crimson (#B51E23 / #D9383E) strictly for iconic Scarlett hardware finishes and selective accents—never flood secondary UI chrome with red.",
    "Use crisp geometric sans headings (`TT Norms Pro Bold` / `Plus Jakarta Sans` 700, 40px–48px) with clean 1.0–1.3 line-height and flat `8px`-radius outlined buttons.",
    "Present product cards borderlessly on #FFFFFF with subtle #F5F5F7 thumbnail backdrops, zero drop shadows, and scannable model + CTA pairings."
  ],
  rulesZh: [
    "以全宽 #000000 纯黑影棚叙事屏与 #FFFFFF 纯白商品陈列屏交替排布，借助强烈明暗切换打造专业声学品牌节奏感。",
    "阳极氧化红（#B51E23 / #D9383E）严格克制地让位给 Scarlett 经典硬件机身与核心强调点，禁止大面积铺红污染导航与辅助容器。",
    "标题采用 700 字重几何无衬线体（开源平替 Plus Jakarta Sans，40px～48px），行高紧凑在 1.0～1.3 之间，主按钮保持 8px 圆角零投影。",
    "白底商品卡片去边框、去投影，仅借 #F5F5F7 浅灰衬底承托高清设备抠图与型号短标题。"
  ],
  antiAiRulesEn: [
    "NEVER drown audio interfaces in glowing purple-blue equalizer gradients or sci-fi waveform overlays; rely on crisp studio hardware lighting.",
    "NEVER add heavy drop shadows or thick gray card outlines around merchandising products on white rows.",
    "NEVER scatter neon discount pills or fake urgency countdown timers across flagship studio banners.",
    "NEVER substitute the authentic black-and-white structural rhythm with washed-out beige or pastel SaaS tints."
  ],
  antiAiRulesZh: [
    "严禁在硬件产品图上叠加廉价紫蓝霓虹均衡器渐变或浮夸声波光效，必须回归克制的真实影棚光影。",
    "严禁为白底商品卡套上厚重投影或粗灰边框，保持轻盈干净的画廊陈列感。",
    "严禁在旗舰声卡主视觉堆砌荧光促销角标或虚假倒计时插件。",
    "严禁将标志性的纯黑与纯白高反差结构替换成寡淡的米白或马卡龙渐变底色。"
  ],
  scraped: focusriteScrapedData
};
