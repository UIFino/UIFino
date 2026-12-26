import type { CatalogBrandSpec } from "@/core/design-md";
import { ticktickScrapedData } from "./scraped";

export const ticktickSpec: CatalogBrandSpec = {
  id: "ticktick",
  slug: "ticktick.com",
  siteUrl: "https://ticktick.com",
  name: "TickTick",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ticktick/cover.webp",
  logoUrl: "/catalog/ticktick/logo.svg",
  platformLabel: "Web · Task & Calendar",
  category: "Productivity",
  tags: ["productivity", "todo", "calendar", "habits", "blue"],
  shortTagsZh: ["桌面网站", "效率办公", "晴蓝白底风", "日程清单流"],
  shortTagsEn: ["Website", "Productivity", "Sky Blue UI", "Task Calendar"],
  goodForZh: ["待办清单站", "日历应用页", "效率工具站", "特性概览页"],
  goodForEn: ["Todo Apps", "Calendar UI", "Focus Tools", "Feature Sites"],
  notForZh: ["暗黑赛博站", "奢侈品画册", "硬核终端站"],
  notForEn: ["Cyber Themes", "Luxury Print", "CLI Consoles"],
  summaryZh:
    "全能待办与日历工具 TickTick（滴答清单）的明快官网：近 90% 纯白（#FFFFFF）干净画布搭配清爽品牌晴蓝（#4772FA）、柔和微灰卡片与真实多端界面截图，营造轻松有序的效率气质。",
  summaryEn:
    "All-in-one task and calendar suite TickTick pairs 89.8% crisp #FFFFFF canvas with signature #4772FA sky-blue accents, delicate hairline borders, and serene multi-device productivity previews.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "AppestInter",
    body: "AppestInter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "bright-task-calendar-suite",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#FFFFFF",
    border: "#E6E6E6",
    ink: "#191919",
    muted: "#595959",
    accent: "#325CE5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#12141A",
    surface: "#1B1E28",
    elevated: "#252936",
    border: "#363C4E",
    ink: "#FFFFFF",
    muted: "#AAB2C4",
    accent: "#6B8EFA",
    accentFg: "#12141A"
  },
  rules: [
    "Maintain almost 90% pure #FFFFFF canvas with faint translucent hairline borders (5%–8% #191919) so app screenshots breathe effortlessly.",
    "Reserve signature TickTick blue (#4772FA / #325CE5) for hero CTAs, section headings, active toggles, and the cross-platform sync banner.",
    "Balance alternating left/right product UI mockups with concise action-oriented headlines and minimal sub-copy.",
    "Anchor warm editorial credibility through crisp press quotes and uncluttered device icon strips."
  ],
  rulesZh: [
    "保持近 90% 纯白画布与极浅透明度细描边（5%–8% #191919），让多端界面截图轻松呼吸。",
    "标志性晴蓝（#4772FA / #325CE5）统一用于主按钮、高亮标题、功能标签与全端同步横幅。",
    "左右交替排布真机界面演示与精简利益点文案，阅读节奏轻快利落。",
    "穿插克制权威的媒体评价与全平台同步徽标墙增强可信度。"
  ],
  antiAiRulesEn: [
    "NEVER swamp the serene white productivity aesthetic with heavy dark glow gradients.",
    "NEVER clutter task-list mockups with loud neon badge rainbows.",
    "NEVER shrink device screenshots into cramped micro-thumbnails hidden inside heavy shadowed cards.",
    "NEVER lower headline contrast against pale sky-blue hero tints."
  ],
  antiAiRulesZh: [
    "严禁在明亮清爽的效率应用官网铺满暗黑发光渐变。",
    "严禁在任务清单预览区堆砌刺眼荧光多色徽章。",
    "严禁把清晰的真机界面截图缩水成藏在厚重阴影卡里的小缩略图。",
    "严禁降低浅蓝渐变首屏上的标题对比度。"
  ],
  scraped: ticktickScrapedData
};
