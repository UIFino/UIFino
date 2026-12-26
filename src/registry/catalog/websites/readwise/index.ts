import type { CatalogBrandSpec } from "@/core/design-md";
import { readwiseScrapedData } from "./scraped";

export const readwiseSpec: CatalogBrandSpec = {
  id: "readwise",
  slug: "readwise.io",
  siteUrl: "https://readwise.io",
  name: "Readwise",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/readwise/cover.webp",
  logoUrl: "/catalog/readwise/logo.png",
  platformLabel: "Web · Reading & Highlights Platform",
  category: "Media",
  tags: ["media", "reading", "editorial", "warm-paper", "highlights", "serif"],
  shortTagsZh: ["阅读高亮", "暖米纸感", "书卷衬线", "深青点缀"],
  shortTagsEn: ["Reading App", "Warm Paper", "Serif Type", "Highlights"],
  goodForZh: ["数字阅读器", "知识管理站", "专栏订阅页", "书摘工具网"],
  goodForEn: ["Reader Apps", "PKM Products", "Newsletter Hubs", "Book Tools"],
  notForZh: ["暗黑电竞站", "高频交易台", "霓虹潮玩店"],
  notForEn: ["Esports Sites", "Trading Desks", "Neon Stores"],
  summaryZh:
    "书房纸感阅读与高亮复习平台典范：全站以柔和暖米白（#FBF9F3）与纯白卡片叠层搭配 1px #DBD7CD 细砂边框，顶部深青林（#022F2E）发布条冷暖对撞琥珀暖光光晕，并用 Source Serif 4 赋予数字知识工具温润人文书卷气。",
  summaryEn:
    "Benchmark warm-paper reading and highlights platform pairing #FBF9F3 parchment canvas and #FFFFFF hairline (#DBD7CD) cards with a deep forest-teal (#022F2E) launch strip, sunlit amber glows, and expressive Source Serif 4 editorial typography.",
  openFontAlt: "Source Serif 4 + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Source Serif 4",
    body: "Plus Jakarta Sans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["8px", "16px", "40px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-paper-serif-reading-platform",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FBF9F3",
    surface: "#FFFFFF",
    elevated: "#F5F1E8",
    border: "#DBD7CD",
    ink: "#1F2421",
    muted: "#5F5D58",
    accent: "#022F2E",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101918",
    surface: "#162321",
    elevated: "#1F302E",
    border: "#334744",
    ink: "#F4F1E9",
    muted: "#A8B5B2",
    accent: "#E8A64B",
    accentFg: "#101918"
  },
  rules: [
    "Anchor light mode on warm parchment #FBF9F3 with crisp #FFFFFF card interiors and 1px #DBD7CD stone hairlines rather than cold gray SaaS backgrounds.",
    "Reserve deep forest teal (#022F2E) for announcement strips and primary actions so it creates calm contrast against sunlit amber hero halos.",
    "Set hero and closing promises in Source Serif 4 at tight -0.02em tracking while keeping UI copy and cards in Plus Jakarta Sans.",
    "Use generous rounded pills (40px) for utility buttons and softer 16px radii for app preview cards and social proof tiles."
  ],
  rulesZh: [
    "浅色画布坚持暖米纸感 #FBF9F3 与纯白卡片叠层，边框统一采用 1px #DBD7CD 细砂石线而非冷灰 SaaS 边框。",
    "深青墨绿（#022F2E）克制用于公告横幅与关键主操作，与柔和琥珀暖光形成书房级冷暖对撞。",
    "主标题与尾屏承诺选用紧凑字距（-0.02em）Source Serif 4 衬线体，界面卡片与说明文字搭配 Plus Jakarta Sans。",
    "工具类按钮使用饱满 40px 胶囊圆角，界面预览卡与用户口碑卡采用柔和 16px 圆角。"
  ],
  antiAiRulesEn: [
    "NEVER replace #FBF9F3 warm parchment paper with sterile #F8FAFC blue-gray SaaS backgrounds.",
    "NEVER stack heavy drop shadows on hairline #DBD7CD cards; rely on quiet tonal contrast between #FBF9F3 and #FFFFFF.",
    "NEVER swap Source Serif 4 editorial headlines for generic geometric tech sans-serifs.",
    "NEVER pair dark #022F2E buttons with electric neon cyan or purple glow rings."
  ],
  antiAiRulesZh: [
    "严禁用冰冷的 #F8FAFC 蓝灰 SaaS 背景替换 #FBF9F3 暖米纸感底色。",
    "严禁在 1px #DBD7CD 细框卡片上堆叠厚重黑阴影，应靠暖纸与白卡色阶自然分层。",
    "严禁将极具书卷气质的 Source Serif 4 标题替换为千篇一律的科技几何无衬线。",
    "严禁给深青墨绿（#022F2E）按钮强加霓虹青或紫色发光外圈。"
  ],
  scraped: readwiseScrapedData
};
