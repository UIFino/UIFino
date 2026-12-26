import type { CatalogBrandSpec } from "@/core/design-md";
import { sketchScrapedData } from "./scraped";

export const sketchSpec: CatalogBrandSpec = {
  id: "sketch",
  slug: "sketch.com",
  siteUrl: "https://www.sketch.com",
  name: "Sketch",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/sketch/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.093 2.005l3.645.428a.715.715 0 01.497.286l2.647 3.618a.602.602 0 01-.022.745l-6.426 7.714a.564.564 0 01-.868 0L1.14 7.082a.602.602 0 01-.022-.745L3.765 2.72c.12-.162.3-.265.497-.286l3.66-.43a.808.808 0 01.17.002zm.873 1c-.081-.08-.193.031-.128.115l1.865 2.542c.104.137.01.35-.17.35H5.48c-.18 0-.275-.213-.17-.35L7.173 3.12c.065-.084-.047-.196-.128-.115L4.474 5.777c-.124.132-.357.042-.354-.147l-.017-1.838c-.001-.106-.142-.12-.166-.015l-.426 2.17a.405.405 0 01-.306.299l-1.262.36c-.1.025-.085.173.015.174h1.236a.46.46 0 01.391.232l.006.01 3.24 5.807c.066.117.25.027.19-.1L4.49 7.215c-.097-.204.055-.437.266-.437h6.5c.211 0 .363.233.266.437L8.99 12.728c-.06.128.125.218.192.101l3.24-5.806.005-.01a.46.46 0 01.39-.233h1.237c.1 0 .115-.15.016-.173l-1.263-.361a.405.405 0 01-.306-.299l-.426-2.17c-.025-.107-.171-.09-.166.023l-.017 1.83c.003.189-.23.279-.353.147z" fill="currentColor" fill-rule="evenodd"/></svg>',
  platformLabel: "Web · Native macOS Design Toolkit",
  category: "Design",
  tags: ["design", "light", "macos", "serif", "tactile", "editorial"],
  shortTagsZh: ["设计工具", "柔和浅灰", "衬线标题", "拟物高光"],
  shortTagsEn: ["Design Tool", "Soft Gray", "Editorial Serif", "Glossy CTA"],
  goodForZh: ["桌面软件站", "设计类工具", "更新日志页", "多档授权表"],
  goodForEn: ["macOS Apps", "Design Software", "Changelogs", "License Pricing"],
  notForZh: ["硬核暗黑站", "高频金融盘", "游戏电竞页"],
  notForEn: ["Dark Dev Consoles", "Trading Desks", "Esports Portals"],
  summaryZh:
    "柔和冷灰画布（#F5F5F5）叠加首屏粉紫微光与暖金页头晕染，用 76px Reckless 人文衬线搭配 Inter 无衬线与带多重内高光投影的 #151515 立体黑胶囊按钮，呈现优雅克制的苹果原生设计工具美学。",
  summaryEn:
    "Soft #F5F5F5 neutral canvas kissed with pastel lavender and warm-gold masthead auras, uniting 76px Reckless editorial serif headlines, Inter UI clarity, and specular inset-lit #151515 glossy pills.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Reckless",
    body: "InterVariable",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["8px", "12px", "16px", "20px", "24px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 80],
  archetype: "macos-editorial-craft",
  ctaLabel: "Get started",
  light: {
    canvas: "#F5F5F5",
    surface: "#FFFFFF",
    elevated: "#FAFAFA",
    border: "#E2E2E5",
    ink: "#212123",
    muted: "#5C5C5C",
    accent: "#151515",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121214",
    surface: "#1B1B1E",
    elevated: "#242429",
    border: "#323238",
    ink: "#F5F5F7",
    muted: "#A1A1AA",
    accent: "#FDB300",
    accentFg: "#151515"
  },
  rules: [
    "Pair 76px editorial serif section headlines (Newsreader fallback, 1.00 line-height, -1.5px tracking) with crisp Inter UI body and metadata.",
    "Give primary #151515 pill buttons subtle macOS-inspired inset specular highlights (`inset 0 1px 4px rgba(255,255,255,0.55)`) instead of flat rectangles.",
    "Use subtle atmospheric pastel washes (lavender-rose on Home, warm amber-gold on Pricing/Changelog/Docs) strictly at the top masthead before settling onto clean #F5F5F5.",
    "Contrast white bento cards with selective pitch-black #000000 visual specimen tiles to highlight vector precision and dark-mode UI demos."
  ],
  rulesZh: [
    "所有一级与章节标题统一采用 76px 紧凑人文衬线（开源平替 Newsreader，行高 1.00、字距 -1.5px），正文与界面标签配纯净 Inter。",
    "主行动按钮采用 #151515 深黑圆角胶囊配苹果质感顶部白内高光与底边微阴影，营造细腻可按压触感。",
    "柔粉紫（首页）与暖琥珀金（定价/日志/文档）微光仅作页面顶部氛围晕染，正文主体稳守清爽 #F5F5F5 与 #FFFFFF。",
    "在纯白便当矩阵中穿插局部纯黑（#000000）矢量编辑示范卡，形成精致的材质明暗节奏。"
  ],
  antiAiRulesEn: [
    "NEVER swap the Reckless/Newsreader editorial serif headlines for generic bold geometric sans-serif.",
    "NEVER wash the entire page in saturated pink-purple gradients; keep the pastel glow soft and confined to the hero masthead.",
    "NEVER drop the tactile inset highlights on #151515 primary pills in favor of flat neon blue SaaS buttons.",
    "NEVER clutter documentation or changelog lists with heavy box borders; rely on 1px translucent dividers and generous whitespace."
  ],
  antiAiRulesZh: [
    "严禁把人文衬线大标题换成随处可见的粗黑无衬线体，否则立刻丧失编辑精工辨识度。",
    "严禁整页涂满高饱和紫粉渐变，柔彩氛围只允许轻敷于页头区域，主体画布必须回落纯净浅灰白。",
    "严禁把带内高光的黑色立体主按钮改成平庸的扁平 SaaS 蓝按钮。",
    "严禁在更新日志与文档目录堆砌厚重描边和彩色角标，保持 1px 极淡分隔线与宽裕留白。"
  ],
  scraped: sketchScrapedData
};
