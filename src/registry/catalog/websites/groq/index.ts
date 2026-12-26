import type { CatalogBrandSpec } from "@/core/design-md";
import { groqScrapedData } from "./scraped";

export const groqSpec: CatalogBrandSpec = {
  id: "groq",
  slug: "groq.com",
  siteUrl: "https://groq.com",
  name: "Groq",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/groq/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 1981.58 562.32" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M1378.01.31h-.04c-109.6 0-198.78 89.18-198.78 198.78s89.18 198.78 198.78 198.78 198.78-89.18 198.78-198.81C1576.56 89.66 1487.4.5 1378.01.31m93.33 198.78c0 51.49-41.88 93.36-93.36 93.36s-93.36-41.88-93.36-93.36 41.88-93.36 93.36-93.36 93.36 41.87 93.36 93.36M908.86 180.75c.43-11.74 1.43-23.13 3.67-34.68l.05-.23c2.83-13.62 7.15-26.73 12.81-38.99 11.8-25.1 29.21-47.21 50.41-64.03 20.78-16.39 45.11-28.6 70.38-35.33 12.4-3.45 25.23-5.67 38.18-6.6 28.63-2.05 56.94 1.15 83.9 11.24 9.98 3.74 19.95 8.47 29.26 13.87l15.78 9.17-50.61 88.04-15.8-8.8c-10.95-6.1-22.78-9.84-35.16-11.11-12.97-1.17-26.36 0-38.93 3.43-11.9 3.18-23.24 8.94-32.86 16.64-9 7.25-16.26 16.51-20.96 26.71-5.08 11.01-6.98 23.13-6.98 35.17v199.17H908.85V180.75ZM873.03 187.44c-1.25-50.37-21.77-97.51-57.79-132.72C779.25 19.54 731.74.1 681.47 0h-1.63C574.85 0 488.97 85.15 488.05 190.59c-.45 51.35 19.07 99.82 54.95 136.49 35.9 36.68 83.86 57.12 135.2 57.57h58.51V282.78h-55.55c-24.09.33-46.84-8.87-64.06-25.73-17.24-16.87-26.88-39.48-27.14-63.68-.55-49.87 39.38-90.9 89.04-91.5h2.39c49.58 0 90.14 40.58 90.42 90.37v177.83c0 49.22-40.06 89.74-89.31 90.37-23.59-.18-45.76-9.55-62.43-26.43l-12.93-13.07-.05.05-51.98 91.8c34.69 31.66 79.12 49.17 126.28 49.52h2.59c50.55-.72 97.97-20.94 133.54-56.97 35.54-36.02 55.27-83.78 55.53-134.6V187.46H873v-.02ZM1790.21.29c-51.34 0-99.58 20.01-135.85 56.38-36.21 36.3-56.11 84.53-56.01 135.76 0 105.86 86.07 191.97 191.87 191.97h54.41V282.67h-54.41c-49.74 0-90.19-40.48-90.19-90.24s40.45-90.24 90.19-90.24c22.6 0 44.23 8.44 60.92 23.76 16.11 14.8 28.77 34.62 28.77 56.46v367.66h101.67V192.43c0-105.94-85.85-192.14-191.37-192.14M165.98 342.21H0L272.4 1.5l-68.75 220.11H369.6L97.23 562.32z"/></svg>',
  platformLabel: "Web · AI Inference Cloud",
  category: "AI & LLM",
  tags: ["ai", "light", "vermilion", "swiss-grid", "editorial"],
  shortTagsZh: ["桌面网站", "人工智能", "烈焰橙红", "大字宣言"],
  shortTagsEn: ["Website", "AI & LLM", "Vermilion", "Bold Manifesto"],
  goodForZh: ["算力基建站", "极简宣言页", "品牌发布页", "硬核芯片站"],
  goodForEn: ["AI Compute Sites", "Manifesto Landings", "Hardware Launch", "Minimal Infra"],
  notForZh: ["多栏后台", "内容门户", "促销电商"],
  notForEn: ["Dense Dashboards", "News Portals", "Flash-Sale Stores"],
  summaryZh:
    "以烈焰橙（#E93B01）满屏几何首屏强势开场，随即切入 87.2% 暖沙米白纸面（#F3F3EE）与深炭墨（#302B28），配合 120px 超紧负字距 esBuild 大标题、4 列圆点特征带与满宽工业巨字页脚，呈现凌厉极简的瑞士工业算力美学。",
  summaryEn:
    "Opens with a full-bleed #E93B01 vermilion hero before dropping cleanly into an 87.2% #F3F3EE warm sand canvas and #302B28 espresso ink, pairing 120px tightly tracked esBuild display type with 4-column dot pillars and a monumental uppercase footer.",
  openFontAlt: "Space Grotesk + IBM Plex Mono",
  fonts: {
    display: "esBuild",
    body: "esBuild",
    mono: "IBM Plex Mono",
    tracking: "-0.045em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "9999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 64, 96],
  archetype: "infra-swiss-manifesto",
  ctaLabel: "Start building",
  light: {
    canvas: "#F3F3EE",
    surface: "#EAEAE2",
    elevated: "#FFFFFF",
    border: "#CECEBF",
    ink: "#302B28",
    muted: "#69695D",
    accent: "#D63600",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#171513",
    surface: "#211E1C",
    elevated: "#2D2926",
    border: "#3D3834",
    ink: "#F3F3EE",
    muted: "#A8A69A",
    accent: "#F4511E",
    accentFg: "#171513"
  },
  rules: [
    "Create an unmistakable two-act contrast: a single full-bleed vermilion hero (#E93B01 / #D63600) followed strictly by calm #F3F3EE warm sand surfaces.",
    "Compress H1 hero typography to 0.80 line-height and -0.045em letter-spacing in medium 500 weight for sharp Swiss-industrial authority.",
    "Use crisp 4px-radius outlined uppercase monospace buttons (IBM Plex Mono, +0.08em tracking) rather than soft glossy pill buttons.",
    "Replace decorative icons and boxed feature cards with 1px #CECEBF top hairlines, orange dot-matrix counters, and pure typographic hierarchy."
  ],
  rulesZh: [
    "构建强烈的双幕反差：首屏采用整块高饱和烈焰橙（#E93B01 / #D63600），下文全面回归 #F3F3EE 暖沙纸面留白。",
    "主标题压缩至 0.80 超紧行高与 -0.045em 负字距，搭配 500 中粗字重凸显瑞士工业硬朗气场。",
    "行动按钮统一采用 4px 硬朗圆角、全大写等宽字体（+0.08em 字距）与 1px 描边线框，克制而凌厉。",
    "用 1px #CECEBF 顶线与 1–4 枚橙色小圆点替代厚重阴影卡片与花哨图标，以纯字体节奏传达推理速度。"
  ],
  antiAiRulesEn: [
    "NEVER soften Groq's sharp vermilion + warm sand palette with blue-purple AI gradients or glassmorphism blurs.",
    "NEVER wrap the 4-pillar strip or manifesto lines in shadowed white cards or bubbly 20px border radii.",
    "NEVER add floating 3D chip renders or stock server photos over the clean editorial manifesto flow.",
    "NEVER dilute the monumental edge-to-edge uppercase footer statement with multi-column newsletter boxes."
  ],
  antiAiRulesZh: [
    "严禁在烈焰橙与暖沙纸色盘中掺入科技蓝紫渐变或半透明毛玻璃浮层。",
    "严禁把四列优势或宣言段落装进带阴影的大圆角白卡片中，破坏平面印刷级秩序。",
    "严禁在极简宣言长廊中堆砌 3D 芯片渲染图或机房素材照，削弱文字张力。",
    "严禁在巨型全大写标语页脚中塞入臃肿的邮件订阅框或多列营销卡片。"
  ],
  scraped: groqScrapedData
};
