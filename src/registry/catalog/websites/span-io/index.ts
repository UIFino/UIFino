import type { CatalogBrandSpec } from "@/core/design-md";
import { spanIoScrapedData } from "./scraped";

export const spanIoSpec: CatalogBrandSpec = {
  id: "span-io",
  slug: "span.io",
  siteUrl: "https://www.span.io",
  name: "SPAN",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/span-io/cover.webp",
  logoUrl: "/catalog/span-io/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "smart-home", "energy", "industrial", "minimal"],
  shortTagsZh: ["桌面网站", "智能硬件", "能源配电", "黑白极简"],
  shortTagsEn: ["Website", "Hardware", "Smart Home", "Energy Grid"],
  goodForZh: ["智能硬件站", "能源科技页", "建筑设备网", "产品对比页"],
  goodForEn: ["Smart Home Hardware", "Clean Energy Sites", "Industrial DTC", "App + Device Showcases"],
  notForZh: ["时尚美妆店", "复古游戏站", "高频金融盘"],
  notForEn: ["Beauty Storefronts", "Retro Gaming Sites", "Trading Terminals"],
  summaryZh:
    "以建筑感纯白（#FFFFFF）与微灰（#F5F5F5）衬托精密智能配电箱工业产品家族，用 68px Graphik 干脆无衬线标题、#0E0F0C 深炭黑实景幕墙及极度克制的 #F94F00 信号橙电弧点缀，打造现代家庭能源基础设施美学。",
  summaryEn:
    "Architectural #FFFFFF and #F5F5F5 studio grounds framing sleek smart electrical panel hardware, 68px crisp Graphik headings, moody #0E0F0C photography bands, and restrained #F94F00 signal-orange highlights.",
  openFontAlt: "DM Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "Graphik",
    body: "Graphik",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "architectural-white-smart-energy-hardware",
  ctaLabel: "Explore SPAN Panel",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#FAFAFA",
    border: "#DCDCDC",
    ink: "#1F1F1F",
    muted: "#5A5B5B",
    accent: "#1F1F1F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0F0C",
    surface: "#181A16",
    elevated: "#232621",
    border: "#343831",
    ink: "#FAFAFA",
    muted: "#A6A8A4",
    accent: "#F94F00",
    accentFg: "#0E0F0C"
  },
  rules: [
    "Keep >= 72% of the storefront crisp #FFFFFF and #F5F5F5 architectural white, alternating with full-bleed #0E0F0C dark residential photography bands for high industrial contrast.",
    "Pair oversized tight grotesque section titles (Graphik / DM Sans at 68px, 600 weight) with clean studio cutouts of the electrical panel lineup and mobile energy-control app.",
    "Use restrained 2px-bordered pill controls (`Explore SPAN Panel`, 40px height, 24px+ radius) in #FAFAFA / #1F1F1F monochrome, holding #F94F00 orange strictly for subtle energy/live cues.",
    "Anchor homeowner trust directly through side-by-side Old Panel vs. SPAN Panel comparisons, real installer portraits, and authentic domestic photo stories."
  ],
  rulesZh: [
    "主体画布坚守 72% 以上极净 #FFFFFF 纯白与 #F5F5F5 雾灰，仅在首屏、金句幕墙与页脚切换至 #0E0F0C 深炭黑实景，营造高端建筑工业感。",
    "章节标题采用 68px 利落无衬线粗体（开源平替 DM Sans），直观衬托配电箱家族立面抠图与回路级手机 App 界面。",
    "按钮保持 2px 清晰描边的圆角胶囊形态（黑白单色主导），高饱和 #F94F00 信号橙仅克制点缀电路状态细节。",
    "通过「旧电箱 vs. SPAN 新电箱」直白对照、授权安装师实拍及真实家庭案例构建耐用硬件信赖感。"
  ],
  antiAiRulesEn: [
    "NEVER drown home-energy hardware in cheesy glowing neon-green eco leaves or blue-purple lightning bolts.",
    "NEVER replace clean architectural panel photography with generic isometric smart-home vector diagrams.",
    "NEVER add heavy drop shadows to product cards or Old-vs-SPAN comparison frames.",
    "NEVER put unreadable white text over bright #F94F00 orange accents in dark tokens; keep #0E0F0C dark ink."
  ],
  antiAiRulesZh: [
    "严禁在家庭能源配电官网堆砌俗套荧光绿环保树叶或蓝紫闪电科技光晕。",
    "严禁用廉价等距矢量智能家居插画替代真实的金属配电箱立面与住宅安装实拍。",
    "严禁给对比图与产品卡添加厚重弥散阴影，坚持极净建筑平面秩序。",
    "严禁在 #F94F00 亮橙强调色上误用白字，保持高对比 #0E0F0C 深炭黑前景。"
  ],
  scraped: spanIoScrapedData
};
