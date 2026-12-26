import type { CatalogBrandSpec } from "@/core/design-md";
import { upstashScrapedData } from "./scraped";

export const upstashSpec: CatalogBrandSpec = {
  id: "upstash",
  slug: "upstash.com",
  siteUrl: "https://upstash.com",
  name: "Upstash",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/upstash/cover.webp",
  logoSvg:
    '<svg viewBox="-10 -20 375 515" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.421875 412.975C78.5269 491.079 205.16 491.079 283.265 412.975C361.369 334.87 361.369 208.237 283.265 130.132L247.909 165.487C306.488 224.066 306.488 319.041 247.909 377.619C189.331 436.198 94.3559 436.198 35.7769 377.619L0.421875 412.975Z" fill="#10B981"/><path d="M71.1328 342.264C110.185 381.316 173.501 381.316 212.554 342.264C251.606 303.212 251.606 239.895 212.554 200.843L177.199 236.198C196.725 255.724 196.725 287.382 177.199 306.909C157.672 326.435 126.014 326.435 106.488 306.909L71.1328 342.264Z" fill="#10B981"/><path d="M353.974 59.421C275.869 -18.6835 149.236 -18.6835 71.1315 59.421C-6.97352 137.526 -6.97352 264.159 71.1315 342.264L106.486 306.909C47.9085 248.33 47.9085 153.355 106.486 94.777C165.065 36.198 260.04 36.198 318.618 94.777L353.974 59.421Z" fill="#34D399"/><path d="M283.264 130.132C244.212 91.08 180.894 91.08 141.842 130.132C102.789 169.185 102.789 232.501 141.842 271.553L177.197 236.198C157.671 216.672 157.671 185.014 177.197 165.487C196.723 145.961 228.381 145.961 247.908 165.487L283.264 130.132Z" fill="#34D399"/></svg>',
  platformLabel: "Web · Serverless Data",
  category: "Infra",
  tags: ["infra", "light", "emerald", "serverless", "redis"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "翡翠绿系"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Emerald Grid"],
  goodForZh: ["无服务数据库", "边缘缓存云", "消息队列", "开发者文档"],
  goodForEn: ["Serverless Databases", "Edge Caching Clouds", "Message Queues", "Developer Docs Hubs"],
  notForZh: ["奢侈品画册", "暗黑游戏站", "重摄影博客"],
  notForEn: ["Luxury Lookbooks", "Dark Gaming Portals", "Photo-Heavy Blogs"],
  summaryZh:
    "通透浅灰画布（#F5F5F5）配纯白模块卡与深墨绿字色（#022C22），以 128px Inter Tight 翡翠绿巨字首屏、七产品标签切换条与嵌入式纯黑（#09090B）SDK 代码台构筑清爽克制的无服务数据基建视觉语言。",
  summaryEn:
    "Airy #F5F5F5 canvas with crisp #FFFFFF modules, deep forest #022C22 ink, 128px tight-tracked emerald hero typography, a 7-product tab strip, and embedded #09090B dark SDK code consoles.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter Tight",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "serverless-data",
  ctaLabel: "Start for Free",
  light: {
    canvas: "#F5F5F5",
    surface: "#FFFFFF",
    elevated: "#ECFDF5",
    border: "#D1E7DD",
    ink: "#022C22",
    muted: "#71717B",
    accent: "#047857",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#09090B",
    surface: "#141417",
    elevated: "#27272A",
    border: "#2E3234",
    ink: "#F4F4F5",
    muted: "#A1A1AA",
    accent: "#34D399",
    accentFg: "#022C22"
  },
  rules: [
    "Keep >= 90% of viewport area in airy light neutrals (#F5F5F5 canvas + #FFFFFF cards) anchored by deep forest-emerald ink (#022C22) instead of flat pure black.",
    "Use #047857 deep emerald for primary 12px-radius actions and #00BC7D / #10B981 selectively on display headlines, active product tabs, and 8%-opacity hairline borders.",
    "Contrast the light marketing canvas with embedded #09090B obsidian code consoles and edge telemetry panels set in 14px JetBrains Mono.",
    "Set hero display headlines in Inter Tight (Inter alt) at 700 weight with tight -0.025em tracking and 1.00 line-height, paired with generous 16px card radii."
  ],
  rulesZh: [
    "保持 90% 以上页面为浅灰画布（#F5F5F5）与纯白卡片（#FFFFFF），主文本采用深墨绿（#022C22）替代生硬纯黑以呼应品牌翡翠基因。",
    "深翡翠（#047857）用于 12px 圆角主行动按钮与链接，鲜明翡翠绿（#00BC7D / #10B981）克制用于巨型标题、激活标签与 8% 透明度细边线。",
    "在浅色页面中局部嵌入纯黑（#09090B）多语言 SDK 代码终端与边缘运行窗，配合 14px JetBrains Mono 等宽数字制造鲜明层次。",
    "首屏巨字标题采用 Inter Tight（开源平替 Inter）700 字重、-0.025em 紧字距与 1.00 行高，卡片统一 16px 舒展圆角。"
  ],
  antiAiRulesEn: [
    "NEVER drown the light #F5F5F5 canvas in saturated green gradients or glowing neon cards; keep emerald accents sharp and localized.",
    "NEVER replace the deep forest #022C22 ink with muddy low-contrast pale green text on light backgrounds.",
    "NEVER swap the embedded #09090B real SDK code console for abstract 3D database cylinders or generic cloud illustrations.",
    "NEVER mix heavy dark drop-shadows onto the crisp flat 1px emerald-tinted white bento cards."
  ],
  antiAiRulesZh: [
    "严禁在 #F5F5F5 浅灰画布上铺满高饱和荧光绿渐变或霓虹光晕卡片，翡翠色必须克制集中在主标题、按钮与微边框。",
    "严禁把深墨绿主文（#022C22）换成低对比浅草绿字色，确保浅色底上的工程文档与正文满足高可读性。",
    "严禁用抽象 3D 圆柱数据库插画替代嵌入式的 #09090B 真实多语言 SDK 代码终端。",
    "严禁给简洁的 1px 淡绿描边白卡叠加厚重弥散黑阴影，维持扁平通透的现代数据平台质感。"
  ],
  scraped: upstashScrapedData
};
