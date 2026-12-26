import type { CatalogBrandSpec } from "@/core/design-md";
import { ghostScrapedData } from "./scraped";

export const ghostSpec: CatalogBrandSpec = {
  id: "ghost",
  slug: "ghost.org",
  siteUrl: "https://ghost.org",
  name: "Ghost",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ghost/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"12\" r=\"9.5\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"12\" cy=\"12\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.3\" opacity=\"0.45\"/></svg>",
  platformLabel: "Web · Independent Publishing Platform",
  category: "Content & Community",
  tags: [
    "content",
    "light",
    "publishing",
    "massive-type",
    "dark-dashboard"
  ],
  shortTagsZh: [
    "超大标题",
    "黑白强反差",
    "明黄徽章",
    "独立出版"
  ],
  shortTagsEn: [
    "96px Display",
    "Dark-White Split",
    "Amber Release Pill",
    "Indie Publishing"
  ],
  goodForZh: [
    "独立博客",
    "付费通讯",
    "创作者变现",
    "内容出版平台"
  ],
  goodForEn: [
    "Indie Publications",
    "Paid Newsletters",
    "Creator Media",
    "CMS Platforms"
  ],
  notForZh: [
    "极简画廊",
    "复古拟物",
    "纯暗黑游戏"
  ],
  notForEn: [
    "Minimal Photo Galleries",
    "Skeuomorphic UI",
    "Dark Gaming"
  ],
  summaryZh: "纯粹白底（#FFFFFF 占 44.2%）配 96px/700 超大冲击力 Inter Variable 紧字距大标（-2.4px）、明黄发布胶囊徽标（#FEC137）与深炭黑创作者后台仪表盘（#15171A 占 24.0%），彰显独立出版平台的锐利张力。",
  summaryEn: "Stark white editorial canvas (#FFFFFF at 44.2%) colliding with monumental 96px/700 Inter Variable headlines (-2.4px tracking), golden release pills (#FEC137), and an obsidian creator analytics dashboard (#15171A at 24.0%).",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter Variable",
    body: "Inter Variable",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: [
    "6px",
    "12px",
    "16px",
    "9999px"
  ],
  defaultRadius: "6px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    64,
    94
  ],
  archetype: "editorial-saas",
  ctaLabel: "Get Started — free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8FAFC",
    elevated: "#E2E8F0",
    border: "#E5E5E5",
    ink: "#112220",
    muted: "#64748B",
    accent: "#15171A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#15171A",
    surface: "#1E2126",
    elevated: "#0F172A",
    border: "#2D333D",
    ink: "#FFFFFF",
    muted: "#94A3B8",
    accent: "#D1FF19",
    accentFg: "#15171A"
  },
  rules: [
    "Lead the hero with monumental 96px/700 Inter Variable typography set at 1.0 line-height and -2.4px tracking in deep #112220 ink.",
    "Crown the hero headline with a bright golden-amber (#FEC137) full-pill launch announcement badge and pair it with a crisp #15171A 6px-radius primary CTA.",
    "Contrast the ultra-clean pure-white editorial header against a dark #15171A creator revenue/member analytics dashboard mockup directly below.",
    "Use electric lime (#D1FF19) and magenta sparklines strictly inside dark metric showcases and $100M+ creator proof bands."
  ],
  rulesZh: [
    "首屏用 96px/700 超大字重 Inter Variable（行高 1.0、字距 -2.4px、深墨绿黑 #112220）制造极强媒体出版冲击力。",
    "主标题上方居中置入明黄全圆角发布徽章（#FEC137），与右上角 6px 圆角深炭黑主按钮（#15171A）形成明快节奏。",
    "用大片纯白留白烘托下方深炭黑创作者数据后台（#15171A），让会员数与收入曲线成为视觉重心。",
    "荧光酸柠（#D1FF19）与洋红曲线严格限制在暗色数据图与亿元创作者收益数字板块内。"
  ],
  antiAiRulesEn: [
    "NEVER shrink Ghost's signature 96px/700 hero display headline down to timid 40px SaaS copy.",
    "NEVER put drop-shadowed white cards everywhere when Ghost's drama comes from stark white-vs-#15171A dark block contrast.",
    "NEVER muddy the crisp #FEC137 release pill into translucent glassmorphism.",
    "NEVER dilute the dark #15171A creator revenue showcase with decorative pastel backgrounds."
  ],
  antiAiRulesZh: [
    "严禁把 Ghost 极具出版冲击力的 96px/700 超大标题缩水成平淡的 40px 常规标题。",
    "严禁满屏堆砌白底灰影小卡片，Ghost 的节奏来自纯净白底与 #15171A 暗色数据台的强烈对比。",
    "严禁把明快实底的 #FEC137 发布胶囊改成模糊半透明玻璃态。",
    "严禁在暗色创作者收益数据台中混入柔粉装饰背景破坏锐利反差。"
  ],
  scraped: ghostScrapedData
};
