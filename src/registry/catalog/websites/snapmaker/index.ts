import type { CatalogBrandSpec } from "@/core/design-md";
import { snapmakerScrapedData } from "./scraped";

export const snapmakerSpec: CatalogBrandSpec = {
  id: "snapmaker",
  slug: "snapmaker.com",
  siteUrl: "https://www.snapmaker.com",
  name: "Snapmaker",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/snapmaker/cover.webp",
  logoUrl: "/catalog/snapmaker/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "3d-printing", "bento", "dtc", "maker"],
  shortTagsZh: ["桌面网站", "智能硬件", "3D打印", "双列卡片"],
  shortTagsEn: ["Website", "Hardware", "3D Printing", "Bento DTC"],
  goodForZh: ["创客硬件站", "桌面制造页", "设备旗舰店", "耗材矩阵页"],
  goodForEn: ["Maker Hardware", "3D Printer Flagships", "Desktop Manufacturing", "Modular Devices"],
  notForZh: ["极简奢侈品", "法律咨询站", "传统报纸网"],
  notForEn: ["Quiet Luxury", "Law Firm Sites", "Print Newsrooms"],
  summaryZh:
    "采用深暗首屏轮播与高纯度 #FFFFFF / #FAFAFA 双列 Bento 商品卡交替节奏，聚焦多色换头 3D 打印机、耗材卷轴与模型生态软件，以利落 Roboto 无衬线字、全圆角胶囊双按钮及 #1863DC 品牌蓝商店入口展现务实创客硬件感。",
  summaryEn:
    "Alternating dark hero banners and crisp #FFFFFF / #FAFAFA dual-column Bento product cards highlighting multi-color toolchanger 3D printers, filaments, and companion software with Roboto type, pill action pairs, and a #1863DC cobalt Store trigger.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Roboto",
    body: "Roboto",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "bento-dual-card-3d-printer-storefront",
  ctaLabel: "Shop All",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F8",
    elevated: "#FAFAFA",
    border: "#E5E7EB",
    ink: "#1C1E20",
    muted: "#5C5C5C",
    accent: "#1863DC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111111",
    surface: "#1C1E20",
    elevated: "#26292C",
    border: "#34383C",
    ink: "#FAFAFA",
    muted: "#A3A8AE",
    accent: "#5B9BFF",
    accentFg: "#0B1220"
  },
  rules: [
    "Structure core hardware offerings in a balanced 2×2 Bento grid on #FAFAFA tinted cards over a #FFFFFF canvas, centering studio cutouts directly beneath stacked eyebrow + bold headline + twin pill buttons.",
    "Anchor top navigation inside the dark hero chrome with a crisp cobalt-blue #1863DC `Store` pill button to immediately separate shopping intent from exploration links.",
    "Contrast crisp white hardware matrices with dark full-bleed showcase bands (`Make Something Colorful` and the #111111 multi-column footer) to sustain scrolling momentum.",
    "Build maker credibility using real application tiles (`Home Use`, `Toys & Games`, `Hobby & DIY`, `Fashion & Art`), influencer video spotlights, and tech-press quote cards with bold numerical metrics."
  ],
  rulesZh: [
    "核心产品线采用 2×2 双列 Bento 圆角矩阵（#FAFAFA 浅灰卡片铺于 #FFFFFF 白底），每卡居中排列副标、粗体主标、胶囊双按钮与白底抠图硬件。",
    "深色顶栏右置高识别度 #1863DC 品牌蓝胶囊 Store 按钮，清晰区分购买转化入口与产品探索频道。",
    "中段穿插全幅暗场色彩展示带及 #111111 深黑多列页脚，有效打破纯白货架的视觉疲劳。",
    "通过四类应用实景卡、KOL 评测视频横排与带醒目评分数据的科技媒体卡建立真实创客信赖感。"
  ],
  antiAiRulesEn: [
    "NEVER swamp 3D printer storefronts in vague purple-pink AI gradients or floating holographic cubes.",
    "NEVER bury real hardware cutouts behind heavy text paragraphs inside Bento product tiles.",
    "NEVER use sharp 0px brutalist buttons inside soft 16px Bento cards; keep pill CTAs cohesive.",
    "NEVER dilute high-contrast studio photography with blurry frosted overlays or low-contrast gray labels."
  ],
  antiAiRulesZh: [
    "严禁在 3D 打印机官网堆砌虚无的紫粉 AI 渐变光晕或悬浮全息立方体。",
    "严禁在 Bento 产品卡内塞入大段冗长文案挤压硬件抠图主体。",
    "严禁在柔和圆角卡片内部混搭尖锐 0px 直角按钮，应保持胶囊按钮语言统一。",
    "严禁使用模糊毛玻璃遮罩或低对比灰字削弱高清晰硬件实拍表现力。"
  ],
  scraped: snapmakerScrapedData
};
