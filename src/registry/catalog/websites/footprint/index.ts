import type { CatalogBrandSpec } from "@/core/design-md";
import { footprintScrapedData } from "./scraped";

export const footprintSpec: CatalogBrandSpec = {
  id: "footprint",
  slug: "onefootprint.com",
  siteUrl: "https://onefootprint.com",
  name: "Footprint",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/footprint/cover.webp",
  logoUrl: "/catalog/footprint/logo.svg",
  platformLabel: "Web · AI Risk & KYC OS",
  category: "Security",
  tags: ["security", "dark", "editorial", "teal", "kyc", "minimal"],
  shortTagsZh: ["桌面网站", "安全合规", "深炭冰青调", "建筑极客风"],
  shortTagsEn: ["Website", "Security", "Obsidian Teal", "Risk AI OS"],
  goodForZh: ["风控KYC站", "安全AI网", "企业基础设施", "合规自动化"],
  goodForEn: ["KYC Platforms", "Risk AI Labs", "Infra Security", "Compliance OS"],
  notForZh: ["餐饮零售站", "卡通娱乐页", "高饱和促销"],
  notForEn: ["Retail Food", "Playful Games", "Flash Sales"],
  summaryZh:
    "以深炭曜石画布（#0E0F11 / 62.3%）叠压冰青细线网格（#7AC9CB）与黑白网点摩天楼建筑摄影，搭配克制 400 字重 Trust 3A 巨幅标题（80px）和 13% 透明白细线边框，树立金融级 AI 合规操作系统美学。",
  summaryEn:
    "Obsidian canvas (#0E0F11, 62.3%) layered with #7AC9CB ice-teal wireframe grids, halftone skyscraper photography, restrained 400-weight 80px display typography, and 13%-white hairlines for bank-grade compliance automation.",
  openFontAlt: "Geist + Inter + JetBrains Mono",
  fonts: {
    display: "Trust 3A",
    body: "Inter",
    mono: "DM Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "10px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "obsidian-architectural-compliance-os",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#F5F7F6",
    surface: "#FFFFFF",
    elevated: "#E8EFEC",
    border: "#C8D6D0",
    ink: "#07120E",
    muted: "#4A5C55",
    accent: "#0B7A5C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#070A09",
    surface: "#0E1412",
    elevated: "#16211D",
    border: "#263B34",
    ink: "#F2F7F5",
    muted: "#92A8A0",
    accent: "#3BE0B0",
    accentFg: "#051410"
  },
  rules: [
    "Anchor primary dark chapters on matte obsidian (#0E0F11) layered with crisp 13%-white hairline borders — zero blurry glassmorphism.",
    "Contrast oversized regular-weight (400) display titles (80px H2 / 56px H1, Geist fallback) against crisp Inter copy and DM Mono numeric callouts.",
    "Reserve luminous ice-teal (#7AC9CB / #3BE0B0) strictly for wireframe architectural accents, active rule highlights, and key dark-mode CTAs.",
    "Break long vertical technical flows with a single full-bleed halftone aerial city plate and punchy violet/lime institutional quote cards."
  ],
  rulesZh: [
    "全站以哑光深炭曜石（#0E0F11）为基底，搭配 13% 透明白细线划分精密秩序，摒弃浑浊玻璃拟态。",
    "用轻盈 400 字重巨幅标题（80px / 56px，开源平替 Geist）搭配清爽 Inter 正文与等宽数字标注。",
    "冰青强调色（#7AC9CB / #3BE0B0）严格克制用于建筑透视线框、关键规则高亮及暗底行动点缀。",
    "在冗长架构流程中穿插航拍城市半色调图板与靛紫/酸柠客户引言卡，有效拉高视觉辨识度。"
  ],
  antiAiRulesEn: [
    "NEVER swap Footprint's matte #0E0F11 architectural dark system for gaudy purple-blue SaaS gradients.",
    "NEVER inflate 400-weight editorial titles into heavy 900-weight shouting marketing banners.",
    "NEVER put white text on bright #3BE0B0 mint-teal CTAs — always pair luminous teal with deep #051410 ink.",
    "NEVER add glowing neon drop-shadows around dark workflow cards; rely on crisp 1px hairlines."
  ],
  antiAiRulesZh: [
    "严禁把冷峻的 #0E0F11 建筑暗黑风格替换成浮夸紫蓝霓虹渐变。",
    "严禁把轻盈优雅的 400 字重大标题改成笨重粗黑体营销横幅。",
    "严禁在明亮 #3BE0B0 薄荷青按钮上配白字，必须使用深墨 #051410 保证高对比。",
    "严禁给暗色工作流卡片叠加发光外阴影，坚持克制 1px 细线美学。"
  ],
  scraped: footprintScrapedData
};
