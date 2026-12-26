import type { CatalogBrandSpec } from "@/core/design-md";
import { beehiivScrapedData } from "./scraped";

export const beehiivSpec: CatalogBrandSpec = {
  id: "beehiiv",
  slug: "beehiiv.com",
  siteUrl: "https://www.beehiiv.com",
  name: "beehiiv",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/beehiiv/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 326 309" fill="currentColor"><path d="M283.19 145.14H42.6c-6.13 0-11.14-5.04-11.14-11.21v-17.09c0-19.33 15.59-35.02 34.81-35.02h192.97c19.21 0 34.81 15.69 34.81 35.02v17.09c.28 6.16-4.73 11.21-10.86 11.21ZM232.51 63.32H93.28c-6.13 0-11.42-5.04-11.42-11.49C81.87 23.26 104.98 0 133.38 0h59.03c28.4 0 51.51 23.26 51.51 51.84 0 6.44-5.01 11.49-11.42 11.49ZM294.33 163.63H31.47C14.21 163.63 0 177.92 0 195.29s14.2 31.66 31.47 31.66h93.28c3.34-17.93 18.93-31.66 37.87-31.66s34.81 13.73 38.15 31.66h93.28c17.26 0 31.47-14.29 31.47-31.66s-13.92-31.66-31.19-31.66ZM282.91 245.45h-81.59v63.32h61.26c17.26 0 31.47-14.29 31.47-31.66v-20.17c.28-6.16-4.73-11.49-11.14-11.49ZM42.6 245.45c-6.13 0-11.42 5.04-11.42 11.49v20.17c0 17.37 14.2 31.66 31.47 31.66h61.26v-63.32H42.6Z"/></svg>',
  platformLabel: "Web · Newsletter Growth Platform",
  category: "Content & Community",
  tags: ["dark", "newsletter", "creator", "cobalt", "pastel-pink"],
  shortTagsZh: ["桌面网站", "内容社区", "午夜深蓝", "潮酷撞色"],
  shortTagsEn: ["Website", "Content & Community", "Midnight Indigo", "Pink-Cobalt Pop"],
  goodForZh: ["通讯增长台", "创作者变现", "媒体产品页", "更新日志页"],
  goodForEn: ["Creator Platforms", "Newsletter SaaS", "Media Pricing", "Product Changelogs"],
  notForZh: ["纯白极简风", "传统政务站", "学术论文库"],
  notForEn: ["All-White Minimalism", "Legacy Gov Portals", "Academic Archives"],
  summaryZh:
    "深邃午夜靛黑画布（#060419 占 61.2%）配 60px 全大写 Clash Grotesk 宣言体、电光钴蓝 6px 行动按钮（#2F39BA），在定价卡处骤然亮出纯白高反差四列矩阵，并以潮酷柔粉（#F092DD / #FFC8EB）点亮增长指标与月度日志。",
  summaryEn:
    "Deep midnight-indigo canvas (#060419 at 61.2%) driving 60px uppercase Clash Grotesk headlines and #2F39BA cobalt CTAs, punctuated by high-contrast white pricing cards and signature pastel-pink (#F092DD / #FFC8EB) metrics and changelog accordions.",
  openFontAlt: "Space Grotesk + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "ClashGroteskFont",
    body: "SatoshiFont",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "10px", "12px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F5FB",
    elevated: "#ECEAF6",
    border: "#DDDCE8",
    ink: "#0D0B28",
    muted: "#585670",
    accent: "#2F39BA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#060419",
    surface: "#0D0B28",
    elevated: "#1C1940",
    border: "#26234D",
    ink: "#F7F5FF",
    muted: "#9393A9",
    accent: "#2F39BA",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor the dark stage in deep midnight indigo (#060419 / #0D0B28, 86% combined share) rather than flat pure black.",
    "Set hero and major section titles in bold uppercase Clash Grotesk (Space Grotesk fallback) at 60px/48px with tight 1.00 line-height.",
    "Use crisp 6px-radius #2F39BA cobalt buttons for primary CTAs and reserve pastel pink (#F092DD / #FFC8EB) for scale metrics and changelog accordions.",
    "Create sharp contrast jumps by placing crisp white UI previews and 4-column white pricing cards directly over the #060419 canvas."
  ],
  rulesZh: [
    "暗色基底采用深午夜靛黑（#060419 与 #0D0B28 合计超 86%），避免单调死黑以保留品牌紫蓝深度。",
    "首屏与大章节采用全大写粗体 Clash Grotesk（开源平替 Space Grotesk），字号 60px/48px、行高紧收至 1.00。",
    "主行动按钮统一采用 6px 圆角电光钴蓝（#2F39BA），标志性柔粉（#F092DD / #FFC8EB）专用于核心数字战绩与更新日志折叠条。",
    "通过在午夜黑底上直接嵌入纯白产品截图与四列纯白定价卡，制造强烈的视觉锚点与明度节奏。"
  ],
  antiAiRulesEn: [
    "NEVER swap beehiiv's deep #060419 midnight canvas for generic #000000 with glowing green-cyan matrix lines.",
    "NEVER paint every card pastel pink—keep #F092DD / #FFC8EB strictly for metrics and changelog bars so the contrast hits hard.",
    "NEVER round the crisp 6px cobalt CTA buttons into oversized 9999px bubbly pills.",
    "NEVER mute the white pricing cards into translucent dark glass; the stark white-on-midnight jump is signature beehiiv."
  ],
  antiAiRulesZh: [
    "严禁把 #060419 午夜靛黑底板替换成千篇一律的纯黑配赛博青绿发光网格。",
    "严禁满屏滥用粉色，#F092DD / #FFC8EB 必须精准限制在指标数字与月度折叠条处以维持潮酷张力。",
    "严禁把干脆利落的 6px 钴蓝主按钮改成臃肿的全圆角大气泡。",
    "严禁将四列高对比纯白定价卡改成模糊暗色半透明玻璃卡，削弱定价区视觉焦点。"
  ],
  scraped: beehiivScrapedData
};
