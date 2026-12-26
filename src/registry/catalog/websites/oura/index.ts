import type { CatalogBrandSpec } from "@/core/design-md";
import { ouraScrapedData } from "./scraped";

export const ouraSpec: CatalogBrandSpec = {
  id: "oura",
  slug: "ouraring.com",
  siteUrl: "https://ouraring.com",
  name: "Oura",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/oura/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path d="M16 10h16" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><circle cx="24" cy="27" r="12" stroke="currentColor" stroke-width="3.2"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["light", "health", "wearable", "nordic-sandstone", "editorial-serif", "biometrics"],
  shortTagsZh: ["桌面网站", "医疗健康", "北欧砂岩风", "温润衬线体"],
  shortTagsEn: ["Website", "Health", "Nordic Sandstone", "Editorial Biometrics"],
  goodForZh: ["智能指环站", "睡眠监测端", "慢病调理台", "身心健康店"],
  goodForEn: ["Smart Wearables", "Sleep & Readiness", "Longevity Clinics", "Holistic Wellness"],
  notForZh: ["街机电竞站", "高频量化台", "秒杀拼团网"],
  notForEn: ["Esports Arenas", "HFT Trading Desks", "Flash-Sale Malls"],
  summaryZh:
    "以温润的 #F7F1E8 北欧砂岩燕麦底色取代冰冷医院白，搭配修长轻盈的 Editorial New 衬线大标、#4A4741 暖褐岩石胶囊按钮与半透明睡眠心率准备度微缩卡片，将临床级穿戴生理数据化作日常珠宝叙事。",
  summaryEn:
    "Serene Nordic sandstone (#F7F1E8) wearable showcase pairing airy `Editorial New` light serifs, #4A4741 warm taupe pills, titanium ring macro photography, and translucent biometric score overlays.",
  openFontAlt: "Instrument Serif + Plus Jakarta Sans + IBM Plex Mono",
  fonts: {
    display: "Editorial New",
    body: "Akkurat LL",
    mono: "Akkurat Mono",
    tracking: "-0.04em",
    serif: true
  },
  radiusScale: ["12px", "20px", "28px", "999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 40, 72, 120],
  archetype: "nordic-sandstone-biometric-editorial",
  ctaLabel: "Explore Oura",
  light: {
    canvas: "#F7F1E8",
    surface: "#FFFFFF",
    elevated: "#EFE6DB",
    border: "#DED4C6",
    ink: "#2E2B27",
    muted: "#5E5A53",
    accent: "#4A4741",
    accentFg: "#F7F1E8"
  },
  dark: {
    canvas: "#1C1B1A",
    surface: "#262422",
    elevated: "#32302D",
    border: "#45423E",
    ink: "#F7F1E8",
    muted: "#B5AFA6",
    accent: "#F7F1E8",
    accentFg: "#1C1B1A"
  },
  rules: [
    "Ground the primary experience in #F7F1E8 warm Nordic linen and #EFE6DB oat stone rather than sterile #FFFFFF hospital white, reserving #1C1B1A espresso dark bands for nocturnal sleep chapters.",
    "Set hero statements in tall, light-weight editorial serif (`Editorial New` / `Instrument Serif`, 64px–80px, weight 300–400, `-0.03em` to `-0.05em` tracking) in #4A4741 warm earth taupe.",
    "Overlay compact translucent biometric telemetry pills (Sleep `88`, Readiness `85`, Resting HR `52 bpm`) directly onto natural daylight human lifestyle photography.",
    "Shape primary navigation and chapter CTAs as 48px-tall `999px` full-round pills in #4A4741 warm taupe (or #2A72DE clinical cobalt for commerce triggers) with zero drop shadows."
  ],
  rulesZh: [
    "主画布采用 #F7F1E8 温暖北欧亚麻砂岩与 #EFE6DB 燕麦石色替代刺眼医疗冷白，仅在夜间睡眠章节切换为 #1C1B1A 深焙咖啡黑。",
    "大标题采用纤秀修长的古典衬线体（开源平替 Instrument Serif，64px～80px，300～400 字重，-0.04em 紧凑字距），墨色取温润 #4A4741 大地褐灰。",
    "将睡眠分、准备度、静息心率等生理指标做成轻盈半透明微缩圆角卡，自然叠印在晨光人物生活摄影之上。",
    "所有章节主按钮统一采用 48px 高满圆胶囊造型（#4A4741 岩石褐底配米白字，购买入口辅以 #2A72DE 宝石蓝），零投影干扰。"
  ],
  antiAiRulesEn: [
    "NEVER use aggressive neon fitness greens, cyberpunk heart-rate grids, or sterile cyan hospital templates; Oura feels like Scandinavian interior architecture and fine titanium jewelry.",
    "NEVER set display headlines in heavy bold sans-serif; gentle serif authority is essential to disarm health anxiety.",
    "NEVER dump raw 12-axis spreadsheet charts onto landing sections; distill biometrics into calm, single-glance readiness scores and smooth organic curves.",
    "NEVER use pure #000000 black ink on the #F7F1E8 sandstone canvas; soften typography through #2E2B27 and #4A4741 earth tones."
  ],
  antiAiRulesZh: [
    "严禁使用刺眼荧光运动绿、赛博心电网格或冰冷医院蓝白模板，整体必须传递北欧现代家居与钛金属珠宝的静谧呼吸感。",
    "严禁用粗黑无衬线体排印主标题，必须以舒展温和的高挑衬线体消解健康监测焦虑。",
    "严禁在着陆页堆砌密密麻麻的多轴工程报表，生理指标必须提炼为一目了然的准备度评分与柔和曲线。",
    "严禁在 #F7F1E8 砂岩暖米画布上使用生硬纯黑字，文字统一收敛至 #2E2B27 与 #4A4741 暖褐阶梯。"
  ],
  scraped: ouraScrapedData
};
