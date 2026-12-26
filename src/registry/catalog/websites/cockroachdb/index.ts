import type { CatalogBrandSpec } from "@/core/design-md";
import { cockroachdbScrapedData } from "./scraped";

export const cockroachdbSpec: CatalogBrandSpec = {
  id: "cockroachdb",
  slug: "cockroachlabs.com",
  siteUrl: "https://www.cockroachlabs.com",
  name: "Cockroach Labs",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/cockroachdb/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 9.5C8 7.5 9.8 6 12 6H16C18.2 6 20 7.5 20 9.5V16.5C20 19.5 17.3 22 14 22C10.7 22 8 19.5 8 16.5V9.5Z" stroke="currentColor" stroke-width="2.2"/><path d="M11 10.5V16M17 10.5V16M14 6V21.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Distributed SQL Cloud Database",
  category: "Infra",
  tags: ["infra", "dark", "violet", "lime", "database"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "极黑紫雾"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Black & Violet Aurora"],
  goodForZh: ["分布式数据库官网", "企业云基建发布页", "高可用架构门户", "前沿科技品牌站"],
  goodForEn: ["Distributed Database Sites", "Cloud Infra Launches", "High-Availability Portals", "Frontier Tech Brands"],
  notForZh: ["暖纸色个人博客", "传统政务表单站", "高密度表格后台"],
  notForEn: ["Warm Paper Blogs", "Dense Table Backoffices", "Classic News Portals"],
  summaryZh:
    "以纯黑 #000000 绝对暗底承载 #9059FF 电光紫流体极光波纹，采用极其克制的 80px Geist 200 超轻字重大标题并点缀 #AEDE54 青柠绿关键词与 #60ECFF 冰青等宽遥测标尺，搭配 35px 大圆角胶囊按钮呈现先锋级分布式数据库气质。",
  summaryEn:
    "Pure #000000 canvas washed with #9059FF electric-violet aurora waves, pairing ultra-light 80px Geist 200 headlines accented in #AEDE54 lime and #60ECFF cyan monospace telemetry with 35px pill CTAs.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "35px"],
  defaultRadius: "35px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "distributed-db-aurora-dark",
  ctaLabel: "Try Continuum for Free",
  light: {
    canvas: "#F7F7F5",
    surface: "#FFFFFF",
    elevated: "#EFEEF4",
    border: "#D9D8E2",
    ink: "#09090B",
    muted: "#575563",
    accent: "#6933FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0D0D12",
    elevated: "#161422",
    border: "#2A2838",
    ink: "#FFFFFF",
    muted: "#B8B5C8",
    accent: "#9059FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor the entire marketing canvas in pure #000000 black so #9059FF violet aurora curves and #AEDE54 lime highlight words carry unmistakable visual punch.",
    "Preserve the razor-thin 200 font weight on Geist 80px hero and 40px section headlines rather than defaulting to heavy 700 bold weights.",
    "Pair wide-tracked Geist Mono uppercase labels in #60ECFF cyan or #AEDE54 lime with 35px full-pill primary CTAs (#9059FF).",
    "Use pastel cyan (#DFFBFF), lime (#D7EEA9), and lavender (#C8ACFF) sparingly as high-contrast micro-surfaces against the black field."
  ],
  rulesZh: [
    "全站以纯黑 #000000 为底板，让 #9059FF 电光紫流体极光与 #AEDE54 青柠绿强调词在绝对负空间里形成极高辨识度。",
    "严格保留 Geist 200 超轻字重（80px 首屏 / 40px 章节标题），以建筑般轻盈的大字号取代传统粗重黑体。",
    "用宽字距 Geist Mono 等宽眉标（#60ECFF 冰青或 #AEDE54 青柠）衔接 35px 全胶囊主行动按钮（#9059FF）。",
    "局部数据卡或标签可点缀高明度粉彩（#DFFBFF、#D7EEA9、#C8ACFF），与大面积纯黑形成锋利视觉节拍。"
  ],
  antiAiRulesEn: [
    "NEVER muddy the #000000 background into washed-out #1E293B slate blue; Cockroach Labs relies on true OLED black contrast.",
    "NEVER replace the signature 200 ultra-light Geist hero display weight with chunky 800 bold sans-serif typography.",
    "NEVER scatter #9059FF, #AEDE54, and #60ECFF across every paragraph; restrict lime and cyan to single hero keywords and telemetry kickers.",
    "NEVER flatten the 35px pill CTAs into sharp rectangular boxes on the dark hero."
  ],
  antiAiRulesZh: [
    "严禁把 #000000 纯黑主画布稀释成灰蒙蒙的蓝灰暗底，Cockroach Labs 的视觉张力依赖绝对黑底反差。",
    "严禁将标志性的 Geist 200 极细首屏标题改成笨重的 800 粗体，以免破坏冷峻精密的工程美学。",
    "严禁把 #9059FF、#AEDE54 与 #60ECFF 滥用于普通正文段落，荧光青柠与冰青仅限单个关键词和等宽指标标尺。",
    "严禁在深黑首屏将 35px 胶囊按钮改成僵硬直角方框。"
  ],
  scraped: cockroachdbScrapedData
};
