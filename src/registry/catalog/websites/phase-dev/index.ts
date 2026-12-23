import type { CatalogBrandSpec } from "@/core/design-md";
import { phaseDevScrapedData } from "./scraped";

export const phaseDevSpec: CatalogBrandSpec = {
  id: "phase-dev",
  slug: "docs.phase.dev",
  siteUrl: "https://docs.phase.dev/console",
  name: "Phase Console Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/phase-dev/cover.jpg",
  logoSvg:
    '<svg class="phase-doc-mark" xmlns="http://www.w3.org/2000/svg" width="368.561" height="545.2" viewBox="0 0 368.561 545.2" fill="none" role="img" aria-label="Phase"> <style>.phase-doc-mark{color:#000}@media(prefers-color-scheme:dark){.phase-doc-mark{color:#fff}}html[data-theme=light] .phase-doc-mark{color:#000}html[data-theme=dark] .phase-doc-mark{color:#fff}span:has(>.phase-doc-mark){margin:7px;min-width:16px;min-height:16px}</style><path fill-rule="evenodd" clip-rule="evenodd" d="M137.661 448.576L119 540L144.475 545.2L163.226 453.334C170.135 454.12 177.161 454.523 184.28 454.523C286.055 454.523 368.561 372.018 368.561 270.243C368.561 186.668 312.925 116.087 236.669 93.516L254.695 5.2L229.221 0L211.274 87.926C202.463 86.633 193.45 85.963 184.28 85.963C82.505 85.963 0 168.468 0 270.243C0 355.912 58.458 427.928 137.661 448.576ZM173.078 405.066C176.772 405.369 180.508 405.523 184.28 405.523C258.993 405.523 319.561 344.956 319.561 270.243C319.561 210.39 280.691 159.616 226.817 141.786L173.078 405.066ZM201.453 136.042L147.482 400.458C90.652 384.431 49 332.201 49 270.243C49 195.53 109.567 134.963 184.28 134.963C190.097 134.963 195.829 135.33 201.453 136.042Z" fill="currentColor"/> </svg>',
  platformLabel: "Web · Security documentation",
  category: "Security",
  tags: [
    "environment management",
    "product manuals",
    "access control",
    "security operations",
    "console walkthrough"
  ],
  shortTagsZh: ["安全手册", "环境管理", "图解步骤", "权限管理"],
  shortTagsEn: ["Security docs", "Environments", "Illustrated steps", "Access controls"],
  goodForZh: ["运维手册", "权限配置", "后台导览"],
  goodForEn: ["Operations manuals", "Access controls", "Console guides"],
  notForZh: ["消费商城", "品牌海报", "数据大屏"],
  notForEn: ["Consumer retail", "Brand posters", "Wall dashboards"],
  summaryZh:
    "这两页不是登录后的控制台，而是 Phase 的控制台使用手册。总览先给真实界面，再用六个入口说明能管什么；环境指南把“新建”“克隆”“管理访问”和“删除或恢复”分开讲，每一步都紧跟产品画面。来源与署名：https://uifino.com/catalog/phase-dev/ATTRIBUTION.txt。",
  summaryEn:
    "These are two public guides to Phase Console, not a signed-in dashboard. The overview pairs one real product screenshot with six topic links. The environments walkthrough separates creation, cloning, access management and removal, showing the relevant console state alongside each decision. Source and credits: https://uifino.com/catalog/phase-dev/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "ui-sans-serif",
    body: "ui-sans-serif",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 40, 64],
  archetype: "console-handbook-with-annotated-product-steps",
  ctaLabel: "Environments",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F5",
    elevated: "#ECFDF5",
    border: "#E4E4E7",
    ink: "#18181B",
    muted: "#52525B",
    accent: "#10B981",
    accentFg: "#18181B"
  },
  dark: {
    canvas: "#18181B",
    surface: "#27272A",
    elevated: "#3F3F46",
    border: "#52525B",
    ink: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#34D399",
    accentFg: "#18181B"
  },
  rulesZh: [
    "1440px 桌面留下 320px 的章节树和 56px 的顶栏；手机收合章节树，不把密密麻麻的导航塞进正文。",
    "总览先放一张 800px 宽的控制台全貌，下面再用六个题目分流。桌面是三列两行，390px 手机是单列六行。",
    "一级标题使用 24px/32px、700 字重，正文使用 14px/28px；小字号靠行距而非夸张标题保持阅读节奏。",
    "把操作画面嵌在操作次序中，保持原图比例与 8px 圆角；以绿色提示和红色警告区分说明与风险。"
  ],
  rules: [
    "At 1440px reserve 320px for the chapter tree and 56px for top navigation. Collapse the tree on mobile so navigation does not flood the article.",
    "Start the overview with an 800px-wide console screenshot, then route readers through six topics. Three columns become six stacked cards at 390px.",
    "Use a 24px/32px title at weight 700 and 14px/28px prose. Use line height rather than oversized headings to pace the article.",
    "Place product states in procedural order with their original proportions and 8px corners. Mint notes and red warnings serve different roles."
  ],
  antiAiRulesZh: [
    "别把总览变成营销首屏。保留看得清的产品实图，不用渐变插画代替界面。",
    "不要给六个主题配六套品牌色。靠图标、标题和各自一句说明区分入口。",
    "不要把长教程切成独立营销卡片；用户应该能从克隆菜单一直读到下一张克隆对话框。",
    "不要靠红绿单独解释危险操作；警告仍需写清待删除和立即删除的区别。"
  ],
  antiAiRulesEn: [
    "Do not turn the overview into a marketing hero. Keep the readable product image instead of a decorative gradient.",
    "Do not assign six brand colors to six topics. An icon, heading and short description identify each link.",
    "Do not turn a procedure into disconnected feature cards. Keep the clone menu and its resulting dialog in one sequence.",
    "Do not communicate risk solely by color. Explain scheduled removal and immediate deletion in words."
  ],
  scraped: phaseDevScrapedData
};
