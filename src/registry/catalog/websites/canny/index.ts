import type { CatalogBrandSpec } from "@/core/design-md";
import { cannyScrapedData } from "./scraped";

export const cannySpec: CatalogBrandSpec = {
  id: "canny",
  slug: "canny.io",
  siteUrl: "https://canny.io",
  name: "Canny",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/canny/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 499 638" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M463.4 371.2c-20.8-1.9-39 13.3-40.9 34-8.1 88.2-84.1 157.2-173 157.2-96.1 0-174.2-77.7-174.2-173.3V248.5c0-95.5 78.2-173.3 174.2-173.3 89.1 0 165.3 69.1 173.5 157.2 1.9 20.7 20.2 35.8 40.9 34 20.7-1.9 35.9-20.2 34-40.9C486.1 99 377 0 249.5 0 111.9 0 0 111.5 0 248.5v140.6c0 137 111.9 248.5 249.5 248.5 129.4 0 236-96.9 247.9-225.5 1.9-20.7-13.4-39-34-40.9z" fill="#525DF9"/><path d="M249.8 134.5c-51.5 0-96.8 34.9-110.2 84.7-5.4 20.1 6.5 40.7 26.6 46.1 3.3.9 6.5 1.3 9.7 1.3 16.6 0 31.8-11.1 36.3-27.9 4.6-17.1 20-29 37.5-29 17.7 0 33.2 11.8 37.6 28.8 5.3 20.1 25.8 32.1 45.9 26.9 20.1-5.3 32.1-25.8 26.9-45.9-13-50.2-58.4-85.1-110.3-85.1z" fill="#525DF9"/></svg>',
  platformLabel: "Web · Feedback Management",
  category: "Productivity",
  tags: ["productivity", "lavender", "indigo", "clean-light", "feedback"],
  shortTagsZh: ["桌面网站", "效率办公", "晴白薰衣草", "圆润靛蓝"],
  shortTagsEn: ["Website", "Productivity", "Soft Lavender", "Indigo CTA"],
  goodForZh: ["用户反馈", "产品路线图", "SaaS官网", "定价比较"],
  goodForEn: ["Customer Feedback", "Product Roadmaps", "SaaS Landing", "Pricing Tables"],
  notForZh: ["暗黑赛博", "奢侈品站", "重度终端"],
  notForEn: ["Cyber Dark", "Luxury Retail", "Trading Desks"],
  summaryZh:
    "以通透纯白（#FFFFFF）为绝对主基调，搭配淡薰衣草（#F2F3FF / #DEE0FC）、晴空浅蓝（#C1ECF9）柔和区块及 12px 圆角电靛蓝（#525DF9）按钮，底部以清爽浅白（#F7F8FC）多栏目录温和收束，亲和且条理清晰。",
  summaryEn:
    "Airy #FFFFFF canvas softened by #F2F3FF lavender and #C1ECF9 sky washes, friendly 12px #525DF9 indigo buttons, and a clean light #F7F8FC footer for approachable product feedback.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "20px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "soft-lavender-feedback-saas",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F3FF",
    elevated: "#DEE0FC",
    border: "#D9D9D9",
    ink: "#202020",
    muted: "#585858",
    accent: "#414CE7",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0F14",
    surface: "#171923",
    elevated: "#222536",
    border: "#32364C",
    ink: "#FFFFFF",
    muted: "#B4B8CC",
    accent: "#8891FF",
    accentFg: "#0E0F14"
  },
  rules: [
    "Keep 70%+ of the viewport crisp #FFFFFF white so customer boards, roadmaps, and pricing matrices breathe effortlessly.",
    "Use #F2F3FF lavender, #DEE0FC iris mist, and #C1ECF9 sky-blue tiles strictly as gentle flat background washes behind product cards.",
    "Style primary CTAs with friendly 12px rounded corners and #414CE7 / #525DF9 electric-indigo fills paired with white text.",
    "Close soft-pastel marketing scrolls with a clean off-white #F7F8FC multi-column sitemap footer ruled by crisp #D9D9D9 dividers."
  ],
  rulesZh: [
    "保持超过 70% 的通透 #FFFFFF 纯白留白，确保反馈看板、路线图与定价对比表清爽易读。",
    "淡薰衣草（#F2F3FF）、紫雾（#DEE0FC）与晴空蓝（#C1ECF9）仅作平涂柔彩托底卡片使用。",
    "主行动按钮统一采用亲和 12px 圆角与 #414CE7 / #525DF9 电靛蓝实色配纯白字。",
    "页面末尾以清爽浅白（#F7F8FC）多列页脚与 #D9D9D9 细线分隔轻盈收束。"
  ],
  antiAiRulesEn: [
    "NEVER soak Canny's soft pastel tiles in heavy neon drop shadows or glass blur.",
    "NEVER stack garish purple-to-pink linear gradients over white feature cards.",
    "NEVER switch the friendly 12px rounded buttons to sharp brutalist 0px rectangles.",
    "NEVER drop the hairline #D9D9D9 card borders that keep pricing and feedback rows organized."
  ],
  antiAiRulesZh: [
    "严禁给轻柔浅彩模块叠加厚重霓虹发光阴影或夸张毛玻璃。",
    "严禁在纯白特性卡片上铺设刺眼紫粉渐变。",
    "严禁把亲和 12px 圆角按钮改为生硬 0px 直角块。",
    "严禁省略维持定价与列表秩序的 #D9D9D9 细线边框。"
  ],
  scraped: cannyScrapedData
};
