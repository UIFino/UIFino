import type { CatalogBrandSpec } from "@/core/design-md";
import { zeplinScrapedData } from "./scraped";

export const zeplinSpec: CatalogBrandSpec = {
  id: "zeplin",
  slug: "zeplin.io",
  siteUrl: "https://zeplin.io",
  name: "Zeplin",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/zeplin/cover.webp",
  logoUrl: "/catalog/zeplin/logo.png",
  platformLabel: "Web · Design Delivery",
  category: "Design",
  tags: ["design", "handoff", "collaboration", "blue-accent", "editorial"],
  shortTagsZh: ["桌面网站", "设计创意", "清爽交付流", "手写点缀风"],
  shortTagsEn: ["Website", "Design", "Design Handoff", "Editorial Notes"],
  goodForZh: ["设计协作站", "交付工具页", "规范管理站", "产品定价页"],
  goodForEn: ["Design Handoff", "Team Tools", "Spec Portals", "SaaS Pricing"],
  notForZh: ["暗黑赛博站", "硬核终端站", "奢侈品画册"],
  notForEn: ["Cyber Themes", "CLI Tools", "Luxury Print"],
  summaryZh:
    "老牌设计交付平台 Zeplin 的温暖清爽官网：大面积纯白（#FFFFFF）画布搭配标志性工程蓝（#1863DC / #419BF9）与手写笔触批注（Biro Script 风格），以方格纸与 CEO 公开信营造亲切的设计师团队氛围。",
  summaryEn:
    "Design delivery platform Zeplin combines an airy #FFFFFF canvas with signature engineering blue (#1863DC / #419BF9), handwritten script annotations, ruled notebook CEO letter storytelling, and clean product pricing matrices.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SF Pro Display",
    body: "SF Pro Display",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "collaborative-design-handoff",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F6FA",
    elevated: "#FFFFFF",
    border: "#E2E6EF",
    ink: "#212121",
    muted: "#5C6370",
    accent: "#1863DC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101218",
    surface: "#181C26",
    elevated: "#222734",
    border: "#323A4D",
    ink: "#F4F6FB",
    muted: "#9AA4B8",
    accent: "#419BF9",
    accentFg: "#0A0E17"
  },
  rules: [
    "Keep the canvas crisp #FFFFFF (99%+ neutral surface) so product UI collages and blue annotations read effortlessly.",
    "Use signature Zeplin blue (#1863DC / #419BF9) for structural highlights, handwritten editorial callouts, and primary actions.",
    "Humanize software marketing with tactile paper metaphors—such as the ruled CEO letter band—balanced against sharp interface mockups.",
    "Organize complex pricing tiers with clear checkmark matrices and generously padded light-blue highlight headers."
  ],
  rulesZh: [
    "保持高占比纯白（#FFFFFF）主画布，让界面协作拼图与蓝色标注线条一目了然。",
    "标志性工程蓝（#1863DC / #419BF9）统一用于核心按钮、边框强调与手写风格批注。",
    "用方格纸与 CEO 公开信等温润纸感隐喻软化工具营销氛围，并与清晰软件界面截图形成互补。",
    "定价方案对比矩阵采用清晰勾选项与舒展列间距，降低企业团队决策负担。"
  ],
  antiAiRulesEn: [
    "NEVER drown Zeplin's friendly white workspace in harsh dark neon cyberpunk gradients.",
    "NEVER strip away the playful orange-yellow blimp brand identity or warm handwritten accents.",
    "NEVER cram pricing comparison matrices into dense unspaced micro-tables.",
    "NEVER apply heavy dark drop shadows beneath UI collage frames meant to feel pinned on a canvas."
  ],
  antiAiRulesZh: [
    "严禁把清爽明亮的白色设计交付画布改成阴沉霓虹暗黑风。",
    "严禁丢弃标志性橙黄飞艇徽标与轻快手写批注的人情味细节。",
    "严禁把多档定价对比表压缩成拥挤不堪的密排小字。",
    "严禁在拼贴画布预览框下叠加厚重黑影破坏轻盈稿纸质感。"
  ],
  scraped: zeplinScrapedData
};
