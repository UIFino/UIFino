import type { CatalogBrandSpec } from "@/core/design-md";
import { kapwingScrapedData } from "./scraped";

export const kapwingSpec: CatalogBrandSpec = {
  id: "kapwing",
  slug: "kapwing.com",
  siteUrl: "https://www.kapwing.com",
  name: "Kapwing",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/kapwing/cover.webp",
  logoUrl: "/catalog/kapwing/logo.png",
  platformLabel: "Web · Video Design",
  category: "Design",
  tags: ["light", "magenta", "video", "bold", "editorial"],
  shortTagsZh: ["桌面网站", "设计创意", "洋红撞色", "视频编辑"],
  shortTagsEn: ["Website", "Video Design", "Hot Magenta", "Bold Type"],
  goodForZh: ["视频剪辑站", "创意工具页", "定价对比页", "生成式官网"],
  goodForEn: ["Video Editors", "Creative Tools", "Pricing Matrix", "AI Creation"],
  notForZh: ["银行账本", "法律政务", "极简素白"],
  notForEn: ["Bank Ledgers", "Gov Portals", "Ultra Minimal"],
  summaryZh:
    "以高张力热洋红（#FF3DB5）与烈橙首屏打开视觉能量，正文切换至清爽纯白与浅雾灰（#F6F6F6）剪辑模块，搭配 84px Instrument Sans 粗体标题与纯黑巨幅字标页脚。",
  summaryEn:
    "Launches with vibrant hot-magenta (#FF3DB5) and fiery-orange video energy before settling into crisp #FFFFFF and #F6F6F6 editing panels, 84px Instrument Sans headings, and a giant pure-black footer.",
  openFontAlt: "Instrument Sans + JetBrains Mono",
  fonts: {
    display: "Instrument Sans",
    body: "Instrument Sans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "20px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Start creating",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#F6F5F3",
    border: "#E5E5E5",
    ink: "#0F0F0F",
    muted: "#595959",
    accent: "#B8147A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#050505",
    surface: "#141414",
    elevated: "#1F1F1F",
    border: "#2D2D2D",
    ink: "#F5F5F5",
    muted: "#B3B3B3",
    accent: "#FF5EC0",
    accentFg: "#1E0514"
  },
  rules: [
    "Contain saturated magenta-orange gradient artwork to the hero stage, pricing header, and closing banner so editing demos rest on crisp #FFFFFF and #F6F6F6.",
    "Use punchy extra-bold Instrument Sans headings (84px hero / 48px cards, 1.0 line-height) paired with compact 14px body descriptions.",
    "Ensure small text buttons meet WCAG AA contrast using deep berry (#B8147A) on light canvases and #1E0514 ink on bright pink dark-mode accents.",
    "Anchor the bottom of marketing pages with a pure-black (#050505) tool index and giant white KAPWING wordmark."
  ],
  rulesZh: [
    "高饱和洋红烈橙渐变严格收束在首屏、定价顶带与转化横幅，核心功能与表格区回到纯白与浅雾灰（#F6F6F6）。",
    "采用极具冲击力的 Instrument Sans 800 粗体大标题（84px / 48px、行高 1.0），配简洁利落的正文。",
    "小字按钮在浅底选用高对比深莓红（#B8147A），深色模式亮粉强调色统一搭配深梅黑文字（#1E0514）。",
    "底部用纯黑（#050505）全站工具目录承接超大纯白 KAPWING 字标收尾。"
  ],
  antiAiRulesEn: [
    "NEVER bleed hot-magenta gradients behind dense white pricing comparison text.",
    "NEVER pair white small text with pale #FF3DB5 buttons that fail AA contrast.",
    "NEVER replace crisp video timeline mockups with generic abstract icons.",
    "NEVER clutter the pure-black giant wordmark footer with bright colorful ribbons."
  ],
  antiAiRulesZh: [
    "严禁让高饱和洋红渐变侵入高密度定价对比表格底板。",
    "严禁在亮粉按钮上使用对比度不达标的细白小字。",
    "严禁用抽象矢量装饰替代真实视频剪辑时间线界面。",
    "严禁在纯黑巨幅字标页脚堆叠刺眼彩色促销丝带。"
  ],
  scraped: kapwingScrapedData
};
