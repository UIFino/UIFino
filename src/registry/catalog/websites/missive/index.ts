import type { CatalogBrandSpec } from "@/core/design-md";
import { missiveScrapedData } from "./scraped";

export const missiveSpec: CatalogBrandSpec = {
  id: "missive",
  slug: "missiveapp.com",
  siteUrl: "https://missiveapp.com",
  name: "Missive",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/missive/cover.webp",
  logoUrl: "/catalog/missive/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "editorial-serif", "shared-inbox", "cobalt", "email"],
  shortTagsZh: ["桌面网站", "效率办公", "衬线白底", "钴蓝点缀"],
  shortTagsEn: ["Website", "Productivity", "Serif Light", "Cobalt Blue"],
  goodForZh: ["协同邮件", "团队收件", "独立软件", "定价对比"],
  goodForEn: ["Team Email", "Shared Inbox", "Indie SaaS", "Pricing Page"],
  notForZh: ["赛博霓虹", "潮牌电商", "暗黑游戏"],
  notForEn: ["Cyber Neon", "Streetwear", "Dark Gaming"],
  summaryZh:
    "以温雅的 56px Tiempos Headline 衬线主标题搭配 67.6% 纯白画布、#F5F6F6 云灰辅助面与 #2266ED 钴蓝按钮，并以 21.7% #050607 深曜石黑页脚有力收尾，展现克制耐看的团队邮件协作官网。",
  summaryEn:
    "Editorial 56px Tiempos Headline serif titles set over 67.6% crisp white canvas, #F5F6F6 mist bands, and #2266ED cobalt CTAs, anchored decisively by a 21.7% #050607 obsidian closing footer.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Tiempos Headline",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: ["0px", "6px", "10px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F6F6",
    elevated: "#FEF9EC",
    border: "#E4E6E9",
    ink: "#34363A",
    muted: "#59616B",
    accent: "#1D57CC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#050607",
    surface: "#141619",
    elevated: "#232529",
    border: "#34363A",
    ink: "#FFFFFF",
    muted: "#B4BAC2",
    accent: "#6BA0FF",
    accentFg: "#050607"
  },
  rules: [
    "Pair refined regular-weight (400) Newsreader / Tiempos Headline serif hero titles with clean Inter UI copy.",
    "Anchor the top 75% on serene white (#FFFFFF) and mist (#F5F6F6) surfaces before ending dramatically on #050607 obsidian.",
    "Reserve cobalt blue (#2266ED link / #1D57CC AA button fill) for links, highlights, and primary action buttons.",
    "Keep button corners disciplined at 6px and frame inbox screenshots with fine 1px #E4E6E9 hairline borders."
  ],
  rulesZh: [
    "首屏主标题采用优雅的 400 字重衬线体（Newsreader / Tiempos Headline），正文配干练 Inter 无衬线。",
    "前 75% 保持纯白（#FFFFFF）与浅云灰（#F5F6F6）轻盈阅读感，页脚有力转入 #050607 深曜石黑。",
    "钴蓝色（文字 #2266ED、实心按钮加深至 #1D57CC 达标 AA）仅克制用于交互链接与核心按钮。",
    "按钮坚持利落 6px 圆角，协作收件箱截图统一用 1px #E4E6E9 细线轻柔框定。"
  ],
  antiAiRulesEn: [
    "NEVER overwrite Missive's literary serif display voice with chunky generic geometric bold fonts.",
    "NEVER scatter purple-pink AI gradients across the crisp white editorial email canvas.",
    "NEVER add heavy drop shadows to inbox UI frames; keep them light, airy, and bordered by #E4E6E9.",
    "NEVER replace the bold #050607 obsidian footer with a timid light-grey strip."
  ],
  antiAiRulesZh: [
    "严禁用笨重粗黑几何体替代标志性的优雅细衬线首屏标题。",
    "严禁在素净白底邮件画布上铺设喧宾夺主的粉紫 AI 渐变。",
    "严禁为收件箱预览窗叠加厚重阴影，保持 #E4E6E9 细线轻盈气质。",
    "严禁弱化底部 #050607 深曜石黑收尾板块的强烈对比张力。"
  ],
  scraped: missiveScrapedData
};
