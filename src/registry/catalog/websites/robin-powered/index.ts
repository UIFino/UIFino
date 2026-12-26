import type { CatalogBrandSpec } from "@/core/design-md";
import { robinPoweredScrapedData } from "./scraped";

export const robinPoweredSpec: CatalogBrandSpec = {
  id: "robin-powered",
  slug: "robinpowered.com",
  siteUrl: "https://robinpowered.com",
  name: "Robin",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/robin-powered/cover.webp",
  logoUrl: "/catalog/robin-powered/logo.png",
  platformLabel: "Web · Hybrid Workplace Ops",
  category: "Enterprise",
  tags: ["enterprise", "workplace", "burgundy", "signal-blue", "hybrid"],
  shortTagsZh: ["企业服务", "混合办公", "深酒红底", "天青蓝标"],
  shortTagsEn: ["Enterprise", "Workplace", "Deep Berry", "Signal Blue"],
  goodForZh: ["空间管理官网", "混合办公平台", "指南资源目录", "证言驱动长页"],
  goodForEn: ["Workplace Ops", "Hybrid SaaS", "Guide Hubs", "B2B Landings"],
  notForZh: ["硬核金融终端", "极简黑白诗歌", "潮流街头服饰"],
  notForEn: ["Quant Terminals", "Minimal Poetry", "Streetwear"],
  summaryZh:
    "以深酒红（#550331）首尾呼应配流体弧形丝带确立醒目混合办公辨识度，主干切换纯净白（#FFFFFF）与暖米白（#FBFAF9）承接工位预约、楼层地图、指南库与高对比证言卡。",
  summaryEn:
    "Bookends crisp #FFFFFF and warm-paper (#FBFAF9) desk-booking and guide hubs with fluid ribboned deep-berry (#550331) hero and footer bands, energized by poised #2774C1 signal-blue accents.",
  openFontAlt: "Plus Jakarta Sans + DM Sans + Inter",
  fonts: {
    display: "Brownllweb",
    body: "Brownllweb",
    mono: "JetBrains Mono",
    tracking: "-0.027em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "16px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "deep-berry-workplace-scheduler",
  ctaLabel: "See Robin in action",
  light: {
    canvas: "#FFFFFF",
    surface: "#FBFAF9",
    elevated: "#E9F1F9",
    border: "#E8E7E8",
    ink: "#1F151B",
    muted: "#6B5F66",
    accent: "#2774C1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#2B0119",
    surface: "#550331",
    elevated: "#6E0F45",
    border: "#8A3365",
    ink: "#FFFFFF",
    muted: "#DBBACD",
    accent: "#72B4F5",
    accentFg: "#1F0212"
  },
  rules: [
    "Anchor top and bottom folds with deep berry-plum (#550331) and subtle curved vector ribbons for distinct warmth.",
    "Balance rich burgundy bands against 50%+ pure #FFFFFF and #FBFAF9 warm-paper lanes for effortless scanning.",
    "Use grounded signal blue (#2774C1) on light and crisp sky blue (#72B4F5 with #1F0212 ink) on dark for action links.",
    "Separate FAQ accordions and guide cards with crisp 1px #E8E7E8 borders rather than heavy shadows."
  ],
  rulesZh: [
    "首尾统一采用深酒红（#550331）全幅背景配合柔美弧形飘带，建立温润独特品牌记忆。",
    "正文保留 50% 以上纯净白与暖米白（#FBFAF9），承接楼层地图与指南目录高可读排版。",
    "行动链接亮底采用沉稳天青蓝（#2774C1），暗底切换亮天蓝（#72B4F5 配深字）保障高对比。",
    "FAQ 手风琴与指南卡片均以 1px #E8E7E8 极细灰框分隔，保持零冗余轻盈感。"
  ],
  antiAiRulesEn: [
    "NEVER swap deep berry (#550331) for loud generic magenta-purple neon gradients.",
    "NEVER set white text on pale #72B4F5 dark-mode buttons or #DBBACD rose tints.",
    "NEVER layer busy heavy shadows behind hairline #E8E7E8 guide cards.",
    "NEVER hide Robin's clean office-floorplan demos beneath abstract glowing spheres."
  ],
  antiAiRulesZh: [
    "严禁用浮夸刺眼的紫红霓虹渐变替代沉稳高级的深酒红（#550331）。",
    "严禁在暗色浅蓝（#72B4F5）按钮或浅玫瑰（#DBBACD）标签上放置白字。",
    "严禁给细框指南卡片添加沉重黑投影。",
    "严禁用空洞发光球体装饰取代真实的工位与会议室预约界面。"
  ],
  scraped: robinPoweredScrapedData
};
