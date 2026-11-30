import type { CatalogBrandSpec } from "@/core/design-md";
import { dbtLabsScrapedData } from "./scraped";

export const dbtLabsSpec: CatalogBrandSpec = {
  id: "dbt-labs",
  slug: "getdbt.com",
  siteUrl: "https://www.getdbt.com",
  name: "dbt Labs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/dbt-labs/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 7.5L12 14L6.5 20.5L9.5 22L14 16.8L18.5 22L21.5 20.5L16 14L21.5 7.5L18.5 6L14 11.2L9.5 6L6.5 7.5Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Data Transformation & Analytics Engineering",
  category: "Infra",
  tags: ["infra", "light", "orange", "enterprise", "data-stack"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "活力橙白黑"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Vibrant Orange & Obsidian"],
  goodForZh: ["数据工程基础设施站", "高反差橙白黑官网", "开源转企业数据平台", "SQL 治理产品页"],
  goodForEn: ["Data Engineering Platforms", "Orange-White-Obsidian SaaS", "Open-Core Infra Sites", "SQL Governance Hubs"],
  notForZh: ["低对比粉彩设计站", "复古衬线文化杂志", "拟物 3D 消费品站"],
  notForEn: ["Low-Contrast Pastel Sites", "Vintage Editorial Zines", "Skeuomorphic Consumer Goods"],
  summaryZh:
    "以高留白纯净 #FFFFFF 首屏配 64px Polymath 600 干练几何居中大标、标志性 #FF6900 活力橙 10px 圆角按钮，上下以 #632FF5→#FF6900 紫橙公告带与 #030711 深海黑联合叙事块形成强反差夹心节奏，呈现兼具开源标准权威与企业可信度的数据工程官网标杆。",
  summaryEn:
    "Generous #FFFFFF white hero centering 64px Polymath 600 typography and signature #FF6900 orange 10px buttons, framed cleanly between a #632FF5-to-#FF6900 announcement strip and high-contrast #030711 obsidian sections.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "polymath",
    body: "polymath-text",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "6px", "10px", "16px", "9999px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "orange-white-obsidian-infra-light",
  ctaLabel: "Get started with dbt",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F3F4F6",
    border: "#E5E7EB",
    ink: "#030711",
    muted: "#4B5563",
    accent: "#FF6900",
    accentFg: "#030711"
  },
  dark: {
    canvas: "#030711",
    surface: "#0B1120",
    elevated: "#131C31",
    border: "#1F2A44",
    ink: "#F9FAFB",
    muted: "#9CA3AF",
    accent: "#FF6900",
    accentFg: "#030711"
  },
  rules: [
    "Establish crisp authority with pure #FFFFFF hero breathing room, bold #030711 obsidian ink, and flat #FF6900 vibrant orange 10px action buttons.",
    "Alternate clean light sections with full-bleed #030711 dark narrative bands to separate enterprise announcements and architectural deep dives.",
    "Pair solid #FF6900 CTAs with sharp 1px #030711 outlined secondary buttons—zero soft drop shadows or blurred halos.",
    "Keep technical credibility front and center with authentic enterprise customer marks and clear SQL/lineage storytelling."
  ],
  rulesZh: [
    "以纯净 #FFFFFF 首屏大留白、深海墨 #030711 主标题与扁平 #FF6900 活力橙 10px 按钮建立开放标准的权威感。",
    "通过纯白首屏与通栏 #030711 深海黑叙事带交替排布，清晰切割品牌宣言与工程架构深度模块。",
    "主按钮采用实心 #FF6900 橙，次按钮采用 1px #030711 细黑描边白底，杜绝模糊光晕与多余投影。",
    "保持原色企业客户徽标与务实 SQL 数据血缘叙事，突出工程落地可信度。"
  ],
  antiAiRulesEn: [
    "NEVER swap dbt's signature #FF6900 energetic orange for dull pastel peach or neon purple.",
    "NEVER drown the pure #FFFFFF centered hero in busy background meshes or glassmorphic cards.",
    "NEVER round the crisp 10px geometric buttons into oversized squishy pills everywhere.",
    "NEVER replace high-contrast #030711 obsidian section breaks with washed-out mid-gray bands."
  ],
  antiAiRulesZh: [
    "严禁把标志性的高纯度 #FF6900 活力橙换成发灰的浅橘粉或霓虹紫。",
    "严禁在极净纯白居中首屏背后叠加杂乱网格光斑或玻璃拟态卡片。",
    "严禁把干练的 10px 圆角几何按钮全改成过度臃肿的圆胶囊。",
    "严禁把高反差 #030711 深海黑分段块弱化成缺乏对比度的中灰条。"
  ],
  scraped: dbtLabsScrapedData
};
