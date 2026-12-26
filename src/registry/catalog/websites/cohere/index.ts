import type { CatalogBrandSpec } from "@/core/design-md";
import { cohereScrapedData } from "./scraped";

export const cohereSpec: CatalogBrandSpec = {
  id: "cohere",
  slug: "cohere.com",
  siteUrl: "https://cohere.com",
  name: "Cohere",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cohere/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M8.128 14.099c.592 0 1.77-.033 3.398-.703 1.897-.781 5.672-2.2 8.395-3.656 1.905-1.018 2.74-2.366 2.74-4.18A4.56 4.56 0 0018.1 1H7.549A6.55 6.55 0 001 7.55c0 3.617 2.745 6.549 7.128 6.549z"/><path clip-rule="evenodd" d="M9.912 18.61a4.387 4.387 0 012.705-4.052l3.323-1.38c3.361-1.394 7.06 1.076 7.06 4.715a5.104 5.104 0 01-5.105 5.104l-3.597-.001a4.386 4.386 0 01-4.386-4.387z"/><path d="M4.776 14.962A3.775 3.775 0 001 18.738v.489a3.776 3.776 0 007.551 0v-.49a3.775 3.775 0 00-3.775-3.775z"/></svg>',
  platformLabel: "Web · Enterprise AI",
  category: "AI & LLM",
  tags: ["ai", "light", "enterprise", "forest-green", "editorial"],
  shortTagsZh: ["桌面网站", "人工智能", "纯白浅调", "森绿点缀"],
  shortTagsEn: ["Website", "AI & LLM", "Clean White", "Forest Accent"],
  goodForZh: ["企业模型站", "主权方案页", "定价对比表", "客户案例墙"],
  goodForEn: ["Enterprise AI Sites", "Sovereign Cloud Pages", "Token Pricing Tables", "Customer Proof Walls"],
  notForZh: ["荧光暗黑", "促销电商", "娱乐社交"],
  notForEn: ["Neon Dark Sites", "Flash-Sale Retail", "Social Feeds"],
  summaryZh:
    "纯白画布（#FFFFFF 占 82.5%）配浅灰面板（#F2F2F2）、深曜石胶囊按钮（#17171C）与森林深绿合规带（#39594D），以 96px 常规字重 CohereText 居中大标题穿插纪实摄影与深色主权卡片，呈现克制稳健的企业级 AI 杂志叙事。",
  summaryEn:
    "Crisp white canvas (#FFFFFF at 82.5%) balanced with #F2F2F2 panels, #17171C obsidian pills, and #39594D forest-green security bands—pairing 96px regular-weight CohereText headlines with documentary photography and dark enterprise showcase cards.",
  openFontAlt: "DM Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "CohereText",
    body: "Unica77 Cohere Web",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "enterprise-ai-editorial",
  ctaLabel: "Learn more",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F2F2",
    elevated: "#E6E6EA",
    border: "#D4D4DC",
    ink: "#17171C",
    muted: "#5C5C6E",
    accent: "#39594D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111214",
    surface: "#17171C",
    elevated: "#23242B",
    border: "#2F2F37",
    ink: "#F5F5F7",
    muted: "#9E9EB0",
    accent: "#63B597",
    accentFg: "#111214"
  },
  rules: [
    "Anchor >= 80% of marketing layouts on pure #FFFFFF and #F2F2F2 light neutrals, reserving #17171C obsidian strictly for pill CTAs and contrasting solution showcase cards.",
    "Set hero display titles at 96px regular (400) weight with 1.00 line-height and -0.02em tracking rather than heavy bold display faces.",
    "Use #39594D deep forest green and natural landscape photography for security, sovereignty, and closing conversion bands to establish calm institutional trust.",
    "Structure API token pricing in borderless horizontal hairline tables (#E6E6EA dividers) with tabular numerals and generous vertical padding."
  ],
  rulesZh: [
    "全站保持 80% 以上纯白（#FFFFFF）与浅灰（#F2F2F2）高留白底板，深曜石黑（#17171C）克制用于胶囊按钮与主权方案展示卡。",
    "大标题采用 96px 常规 400 字重、1.00 紧凑行高与 -0.02em 微收字距，彻底规避笨重粗黑体。",
    "合规认证与收尾转化区引入 #39594D 森林深绿与自然纪实摄影，传递可信赖的企业主权质感。",
    "ModelVault 令牌计费表坚持无厚重外框的细线横排结构，数字开启等宽对齐并保留充足行间距。"
  ],
  antiAiRulesEn: [
    "NEVER decorate Cohere enterprise panels with glowing purple-blue gradients or cyberpunk mesh blobs.",
    "NEVER use heavy 700–900 display weights on centered editorial headlines.",
    "NEVER replace real human documentary photography and framed product UI with generic 3D isometric robots.",
    "NEVER crowd pricing tiers with rainbow badges or drop-shadow boxes; rely on whitespace and 1px rules."
  ],
  antiAiRulesZh: [
    "严禁在企业级方案卡片上叠加蓝紫赛博渐变光晕或发光网格底纹。",
    "严禁把居中主标题加粗至 700–900 粗黑字重，破坏 CohereText 的轻盈克制感。",
    "严禁用千篇一律的 3D 机器人或抽象粒子球替代真实人文纪实摄影与工作台实景。",
    "严禁在模型单价表中堆砌彩色徽章和厚重外阴影，坚持纯白底板与细灰分割线。"
  ],
  scraped: cohereScrapedData
};
