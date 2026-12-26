import type { CatalogBrandSpec } from "@/core/design-md";
import { thoropassScrapedData } from "./scraped";

export const thoropassSpec: CatalogBrandSpec = {
  id: "thoropass",
  slug: "thoropass.com",
  siteUrl: "https://thoropass.com",
  name: "Thoropass",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/thoropass/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.3785 3.53435H4.24113C3.86619 3.53435 3.5066 3.68329 3.24147 3.94842C2.97634 4.21355 2.82739 4.57314 2.82739 4.94809V9.89618C2.82739 14.5545 5.08231 17.3775 6.97407 18.9256C9.01162 20.592 11.0386 21.1584 11.1269 21.1814C11.2484 21.2144 11.3765 21.2144 11.498 21.1814C11.5864 21.1584 13.6107 20.592 15.6509 18.9256C17.5374 17.3775 19.7923 14.5545 19.7923 9.89618V4.94809C19.7923 4.57314 19.6433 4.21355 19.3782 3.94842C19.1131 3.68329 18.7535 3.53435 18.3785 3.53435ZM18.3785 9.89618C18.3785 13.1716 17.1716 15.8304 14.7912 17.7972C13.755 18.6505 12.5765 19.3145 11.3098 19.7588C10.0597 19.3223 8.89583 18.67 7.87091 17.8317C5.46225 15.8613 4.24113 13.192 4.24113 9.89618V4.94809H18.3785V9.89618Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Cybersecurity Compliance Audit",
  category: "Security",
  tags: ["security", "light", "vibrant", "indigo", "compliance", "saas"],
  shortTagsZh: ["桌面网站", "安全合规", "雾蓝明快风", "撞色证言卡"],
  shortTagsEn: ["Website", "Security", "Ice Blue SaaS", "Color Quotes"],
  goodForZh: ["合规审计站", "安全SaaS", "信任中心页", "企业服务网"],
  goodForEn: ["Audit SaaS", "SOC 2 Tools", "Trust Portals", "B2B Security"],
  notForZh: ["极暗黑客风", "极简杂志站", "游戏娱乐网"],
  notForEn: ["Dark Hacker UI", "Minimal Press", "Gaming Sites"],
  summaryZh:
    "以冰雾蓝（#DCE3F7）、纯净白（#FFFFFF）与微暖浅灰（#F8F8F8）三分画布，搭配饱满 80px Poppins 半粗大标题与珊瑚橙、琥珀黄、靛紫高活力客户证言卡片，彻底化解合规审计的枯燥沉闷。",
  summaryEn:
    "Splits the stage cleanly between periwinkle-ice (#DCE3F7), crisp white (#FFFFFF), and soft #F8F8F8 bands, energizing SOC 2 compliance with 80px semibold Poppins display type and bold coral, amber, and violet story cards.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Poppins",
    body: "Helvetica",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "16px", "24px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "vibrant-ice-blue-compliance-saas",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#DCE3F7",
    border: "#D5DCF0",
    ink: "#000D14",
    muted: "#52575B",
    accent: "#155BCD",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#061018",
    surface: "#0F1C28",
    elevated: "#1A2B3C",
    border: "#2C4259",
    ink: "#F4F6FA",
    muted: "#9BB0C4",
    accent: "#5FA2FF",
    accentFg: "#061018"
  },
  rules: [
    "Balance generous #FFFFFF and #F8F8F8 reading sections with airy #DCE3F7 periwinkle-ice washes for hero and assessment showcases.",
    "Use confident oversized display type (80px H1 / 60px H2 semibold, Plus Jakarta Sans fallback) centered for high scannability.",
    "Inject human warmth into compliance storytelling via full-width stacked testimonial cards in coral (#F45D48), amber, and deep violet.",
    "Ground the bottom with a deep ink-teal (#000D14) footer displaying crisp circular SOC 2, ISO 27001, GDPR, and HITRUST certification badges."
  ],
  rulesZh: [
    "以纯净白（#FFFFFF）与浅灰（#F8F8F8）为主体阅读面，搭配大片冰雾蓝（#DCE3F7）柔和承托首屏与核心审计平台区块。",
    "标题采用极具存在感的 80px / 60px 半粗体（开源平替 Plus Jakarta Sans），居中对齐提升视觉穿透力。",
    "利用全幅堆叠的珊瑚橙（#F45D48）、琥珀黄与靛紫客户证言卡片，为枯燥的安全合规叙事注入活力与信任温度。",
    "页脚沉降为深墨青黑（#000D14），整齐排布 SOC 2、ISO 27001、GDPR、HITRUST 等圆形权威认证徽章墙。"
  ],
  antiAiRulesEn: [
    "NEVER drown compliance dashboards in dreary monochrome legal PDF aesthetics.",
    "NEVER place low-contrast gray text over saturated coral or indigo testimonial cards — use crisp pure #FFFFFF ink.",
    "NEVER replace the crisp circular certification badge matrix with noisy text-only disclaimers.",
    "NEVER add heavy neon drop-shadows to white assessment cards floating over #DCE3F7 washes."
  ],
  antiAiRulesZh: [
    "严禁把现代安全合规官网做成枯燥乏味的黑字白纸法务 PDF 样式。",
    "严禁在珊瑚红或靛紫证言卡片上放置低对比灰字，必须搭配高对比纯白文字。",
    "严禁删减圆形安全认证徽章阵，它直接支撑审计品牌公信力。",
    "严禁给冰雾蓝底上的白色卡片叠加浮夸霓虹发光阴影。"
  ],
  scraped: thoropassScrapedData
};
