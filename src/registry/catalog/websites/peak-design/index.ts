import type { CatalogBrandSpec } from "@/core/design-md";
import { peakDesignScrapedData } from "./scraped";

export const peakDesignSpec: CatalogBrandSpec = {
  id: "peak-design",
  slug: "peakdesign.com",
  siteUrl: "https://www.peakdesign.com",
  name: "Peak Design",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/peak-design/cover.webp",
  logoSvg:
    '<svg aria-label="Peak Design" viewBox="0 0 86 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M84.291 14.9011H77.2765L64.4069 23.7127L51.4214 14.7852L35.0156 26.0895L51.4794 37.4518L84.291 14.9011ZM51.5374 32.5823L42.0301 26.0895L51.4214 19.6547L60.8707 26.2054L51.5374 32.5823Z" fill="currentColor"/><path d="M50.2031 13.9137L33.6814 2.60938L0.927734 25.1601H7.94223L20.8118 16.2905L33.7973 25.2181L50.2031 13.9137ZM33.6814 7.42097L43.1886 13.9137L33.7973 20.4065L24.2901 13.9137L33.6814 7.42097Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "dtc", "camera-gear", "slate-teal", "editorial-split"],
  shortTagsZh: ["桌面网站", "电商零售", "深青拼接", "户外装备"],
  shortTagsEn: ["Website", "Commerce", "Slate Editorial", "Carry Gear"],
  goodForZh: ["户外装备店", "摄影器材站", "硬件独立站", "品牌目录页"],
  goodForEn: ["Outdoor Gear DTC", "Camera Accessories", "Hardware Storefronts", "Product Catalogs"],
  notForZh: ["高频金融盘", "极客终端台", "纯文字文档"],
  notForEn: ["Financial Terminals", "Developer Consoles", "Long-Form Text Docs"],
  summaryZh:
    "以深板岩青（#233E40）与纯白棚拍画布（#FFFFFF / #F4F4F4）冷暖交替，搭配 Exposure-10 温润衬线首屏大字、4px 利落工业直角按钮、九宫格摄影品类矩阵与黑底纪录片通栏，树立硬核便携装备 DTC 电商标杆。",
  summaryEn:
    "Crisp #FFFFFF and #F4F4F4 studio storefronts anchored by a #233E40 slate-teal editorial split hero, Exposure-10 serif display type, sharp 4px utility buttons, a 3x3 carry-category photo grid, and an obsidian Fair Trade film feature.",
  openFontAlt: "Newsreader + Geist + Geist Mono",
  fonts: {
    display: "Exposure-10",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "slate-teal-editorial-hardware-dtc",
  ctaLabel: "SHOP ROLLER LITE",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F4",
    elevated: "#EEF1F0",
    border: "#DDE2E0",
    ink: "#1A211E",
    muted: "#5B605D",
    accent: "#233E40",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0F0E",
    surface: "#151A19",
    elevated: "#1E2625",
    border: "#2B3635",
    ink: "#FBFDFC",
    muted: "#9CA7A4",
    accent: "#6EA6AA",
    accentFg: "#0C0F0E"
  },
  rules: [
    "Split the top-of-fold hero 50/50 between a solid #233E40 deep slate-teal editorial panel and full-bleed studio product photography beneath a crisp 121px announcement + white navigation header.",
    "Pair refined serif display titles (Exposure-10 / Newsreader at 64px, -0.02em tracking) with utilitarian Geist 700 product labels and uppercase 4px-radius buttons.",
    "Present best-seller items on borderless #F4F4F4 studio tiles with direct interactive color-swatch dots, and organize the full catalog in a tight 3x3 edge-to-edge photo matrix.",
    "Break up white product grids with a full-width #0C0C0C obsidian documentary film band and close with a warm retailer-finder block above a clean B-Corp / 1% certified footer."
  ],
  rulesZh: [
    "在 121px 黑底通告加白底导航栏之下，以 #233E40 深板岩青色块与满幅棚拍大片做 50/50 强对比左右拼接首屏。",
    "采用 Exposure-10（开源平替 Newsreader）64px 衬线大字制造编辑部质感，商品品名与功能标签统一落回硬朗的 Geist 粗体与 4px 直角大写按钮。",
    "畅销商品铺于无边框 #F4F4F4 浅灰底块并直出多色圆点切换器，全系九大品类采用紧凑 3×3 摄影九宫格满格排布。",
    "在明亮货架之后穿插 #0C0C0C 纯黑工厂纪录片通栏建立品牌深度，并以实体店检索双栏收束至 B-Corp 认证白底页脚。"
  ],
  antiAiRulesEn: [
    "NEVER wrap engineered camera bags and tripods in soft 24px pastel SaaS cards or drop-shadow bubbles; keep crisp 0px–4px industrial corners.",
    "NEVER overlay flashy neon discount starbursts or countdown bars across studio product photography; let the top black guarantee bar carry policy copy.",
    "NEVER use generic cyan/purple tech gradients; restrict color to #233E40 slate-teal, #0C0C0C obsidian, #F4F4F4 studio gray, and natural product dyes.",
    "NEVER hide physical retail presence or B-Corp sustainability credentials; anchor the lower page with store-finder search and real factory storytelling."
  ],
  antiAiRulesZh: [
    "严禁给硬核摄影包与三脚架套上 24px 胖圆角软萌卡片或弥散阴影，全站坚持 0px～4px 干脆工业倒角。",
    "严禁在高清棚拍商品图上乱贴荧光促销爆炸贴或倒计时弹窗，保障政策统一收敛在顶部细黑通告条。",
    "严禁混入科技蓝紫渐变或霓虹高光，主色严格克制在 #233E40 深板岩青、#0C0C0C 纯黑与 #F4F4F4 浅灰之间。",
    "严禁做成纯货架式廉价模板，底部必须保留实体门店检索入口与公平贸易/B-Corp 认证背书。"
  ],
  scraped: peakDesignScrapedData
};
