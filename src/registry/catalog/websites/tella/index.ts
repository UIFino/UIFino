import type { CatalogBrandSpec } from "@/core/design-md";
import { tellaScrapedData } from "./scraped";

export const tellaSpec: CatalogBrandSpec = {
  id: "tella",
  slug: "tella.com",
  siteUrl: "https://www.tella.com",
  name: "Tella",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tella/cover.webp",
  logoUrl: "/catalog/tella/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "video-editor", "iris-violet", "minimal", "studio"],
  shortTagsZh: ["桌面网站", "效率办公", "极净白底", "鸢尾紫调"],
  shortTagsEn: ["Website", "Productivity", "Studio White", "Iris Violet"],
  goodForZh: ["录屏工具", "AI剪辑", "创作软件", "功能清单"],
  goodForEn: ["Screen App", "AI Editing", "Creator Tool", "Feature List"],
  notForZh: ["银行核心", "重工大屏", "报纸专栏"],
  notForEn: ["Core Bank", "Heavy SCADA", "Print Column"],
  summaryZh:
    "以轻盈极净的白纸画布（#FFFFFF / #FAFAF9）托举饱满生动的实拍录屏画中画窗口，配 57px 纤细顶栏、#5E51F8 / #4E41E0 鸢尾紫胶囊主按钮与 #E4E6EE 细线秩序，尽显现代视频创作软件的轻松质感。",
  summaryEn:
    "Airy white studio canvas (#FFFFFF / #FAFAF9) showcasing vivid live recording previews, paired with a slim 57px navbar, iris-violet pill CTAs (#5E51F8 / #4E41E0), and crisp #E4E6EE hairlines.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "oracle",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try Tella free",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAF9",
    elevated: "#E0E7FF",
    border: "#E4E6EE",
    ink: "#0C0A09",
    muted: "#57534E",
    accent: "#4E41E0",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0A09",
    surface: "#1C1917",
    elevated: "#292524",
    border: "#44403C",
    ink: "#FAFAF9",
    muted: "#B8B2AC",
    accent: "#9890FF",
    accentFg: "#0C0A09"
  },
  rules: [
    "Keep the top chrome ultra-slim (57px) and airy so live video frames command immediate attention.",
    "Maintain >= 85% neutral white and warm stone backgrounds (#FFFFFF / #FAFAF9) punctuated by crisp #E4E6EE hairlines.",
    "Use full-pill (9999px) buttons in AA-safe iris violet (#4E41E0 light / #9890FF dark) for key actions.",
    "Pair calm regular-weight (400) Plus Jakarta Sans / oracle display headings with sharp real-app editor previews."
  ],
  rulesZh: [
    "保持 57px 纤细轻量顶栏，将第一眼视觉重心完全让位于生动的实拍录屏画布。",
    "全页 85% 以上维持纯净白与暖石浅底（#FFFFFF / #FAFAF9），以 #E4E6EE 细线切分模块。",
    "核心按钮统一采用 9999px 胶囊形制与达标 AA 对比的鸢尾紫（#4E41E0 / #9890FF）。",
    "克制的 400 字重标题搭配清晰的浏览器端时间轴编辑界面，突出轻松上手感。"
  ],
  antiAiRulesEn: [
    "NEVER drown Tella's vivid video previews in heavy dark glowing borders or murky gradients.",
    "NEVER replace calm 400-weight headlines with shouty ultra-bold uppercase banners.",
    "NEVER crowd the ultra-slim 57px navbar with multi-line promo strips.",
    "NEVER swap authentic screen-plus-camera editor mockups for generic cartoon video icons."
  ],
  antiAiRulesZh: [
    "严禁为生动视频预览窗叠加沉重暗色发光边框或浑浊弥散渐变。",
    "严禁用喧嚣粗黑全大写横幅取代优雅克制的 400 字重排版。",
    "严禁在 57px 纤细顶栏上堆砌多层促销横条破坏通透感。",
    "严禁用泛化卡通播放图标替代真实的录屏与时间轴编辑器界面。"
  ],
  scraped: tellaScrapedData
};
