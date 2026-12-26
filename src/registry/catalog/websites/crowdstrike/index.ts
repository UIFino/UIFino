import type { CatalogBrandSpec } from "@/core/design-md";
import { crowdstrikeScrapedData } from "./scraped";

export const crowdstrikeSpec: CatalogBrandSpec = {
  id: "crowdstrike",
  slug: "crowdstrike.com",
  siteUrl: "https://www.crowdstrike.com",
  name: "CrowdStrike",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/crowdstrike/cover.webp",
  logoUrl: "/catalog/crowdstrike/logo.png",
  platformLabel: "Web · Security",
  category: "Security",
  tags: ["light", "cybersecurity", "enterprise", "crimson-accent", "high-contrast", "pricing-grid"],
  shortTagsZh: ["安全防护", "猎鹰赤红", "黑白高反", "四档套装"],
  shortTagsEn: ["Security", "Crimson", "Enterprise", "Pricing Grid"],
  goodForZh: ["安全产品站", "企业软件页", "定价对比页", "威胁简报网"],
  goodForEn: ["Security SaaS", "Enterprise Hub", "Bundle Pricing", "Threat Portal"],
  notForZh: ["温润花艺店", "治愈插画风", "儿童绘本网"],
  notForEn: ["Floral Shops", "Soft Comics", "Kids Books"],
  summaryZh:
    "典型企业级网络安全强视觉体系：借 #FFFFFF / #F8F8F8 与 #000000 交替构建严谨攻防节奏，仅以锐利 #EC0000 猎鹰赤红点燃核心按钮、顶线描边与末屏转化横条。",
  summaryEn:
    "High-authority enterprise cybersecurity design: alternates crisp #FFFFFF/#F8F8F8 panels with deep #000000 proof bands, sharpened by surgical #EC0000 crimson CTAs and top accent borders.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "crowdstrikeSharpSans",
    body: "crowdstrikeSharpSans",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "crimson-black-enterprise-cybersecurity-hub",
  ctaLabel: "Start free trial",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#EEEEEE",
    border: "#D9D9D9",
    ink: "#000000",
    muted: "#525252",
    accent: "#EC0000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090909",
    surface: "#141414",
    elevated: "#1F1F1F",
    border: "#2E2E2E",
    ink: "#FFFFFF",
    muted: "#B3B3B3",
    accent: "#EC0000",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Alternate clean `#FFFFFF`/`#F8F8F8` editorial sections with stark `#000000` analyst-proof bands to maintain dramatic pacing.",
    "Deploy signature Falcon crimson `#EC0000` sparingly on primary CTAs (`6px` radius), pricing top borders, and the closing trial bar.",
    "Keep card geometry crisp (`6px` radius, zero blur shadows) with bold geometric headings for authoritative enterprise tone.",
    "Present bundle tiers in a symmetrical four-column grid differentiated strictly by top rule weight and clear bullet quotas."
  ],
  rulesZh: [
    "在清爽白/浅灰（#FFFFFF/#F8F8F8）内容区与纯黑 #000000 权威评测区之间交替推进，拉开鲜明叙事节奏。",
    "招牌猎鹰赤红 #EC0000 严格克制用于 6px 圆角主按钮、定价卡顶线与末屏试用横幅，营造精准告警辨识度。",
    "所有资讯与案例卡保持 6px 利落圆角与零模糊阴影，搭配厚重几何标题彰显企业级可信赖感。",
    "四档套装采用对称四列矩阵排版，清晰借顶线与按钮配色区分层级。"
  ],
  antiAiRulesEn: [
    "NEVER flood entire content backgrounds with neon red gradients.",
    "NEVER replace crisp `6px` enterprise buttons with soft bubbly pills.",
    "NEVER drown technical security architecture diagrams in distracting decorative icons.",
    "NEVER drop contrast on dark analyst sections by pairing gray text with low-value charcoal."
  ],
  antiAiRulesZh: [
    "严禁把大面积内容背景染成刺眼的霓虹红色渐变。",
    "严禁把硬朗 6px 企业安全按钮改成圆润软萌的胶囊样式。",
    "严禁在统一安全架构图上堆叠多余装饰图标干扰信息传达。",
    "严禁在纯黑权威评测区块使用低对比度暗灰正文。"
  ],
  scraped: crowdstrikeScrapedData
};
