import type { CatalogBrandSpec } from "@/core/design-md";
import { ashbyScrapedData } from "./scraped";

export const ashbySpec: CatalogBrandSpec = {
  id: "ashby",
  slug: "ashbyhq.com",
  siteUrl: "https://www.ashbyhq.com",
  name: "Ashby",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ashby/cover.webp",
  logoUrl: "/catalog/ashby/logo.png",
  platformLabel: "Web · All-in-One Recruiting & ATS Platform",
  category: "Enterprise",
  tags: ["enterprise", "light", "indigo", "ats", "b2b", "isometric"],
  shortTagsZh: ["企业招聘", "冷白画布", "品牌靛蓝", "细线矩阵"],
  shortTagsEn: ["Enterprise ATS", "Cool White", "Brand Indigo", "Hairline Grid"],
  goodForZh: ["招聘管理台", "企业级官网", "多档对比表", "人效分析页"],
  goodForEn: ["Recruiting SaaS", "Enterprise B2B", "Pricing Matrices", "Analytics Apps"],
  notForZh: ["暗黑游戏站", "高饱和促销", "潮流艺术展"],
  notForEn: ["Dark Gaming", "Flash Sales", "Avant-Garde Art"],
  summaryZh:
    "冷白画布（#FCFCFE）与纯白大圆角卡片（#FFFFFF / 16px）以极克制的 1px 浅灰描边承载高密度企业招聘功能表，搭配 72px 紧距 TTNormsPro 标题、柔和薰衣草角晕与品牌靛蓝（#4F46E5）转化主钮。",
  summaryEn:
    "Crisp cool-white canvas (#FCFCFE) and 16px rounded white cards ruled by hairline #E5E5EC borders, uniting tight 72px TTNormsPro display typography, soft lavender glows, and #4F46E5 indigo conversion buttons.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "TTNormsPro",
    body: "TTNormsPro",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "crisp-indigo-enterprise-saas",
  ctaLabel: "Get in Touch",
  light: {
    canvas: "#FCFCFE",
    surface: "#FFFFFF",
    elevated: "#F4F4F8",
    border: "#E5E5EC",
    ink: "#141415",
    muted: "#5C5B63",
    accent: "#4F46E5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0E13",
    surface: "#16161E",
    elevated: "#1F1F2B",
    border: "#2E2E3F",
    ink: "#F6F6FA",
    muted: "#A4A3B3",
    accent: "#818CF8",
    accentFg: "#0E0E13"
  },
  rules: [
    "Keep 95%+ of the page in crisp #FCFCFE / #FFFFFF light neutrality and deploy #4F46E5 indigo solely for primary CTAs, text links, and subtle card corner glows.",
    "Pair tight -0.04em geometric display titles (72px hero, 42px sections) with two-tone black-to-muted-gray phrasing to break long B2B statements cleanly.",
    "Present dense enterprise pricing comparisons as calm, hairline-separated dot matrices rather than heavy zebra-striped tables.",
    "Use consistent pastel isometric 3D module icons on clean white cards to distinguish Startups, Growth, Enterprise, and Analytics tiers."
  ],
  rulesZh: [
    "95% 以上面积维持冷白（#FCFCFE）与纯白中性底面，品牌靛蓝（#4F46E5）克制用于主按钮、箭头链接与卡片右下极淡角晕。",
    "采用 -0.04em 紧字距大标题并辅以黑灰双色渐变断句，让复杂企业级价值主张一眼可读。",
    "高密度企业定价对比表严守极细灰线与简约实心圆点对齐，杜绝刺眼斑马纹与厚重外框。",
    "用统一透视的柔和等距 3D 模块图标区分不同企业规模套餐，替代同质化扁平线性图标。"
  ],
  antiAiRulesEn: [
    "NEVER drown light enterprise cards in neon violet drop shadows; limit lavender to subtle corner radial washes inside white 16px cards.",
    "NEVER turn the pricing comparison matrix into colorful pill-bloated cards; preserve the calm dot-and-hairline enterprise grid.",
    "NEVER mix ornamental serif display headlines into the hero; keep typography strictly crisp neo-geometric sans.",
    "NEVER cram multiple competing accent colors into buttons; primary CTAs stay solid #4F46E5 indigo with crisp white text."
  ],
  antiAiRulesZh: [
    "严禁给白色企业卡片添加刺眼霓虹紫投影，薰衣草色仅能作为大卡角落的极淡柔光晕染。",
    "严禁把百项企业能力对照表改成花哨彩色胶囊卡片，保持冷静克制的细线黑点矩阵。",
    "严禁在首屏混入装饰性花体衬线，全站保持利落现代几何无衬线秩序。",
    "严禁在按钮栏堆砌多套高饱和强调色，主转化按钮统一使用品牌靛蓝（#4F46E5）配纯白字。"
  ],
  scraped: ashbyScrapedData
};
