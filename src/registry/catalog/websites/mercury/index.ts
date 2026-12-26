import type { CatalogBrandSpec } from "@/core/design-md";
import { mercuryScrapedData } from "./scraped";

export const mercurySpec: CatalogBrandSpec = {
  id: "mercury",
  slug: "mercury.com",
  siteUrl: "https://mercury.com",
  name: "Mercury",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/mercury/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"12\" r=\"9.5\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"12\" cy=\"5.2\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"18.8\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"5.2\" cy=\"12\" r=\"1.4\" fill=\"currentColor\"/><circle cx=\"18.8\" cy=\"12\" r=\"1.4\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · Startup Business Banking",
  category: "Fintech",
  tags: [
    "fintech",
    "dark",
    "banking",
    "cobalt-blue",
    "cinematic"
  ],
  shortTagsZh: [
    "深墨钴蓝",
    "电影景深",
    "玻璃胶囊",
    "数字银行"
  ],
  shortTagsEn: [
    "Obsidian Cobalt",
    "Cinematic Hero",
    "Glass Pill",
    "Digital Banking"
  ],
  goodForZh: [
    "数字银行",
    "企业资金管理",
    "财税卡片",
    "高端金融科技"
  ],
  goodForEn: [
    "Business Banking",
    "Treasury Apps",
    "Corporate Cards",
    "Premium Fintech"
  ],
  notForZh: [
    "高饱和促销",
    "活泼儿童产品",
    "粗犷朋克"
  ],
  notForEn: [
    "Loud E-commerce",
    "Playful Kids Apps",
    "Brutalist Punk"
  ],
  summaryZh: "深邃黑曜靛灰画布（#171721 占比 93.5%）配暮雾高山办公桌电影级首屏、Arcadia Display 49px/480 优雅字阶与钴蓝全圆角胶囊开户按钮（#5266EB），重塑冷静可信赖的现代创业银行视觉范式。",
  summaryEn: "Deep obsidian-indigo canvas (#171721 at 93.5%) paired with a cinematic alpine valley hero, refined 49px/480 Arcadia Display typography, and cobalt-blue pill CTAs (#5266EB) defining calm modern startup banking.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Arcadia Display",
    body: "Arcadia",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: [
    "8px",
    "16px",
    "32px",
    "40px"
  ],
  defaultRadius: "32px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    56,
    72
  ],
  archetype: "enterprise-fintech",
  ctaLabel: "Open account",
  light: {
    canvas: "#F4F5F9",
    surface: "#FFFFFF",
    elevated: "#EDEDF3",
    border: "#D5D7E3",
    ink: "#171721",
    muted: "#5C5E72",
    accent: "#5266EB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#171721",
    surface: "#1E1E2A",
    elevated: "#272735",
    border: "#3B3C4E",
    ink: "#EDEDF3",
    muted: "#C3C3CC",
    accent: "#5266EB",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor the dark banking environment in #171721 obsidian indigo with subtle #1E1E2A and #272735 elevation steps.",
    "Use full-pill 32px–40px radius controls for the #5266EB cobalt primary CTA and translucent glass-misted email capture bar.",
    "Keep display headings refined at medium-regular 480 weight (49px H1 / 42px H2) in #EDEDF3 cool alabaster ink.",
    "Balance atmospheric cinematic photography above the fold with razor-clean tabular financial UI previews below."
  ],
  rulesZh: [
    "暗黑数字银行画布严格使用 #171721 黑曜靛底色，并按 #1E1E2A → #272735 逐级建立卡片层次。",
    "核心操作采用 32px–40px 全圆角胶囊：钴蓝主按钮（#5266EB）搭配半透明磨砂邮箱输入胶囊条。",
    "大标题保持克制的 480 中等字重（H1 49px / H2 42px），文字使用微冷象牙白（#EDEDF3）降低刺眼度。",
    "首屏以高质感电影摄影建立情绪记忆，下方无缝衔接等宽数字对账仪表盘实景界面。"
  ],
  antiAiRulesEn: [
    "NEVER flood dark banking screens with neon cyan or glowing cyberpunk purple outlines.",
    "NEVER use pure #000000 pitch black when Mercury's signature depth comes from #171721 cool indigo-charcoal.",
    "NEVER replace the pill email-plus-CTA hero bar with cluttered multi-field signup forms above the fold.",
    "NEVER swap subtle 1px #2F2F42 hairline card dividers for thick 2px bright white SaaS outlines."
  ],
  antiAiRulesZh: [
    "严禁在暗黑金融界面里滥用赛博霓虹青或发光紫边，Mercury 的克制来自深靛灰与纯正钴蓝。",
    "严禁使用死黑 #000000，必须保留 #171721 与 #1E1E2A 的微蓝黑曜层次。",
    "严禁在首屏堆砌冗长表单字段，只保留单行半透明邮箱胶囊 + 钴蓝 Open account 按钮。",
    "严禁用粗重亮白边框分割金融数据卡，保持 1px 低饱和度微蓝深灰细线克制过渡。"
  ],
  scraped: mercuryScrapedData
};
