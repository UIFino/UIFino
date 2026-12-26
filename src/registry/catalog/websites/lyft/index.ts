import type { CatalogBrandSpec } from "@/core/design-md";
import { lyftScrapedData } from "./scraped";

export const lyftSpec: CatalogBrandSpec = {
  id: "lyft",
  slug: "lyft.com",
  siteUrl: "https://www.lyft.com",
  name: "Lyft",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lyft/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M23.596 7.073v8.57c0 2.71 1.93 4.64 4.64 4.64H29v-3.087h-.233c-1.044 0-1.556-.513-1.556-1.557v-.934H29v-3.087h-1.79V7.073zm-.815 7.632h-1.79v5.579h-3.614v-8.667c0-2.579 1.93-4.544 4.64-4.544h.764v3.088h-.233c-1.009 0-1.522.487-1.557 1.456h1.79v3.087zM11.219 16.49v-4.873H7.605v5.57c0 1.965 1.22 3.276 3.062 3.276 1.11 0 2.035-.465 2.307-1.132 0 1.347-.944 2.215-2.36 2.215a4.36 4.36 0 0 1-1.982-.495v3.11c.74.32 1.627.473 2.657.473 3.167 0 5.097-1.978 5.097-5.202v-7.815h-3.614v4.873c0 .513-.316.886-.776.886s-.776-.373-.776-.886zm-3.75 3.47c-.644-.724-.855-1.404-.855-2.772V7.073H3v10.83c0 1.565 1.022 2.556 2.645 2.556.68 0 1.312-.193 1.824-.5z"></path></svg>',
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["light", "mobility", "rideshare", "warm-stone", "magenta", "pill-cta"],
  shortTagsZh: ["桌面网站", "出行服务", "暖石留白", "深紫红主色"],
  shortTagsEn: ["Website", "Mobility", "Warm Stone", "Deep Magenta"],
  goodForZh: ["网约出行站", "本地生活页", "双端平台页", "司机招募页"],
  goodForEn: ["Ride Platforms", "Local Transit", "Two-Sided Apps", "Driver Portals"],
  notForZh: ["暗黑代码站", "证券交易盘", "极客终端风"],
  notForEn: ["Dark Dev Tools", "Trading Desks", "CLI Aesthetics"],
  summaryZh:
    "摒弃早期高饱和亮粉，以 78% 纯净白（#FFFFFF）与 20.6% 暖石米（#F1F0EC）交替铺陈温暖现代的出行画布，搭配深梅墨字（#1D0C17）与极具辨识度的深紫红（#820076）全圆角胶囊按钮。",
  summaryEn:
    "Moves beyond neon pink to a refined 78% white and 20.6% warm-stone (#F1F0EC) mobility canvas, anchored by deep-plum ink (#1D0C17) and high-contrast #820076 magenta full-pill CTAs.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "RebelSansDisplay",
    body: "RebelSansText",
    mono: "Inter",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "48px"],
  defaultRadius: "48px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-stone-deep-magenta-modern-mobility",
  ctaLabel: "Get a ride",
  light: {
    canvas: "#FFFFFF",
    surface: "#F1F0EC",
    elevated: "#FFFFFF",
    border: "#DCD7D8",
    ink: "#1D0C17",
    muted: "#5F545B",
    accent: "#820076",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#160B12",
    surface: "#24121E",
    elevated: "#321A2A",
    border: "#4A2A3F",
    ink: "#F8F6F7",
    muted: "#C6B4BF",
    accent: "#F264DA",
    accentFg: "#160B12"
  },
  rules: [
    "Build calm pacing by alternating 78% crisp #FFFFFF bands with 20.6% warm #F1F0EC stone panels instead of flashy promo banners.",
    "Anchor every primary rider and driver CTA in high-contrast deep magenta (#820076) with 48px full-pill corners and pure white text.",
    "Use deep plum-tinted charcoal (#1D0C17) rather than harsh #000000 for headlines and body copy so typography harmonizes with the brand hue.",
    "Keep vehicle tiers, safety highlights, and QR download modules grounded in authentic natural-light urban photography with zero drop shadows."
  ],
  rulesZh: [
    "以纯白（#FFFFFF，78%）与暖石米（#F1F0EC，20.6%）大块交替构建温润现代的阅读节奏，避免廉价促销横幅。",
    "所有核心行动按钮统一采用高对比深紫红（#820076）配 48px 全圆角胶囊与纯白文字。",
    "标题与正文选用微偏梅紫的深墨色（#1D0C17）而非生硬纯黑，令文字气质与品牌色自然融通。",
    "车型卡片、安全模块与扫码区坚持自然光真实城市人物摄影，零冗余厚重阴影。"
  ],
  antiAiRulesEn: [
    "NEVER revert Lyft's mature #820076 deep magenta system into loud neon bubblegum-pink gradients.",
    "NEVER replace full-pill 48px rounded buttons with sharp brutalist 0px boxes.",
    "NEVER wrap mobility feature rows in thick gray borders or glossy glassmorphism.",
    "NEVER swap genuine rider and driver photography for generic cartoon city maps or floating 3D cars."
  ],
  antiAiRulesZh: [
    "严禁将沉稳高级的深紫红 #820076 主色体系退化成刺眼亮粉霓虹渐变。",
    "严禁将亲和的 48px 全圆角出行按钮改成尖锐粗野的 0px 方框。",
    "严禁给车型与安全模块堆砌粗灰边框或毛玻璃发光卡片。",
    "严禁用廉价卡通城市插画或浮夸 3D 小车替代真实乘客与司机实拍。"
  ],
  scraped: lyftScrapedData
};
