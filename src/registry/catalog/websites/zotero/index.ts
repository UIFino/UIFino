import type { CatalogBrandSpec } from "@/core/design-md";
import { zoteroScrapedData } from "./scraped";

export const zoteroSpec: CatalogBrandSpec = {
  id: "zotero",
  slug: "zotero.org",
  siteUrl: "https://www.zotero.org",
  name: "Zotero",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/zotero/cover.webp",
  logoUrl: "/catalog/zotero/logo.png",
  platformLabel: "Web · Open-Source Research Manager",
  category: "Education",
  tags: ["education", "research", "open-source", "crimson", "slate", "light"],
  shortTagsZh: ["文献管理站", "深石板首屏", "绯红标志色", "纤细无衬线"],
  shortTagsEn: ["Citation App", "Slate Hero", "Crimson Mark", "Light Sans"],
  goodForZh: ["开源软件站", "科研工具网", "学术下载页", "桌面应用网"],
  goodForEn: ["OSS Projects", "Scholar Tools", "App Landings", "Academic Hubs"],
  notForZh: ["娱乐潮牌店", "重度霓虹页", "短视频平台"],
  notForEn: ["Fashion Drops", "Neon Sites", "Video Feeds"],
  summaryZh:
    "经典非营利开源文献管理工具典范：以克制纯净的 #FFFFFF 纸面与深石板蓝灰（#2C3038）首屏承托 60px 纤细 Avenir 标题，一枚鲜明的折页绯红（#CC2936）徽记与下载按钮贯穿全站，零冗余营销话术尽显学者信赖感。",
  summaryEn:
    "Iconic open-source research assistant pairing crisp #FFFFFF open space and a calm #2C3038 slate hero with airy light-weight headings, its unmistakable #CC2936 crimson ribbon mark, and unadorned desktop-app proof.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "AvenirNextLTPro",
    body: "AvenirNextLTPro",
    mono: "JetBrains Mono",
    tracking: "-0.035em",
    serif: false
  },
  radiusScale: ["3px", "4px", "6px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "slate-crimson-open-source-research-tool",
  ctaLabel: "Download",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F7F9",
    elevated: "#ECEEF2",
    border: "#E0E3E8",
    ink: "#222222",
    muted: "#595F6A",
    accent: "#CC2936",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1D2026",
    surface: "#2C3038",
    elevated: "#383D47",
    border: "#4E5461",
    ink: "#FFFFFF",
    muted: "#B8BEC9",
    accent: "#F25F6B",
    accentFg: "#1D2026"
  },
  rules: [
    "Pair a grounded #2C3038 slate hero with crisp #FFFFFF alternating feature bands to convey scholarly calm and durability.",
    "Reserve #CC2936 crimson exclusively for the iconic Z emblem and primary Download buttons, keeping utility actions in cool #0069E0 blue.",
    "Use light-weight (300) tightly tracked (-0.035em) grotesque headings (Plus Jakarta Sans fallback) for refined readability.",
    "Keep button and screenshot radii restrained at 3–6px matching timeless native desktop software."
  ],
  rulesZh: [
    "以沉稳深石板蓝灰（#2C3038）首屏搭配纯净 #FFFFFF 交替功能区，展现耐看的学术软件信赖感。",
    "绯红（#CC2936）克制用于标志 Z 徽记与主下载按钮，次级工具操作搭配冷静学术蓝 #0069E0。",
    "标题采用 300 纤细字重与紧凑负字距（-0.035em）几何无衬线（Plus Jakarta Sans 平替）。",
    "按钮与截图容器严守 3–6px 小圆角，呼应经典原生桌面软件质感。"
  ],
  antiAiRulesEn: [
    "NEVER drown open-source academic pages in glowing purple AI gradients or floating blobs.",
    "NEVER inflate classic 4px utility buttons into bouncy 32px gradient pills.",
    "NEVER clutter feature rows with noisy marketing badges or fake countdown timers.",
    "NEVER swap the genuine desktop app screenshot for generic abstract illustrations."
  ],
  antiAiRulesZh: [
    "严禁在开源科研工具官网铺满刺眼紫色 AI 渐变和悬浮光斑。",
    "严禁把利落 4px 下载按钮膨胀成肥厚渐变大胶囊。",
    "严禁在干净功能行里塞入喧哗营销角标或倒计时条。",
    "严禁用抽象摆拍插画替代真实的桌面文献管理窗口截图。"
  ],
  scraped: zoteroScrapedData
};
