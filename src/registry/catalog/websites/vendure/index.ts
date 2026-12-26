import type { CatalogBrandSpec } from "@/core/design-md";
import { vendureScrapedData } from "./scraped";

export const vendureSpec: CatalogBrandSpec = {
  id: "vendure",
  slug: "vendure.io",
  siteUrl: "https://www.vendure.io",
  name: "Vendure",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/vendure/cover.webp",
  logoSvg:
    '<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 28"><path d="M10.746 12.685v9.263c0 .166.093.323.237.405l8.407 4.762c.302.17.671.17.973 0l8.407-4.762a.466.466 0 0 0 .237-.405v-9.263a.476.476 0 0 0-.714-.404l-7.93 4.49a.996.996 0 0 1-.973 0l-7.93-4.49a.476.476 0 0 0-.714.404Z" fill="currentColor"/><path d="M8.893.75.486 5.51A.948.948 0 0 0 0 6.333v9.522c0 .167.092.324.237.405l8.176 4.633a.476.476 0 0 0 .714-.405v-8.982c0-.34.185-.655.487-.824l7.93-4.491a.463.463 0 0 0 0-.81L9.366.75a.48.48 0 0 0-.477 0h.003ZM30.86.74l8.407 4.76c.301.17.486.487.486.825v9.522a.47.47 0 0 1-.237.405l-8.176 4.633a.476.476 0 0 1-.714-.405v-8.982a.945.945 0 0 0-.486-.824l-7.93-4.491a.463.463 0 0 1 0-.81L30.386.742a.48.48 0 0 1 .477 0h-.003Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Headless B2B Commerce Engine",
  category: "Commerce",
  tags: ["commerce", "dark", "b2b", "headless", "cyan", "hairline"],
  shortTagsZh: ["无头电商", "极夜黑底", "天青高亮", "工业细框"],
  shortTagsEn: ["Headless B2B", "Obsidian Dark", "Cyan Accent", "Hairline UI"],
  goodForZh: ["B2B 电商", "开源引擎", "阶梯定价页", "开发者文档"],
  goodForEn: ["B2B Commerce", "OSS Frameworks", "Feature Matrices", "API Platforms"],
  notForZh: ["时尚杂志风", "低龄卡通页", "高饱和促销"],
  notForEn: ["Fashion Lookbooks", "Kids Portals", "Flash Sale Banners"],
  summaryZh:
    "极夜黑三阶表面（#050809 / #0A0E10 / #0F1214）配 1px 极细冷灰描边与 4px 利落工业小圆角，主行动按钮保持冷白反差，高纯度天青（#16C1FE）严控在进度线、SKU 阶梯价与能力矩阵勾选点。",
  summaryEn:
    "Three-tier obsidian dark surfaces (#050809 / #0A0E10 / #0F1214) framed by crisp 1px hairlines and tight 4px radii, pairing stark white CTAs with disciplined #16C1FE cyan signals on prices, progress rails, and feature checks.",
  openFontAlt: "Public Sans + Inter + Geist Mono",
  fonts: {
    display: "Public Sans",
    body: "Inter",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["4px", "6px", "8px", "9999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "obsidian-industrial-commerce",
  ctaLabel: "Start for free",
  light: {
    canvas: "#F7F9FA",
    surface: "#FFFFFF",
    elevated: "#EEF2F4",
    border: "#D5DCE0",
    ink: "#0A0E10",
    muted: "#515A5F",
    accent: "#0369A1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#050809",
    surface: "#0A0E10",
    elevated: "#0F1214",
    border: "#252D31",
    ink: "#ECEFF1",
    muted: "#8C9092",
    accent: "#16C1FE",
    accentFg: "#050809"
  },
  rules: [
    "Build depth strictly through three subtle dark-slate steps (#050809 canvas, #0A0E10 cards, #0F1214 elevated panels) separated by 1px rgba(225,231,231,0.17) hairlines.",
    "Reserve electric cyan #16C1FE strictly for active step indicators, SKU contract pricing, and comparison checkmarks—never flood full button rows with cyan.",
    "Keep button and container corners razor-crisp at 4px–6px radius and pair Public Sans 600 headlines with Geist Mono tabular numerals for SKU pricing.",
    "Present real B2B procurement workflows (multi-tier pricing, approvals, GraphQL schemas) inside structured hairline panels rather than stock retail photography."
  ],
  rulesZh: [
    "仅靠三档极夜黑阶梯（#050809 画布 / #0A0E10 卡片 / #0F1214 浮层）与 1px 17% 灰白细线分层，彻底摒弃厚重阴影。",
    "电光天青（#16C1FE）严控在步骤进度条、SKU 合同价数字与功能对比勾选点，主行动按钮保持冷白反差。",
    "按钮与容器严守 4px～6px 锋利工业小圆角，Public Sans 600 主标与 Geist Mono 等宽报价数字形成工程级对齐。",
    "以真实 B2B 采购界面、审批流与 TypeScript GraphQL 代码直接展示产品力，拒绝消费级图库摆拍。"
  ],
  antiAiRulesEn: [
    "NEVER inflate buttons or cards to 16px–24px bubbly pills; Vendure relies on crisp 4px industrial geometry.",
    "NEVER wash dark sections in glowing purple-cyan aurora blobs; keep backgrounds dead-flat obsidian #050809.",
    "NEVER pair #16C1FE cyan fills with white text; use dark #050809 ink whenever cyan serves as a fill.",
    "NEVER replace structured tabular feature matrices and live SKU mockups with vague icon-plus-paragraph marketing cards."
  ],
  antiAiRulesZh: [
    "严禁把按钮或卡片做成 16px～24px 胖胶囊，必须严守 4px 利落工业小圆角。",
    "严禁在极夜黑底上铺设紫青极光发光光斑，保持纯粹克制的暗黑平面质感。",
    "严禁在天青色（#16C1FE）实底上放白字，作填充底色时必须配极夜黑（#050809）字色。",
    "严禁用空泛三栏图标营销卡替代真实 SKU 阶梯价表、采购审批流与 40+ 行能力矩阵。"
  ],
  scraped: vendureScrapedData
};
