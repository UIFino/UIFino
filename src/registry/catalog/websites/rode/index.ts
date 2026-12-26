import type { CatalogBrandSpec } from "@/core/design-md";
import { rodeScrapedData } from "./scraped";

export const rodeSpec: CatalogBrandSpec = {
  id: "rode",
  slug: "rode.com",
  siteUrl: "https://rode.com",
  name: "RØDE",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/rode/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" fill="none"><path d="M146.772 43.5505L137.633 34.5505L126.399 45.5952C116.497 37.9308 103.9 33.3871 90.0001 33.3871C57.4402 33.3871 31.9355 58.2552 31.9355 90.0012C31.9355 103.732 36.7135 116.173 44.764 125.874L33.7102 136.742L42.8625 145.729L54.0458 134.744C63.8709 142.202 76.3059 146.613 90.0001 146.613C122.56 146.613 148.065 121.745 148.065 89.9987C148.065 76.47 143.421 64.1994 135.584 54.5478L146.772 43.5505ZM89.9899 47.4451C100.16 47.4451 106.086 53.9536 109.516 62.1897L66.8794 104.114C66.2137 99.4385 65.8836 94.7225 65.8918 90.0012C65.8918 77.2064 68.2402 47.4451 89.9899 47.4451ZM113.197 76.5673C113.797 81.0208 114.095 85.5088 114.088 90.0012C114.088 102.796 111.74 132.56 89.9899 132.56C80.0455 132.56 74.1657 126.318 70.6952 118.354L113.197 76.5673Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["dark", "audio-hardware", "microphones", "monochrome", "studio-photography", "editorial"],
  shortTagsZh: ["麦克风站", "黑白影棚", "声学硬件", "极简排版"],
  shortTagsEn: ["Microphones", "B&W Studio", "Audio Gear", "Minimal Grid"],
  goodForZh: ["音频旗舰站", "摄影器材店", "工业硬件页", "创作者电商"],
  goodForEn: ["Audio Flagships", "Camera Gear", "Hardware Pages", "Creator Stores"],
  notForZh: ["儿童娱乐站", "医疗问诊端", "彩绘活动页"],
  notForEn: ["Kids Portals", "Medical Clinics", "Playful Promos"],
  summaryZh:
    "以纯粹的无彩色黑白双极影棚幕布交替展示麦克风、导播台与悬臂支架，零花哨渐变与 4px 利落微圆角按钮，树立专业广播级音频硬件的冷静工业秩序。",
  summaryEn:
    "Strict achromatic black-and-white studio chapters spotlight microphones, consoles, and studio arms with crisp `4px`-radius buttons and disciplined `Inter` typography.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "achromatic-broadcast-audio-showcase",
  ctaLabel: "Shop Now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F5F6",
    elevated: "#EAECEE",
    border: "#DCDEE0",
    ink: "#14181A",
    muted: "#575E63",
    accent: "#14181A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#14181A",
    elevated: "#22272A",
    border: "#343B40",
    ink: "#FFFFFF",
    muted: "#B8BABA",
    accent: "#FFFFFF",
    accentFg: "#14181A"
  },
  rules: [
    "Maintain a strict achromatic palette (#000000 studio black, #FFFFFF stark white, #14181A graphite ink) so industrial hardware finishes and photography carry all visual emotion.",
    "Alternate dark low-key hardware bands with bright white product bands at full viewport width to pace long-scroll product discovery without decorative dividers.",
    "Use clean `Inter` typography (`48px` bold `-0.02em` hero, `26px` semibold feature titles, `16px` regular body) paired with sharp `4px`-radius `44px`-tall buttons.",
    "Keep news and firmware grids completely borderless and shadow-free with consistent 16:9 image crops and short two-line captions."
  ],
  rulesZh: [
    "严格克制于 #000000 暗房黑、#FFFFFF 纯白与 #14181A 深炭灰无彩色骨架，把全部色彩张力让位给硬件金属质感与人像影棚实拍。",
    "全宽交替排布暗底主机与白底支架展屏，无需分割线或多余卡片边框即可构建清晰的长滚动浏览节奏。",
    "统一使用 Inter 字体家族（48px 粗体紧字距首屏、26px 模块标题、16px 正文），配合 44px 高、4px 微圆角的利落按钮。",
    "底部新闻与固件墙保持零边框、零投影，统一横图比例与精炼短标题对齐。"
  ],
  antiAiRulesEn: [
    "NEVER overlay glowing neon audio spectrum bars, purple gradients, or futuristic HUD rings onto acoustic hardware photography.",
    "NEVER bloat CTAs into bubbly `999px` candy pills; preserve the broadcast-grade `4px`-radius rectangular button geometry.",
    "NEVER place product silhouettes inside heavy shadowed gray boxes on white rows.",
    "NEVER cram promotional discount tickers or multi-badge comparison ribbons into the hero frame."
  ],
  antiAiRulesZh: [
    "严禁在专业麦克风与导播台摄影上叠加廉价霓虹频谱、赛博紫渐变或科幻圆环。",
    "严禁将主按钮改为臃肿的糖果胶囊，必须保持广电器械感 4px 微圆角矩形按钮。",
    "严禁在白底商品模块中套用厚重投影灰框卡片。",
    "严禁在首屏大片里堆砌闪促跑马灯或多枚花哨角标。"
  ],
  scraped: rodeScrapedData
};
