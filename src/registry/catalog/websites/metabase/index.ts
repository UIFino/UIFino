import type { CatalogBrandSpec } from "@/core/design-md";
import { metabaseScrapedData } from "./scraped";

export const metabaseSpec: CatalogBrandSpec = {
  id: "metabase",
  slug: "metabase.com",
  siteUrl: "https://www.metabase.com",
  name: "Metabase",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/metabase/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M5.385 6.136c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-1.438 2.63c-.794 0-1.438.654-1.438 1.461s.644 1.461 1.438 1.461 1.438-.654 1.438-1.461-.644-1.461-1.438-1.461zm5.465-2.63c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.499-1.088 1.111.488 1.111 1.088 1.111 1.088-.498 1.088-1.111zm-1.088 5.592c.794 0 1.438-.654 1.438-1.461s-.644-1.461-1.438-1.461-1.438.654-1.438 1.461.643 1.461 1.438 1.461zm5.464-5.592c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111S11.4 7.247 12 7.247s1.088-.498 1.088-1.111zm.35-4.675c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461S11.206 0 12 0s1.438.654 1.438 1.461zm-.35 0C13.088.848 12.6.35 12 .35s-1.088.498-1.088 1.111S11.4 2.572 12 2.572s1.088-.498 1.088-1.111zm.35 8.806c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111.488 1.111 1.088 1.111 1.088-.499 1.088-1.111zm4.376-4.131c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111.488 1.111 1.088 1.111 1.088-.498 1.088-1.111zm2.939 1.461c.794 0 1.438-.654 1.438-1.461s-.644-1.461-1.438-1.461-1.438.654-1.438 1.461.644 1.461 1.438 1.461zm-4.027 1.209c-.794 0-1.438.654-1.438 1.461s.644 1.461 1.438 1.461 1.438-.654 1.438-1.461-.643-1.461-1.438-1.461zm4.027 0c-.794 0-1.438.654-1.438 1.461s.644 1.461 1.438 1.461 1.438-.654 1.438-1.461-.644-1.461-1.438-1.461zM3.947 12.857a1.45 1.45 0 0 0-1.438 1.461c0 .807.644 1.461 1.438 1.461s1.438-.654 1.438-1.461a1.45 1.45 0 0 0-1.438-1.461zm5.465 1.5c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.655 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111.488 1.111 1.088 1.111 1.088-.498 1.088-1.111zM12 12.896c-.794 0-1.438.654-1.438 1.461s.644 1.461 1.438 1.461 1.438-.654 1.438-1.461-.644-1.461-1.438-1.461zm5.464 1.461c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.655 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111.488 1.111 1.088 1.111 1.088-.498 1.088-1.111zm2.939-1.461c-.794 0-1.438.654-1.438 1.461s.644 1.461 1.438 1.461 1.438-.654 1.438-1.461-.644-1.461-1.438-1.461zM3.947 16.948c-.794 0-1.438.654-1.438 1.461s.644 1.461 1.438 1.461 1.438-.654 1.438-1.461-.644-1.461-1.438-1.461zm5.465 1.5c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111.488 1.111 1.088 1.111 1.088-.498 1.088-1.111zm4.376 0c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111.488 1.111 1.088 1.111 1.088-.498 1.088-1.111zm.35 4.091c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111S11.4 23.65 12 23.65s1.088-.498 1.088-1.111zm4.376-4.091c0 .807-.644 1.461-1.438 1.461s-1.438-.654-1.438-1.461.644-1.461 1.438-1.461 1.438.654 1.438 1.461zm-.35 0c0-.613-.488-1.111-1.088-1.111s-1.088.498-1.088 1.111.488 1.111 1.088 1.111 1.088-.498 1.088-1.111zm2.939-1.461c-.794 0-1.438.654-1.438 1.461s.644 1.461 1.438 1.461 1.438-.654 1.438-1.461-.644-1.461-1.438-1.461z"/></svg>',
  platformLabel: "Web · Open-Source BI",
  category: "Infra",
  tags: ["infra", "light", "bi", "sky-blue", "clean-charts"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "清爽晴空蓝"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Clean Sky Blue"],
  goodForZh: ["开源BI", "嵌入式图表", "指标看板", "语义层工具"],
  goodForEn: ["Open-Source BI", "Embedded Charts", "Metrics Dashboards", "Semantic Layers"],
  notForZh: ["暗黑游戏站", "复古画册", "时尚电商"],
  notForEn: ["Dark Gaming", "Vintage Print", "Fashion Retail"],
  summaryZh:
    "以高亲和力的纯白（#FFFFFF）与极浅灰（#F9FAFB）画布为底座，配合 60px 紧凑粗体标题、12px 温润圆角晴空蓝（#509EE3）按钮与清晰无阴影柱状图表，呈现人人可读的现代开源 BI 体验。",
  summaryEn:
    "Approachable #FFFFFF and #F9FAFB analytics system combining tight 60px bold titles, friendly 12px-radius #509EE3 blue buttons, and crisp flat bar charts built for verifiable self-serve BI.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Lato",
    body: "Lato",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["6px", "10px", "12px", "16px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "opensource-bi",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F5F6F7",
    border: "#E2E4E9",
    ink: "#22242B",
    muted: "#5A6072",
    accent: "#2D78BD",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#071722",
    surface: "#0F2433",
    elevated: "#183347",
    border: "#25455E",
    ink: "#F4F7FA",
    muted: "#9CB3C5",
    accent: "#509EE3",
    accentFg: "#071722"
  },
  rules: [
    "Keep >= 85% of viewport area in clean #FFFFFF and #F9FAFB neutral bands so sky-blue data visualizations stay immediately legible.",
    "Use friendly 12px card and button radii paired with crisp 1px #E2E4E9 borders rather than heavy floating shadows.",
    "Reserve Metabase blue (#509EE3 for charts and marks, #2D78BD for white-text CTAs) strictly for primary actions and active metrics.",
    "Set H1 (60px) in tight 700-weight grotesque type (DM Sans alt, -0.04em tracking) alongside clear JetBrains Mono install prompts."
  ],
  rulesZh: [
    "保持 85% 以上页面为纯白（#FFFFFF）与微灰（#F9FAFB）画布，确保晴空蓝图表数据一目了然。",
    "卡片与按钮统一采用亲和克制的 12px 圆角与 1px #E2E4E9 细框，避免厚重弥散阴影。",
    "图表与徽标使用标志性晴空蓝（#509EE3），白字主行动按钮加深至高对比度 #2D78BD。",
    "60px 主标题采用紧凑 -0.04em 负字距的 700 字重几何体（开源平替 DM Sans），安装提示统一用 JetBrains Mono。"
  ],
  antiAiRulesEn: [
    "NEVER repaint Metabase's approachable #FFFFFF / #509EE3 analytics canvas into dark cyber-neon BI clichés.",
    "NEVER put white text on pale sky-blue fills without ensuring WCAG AA contrast (#2D78BD or darker).",
    "NEVER swap authentic bar charts, KPI cards, and SQL inspection views for abstract 3D pie-chart clipart.",
    "NEVER overcrowd charts with rainbow gradients; keep data series anchored in harmonious blue-slate tones."
  ],
  antiAiRulesZh: [
    "严禁把亲和清晰的 #FFFFFF / #509EE3 浅色 BI 系统改成暗黑霓虹赛博风。",
    "严禁在浅天蓝底上直接写白字，主按钮需保持 #2D78BD 以上对比度。",
    "严禁用抽象 3D 饼图插画替代真实柱状仪表盘、KPI 卡与 SQL 校验界面。",
    "严禁给图表填充浮夸彩虹渐变，保持晴空蓝与中性石板灰克制配色。"
  ],
  scraped: metabaseScrapedData
};
