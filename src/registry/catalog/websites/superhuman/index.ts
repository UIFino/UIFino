import type { CatalogBrandSpec } from "@/core/design-md";
import { superhumanScrapedData } from "./scraped";

export const superhumanSpec: CatalogBrandSpec = {
  id: "superhuman",
  slug: "superhuman.com",
  siteUrl: "https://superhuman.com",
  name: "Superhuman",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/superhuman/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"6\" r=\"2.4\" fill=\"currentColor\"/><path d=\"M6.5 20L12 10.2L17.5 20H14.6L12 15.3L9.4 20H6.5Z\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · AI Productivity Suite",
  category: "Productivity",
  tags: [
    "productivity",
    "light",
    "warm-oat",
    "violet",
    "editorial-hero"
  ],
  shortTagsZh: [
    "桌面网站",
    "效率办公",
    "暖米紫调",
    "摄影首屏"
  ],
  shortTagsEn: [
    "Website",
    "Productivity",
    "Warm Oat",
    "Editorial Hero"
  ],
  goodForZh: [
    "效率套件",
    "AI 邮件",
    "文档协作",
    "高端消费 SaaS"
  ],
  goodForEn: [
    "Productivity Suites",
    "AI Email",
    "Document Workspaces",
    "Editorial SaaS"
  ],
  notForZh: [
    "命令行工具",
    "纯黑极客站",
    "数据终端"
  ],
  notForEn: [
    "CLI Utilities",
    "Pure-Black DevTools",
    "Trading Terminals"
  ],
  summaryZh: "暖米白画布（#F7F5F2 占 51.4%）配暮蓝紫霞全幅人像首屏、Super Sans VF 360–440 轻字重超大标题（64px/49px）与深紫罗兰（#714CB6）功能按钮，打破传统粗体科技感，传递从容克制的高端效率美学。",
  summaryEn: "Warm oat canvas (#F7F5F2 at 51.4%) paired with a full-bleed twilight portrait hero, airy 360–440 weight Super Sans display headings (64px/49px), and rich violet (#714CB6) CTAs for calm executive productivity.",
  openFontAlt: "DM Sans (Light/Regular) + Inter",
  fonts: {
    display: "Super Sans VF",
    body: "Super Sans VF",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: [
    "8px",
    "12px",
    "16px",
    "9999px"
  ],
  defaultRadius: "12px",
  spacingScale: [
    4,
    8,
    16,
    24,
    36,
    48,
    67,
    96
  ],
  archetype: "editorial-saas",
  ctaLabel: "Get Superhuman",
  light: {
    canvas: "#F7F5F2",
    surface: "#FFFFFF",
    elevated: "#F2F0EB",
    border: "#DEDBD5",
    ink: "#292827",
    muted: "#64615E",
    accent: "#714CB6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#281647",
    surface: "#341D5C",
    elevated: "#421D24",
    border: "#553887",
    ink: "#FFFFFF",
    muted: "#D4C7FF",
    accent: "#714CB6",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Ground sections below the hero in warm oat #F7F5F2 with #F2F0EB alternate bands and 1px #DEDBD5 stone borders.",
    "Use light-to-regular display weights (360–440) at 49px–64px with -1.35px tracking instead of heavy bold headings.",
    "Place a soft #E8E0FF lavender announcement ribbon directly under the 67px white top bar.",
    "Contrast the dark #281647 hero CTA (with inner violet arrow chip) against crisp solid #714CB6 buttons in light chapters."
  ],
  rulesZh: [
    "首屏以下正文区块统一铺设暖米白（#F7F5F2）与石米（#F2F0EB），并用 1px #DEDBD5 细线框分割客户徽标带。",
    "大标题严格采用 360–440 轻中字重（H1 64px、H2 49px 配 -1.35px 字距），营造杂志般呼吸感。",
    "67px 白底顶栏正下方衔接浅薰衣草紫（#E8E0FF）公告带，自然过渡到全幅蓝紫人像摄影首屏。",
    "首屏深梅紫按钮（内嵌紫罗兰箭头方块）与浅色章节实心 #714CB6 按钮形成明确主次。"
  ],
  antiAiRulesEn: [
    "NEVER use 700–800 heavy bold grotesque headlines—Superhuman relies on airy 360–440 variable weights.",
    "NEVER replace #F7F5F2 warm oat with cold #F8FAFC Tailwind slate gray.",
    "NEVER clutter the full-bleed photography hero with floating stat widgets or multi-card bento grids."
  ],
  antiAiRulesZh: [
    "严禁使用 700–800 粗黑厚重标题，轻字重大字号才是 Superhuman 的灵魂。",
    "严禁把 #F7F5F2 暖米纸底换成冰冷的 Tailwind Slate 蓝灰。",
    "严禁在全幅暮色摄影首屏里硬塞悬浮统计卡片或杂乱多列徽章。"
  ],
  scraped: superhumanScrapedData
};
