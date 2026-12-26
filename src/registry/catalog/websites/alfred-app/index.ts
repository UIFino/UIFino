import type { CatalogBrandSpec } from "@/core/design-md";
import { alfredAppScrapedData } from "./scraped";

export const alfredAppSpec: CatalogBrandSpec = {
  id: "alfred-app",
  slug: "alfredapp.com",
  siteUrl: "https://www.alfredapp.com",
  name: "Alfred",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/alfred-app/cover.webp",
  logoUrl: "/catalog/alfred-app/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["dark", "royal-violet", "launcher", "macos", "teal"],
  shortTagsZh: ["桌面网站", "效率办公", "深灰紫调", "原生启动"],
  shortTagsEn: ["Website", "Productivity", "Dark Violet", "macOS Tool"],
  goodForZh: ["效率启动", "系统工具", "原生应用", "暗色官网"],
  goodForEn: ["App Launcher", "Mac Utility", "Native Tool", "Dark Landing"],
  notForZh: ["粉彩社交", "生鲜电商", "少儿教育"],
  notForEn: ["Pastel Social", "Grocery Shop", "Kids App"],
  summaryZh:
    "以经典深炭灰（#333333 / #242424 / #1A1A1C，占 81.8%）为主体，首屏大胆铺陈皇家深紫（#5C1F87）衬托 92.8px Bitter 标题与圆礼帽标志，并辅以湖青（#30A4B9）细线图标。",
  summaryEn:
    "Matte dark-slate canvas (#333333 / #242424 / #1A1A1C, 81.8%) crowned by a signature #5C1F87 royal-violet hero banner, 92.8px Bitter typography, bowler-hat emblem, and #30A4B9 teal line icons.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Bitter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Download Alfred",
  light: {
    canvas: "#F7F6F9",
    surface: "#FFFFFF",
    elevated: "#EFEAF5",
    border: "#DBD4E6",
    ink: "#1A1A1C",
    muted: "#524E59",
    accent: "#5C1F87",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1A1A1C",
    surface: "#242424",
    elevated: "#333333",
    border: "#4A4A4F",
    ink: "#FFFFFF",
    muted: "#CCCCCC",
    accent: "#C494FF",
    accentFg: "#1A1A1C"
  },
  rules: [
    "Keep main body surfaces on matte warm-neutral dark slate (#242424 / #333333) rather than harsh #000000.",
    "Reserve royal violet (#5C1F87) for the iconic hero header banner and primary Powerpack callouts.",
    "Use crisp white (#FFFFFF) buttons with #5C1F87 ink over violet bands, and sharp 4px corners.",
    "Pair subtle 1px rgba(255,255,255,0.15) borders with calm #30A4B9 teal monochrome line icons."
  ],
  rulesZh: [
    "主体画布保持哑光暖炭灰（#242424 / #333333），避免生硬刺眼的纯黑背景。",
    "皇家深紫（#5C1F87）克制聚焦于标志性首屏横幅与 Powerpack 重点卡片。",
    "紫底主按钮选用纯净白底配 #5C1F87 深紫字，坚持利落 4px 圆角。",
    "辅以 15% 白透明细线描边与克制的 #30A4B9 湖青单色线性图标。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Alfred's disciplined dark-slate craft with loud rainbow neon glows.",
    "NEVER round Alfred's crisp 4px macOS utility buttons into oversized cartoon pills.",
    "NEVER replace real launcher and workflow screenshots with generic abstract blobs.",
    "NEVER drop contrast on muted grey captions over #242424 dark surfaces."
  ],
  antiAiRulesZh: [
    "严禁在沉稳哑光深灰工具官网上添加廉价彩虹霓虹发光。",
    "严禁将利落 4px 原生按钮改成臃肿卡通大胶囊。",
    "严禁用抽象几何球体替代真实的快捷启动框与工作流窗口截图。",
    "严禁降低 #242424 深底上辅助灰字的对比度，确保易读性 >= 4.5:1。"
  ],
  scraped: alfredAppScrapedData
};
