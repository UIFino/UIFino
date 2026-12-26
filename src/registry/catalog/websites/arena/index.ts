import type { CatalogBrandSpec } from "@/core/design-md";
import { arenaScrapedData } from "./scraped";

export const arenaSpec: CatalogBrandSpec = {
  id: "arena",
  slug: "are.na",
  siteUrl: "https://www.are.na",
  name: "Are.na",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/arena/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150.38 88.986" fill="currentColor"><path d="M148.93 62.356l-20.847-16.384c-1.276-1-1.276-2.642 0-3.645l20.848-16.38c1.28-1.002 1.815-2.695 1.19-3.76-.626-1.062-2.374-1.44-3.88-.84l-24.79 9.874c-1.507.606-2.927-.22-3.153-1.83L114.57 2.926C114.34 1.317 113.13 0 111.877 0c-1.247 0-2.456 1.317-2.68 2.925l-3.73 26.467c-.228 1.61-1.646 2.434-3.155 1.83l-24.38-9.71c-1.512-.602-3.975-.602-5.483 0l-24.384 9.71c-1.508.604-2.928-.22-3.154-1.83L41.186 2.925C40.956 1.317 39.748 0 38.5 0c-1.252 0-2.463 1.317-2.688 2.925l-3.73 26.467c-.226 1.61-1.645 2.434-3.153 1.83L4.14 21.35c-1.507-.603-3.252-.223-3.878.838-.625 1.066-.092 2.76 1.184 3.76l20.85 16.38c1.277 1.003 1.277 2.645 0 3.646L1.446 62.356C.166 63.358-.364 65.152.26 66.34c.627 1.19 2.372 1.668 3.877 1.064l24.567-9.866c1.51-.603 2.914.218 3.125 1.828l3.544 26.696c.214 1.607 1.618 2.923 3.12 2.923 1.5 0 2.905-1.315 3.12-2.923l3.55-26.696c.21-1.61 1.62-2.43 3.122-1.828l24.164 9.698c1.506.606 3.97.606 5.477 0l24.16-9.698c1.504-.603 2.91.218 3.125 1.828l3.55 26.696c.212 1.607 1.617 2.923 3.115 2.923 1.502 0 2.907-1.315 3.12-2.923l3.55-26.696c.216-1.61 1.62-2.43 3.124-1.828l24.57 9.866c1.5.604 3.25.125 3.876-1.063.627-1.186.094-2.98-1.185-3.982zM95.89 46.18L77.53 60.315c-1.285.99-3.393.99-4.674 0L54.49 46.18c-1.284-.99-1.294-2.62-.02-3.625l18.4-14.493c1.274-1.005 3.363-1.005 4.638 0l18.4 14.493c1.277 1.004 1.267 2.634-.02 3.626z"/></svg>',
  platformLabel: "Web · Knowledge & Research Network",
  category: "Content & Community",
  tags: ["light", "editorial", "academic", "minimal", "archive"],
  shortTagsZh: ["桌面网站", "内容社区", "学术目录", "极致留白"],
  shortTagsEn: ["Website", "Content & Community", "Academic Index", "Quiet Minimal"],
  goodForZh: ["知识收藏库", "独立研究站", "极简社区", "数字档案馆"],
  goodForEn: ["Research Archives", "Knowledge Curators", "Quiet Communities", "Index Catalogs"],
  notForZh: ["促销电商", "游戏门户", "霓虹营销页"],
  notForEn: ["Flash-Sale Stores", "Gaming Portals", "High-Hype Marketing"],
  summaryZh:
    "反喧嚣学术卡片目录美学：纯白纸面（#FFFFFF）取消传统巨型顶栏与浮夸大字，全程采用 19.2px 克制字号、1px 细灰框（#DEDEDE）与 3px 锐角，仅在主按钮与通栏页脚落下一笔深海蓝（#00075F）。",
  summaryEn:
    "Anti-hype academic index aesthetics: pure white paper (#FFFFFF) with no bloated navbar or giant marketing H1, relying on restrained 19.2px prose, 1px #DEDEDE hairlines, 3px corners, and disciplined #00075F navy accents.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "areal",
    body: "areal",
    mono: "IBM Plex Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["0px", "3px", "4px"],
  defaultRadius: "3px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "editorial-saas",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#EDEDED",
    border: "#DEDEDE",
    ink: "#333333",
    muted: "#696969",
    accent: "#00075F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111111",
    surface: "#1B1B1B",
    elevated: "#262626",
    border: "#333333",
    ink: "#F2F2F2",
    muted: "#A0A0A0",
    accent: "#3B49DF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Maintain >= 95% neutral white and light-gray surface (#FFFFFF / #F7F7F7); reserve deep navy (#00075F) strictly for primary buttons and the full-bleed footer.",
    "Reject giant SaaS hero headlines—keep H1 and section headers at an unassuming 19.2px (400/700 weight) with dictionary-style calm hierarchy.",
    "Use razor-crisp 3px border-radius and 1px #DEDEDE borders across buttons, pricing tables, and login cards with zero drop shadows.",
    "Present real research blocks and associative channel diagrams inside ample vertical breathing space rather than crowded bento tiles."
  ],
  rulesZh: [
    "全站 95% 以上面积维持纯白与极浅灰（#FFFFFF / #F7F7F7），仅在主按钮与通栏底部页脚克制落入深海蓝（#00075F）。",
    "刻意摒弃 64px 以上营销大标，主标题与章节标统一保持 19.2px 冷静学术字阶，通过字重与留白区分层级。",
    "按钮、定价表格与登录框一律采用 3px 微圆角与 1px #DEDEDE 细灰描边，零投影零玻璃模糊。",
    "用充裕的纵向纸面留白托举真实频道画布与知识连接图谱，拒绝拥挤的促销型多列卡片。"
  ],
  antiAiRulesEn: [
    "NEVER inflate Are.na's quiet 19.2px editorial copy into 72px gradient startup hero banners.",
    "NEVER add floating shadows, rounded 24px pills, or neon purple badges to its 3px archival frames.",
    "NEVER insert a cluttered sticky mega-navbar above the centered double-asterisk manifesto hero.",
    "NEVER invent colorful decorative illustrations; let raw user-collected images and text blocks speak."
  ],
  antiAiRulesZh: [
    "严禁将 19.2px 冷静学术字阶拉大成 72px 创业公司渐变大横幅。",
    "严禁把 3px 锐角档案框改成 24px 胶囊大圆角、厚重阴影或霓虹紫标签。",
    "严禁在居中双星号宣言首屏上方强加拥挤的吸顶多级导航条。",
    "严禁堆砌廉价矢量插画装饰，视觉色彩必须完全让位于用户收集的真实图文资料块。"
  ],
  scraped: arenaScrapedData
};
