import type { CatalogBrandSpec } from "@/core/design-md";
import { consensusScrapedData } from "./scraped";

export const consensusSpec: CatalogBrandSpec = {
  id: "consensus",
  slug: "consensus.app",
  siteUrl: "https://consensus.app",
  name: "Consensus",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/consensus/cover.webp",
  logoUrl: "/catalog/consensus/logo.svg",
  platformLabel: "Web · AI Academic Research Engine",
  category: "Education",
  tags: ["education", "research", "academic", "search", "minimal", "blue"],
  shortTagsZh: ["学术检索", "纯净白纸", "科研宝蓝", "工具首屏"],
  shortTagsEn: ["Research OS", "Pure White", "Cobalt Blue", "Search First"],
  goodForZh: ["文献检索站", "科研工作台", "AI知识库", "高校工具页"],
  goodForEn: ["Literature AI", "Scholar Apps", "Knowledge OS", "Campus Tools"],
  notForZh: ["电商大促页", "暗黑游戏站", "潮流社交页"],
  notForEn: ["Flash Sales", "Dark Gaming", "Pop Social"],
  summaryZh:
    "AI 学术文献搜索引擎典范：摒弃浮夸营销长页，直接以纯净 #FFFFFF 工作台与 28px 克制标题让位给居中搜索框、#E4E4E7 细边提示词与等宽快捷键，配以冷静科研宝蓝（#006FCE）与全灰度顶尖大学及出版商信任矩阵。",
  summaryEn:
    "AI academic search engine prioritizing immediate research utility: crisp #FFFFFF workspace, restrained 28px heading above a centered #E4E4E7 search composer, mono keycaps, #006FCE cobalt highlights, and monochrome university trust grids.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "CircularXXWeb",
    body: "CircularXXWeb",
    mono: "Reddit Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["6px", "16px", "999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "calm-white-academic-search-workspace",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F4F4F5",
    border: "#E4E4E7",
    ink: "#18181B",
    muted: "#52525C",
    accent: "#006FCE",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#091717",
    surface: "#102222",
    elevated: "#183030",
    border: "#2A4747",
    ink: "#F4F7F7",
    muted: "#9DB2B2",
    accent: "#4EA8F5",
    accentFg: "#091717"
  },
  rules: [
    "Lead directly with the real academic search composer on a quiet #FFFFFF workspace rather than stacking loud hero illustrations.",
    "Use restrained typographic scale (28px H1 / 15px section titles) so institutional credibility feels calm and scholarly.",
    "Reserve #006FCE cobalt strictly for primary actions, active filters, and verified scholarly badges against #E4E4E7 zinc hairlines.",
    "Keep institutional partner grids strictly monochrome so publisher marks reinforce authority without visual clutter."
  ],
  rulesZh: [
    "首屏直接居中呈现真实学术文献搜索框与轻量化快捷筛选，拒绝浮夸宣传海报遮挡工具效率。",
    "字阶保持克制冷静（28px 主标 / 15px 分节标题），塑造严肃可靠的高校科研氛围。",
    "科研宝蓝（#006FCE）克制用于主按钮与筛选激活态，搭配 #E4E4E7 极细边框保持整洁层次。",
    "合作大学与出版机构图标坚持统一单色灰度矩阵，营造权威而无噪音的学术背书。"
  ],
  antiAiRulesEn: [
    "NEVER swamp calm academic search interfaces with glowing purple-magenta AI nebula gradients.",
    "NEVER inflate subtle workspace titles into loud 80px+ marketing banners.",
    "NEVER mix brightly colored unharmonized university logos across the trust strip.",
    "NEVER bury the main search input beneath multi-screen scroll storytelling."
  ],
  antiAiRulesZh: [
    "严禁给冷静学术搜索工作台堆叠浮夸紫红 AI 星云渐变。",
    "严禁把精致工具标题膨胀成 80px 以上喧哗营销横幅。",
    "严禁在大学信任墙中混排杂乱刺眼的彩色徽标。",
    "严禁把核心检索框埋藏在冗长滚动营销长页下方。"
  ],
  scraped: consensusScrapedData
};
