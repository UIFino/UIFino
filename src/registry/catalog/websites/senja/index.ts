import type { CatalogBrandSpec } from "@/core/design-md";
import { senjaScrapedData } from "./scraped";

export const senjaSpec: CatalogBrandSpec = {
  id: "senja",
  slug: "senja.io",
  siteUrl: "https://senja.io",
  name: "Senja",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/senja/cover.webp",
  logoUrl: "/catalog/senja/logo.png",
  platformLabel: "Web · Social Proof",
  category: "Content & Community",
  tags: ["light", "violet", "testimonials", "saas", "clean"],
  shortTagsZh: ["桌面网站", "内容社区", "电光紫调", "口碑挂件"],
  shortTagsEn: ["Website", "Testimonials", "Violet", "Clean Light"],
  goodForZh: ["口碑墙官网", "独立软件页", "表单收集页", "定价对比页"],
  goodForEn: ["Proof Walls", "Indie SaaS", "Form Capture", "Pricing Page"],
  notForZh: ["暗黑金融", "复古报纸", "极重图表"],
  notForEn: ["Dark Trading", "Vintage Print", "Heavy BI"],
  summaryZh:
    "以高对比客户真实引语首屏开场，浅雾灰（#F9FAFB）与纯白底板承载 Bricolage Grotesque 800 粗体标题、1px 细框口碑挂件与精准电光紫（#6701E6）主行动色。",
  summaryEn:
    "Opens with verified customer quote proof across crisp #F9FAFB and #FFFFFF surfaces, anchored by bold 800-weight Bricolage Grotesque headings, #E5E7EB hairline widgets, and focused #6701E6 violet actions.",
  openFontAlt: "Bricolage Grotesque + DM Sans + JetBrains Mono",
  fonts: {
    display: "Bricolage Grotesque Variable",
    body: "DM Sans Variable",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "kanban-saas",
  ctaLabel: "Sign up for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F3F4F6",
    border: "#E5E7EB",
    ink: "#101828",
    muted: "#4A5565",
    accent: "#6701E6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#110D1A",
    surface: "#1B1528",
    elevated: "#251E36",
    border: "#382F52",
    ink: "#F9FAFB",
    muted: "#A8A3B8",
    accent: "#B27BFF",
    accentFg: "#130726"
  },
  rules: [
    "Keep 90%+ of sections in alternating #FFFFFF pure white and #F9FAFB soft mist, reserving #6701E6 electric violet solely for CTAs and the closing conversion band.",
    "Pair expressive 800-weight Bricolage Grotesque section headlines (-0.025em tracking) with readable DM Sans body text (#4A5565).",
    "Frame testimonial widgets, form previews, and pricing columns cleanly inside 12px-radius cards with 1px #E5E7EB borders and restrained shadows.",
    "Lead marketing proofs with authentic verified avatars, star ratings, and promo/code tags rendered in monospace."
  ],
  rulesZh: [
    "90% 以上页面保持纯白（#FFFFFF）与浅雾灰（#F9FAFB）交替，电光紫（#6701E6）严格克制用于主按钮与底部转化带。",
    "章节标题使用高个性 Bricolage Grotesque 800 粗体配 -0.025em 紧凑字距，正文搭配易读的 DM Sans（#4A5565）。",
    "口碑卡片、收集表单演示与定价列统一采用 12px 圆角与 1px #E5E7EB 细线边框，克制阴影层级。",
    "营销证明优先呈现真实头像、评分徽章与等宽字体优惠/验证标签。"
  ],
  antiAiRulesEn: [
    "NEVER drown neutral gray testimonial walls in purple background gradients.",
    "NEVER drop verified avatar badges or source icons inside proof cards.",
    "NEVER inflate button radii into oversized bubbly shapes that clash with the 6px action language.",
    "NEVER place low-contrast lavender body text over #F9FAFB light sections."
  ],
  antiAiRulesZh: [
    "严禁在浅灰白口碑墙背后铺设满屏紫粉渐变。",
    "严禁删除真实评价人头像与来源核验徽章。",
    "严禁将 6px 利落圆角主按钮随意改成臃肿大圆角气泡。",
    "严禁在浅雾灰背景上使用对比度不足的浅紫正文。"
  ],
  scraped: senjaScrapedData
};
