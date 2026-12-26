import type { CatalogBrandSpec } from "@/core/design-md";
import { commercetoolsScrapedData } from "./scraped";

export const commercetoolsSpec: CatalogBrandSpec = {
  id: "commercetools",
  slug: "commercetools.com",
  siteUrl: "https://commercetools.com",
  name: "commercetools",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/commercetools/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 58 68" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 50.847V20.596c0-.838.899-1.359 1.62-.943l26.016 15.123c.669.389 1.08 1.108 1.08 1.883v30.248c0 .839-.899 1.36-1.62.943L1.08 52.73C.411 52.341 0 51.623 0 50.847Z" fill="#6359FF"/><path d="M3.377 15.18 28.986.292c.669-.389 1.491-.389 2.16 0l25.609 14.888c.9.524.9 1.831 0 2.355L31.146 32.423c-.669.39-1.491.39-2.16 0L3.377 17.535c-.9-.524-.9-1.831 0-2.355Z" fill="#FFC806"/><path d="M31.416 66.91V38.86c0-.839.899-1.36 1.62-.943l23.719 13.79c.899.524.899 1.831 0 2.355l-23.719 13.791c-.721.419-1.62-.105-1.62-.943Z" fill="#0BBFBF"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "enterprise", "composable", "indigo", "amber-cta"],
  shortTagsZh: ["桌面网站", "电商零售", "暖米靛蓝", "可组合架构"],
  shortTagsEn: ["Website", "Commerce", "Warm Indigo", "Composable AI"],
  goodForZh: ["企业级电商", "全渠道底座", "B2B平台", "零售数据站"],
  goodForEn: ["Enterprise Commerce", "Omnichannel Infra", "B2B Platforms", "Retail AI Suites"],
  notForZh: ["独立手作品", "极简博客网", "极客黑终端"],
  notForEn: ["Artisanal Craft Shops", "Minimal Personal Blogs", "CLI Dev Consoles"],
  summaryZh:
    "以温润奶白画布（#F7F2EA）与深靛蓝权威色（#191741）构造高对比企业叙事节奏，用 80px PP Right Grotesk 超大增长指标、#FFC806 高亮琥珀黄胶囊主钮与冰青虹彩光带定义现代可组合 AI 电商基础设施美学。",
  summaryEn:
    "Warm #F7F2EA alabaster cream contrasted against authoritative #191741 deep indigo bands, 80px tight-tracked PP Right Grotesk KPI numerals, iridescent glacier-cyan highlights, and high-visibility #FFC806 amber pill actions.",
  openFontAlt: "Space Grotesk + Plus Jakarta Sans + IBM Plex Mono",
  fonts: {
    display: "PP Right Grotesk",
    body: "TT Commons Pro",
    mono: "IBM Plex Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "warm-cream-indigo-enterprise-commerce",
  ctaLabel: "Get Started",
  light: {
    canvas: "#F7F2EA",
    surface: "#FFFFFF",
    elevated: "#EDE6DA",
    border: "#DFDAD3",
    ink: "#191741",
    muted: "#575975",
    accent: "#FFC806",
    accentFg: "#191741"
  },
  dark: {
    canvas: "#121030",
    surface: "#191741",
    elevated: "#242258",
    border: "#363470",
    ink: "#F7F2EA",
    muted: "#B4B7D6",
    accent: "#FFC806",
    accentFg: "#191741"
  },
  rules: [
    "Alternate #F7F2EA warm alabaster cream content sections with full-bleed glacier-cyan / #191741 deep enterprise indigo hero slides, closing CTA, and 4-column footer anchors.",
    "Lead enterprise proof sections with monumental 80px Space Grotesk / PP Right Grotesk KPI figures (+113%, +60%, -75%, +40%) tracked tightly at -0.03em in #191741.",
    "Reserve bright signal amber (#FFC806 paired strictly with #191741 deep indigo text, 9999px pill radius) for primary Get Started triggers so CTAs cut cleanly through both cream and navy backgrounds.",
    "Frame multi-channel AI agent demos inside soft #C5DEEA glacier-cyan and lavender glass containers over #FFFFFF elevated surfaces with clean 1px #DFDAD3 borders."
  ],
  rulesZh: [
    "正文区块铺设 #F7F2EA 暖奶白底板，首屏在冰海天青与 #191741 深靛蓝轮播幕间切换，底部转化幕与四列页脚沉稳落回满幅深靛蓝。",
    "在量化绩效板块用 80px 紧凑深靛蓝大数字（+113% / +60% / -75% / +40%，平替 Space Grotesk）直出商业回报，并配实景客户案例卡佐证。",
    "全圆角胶囊主按钮统一采用 #FFC806 亮琥珀黄底配 #191741 深靛蓝字，确保在浅米与深蓝双背景上均具备超高可读性与转化识别度。",
    "AI 导购与多端结账界面以 #C5DEEA 冰海天青淡渐变底盒与 #FFFFFF 纯白圆角卡片分层呈现，避免沉闷传统 B2B 表格感。"
  ],
  antiAiRulesEn: [
    "NEVER pair #FFC806 signal amber buttons with white text; always lock #191741 dark indigo ink on amber CTAs for 10:1+ readability.",
    "NEVER replace #F7F2EA warm alabaster cream with sterile #F8FAFC cool gray; the warm paper canvas humanizes enterprise API infrastructure.",
    "NEVER bury headline retail ROI metrics inside dense bullet paragraphs; showcase oversized 80px numerals directly beside real brand case cards.",
    "NEVER use generic dark-mode SaaS neon-purple glow blobs across the whole page; keep iridescent cyan-amber lighting localized to hero and closing banners."
  ],
  antiAiRulesZh: [
    "严禁在 #FFC806 亮琥珀黄按钮上搭配白色文字，必须严格锁定 #191741 深靛蓝前景色确保高对比度。",
    "严禁将标志性的 #F7F2EA 暖奶白底色替换成廉价冷白灰，正是暖米底与深靛蓝的冷暖撞色赋予品牌高端质感。",
    "严禁把核心商业回报数据藏在冗长段落中，必须以 80px 巨型数字矩阵配真实零售商案例卡直观呈现。",
    "严禁全页滥用赛博紫荧光弥散光斑，青黄虹彩光效仅克制点缀于首屏与底部深靛蓝转化幕。"
  ],
  scraped: commercetoolsScrapedData
};
