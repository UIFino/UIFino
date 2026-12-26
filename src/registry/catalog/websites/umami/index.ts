import type { CatalogBrandSpec } from "@/core/design-md";
import { umamiScrapedData } from "./scraped";

export const umamiSpec: CatalogBrandSpec = {
  id: "umami",
  slug: "umami.is",
  siteUrl: "https://umami.is",
  name: "Umami",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/umami/cover.webp",
  logoSvg:
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 428 389.11\"><g data-name=\"Layer 2\"><g data-name=\"Layer 4\"><circle cx=\"214.15\" cy=\"181\" r=\"171\" fill=\"#fff\" stroke=\"#000\" stroke-miterlimit=\"10\" stroke-width=\"20\"></circle><path d=\"M413 134.11H15.29a15 15 0 0 0-15 15v15.3C.12 168 0 171.52 0 175.11c0 118.19 95.81 214 214 214 116.4 0 211.1-92.94 213.93-208.67 0-.44.07-.88.07-1.33v-30a15 15 0 0 0-15-15\"></path></g></g></svg>",
  platformLabel: "Web · Open-Source Analytics",
  category: "Enterprise",
  tags: ["enterprise", "analytics", "open-source", "monochrome", "minimal"],
  shortTagsZh: ["企业服务", "开源统计", "黑白极简", "紧凑字体"],
  shortTagsEn: ["Enterprise", "Analytics", "Open Source", "Monochrome"],
  goodForZh: ["开源工具官网", "隐私统计平台", "极简文档架构", "对比定价矩阵"],
  goodForEn: ["OSS Analytics", "Privacy SaaS", "Minimal Docs", "Pricing Tables"],
  notForZh: ["浓艳插画绘本", "奢侈品摄影集", "娱乐直播社区"],
  notForEn: ["Lush Picturebook", "Luxury Photo", "Live Streaming"],
  summaryZh:
    "以中性浅灰（#F5F5F5）与微白（#FAFAFA）铺底，配合 70px 超紧凑负字距（-0.06em）Inter 大标题与纯黑全圆角胶囊按钮，在零花哨渐变下呈现极度冷静清晰的开源数据分析美学。",
  summaryEn:
    "Renders open-source web analytics with whisper-quiet #F5F5F5/#FAFAFA surfaces, ultra-tight 70px Inter typography (-0.06em), hairline borders, and pure black pill CTAs free of decorative SaaS noise.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.06em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "minimal-monochrome-oss-analytics",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FAFAFA",
    surface: "#F5F5F5",
    elevated: "#FFFFFF",
    border: "#E5E5E5",
    ink: "#0A0A0A",
    muted: "#525252",
    accent: "#0A0A0A",
    accentFg: "#FAFAFA"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#171717",
    elevated: "#262626",
    border: "#3D3D3D",
    ink: "#FAFAFA",
    muted: "#B5B5B5",
    accent: "#FAFAFA",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Maintain strict monochrome restraint across #FAFAFA, #F5F5F5, and #FFFFFF surfaces so data charts stay immediately legible.",
    "Set display Inter titles tightly at -0.06em tracking and 1.02 line-height for razor-sharp modern poise.",
    "Keep chrome whisper-thin using 58px frosted navbars, 1px #E5E5E5 borders, and pure #0A0A0A pill buttons.",
    "Reserve full-bleed #0A0A0A contrast blocks solely for high-conviction statements like privacy-by-default."
  ],
  rulesZh: [
    "通篇克制维持 #FAFAFA、#F5F5F5 与纯白三阶灰白秩序，确保数据折线图一目了然。",
    "展示级 Inter 大标题采用 -0.06em 超紧负字距与 1.02 行高，塑造凌厉精致的现代感。",
    "顶栏压缩至 58px 磨砂透明高度，搭配 1px #E5E5E5 细线框与纯黑全圆角按钮。",
    "全幅碳黑（#0A0A0A）色带仅留给默认隐私合规等核心宣言，制造利落呼吸节奏。"
  ],
  antiAiRulesEn: [
    "NEVER flood Umami's calm monochrome dashboards with neon purple or cyan gradients.",
    "NEVER soften tight -0.06em hero tracking into loose generic headline spacing.",
    "NEVER add heavy drop shadows to clean 1px #E5E5E5 pricing matrix cells.",
    "NEVER decorate /docs prose sidebars with noisy colored icon boxes."
  ],
  antiAiRulesZh: [
    "严禁在素净克制的灰白统计界面中叠加荧光紫青霓虹渐变。",
    "严禁随意放宽首屏紧排负字距导致失去精致建筑感。",
    "严禁给定价对比细线单元格添加厚重阴影。",
    "严禁在文档侧边目录里堆砌花哨彩色小图标背景。"
  ],
  scraped: umamiScrapedData
};
