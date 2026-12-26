import type { CatalogBrandSpec } from "@/core/design-md";
import { neonScrapedData } from "./scraped";

export const neonSpec: CatalogBrandSpec = {
  id: "neon",
  slug: "neon.com",
  siteUrl: "https://neon.com",
  name: "Neon",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/neon/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="#34D59A" d="M27.542.008V28l-10.747-9.508v9.323H0V0zM3.376 24.439H13.42V11.084l10.747 9.508V3.382l-20.79-.005z"/></svg>',
  platformLabel: "Web · Serverless Postgres",
  category: "DevTools",
  tags: ["devtools", "dark", "postgres", "emerald", "minimal"],
  shortTagsZh: ["纯黑薄荷", "章节编号", "架构反色", "无服务器"],
  shortTagsEn: ["Black & Mint", "Indexed Sections", "Mint Paper", "Serverless DB"],
  goodForZh: ["云数据库", "后端平台", "代理架构", "用量定价"],
  goodForEn: ["Cloud Databases", "Backend Platforms", "Agent Infra", "Usage Pricing"],
  notForZh: ["暖色电商", "娱乐社交", "图文杂志"],
  notForEn: ["Warm E-Commerce", "Social Feeds", "Lifestyle Blogs"],
  summaryZh:
    "纯黑基底（#000000）与整段反色薄荷纸架构带（#E4F1EB）形成强节奏对照，以 400 字重负字距 Inter 大标题、巨型 01/02/03 章节编号与克制翡翠绿（#34D59A）点缀打造冷峻的 Serverless 数据库工程美学。",
  summaryEn:
    "Pure-black (#000000) foundation punctuated by a full-bleed #E4F1EB mint-paper architecture band, tight 400-weight Inter headlines, oversized 01/02/03 numerals, and surgical #34D59A emerald accents.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "9999px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 36, 64, 96],
  archetype: "deploy-grid",
  ctaLabel: "Get started",
  light: {
    canvas: "#E4F1EB",
    surface: "#FFFFFF",
    elevated: "#D4E8DF",
    border: "#B7D0C4",
    ink: "#000000",
    muted: "#494B50",
    accent: "#16A372",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#000000",
    surface: "#18191B",
    elevated: "#242628",
    border: "#303236",
    ink: "#FFFFFF",
    muted: "#94979E",
    accent: "#34D59A",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the dark experience on true #000000 with razor-sharp 0px container dividers (#303236) and reserve #34D59A strictly for brand marks, active highlights, and status markers.",
    "Set H1 (56px) and H2 (44px) in regular 400-weight Inter with tight -0.04em tracking, pairing bright #FFFFFF lead phrases with #94979E continuation copy.",
    "Reserve full-pill 9999px radius exclusively for primary white (#FFFFFF -> #C9CBCF) and hairline (#61646B -> #FFFFFF) CTAs while keeping structural cards and pricing tables square.",
    "Break long dark scroll fatigue with a deliberate full-bleed #E4F1EB mint-paper editorial band for core architecture diagrams."
  ],
  rulesZh: [
    "主画布坚持真纯黑 #000000 配 0px 锐利直角容器（#303236 细线），翡翠绿 #34D59A 仅用于品牌标、架构高亮与绿点状态，严禁泛滥。",
    "H1（56px）与 H2（44px）采用 400 常规字重 Inter 配 -0.04em 紧字距，同一标题内用纯白领句接冷灰 #94979E 续写形成层次。",
    "9999px 全圆角严格限定于主白/描边行动胶囊，悬停仅做 #FFFFFF → #C9CBCF 或描边变白，卡片与定价矩阵保持直角。",
    "在长页中段引入整段 #E4F1EB 淡薄荷纸反色架构带，用强明暗切换聚焦计算存储分离原理图。"
  ],
  antiAiRulesEn: [
    "NEVER flood the #000000 canvas with wide neon-green box-shadows or glowing card halos.",
    "NEVER bold H1/H2 to 700/800 weight; Neon's sophistication relies on crisp 400-weight Inter with -0.04em negative tracking.",
    "NEVER round pricing cards or architecture schematics with soft 20px SaaS corners; keep structural grids at 0px.",
    "NEVER turn the primary CTA green when a crisp monochrome white pill (#FFFFFF) provides higher architectural contrast."
  ],
  antiAiRulesZh: [
    "严禁在纯黑底板上堆砌大面积荧光绿发光外阴影或霓虹卡片光晕。",
    "严禁把大标题加粗到 700/800 粗体，Neon 的冷峻克制依赖 400 字重 Inter 配 -0.04em 负字距。",
    "严禁给定价表和架构图套用 20px 软圆角卡片，保持 0px 建筑细线格栅。",
    "严禁盲目把所有主按钮刷成高饱和绿块，优先保持高反差纯白胶囊配黑字。"
  ],
  scraped: neonScrapedData
};
