import type { CatalogBrandSpec } from "@/core/design-md";
import { milvusScrapedData } from "./scraped";

export const milvusSpec: CatalogBrandSpec = {
  id: "milvus",
  slug: "milvus.io",
  siteUrl: "https://milvus.io",
  name: "Milvus",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/milvus/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 14C6.5 9.5 10.2 7.5 14 7.5C17.8 7.5 21.5 9.5 24 14C21.5 18.5 17.8 20.5 14 20.5C10.2 20.5 6.5 18.5 4 14Z" stroke="currentColor" stroke-width="2.2"/><circle cx="14" cy="14" r="3.4" fill="currentColor"/></svg>',
  platformLabel: "Web · Open-Source Vector Database Portal",
  category: "Infra",
  tags: ["infra", "light", "sky", "monospace", "open-source"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "天蓝开源"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Sky Cyan & Mono"],
  goodForZh: ["开源数据库官网", "AI 检索文档门户", "云原生工具主页", "轻快技术社区站"],
  goodForEn: ["Open-Source DB Portals", "AI Retrieval Docs", "Cloud-Native Tooling", "Developer Communities"],
  notForZh: ["深暗赛博风官网", "暖纸复古编辑站", "高饱和电商落地页"],
  notForEn: ["Dark Cyberpunk Sites", "Warm Paper Blogs", "High-Saturation Retail"],
  summaryZh:
    "以高通透纯白 #FFFFFF 与 #F9F9F9 雪灰画布承托极轻柔彩虹光首屏，72px Geist 700 粗体主标用 #00B3FF 天蓝精准突出核心词，正文与按钮罕见地统一选用 Geist Mono 等宽体配合 #00131A 深海墨与 16px #ECECEE 细框白卡，兼具清爽开源气息与扎实工程感。",
  summaryEn:
    "Airy #FFFFFF and #F9F9F9 canvas accented by subtle pastel hero mist, 72px Geist 700 headlines highlighting key terms in #00B3FF sky cyan, Geist Mono UI copy, and crisp 16px #ECECEE-bordered cards.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "16px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "oss-vector-portal-light",
  ctaLabel: "Milvus Quickstart",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9F9F9",
    elevated: "#FAFAFA",
    border: "#ECECEE",
    ink: "#00131A",
    muted: "#667176",
    accent: "#00B3FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#020B10",
    surface: "#081720",
    elevated: "#0E222E",
    border: "#1C3545",
    ink: "#F4FAFD",
    muted: "#94AEB9",
    accent: "#00B3FF",
    accentFg: "#00131A"
  },
  rules: [
    "Keep 85%+ of the page in ultra-clean #FFFFFF and #F9F9F9 surfaces, letting soft pastel hero iridescence remain feather-light and never muddy text legibility.",
    "Use #00B3FF sky cyan specifically for hero keyword emphasis, managed-cloud top CTAs, and active diagram accents, while anchoring primary developer actions in #00131A deep teal-black.",
    "Pair bold Geist 700 display titles (72px H1, 42px H2) with Geist Mono for hero subtitles, navigation items, and CTA buttons to signal developer-first authenticity.",
    "Frame architecture and deployment cards with 16px corners and crisp 1px #ECECEE hairline borders instead of heavy drop shadows."
  ],
  rulesZh: [
    "全页保持 85% 以上纯白 #FFFFFF 与 #F9F9F9 极浅雪灰呼吸留白，首屏虹彩光晕必须极度通透轻柔。",
    "用 #00B3FF 天蓝精准聚焦核心关键词与托管云按钮，开发快速入门主按钮则稳扎于 #00131A 深海墨黑。",
    "将 72px / 42px Geist 粗体主标与 Geist Mono 等宽导航、副文及按钮结合，建立鲜明的开源工程师语态。",
    "架构与部署选项卡片统一采用 16px 圆角配 1px #ECECEE 浅灰细描边，摒弃笨重阴影。"
  ],
  antiAiRulesEn: [
    "NEVER intensify the subtle pastel hero wash into a loud neon rainbow gradient that competes with #00B3FF sky cyan.",
    "NEVER drop Geist Mono from navigation, badges, and CTA buttons; the sans-plus-mono contrast defines Milvus's open-source character.",
    "NEVER replace #00131A deep teal-black primary buttons with generic gray or low-contrast cyan-on-white buttons.",
    "NEVER stack dark glass panels on top of Milvus's bright documentation-first light aesthetic."
  ],
  antiAiRulesZh: [
    "严禁将首屏极轻柔彩光晕拉高成刺眼彩虹渐变，避免喧宾夺主干扰 #00B3FF 天蓝主色。",
    "严禁取消导航、简介与按钮里的 Geist Mono 等宽体，无衬线标题配等宽交互文案是 Milvus 的核心识别特征。",
    "严禁把 #00131A 深海墨主行动键弱化成模糊浅灰按钮。",
    "严禁在明亮开源文档体系里强行混入厚重暗色毛玻璃面板。"
  ],
  scraped: milvusScrapedData
};
