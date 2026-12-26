import type { CatalogBrandSpec } from "@/core/design-md";
import { keychronScrapedData } from "./scraped";

export const keychronSpec: CatalogBrandSpec = {
  id: "keychron",
  slug: "keychron.com",
  siteUrl: "https://www.keychron.com",
  name: "Keychron",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/keychron/cover.webp",
  logoUrl: "/catalog/keychron/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "keyboards", "ecommerce", "minimal", "dtc"],
  shortTagsZh: ["桌面网站", "智能硬件", "机械键盘", "白底商城"],
  shortTagsEn: ["Website", "Hardware", "Keyboards", "DTC Store"],
  goodForZh: ["外设硬件站", "桌面电商页", "数码选品页", "配件产品墙"],
  goodForEn: ["Peripheral Hardware", "Desktop Gear Stores", "Product Finder UX", "Maker Electronics"],
  notForZh: ["高端奢侈品", "纯文字博客", "政府政务网"],
  notForEn: ["Luxury Couture", "Longform Blogs", "Gov Portals"],
  summaryZh:
    "以通透 #FFFFFF 纯白与 #FAFAFA 极浅灰商品网格承载机械键盘、无线鼠标与客制化键帽全产品线，顶部 #000000 促销通告栏与全幅深色微距摄影轮播形成鲜明节奏对比，辅以 DM Sans 干脆无衬线排版和直达式键盘筛选器。",
  summaryEn:
    "Clean #FFFFFF and #FAFAFA catalog grids showcasing mechanical keyboards, mice, and custom caps, anchored by a #000000 announcement bar, full-bleed macro product carousels, DM Sans typography, and a guided Keyboard Finder.",
  openFontAlt: "DM Sans + Inter + JetBrains Mono",
  fonts: {
    display: "DM Sans",
    body: "DM Sans",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "clean-white-mechanical-keyboard-storefront",
  ctaLabel: "Shop Now",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F4F4F5",
    border: "#E5E5E5",
    ink: "#111111",
    muted: "#525352",
    accent: "#2A2B2A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0E0F",
    surface: "#171718",
    elevated: "#222224",
    border: "#333336",
    ink: "#FAFAFA",
    muted: "#A6A6A8",
    accent: "#E08B3E",
    accentFg: "#111111"
  },
  rules: [
    "Keep product listing shelves, category strips, and footer directories on pure #FFFFFF and #FAFAFA surfaces so colorful keycaps and anodized aluminum bodies stand out naturally.",
    "Break up the crisp white catalog every few screens with full-bleed dark studio macro banners (`Keychron Q19 HE 8K`, `Keychron G6 HE`) using centered white DM Sans display copy.",
    "Pair the persistent #000000 announcement strip and single-line white utility header (`Keychron` wordmark, focused hardware links, inline search field) with crisp 0–8px geometric controls.",
    "Ground hardware credibility with practical feature blocks: Mac/Windows layout compatibility diagram, QMK & Launcher open-source badge, and editorial media endorsements."
  ],
  rulesZh: [
    "商品列表、分类缩略图与页脚导航坚守 #FFFFFF 纯白与 #FAFAFA 浅灰底面，让多彩键帽与阳极氧化铝机身自然成为视觉主角。",
    "首屏与精选轮播采用全幅深色微距硬件实拍（如 Q19 HE 8K、G6 HE），叠加居中纯白 DM Sans 标题与细线矩形按钮，拉开视觉层次。",
    "顶部以 #000000 细长通告条配合单行纯白主导航（Keychron 字标、精简品类链及内嵌搜索框），整体控件克制维持 0–8px 硬朗圆角。",
    "中段穿插 Mac/Windows 配列对照、QMK/Launcher 开源定制图标与权威媒体徽章，直白强化客制化外设专业度。"
  ],
  antiAiRulesEn: [
    "NEVER swamp keyboard product cards in neon RGB purple-cyan rainbow borders or fake gamer glare.",
    "NEVER replace sharp studio overhead product photography with cartoon isometric desk illustrations.",
    "NEVER add heavy floating shadows under grid cards; rely on #FAFAFA surface tinting and whitespace.",
    "NEVER hide the Mac/Windows layout diagrams or pricing behind glossy glassmorphic overlays."
  ],
  antiAiRulesZh: [
    "严禁给机械键盘商品卡堆砌刺眼霓虹 RGB 紫蓝渐变边框或俗套电竞光效。",
    "严禁用廉价卡通等距桌面插画替代真实的俯拍键盘与微距鼠标实拍图。",
    "严禁给商品网格添加厚重弥散阴影，应依靠 #FAFAFA 微灰底色与留白区分层级。",
    "严禁使用毛玻璃弹层遮挡清晰的 Mac/Windows 配列示意与核心售价信息。"
  ],
  scraped: keychronScrapedData
};
