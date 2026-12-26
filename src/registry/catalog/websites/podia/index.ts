import type { CatalogBrandSpec } from "@/core/design-md";
import { podiaScrapedData } from "./scraped";

export const podiaSpec: CatalogBrandSpec = {
  id: "podia",
  slug: "podia.com",
  siteUrl: "https://www.podia.com",
  name: "Podia",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/podia/cover.webp",
  logoUrl: "/catalog/podia/logo.png",
  platformLabel: "Web · Online Courses & Creator Hub",
  category: "Education",
  tags: ["education", "courses", "creator", "pastel", "warm-paper", "editorial"],
  shortTagsZh: ["在线课程站", "糖果色块墙", "暖白黑墨", "超大无衬线"],
  shortTagsEn: ["Course Hub", "Pastel Blocks", "Warm Ink", "Bold Sans"],
  goodForZh: ["知识付费网", "创作者学院", "社群订阅站", "数字商店页"],
  goodForEn: ["Course Stores", "Creator Schools", "Paid Clubs", "Digital Shops"],
  notForZh: ["冷峻安全台", "金融清算站", "暗黑终端页"],
  notForEn: ["Security Ops", "Clearing Tech", "Dark Terminals"],
  summaryZh:
    "独立讲师与在线课程平台典范：温暖米白（#FDFDFC）纸感底板上以 96px 紧凑大标题与纯黑（#1B1A18）锐利控件建立视觉骨架，用晴蓝、湖青、明黄、薄荷绿四色平面色块赋予教育业务亲切活力与清晰模块区分。",
  summaryEn:
    "Creator-course platform pairing warm alabaster (#FDFDFC) paper, 96px tightly tracked headlines, and stark #1B1A18 ink controls with cheerful pastel sky-blue, aqua, butter-yellow, and mint showcase blocks.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "GT Standard",
    body: "GT Standard",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-pastel-creator-course-studio",
  ctaLabel: "Start free trial",
  light: {
    canvas: "#FDFDFC",
    surface: "#F4F3F1",
    elevated: "#EAE8E4",
    border: "#CFCBC4",
    ink: "#1B1A18",
    muted: "#5A5650",
    accent: "#1B1A18",
    accentFg: "#FDFDFC"
  },
  dark: {
    canvas: "#141311",
    surface: "#1E1D1A",
    elevated: "#292723",
    border: "#403D37",
    ink: "#FDFDFC",
    muted: "#B5B0A8",
    accent: "#F5CA56",
    accentFg: "#1B1A18"
  },
  rules: [
    "Anchor the light canvas on warm alabaster #FDFDFC and #F4F3F1 oat bands so pastel sky-blue, aqua, mint, and butter-yellow modules feel editorial instead of loud.",
    "Use stark #1B1A18 charcoal ink for primary CTAs and crisp 1px borders to ground playful color blocks with print discipline.",
    "Set hero statements at tightly tracked (-0.03em) display scale with generous line-height compression (0.95) for confident poster energy.",
    "Avoid drop shadows entirely; differentiate modules purely through flat color planes, candid photography, and crisp borders."
  ],
  rulesZh: [
    "浅色底色选用温暖米白（#FDFDFC）与浅燕麦（#F4F3F1），让晴蓝、湖青、薄荷与明黄模块呈现杂志级清新质感。",
    "主按钮与核心边框坚持纯黑炭墨（#1B1A18），为活泼糖果色块注入稳重印刷秩序。",
    "首屏主标语采用紧凑字距（-0.03em）与 0.95 行高，营造海报级视觉冲击。",
    "全站坚持扁平零阴影原则，仅凭色块分区、真实人像与细黑边框完成层级区隔。"
  ],
  antiAiRulesEn: [
    "NEVER blend the flat pastel showcase blocks into muddy rainbow mesh gradients.",
    "NEVER add heavy elevation shadows beneath flat 1px ink-bordered pricing cards.",
    "NEVER replace candid real-world creator portraits with glossy 3D cartoon avatars.",
    "NEVER use pure white text over #F5CA56 butter-yellow buttons; pair strictly with #1B1A18 ink."
  ],
  antiAiRulesZh: [
    "严禁把利落的糖果平涂色块融合成浑浊彩虹网格渐变。",
    "严禁给平面细黑边框定价卡片叠加厚重浮空阴影。",
    "严禁用油腻的 3D 卡通形象替代真实自然的人像摄影。",
    "严禁在 #F5CA56 明黄按钮上放白字，必须配深墨 #1B1A18。"
  ],
  scraped: podiaScrapedData
};
