import type { CatalogBrandSpec } from "@/core/design-md";
import { discourseScrapedData } from "./scraped";

export const discourseSpec: CatalogBrandSpec = {
  id: "discourse",
  slug: "discourse.org",
  siteUrl: "https://try.discourse.org/badges",
  name: "Discourse Demo",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/discourse/cover.jpg",
  logoSvg: "<svg class=\"uifino-discourse-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 36 37\"><style>.uifino-discourse-mark .uifino-discourse-mark-dark{display:none}html[data-theme=\"dark\"] .uifino-discourse-mark .uifino-discourse-mark-dark{display:inline}html[data-theme=\"dark\"] .uifino-discourse-mark .uifino-discourse-mark-light{display:none}</style><g class=\"uifino-discourse-mark-light\"><svg width=\"36\" height=\"37\" viewBox=\"0 0 36 37\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<g clip-path=\"url(#clip0_3_622)\">\n<path d=\"M17.784 0C8.12914 0 0 8.12221 0 18.1442V36.9324L17.7806 36.9146C27.4354 36.9146 35.2663 28.4793 35.2663 18.4609C35.2663 8.4424 27.4286 0 17.784 0Z\" fill=\"black\" style=\"fill:black;fill-opacity:1;\"/>\n<path d=\"M17.9659 7.02289C14.1464 7.02523 10.6116 9.11232 8.6573 12.516C6.70302 15.9196 6.62004 20.1401 8.43774 23.6266L6.47659 30.1728L13.5189 28.522C17.5509 30.4072 22.2823 29.5605 25.4743 26.3828C28.6656 23.2047 29.6743 18.3317 28.0259 14.0732C26.3764 9.81461 22.3996 7.02182 17.9767 7.02182L17.9659 7.02289Z\" fill=\"#FFF9AE\" style=\"fill:#FFF9AE;fill:color(display-p3 1.0000 0.9765 0.6824);fill-opacity:1;\"/>\n<path d=\"M26.4413 25.2276C23.3628 29.2585 18.0413 30.6068 13.519 28.5028L6.47672 30.1749L13.6459 29.2962C18.3979 32.185 24.4836 30.9139 27.7887 26.3419C31.0939 21.7699 30.5672 15.3522 26.5644 11.4245C29.5695 15.5122 29.5184 21.1974 26.4401 25.2248L26.4413 25.2276Z\" fill=\"#00AEEF\" style=\"fill:#00AEEF;fill:color(display-p3 0.0000 0.6824 0.9373);fill-opacity:1;\"/>\n<path d=\"M25.8344 23.093C23.1783 27.4334 18.0241 29.351 13.3133 27.75L6.47672 30.1763L13.519 28.522C18.535 30.8729 24.4527 28.9486 27.2779 24.0464C30.103 19.1439 28.9387 12.8255 24.5703 9.35317C27.9704 13.0923 28.4926 18.7526 25.8351 23.093H25.8344Z\" fill=\"#00A94F\" style=\"fill:#00A94F;fill:color(display-p3 0.0000 0.6627 0.3098);fill-opacity:1;\"/>\n<path d=\"M9.08586 23.8757C7.123 18.9661 8.7406 13.3022 12.9636 10.2924C17.1876 7.28508 22.8619 7.75612 26.5716 11.4223C23.1361 6.74396 16.8104 5.60194 12.055 8.80279C7.29957 12.0026 5.72243 18.4619 8.43786 23.6241L6.47672 30.1703L9.08586 23.8757Z\" fill=\"#F15D22\" style=\"fill:#F15D22;fill:color(display-p3 0.9451 0.3647 0.1333);fill-opacity:1;\"/>\n<path d=\"M8.43786 23.6266C6.00254 18.9589 7.04414 13.1599 10.9366 9.71606C14.828 6.27186 20.5126 6.11923 24.5686 9.35389C20.6772 5.10245 14.2897 4.66485 9.89431 8.35418C5.49888 12.0435 4.57317 18.6146 7.76791 23.453L6.47877 30.1771L8.43786 23.6266Z\" fill=\"#D0232B\" style=\"fill:#D0232B;fill:color(display-p3 0.8157 0.1373 0.1686);fill-opacity:1;\"/>\n</g>\n<defs>\n<clipPath id=\"clip0_3_622\">\n<rect width=\"36\" height=\"37\" fill=\"white\" style=\"fill:white;fill-opacity:1;\"/>\n</clipPath>\n</defs>\n</svg>\n</g><g class=\"uifino-discourse-mark-dark\"><svg width=\"36\" height=\"37\" viewBox=\"0 0 36 37\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<g clip-path=\"url(#clip0_141_2958)\">\n<path d=\"M17.784 0C8.12914 0 0 8.12221 0 18.1442V36.9324L17.7806 36.9146C27.4354 36.9146 35.2663 28.4793 35.2663 18.4609C35.2663 8.4424 27.4286 0 17.784 0Z\" fill=\"white\" style=\"fill:white;fill-opacity:1;\"/>\n<path d=\"M17.9658 7.02289C14.1464 7.02523 10.6116 9.11232 8.65727 12.516C6.70299 15.9196 6.62001 20.1401 8.43771 23.6266L6.47656 30.1728L13.5188 28.522C17.5508 30.4072 22.2823 29.5605 25.4743 26.3828C28.6656 23.2047 29.6743 18.3317 28.0258 14.0732C26.3763 9.81461 22.3995 7.02182 17.9767 7.02182L17.9658 7.02289Z\" fill=\"#FFF9AE\" style=\"fill:#FFF9AE;fill:color(display-p3 1.0000 0.9765 0.6824);fill-opacity:1;\"/>\n<path d=\"M26.4413 25.2276C23.3627 29.2585 18.0413 30.6068 13.519 28.5028L6.47668 30.1749L13.6458 29.2962C18.3978 32.185 24.4835 30.9139 27.7887 26.3419C31.0938 21.7699 30.5672 15.3522 26.5643 11.4245C29.5695 15.5122 29.5184 21.1974 26.44 25.2248L26.4413 25.2276Z\" fill=\"#00AEEF\" style=\"fill:#00AEEF;fill:color(display-p3 0.0000 0.6824 0.9373);fill-opacity:1;\"/>\n<path d=\"M25.8344 23.093C23.1783 27.4334 18.0241 29.351 13.3133 27.75L6.47668 30.1763L13.519 28.522C18.535 30.8729 24.4527 28.9486 27.2778 24.0464C30.103 19.1439 28.9386 12.8255 24.5703 9.35317C27.9704 13.0923 28.4926 18.7526 25.8351 23.093H25.8344Z\" fill=\"#00A94F\" style=\"fill:#00A94F;fill:color(display-p3 0.0000 0.6627 0.3098);fill-opacity:1;\"/>\n<path d=\"M9.08583 23.8757C7.12297 18.9661 8.74057 13.3022 12.9635 10.2924C17.1875 7.28508 22.8618 7.75612 26.5715 11.4223C23.1361 6.74396 16.8104 5.60194 12.055 8.80279C7.29954 12.0026 5.7224 18.4619 8.43783 23.6241L6.47668 30.1703L9.08583 23.8757Z\" fill=\"#F15D22\" style=\"fill:#F15D22;fill:color(display-p3 0.9451 0.3647 0.1333);fill-opacity:1;\"/>\n<path d=\"M8.43783 23.6266C6.00251 18.9589 7.04411 13.1599 10.9366 9.71606C14.828 6.27186 20.5126 6.11923 24.5686 9.35389C20.6771 5.10245 14.2897 4.66485 9.89428 8.35418C5.49885 12.0435 4.57314 18.6146 7.76788 23.453L6.47874 30.1771L8.43783 23.6266Z\" fill=\"#D0232B\" style=\"fill:#D0232B;fill:color(display-p3 0.8157 0.1373 0.1686);fill-opacity:1;\"/>\n</g>\n<defs>\n<clipPath id=\"clip0_141_2958\">\n<rect width=\"36\" height=\"37\" fill=\"white\" style=\"fill:white;fill-opacity:1;\"/>\n</clipPath>\n</defs>\n</svg>\n</g></svg>",
  platformLabel: "Web · Official community demo",
  category: "Content & Community",
  tags: [
    "public forum demo",
    "badge catalog",
    "trust tiers",
    "native search"
  ],
  shortTagsZh: [
    "徽章目录",
    "浅紫侧栏",
    "等级色标",
    "搜索空态"
  ],
  shortTagsEn: [
    "Badge catalog",
    "Lavender sidebar",
    "Tier colors",
    "Search empty state"
  ],
  goodForZh: [
    "社区徽章",
    "分级目录",
    "规则阅读"
  ],
  goodForEn: [
    "Community badges",
    "Grouped directories",
    "Reading guidelines"
  ],
  notForZh: [
    "营销海报",
    "用户档案",
    "数据大屏"
  ],
  notForEn: [
    "Marketing heroes",
    "User profiles",
    "Data dashboards"
  ],
  summaryZh: "官方 Discourse 匿名演示站的徽章目录、社区指南和原生搜索空态。没有成员姓名、头像或帖子。浅色为实拍，深色为设计适配。Discourse 为其权利人商标，UIFino 并非官方或获背书。来源和授权：/catalog/discourse/ATTRIBUTION.txt。",
  summaryEn: "Anonymous views of the official Discourse demo: badge catalog, community guidelines, and native empty search. No names, avatars, or posts. Light is captured; dark is an adapted palette. Discourse is a trademark of its owner; no affiliation or endorsement is implied. Sources and notices: /catalog/discourse/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Open Sans",
    body: "Open Sans",
    mono: "Not used",
    tracking: "normal",
    serif: false
  },
  radiusScale: [
    "0px",
    "6px",
    "8px",
    "20px",
    "100px"
  ],
  defaultRadius: "8px",
  spacingScale: [
    4,
    8,
    16,
    20,
    24,
    32,
    56,
    64
  ],
  archetype: "forum-badge-catalog",
  ctaLabel: "Search",
  light: {
    canvas: "#EEF1FF",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#E8E8E8",
    ink: "#1A1A1A",
    muted: "#494C65",
    accent: "#595BCA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#161722",
    surface: "#1E2030",
    elevated: "#282B3E",
    border: "#4B4E66",
    ink: "#F1F2FA",
    muted: "#B6B8CE",
    accent: "#A6ACFF",
    accentFg: "#171726"
  },
  rulesZh: [
    "用 64px 桌面顶栏配 272px 侧栏，手机保留约 59px 工具条。",
    "徽章内容宽 952px 时用三列，390px 手机用原生一列。",
    "徽章卡片保留 8px 圆角、24px 内边距及 56px 左侧图标。",
    "用 32px 目录标题、24px 分组标题、16px 指南正文建立字阶。"
  ],
  rules: [
    "Use the measured 64px desktop toolbar and 272px side rail; the phone toolbar is about 59px.",
    "Use three badge columns across the 952px desktop grid, and one at the 390px viewport.",
    "Keep 8px badge corners, 24px card padding, and a 56px leading glyph.",
    "Use 32px directory titles, 24px group headings, and 16px guideline prose."
  ],
  antiAiRulesZh: [
    "不要用巨型渐变盖住实用顶栏。",
    "不把所有徽章换成随机颜色或插画。",
    "不要将桌面三列硬挤进手机窄屏。",
    "不要为真实空搜索态编造帖子或人物。"
  ],
  antiAiRulesEn: [
    "Do not replace the practical toolbar with a huge gradient hero.",
    "Do not swap the consistent tier glyphs for random colors or illustrations.",
    "Do not force all three desktop columns into the phone width.",
    "Do not invent posts or people to fill the native search empty state."
  ],
  scraped: discourseScrapedData
};
