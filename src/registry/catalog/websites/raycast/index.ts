import type { CatalogBrandSpec } from "@/core/design-md";
import { raycastScrapedData } from "./scraped";

export const raycastSpec: CatalogBrandSpec = {
  id: "raycast",
  slug: "raycast.com",
  siteUrl: "https://www.raycast.com",
  name: "Raycast",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/raycast/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M6.4 15.1L4 17.5L6.5 20L8.9 17.6L6.4 15.1ZM12.5 3L10 5.5L15.4 10.9H11.5L9 13.4H17.9V17.9L20.4 15.4V8.5L12.5 3ZM3 11.5L5.5 14L10.6 8.9L8.1 6.4L3 11.5Z\" fill=\"#FF6363\"/></svg>",
  platformLabel: "Web · Extensible Command Launcher",
  category: "Productivity",
  tags: [
    "productivity",
    "dark",
    "crimson",
    "launcher",
    "macos"
  ],
  shortTagsZh: [
    "桌面网站",
    "效率办公",
    "曜黑猩红",
    "快捷启动"
  ],
  shortTagsEn: [
    "Website",
    "Productivity",
    "Obsidian Crimson",
    "Launcher"
  ],
  goodForZh: [
    "效率启动",
    "桌面工具",
    "快捷面板",
    "极客产品"
  ],
  goodForEn: [
    "Launchers",
    "Desktop Tools",
    "Command Palettes",
    "Power-User Apps"
  ],
  notForZh: [
    "浅色阅读",
    "医疗政务",
    "儿童教育"
  ],
  notForEn: [
    "Light Editorial",
    "Public Portals",
    "Kids Apps"
  ],
  summaryZh: "深炭黑曜石舞台（#07080A）上斜切而过的噪点猩红光束（#D72A2A / #FF6363），以 64px Inter 600 居中醒目主标题、高反差纯白 10px 圆角 Download for Mac 按钮与微距等宽系统注脚构建极具爆发力的桌面效率器视觉。",
  summaryEn: "Obsidian #07080A stage slashed by diagonal grainy crimson-red light beams (#D72A2A / #FF6363), centering a crisp 64px Inter 600 headline above a stark white Download for Mac CTA and subtle monospace system metadata.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: [
    "6px",
    "10px",
    "14px",
    "9999px"
  ],
  defaultRadius: "10px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    32,
    48,
    64
  ],
  archetype: "cmdk-launcher",
  ctaLabel: "Download for Mac",
  light: {
    canvas: "#F8F8F9",
    surface: "#FFFFFF",
    elevated: "#EFEFF2",
    border: "#E1E1E6",
    ink: "#121215",
    muted: "#65656F",
    accent: "#D72A2A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#07080A",
    surface: "#111214",
    elevated: "#1B1C1E",
    border: "#2F3031",
    ink: "#FFFFFF",
    muted: "#9C9C9D",
    accent: "#FF6363",
    accentFg: "#07080A"
  },
  rules: [
    "Anchor the desktop showcase on an obsidian #07080A canvas illuminated by Raycast's diagonal grainy crimson (#D72A2A / #FF6363) specular beams.",
    "Keep the 64px top nav ultra-quiet (#9C9C9D links over dark glass) so the centered 64px Inter 600 headline owns the viewport.",
    "Use a high-contrast #FFFFFF rounded-10px primary download button paired with small muted monospace secondary links (Install via Homebrew).",
    "Style internal command panels with 1px top inner rim highlights and crisp keyboard-shortcut keycap badges."
  ],
  rulesZh: [
    "以 #07080A 极深黑曜石底板承托斜向颗粒猩红光柱（#D72A2A / #FF6363），避免俗套霓虹外发光。",
    "64px 极暗顶栏导航保持低饱和中灰（#9C9C9D），把全部视觉聚焦让给居中的 64px Inter 600 白色大标题。",
    "主下载按钮采用极致反差纯白 10px 圆角按键，下方紧接等宽弱灰系统依赖与 Homebrew 安装命令入口。",
    "命令面板卡片遵循顶部 1px 玻璃高光边与等宽快捷键帽规范。"
  ],
  antiAiRulesEn: [
    "NEVER replace Raycast's crimson-red architectural beams with generic indigo/cyan SaaS gradients.",
    "NEVER make the primary download button bright red over the crimson beams; stark #FFFFFF provides vastly cleaner contrast.",
    "NEVER bloat the centered hero with multi-column side forms.",
    "NEVER drop subtle 1px top inner rim highlights and monospace shortcut keycaps from dark launcher panels."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的科技紫蓝渐变取代 Raycast 标志性的猩红斜切光束。",
    "严禁在红黑背景上再放置红底主按钮，高反差纯白按钮才具备最佳可点击聚焦。",
    "严禁在居中冲击力首屏里强塞双栏表单或冗余角标。",
    "严禁省去暗色命令面板顶部的 1px 微亮内高光边与等宽快捷键帽细节。"
  ],
  scraped: raycastScrapedData
};
