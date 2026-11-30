import type { CatalogBrandSpec } from "@/core/design-md";
import { spaceliftScrapedData } from "./scraped";

export const spaceliftSpec: CatalogBrandSpec = {
  id: "spacelift",
  slug: "spacelift.io",
  siteUrl: "https://spacelift.io",
  name: "Spacelift",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/spacelift/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="6" fill="currentColor"/><ellipse cx="14" cy="14" rx="12" ry="3.8" transform="rotate(-14 14 14)" stroke="currentColor" stroke-width="2.2"/></svg>',
  platformLabel: "Web · IaC Orchestration Platform",
  category: "Infra",
  tags: ["infra", "dark", "violet", "aqua", "iac"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "深空蓝与电光紫"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Space Navy & Violet"],
  goodForZh: ["IaC 基础设施编排", "平台工程治理", "策略合规控制台", "企业 DevOps 官网"],
  goodForEn: ["IaC Orchestration", "Platform Engineering", "Policy Governance", "Enterprise DevOps"],
  notForZh: ["极简黑白新闻站", "高留白文艺画廊", "暖纸色个人博客"],
  notForEn: ["Monochrome Newsrooms", "Minimalist Galleries", "Warm Paper Blogs"],
  summaryZh:
    "以深空海军蓝（#171721 / #1A1A25）为画布基调，辅以 62px Nunito Sans 800 粗体标题、#7C47FC 电光紫 6px 主行动键、水青薄荷（#82FFE8）至电光紫发光轨道图谱，以及带 1px #373F58 钢蓝描边与深层暗影的 16px 治理卡片。",
  summaryEn:
    "Deep space navy (#171721 / #1A1A25) canvas anchored by 62px Nunito Sans 800 display headlines, 6px #7C47FC electric-violet CTAs, luminous #82FFE8-to-#7C47FC orbital diagrams, and 16px #373F58 steel-bordered cards.",
  openFontAlt: "Nunito Sans + JetBrains Mono",
  fonts: {
    display: "Nunito Sans",
    body: "Nunito Sans",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "16px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "iac-orchestration-dark",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#F4F4F9",
    surface: "#FFFFFF",
    elevated: "#E8E9ED",
    border: "#D1D2D9",
    ink: "#131417",
    muted: "#666A75",
    accent: "#7C47FC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#171721",
    surface: "#1A1A25",
    elevated: "#12121A",
    border: "#373F58",
    ink: "#FFFFFF",
    muted: "#D8D8E6",
    accent: "#7C47FC",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Ground dark hero and orchestration sections in #171721 / #1A1A25 deep space navy while reserving #F4F4F9 / #FFFFFF exclusively for crisp mid-page contrast blocks.",
    "Reserve the #82FFE8-to-#7C47FC aqua-violet gradient for the 48px announcement strip, Saturn orbital ring graphics, and key lifecycle highlights.",
    "Set headlines in bold Nunito Sans 800 (62px hero, 32px section) paired with compact 13px uppercase #D8D8E6 kickers and 6px radius #7C47FC primary buttons.",
    "Elevate dark governance cards using 16px corners, 1px #373F58 steel-navy borders, and deep 0 31px 73px #0C1118 drop shadows."
  ],
  rulesZh: [
    "核心首屏与编排区域采用 #171721 / #1A1A25 深空海军蓝基底，仅在局部对比章节使用冷白底色拉开节奏。",
    "将 #82FFE8 水青至 #7C47FC 电光紫双色渐变集中用于顶部 48px 通告条与核心轨道生命周期图示，避免全页滥用。",
    "主副标题使用 Nunito Sans 800 粗体（62px 首屏 / 32px 章节），配合 13px 大写 #D8D8E6 眉标与 6px 圆角 #7C47FC 按钮。",
    "暗色治理卡片统一使用 16px 圆角、1px #373F58 钢蓝描边与 0 31px 73px #0C1118 深投影构建空间层次。"
  ],
  antiAiRulesEn: [
    "NEVER turn the whole page into a rainbow aqua-violet gradient; confine #82FFE8 to orbital strokes and the top announcement strip.",
    "NEVER swap Nunito Sans 800 bold display headers for thin hairline sans-serif fonts that weaken Spacelift's industrial solidity.",
    "NEVER remove the 1px #373F58 steel-navy border on #171721 cards, or dark surfaces will collapse into flat undifferentiated blocks.",
    "NEVER inflate 6px crisp rectangular CTAs into oversized 9999px glossy capsules."
  ],
  antiAiRulesZh: [
    "严禁将水青紫渐变铺满整页背景，#82FFE8 必须严格克制在轨道弧线与 48px 顶部通告条内。",
    "严禁把 800 字重 Nunito Sans 粗体主标替换成超细无衬线体，否则会削弱平台工程的厚重感。",
    "严禁省去 #171721 卡片外围的 1px #373F58 钢蓝细描边，避免暗色区块融成一团失去层级。",
    "严禁将 6px 利落矩形按钮改成大圆角胶囊，需保持 40px 高度的扎实工业比例。"
  ],
  scraped: spaceliftScrapedData
};
