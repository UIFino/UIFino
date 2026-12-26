import type { CatalogBrandSpec } from "@/core/design-md";
import { springHealthScrapedData } from "./scraped";

export const springHealthSpec: CatalogBrandSpec = {
  id: "spring-health",
  slug: "springhealth.com",
  siteUrl: "https://www.springhealth.com",
  name: "Spring Health",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/spring-health/cover.webp",
  logoUrl: "/catalog/spring-health/logo.png",
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["light", "health", "mental-care", "forest-green", "mint", "warm-cream"],
  shortTagsZh: ["桌面网站", "医疗健康", "深森绿调", "薄荷亮绿"],
  shortTagsEn: ["Website", "Mental Health", "Forest Green", "Mint Accent"],
  goodForZh: ["心理健康网", "医疗预约站", "福利平台页", "保险方案页"],
  goodForEn: ["Mental Care", "Booking Flows", "Employer Health", "Plan Pricing"],
  notForZh: ["暗黑控制台", "加密交易所", "复古像素风"],
  notForEn: ["Dark Consoles", "Crypto Desks", "Pixel Retro UI"],
  summaryZh:
    "以纯白（#FFFFFF）与暖米白（#F8F6F2）铺陈通透舒适的心理医疗阅读底色，结合 23.1% 高占比深森绿（#01382E）数据通栏与亮薄荷绿（#8DFF9D）点睛按钮，以亲和现代的 60.7px 几何无衬线重塑安心医疗信任感。",
  summaryEn:
    "Balances airy #FFFFFF and warm #F8F6F2 cream canvases with bold #01382E deep forest proof bands, #007055 emerald CTAs, and luminous #8DFF9D mint accents for trustworthy mental healthcare.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Muoto 205 Tf",
    body: "Muoto 205 Tf",
    mono: "Inter",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "24px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "forest-green-warm-cream-mental-health",
  ctaLabel: "Find your match",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F6F2",
    elevated: "#FFFFFF",
    border: "#D8E1D8",
    ink: "#01382E",
    muted: "#504F4F",
    accent: "#007055",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#01261F",
    surface: "#01382E",
    elevated: "#064D3E",
    border: "#166151",
    ink: "#F8F6F2",
    muted: "#B9CCC6",
    accent: "#8DFF9D",
    accentFg: "#01261F"
  },
  rules: [
    "Pair crisp #FFFFFF and warm #F8F6F2 cream bands with authoritative #01382E deep forest proof sections instead of sterile hospital blue.",
    "Reserve luminous #8DFF9D mint strictly for high-contrast highlights on dark forest surfaces and primary header pills paired with #01382E ink.",
    "Keep hero headlines large (60.7px) and lightly weighted (400) with tight -0.04em tracking to project calm warmth rather than aggressive SaaS urgency.",
    "Frame insurance and payment options inside 1px #D8E1D8 sage-hairline cards with generous interior padding and zero heavy drop shadows."
  ],
  rulesZh: [
    "以纯白（#FFFFFF）与暖米白（#F8F6F2）铺陈主内容区，搭配深森绿（#01382E）成效通栏，摒弃冰冷医院浅蓝模板。",
    "亮薄荷绿（#8DFF9D）严格限定用于深森绿底色上的关键数据高光或导航主钮，并配深绿墨字（#01382E）确保高对比度。",
    "首屏主标采用 60.7px 常规字重（400）与紧致 -0.04em 字距，传递克制安心而非强压迫感的医疗沟通语气。",
    "费用与医保拆解卡统一使用 1px 灰绿细线（#D8E1D8）与 12px 圆角，内部留白充足且杜绝厚重灰影。"
  ],
  antiAiRulesEn: [
    "NEVER replace Spring Health's calm #01382E forest green and #F8F6F2 cream pairing with generic electric-blue hospital templates.",
    "NEVER place white text over luminous #8DFF9D mint buttons where contrast drops sharply below WCAG AA.",
    "NEVER drown pricing or clinician cards in dark drop shadows or glossy glassmorphic overlays.",
    "NEVER swap authentic diverse family and clinician portraits with cartoon wellness illustrations or neon gradients."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的电光蓝医院模板替代深森绿 #01382E 与暖米白 #F8F6F2 组合。",
    "严禁在亮薄荷绿 #8DFF9D 按钮上使用对比度不足的浅色白字。",
    "严禁给方案对比卡和医师卡堆叠沉重黑影或毛玻璃边框。",
    "严禁用卡通插画或荧光渐变替代温暖真实的家庭与医师肖像摄影。"
  ],
  scraped: springHealthScrapedData
};
