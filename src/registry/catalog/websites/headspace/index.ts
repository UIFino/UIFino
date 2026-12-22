import type { CatalogBrandSpec } from "@/core/design-md";
import { headspaceScrapedData } from "./scraped";

export const headspaceSpec: CatalogBrandSpec = {
  id: "headspace",
  slug: "headspace.com",
  siteUrl: "https://www.headspace.com",
  name: "Headspace",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/headspace/cover.jpg",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 43 42"><path fill="#FF7E1D" d="M40.3,19.8c0.5,6.6-2.6,10.3-4.4,12.9c-2.8,3-6.5,7.1-15.6,7.3c-7.8,0.3-11.6-3.1-14.8-6.1 C1.3,29.3,0.2,26.5,0,19.8c0-4.2,1.6-8.3,4.4-12C8.3,2.3,14.5,0.4,20.3,0c6-0.2,10.8,2.8,14.1,6.1C38.6,10.6,39.9,14.4,40.3,19.8z"/></svg>',
  platformLabel: "Web · Mental wellness",
  category: "Health",
  tags: ["meditation", "mental health", "wellness", "illustration", "subscriptions", "audio"],
  shortTagsZh: ["冥想练习", "明黄插画", "情绪导航", "订阅选择"],
  shortTagsEn: ["Meditation", "Sunny illustration", "Goal navigation", "Plan selection"],
  goodForZh: ["健康服务", "音频内容", "会员订阅"],
  goodForEn: ["Wellness services", "Audio libraries", "Memberships"],
  notForZh: ["金融报表", "事故监控", "法律档案"],
  notForEn: ["Financial reporting", "Incident monitoring", "Legal archives"],
  summaryZh:
    "白底首页先让人选冥想应用还是在线治疗，再按「减压」「睡眠」等日常需求进入内容库。亮黄、粉色和蓝色各占一整块，表情插画和真实手机界面穿插出现。浅色取自实测，深色为适配方案。",
  summaryEn:
    "A white home page distinguishes the meditation app from online therapy before routing people by everyday goals such as stress or sleep. Yellow, pink and blue panels alternate expressive illustrations with real app screens. The light palette was sampled; dark is an adaptation.",
  openFontAlt: "DM Sans + IBM Plex Mono",
  fonts: {
    display: "Headspace Apercu",
    body: "Headspace Apercu",
    mono: "Apercu Pro Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "16px", "24px", "32px"],
  defaultRadius: "32px",
  spacingScale: [8, 16, 20, 24, 32, 48, 64, 80],
  archetype: "illustrated-mental-wellness-library",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9F4F2",
    elevated: "#FFFFFF",
    border: "#E2DED9",
    ink: "#2D2C2B",
    muted: "#4B4C4D",
    accent: "#0061EF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#201F1E",
    surface: "#2D2C2B",
    elevated: "#393735",
    border: "#57534F",
    ink: "#F9F4F2",
    muted: "#C8C3BC",
    accent: "#FFCE00",
    accentFg: "#2D2C2B"
  },
  rulesZh: [
    "把公告与导航分成两行：实测顶栏公告 58px，桌面导航 80px，手机导航收至 64px。",
    "桌面首屏显示字用 Headspace Apercu 52px、700 字重、57.2px 行高与 -1.56px 字距；不要把所有小标题也放大到同一层级。",
    "桌面 48px 高的导航试用按钮用蓝底白字、32px 圆角，首屏内部的应用和治疗操作则用炭黑按钮。",
    "让六个需求入口在桌面分成三列、手机落为一列；每项保留短动词、小图标和朝右箭头。"
  ],
  rules: [
    "Keep offer and navigation in two rows: the offer is 58px high, and the header changes from 80px on desktop to 64px on mobile.",
    "Set the desktop opening line in Headspace Apercu at 700 52px/57.2px with -1.56px tracking. Give subordinate headings their own scale.",
    "Make the 48px-high header trial button blue with white text with a 32px radius; use charcoal actions inside the app and therapy panels.",
    "Lay out the six goals in three desktop columns and one mobile list. Keep the verb, illustration and right arrow together."
  ],
  antiAiRulesZh: [
    "不要把品牌橙铺满整页；它属于圆形标志、头像和插画，官网主导航的试用按钮是蓝色。",
    "不要拿抽象渐变替换实际界面；冥想功能展示播放器，治疗入口展示视频通话画面。",
    "不要把冥想应用和在线治疗塞进同一张套餐卡；首页明确提供两条入口。",
    "不要把所有证言、数字和常见问题做成同一种彩色大卡；保留引言卡、统计卡和细线问答各自的节奏。"
  ],
  antiAiRulesEn: [
    "Do not flood the canvas with brand orange. It belongs to the mark and illustrations; the header trial action is blue.",
    "Do not replace app evidence with abstract gradients: show a player for meditation and a video call for therapy.",
    "Do not merge the app trial and therapy coverage into a single price card. The home page gives each a separate route.",
    "Do not turn testimonials, usage figures and questions into identical color blocks. Use quote cards, statistic cards and hairline FAQ rows for their different jobs."
  ],
  scraped: headspaceScrapedData
};
