import type { CatalogBrandSpec } from "@/core/design-md";
import { encoreScrapedData } from "./scraped";

export const encoreSpec: CatalogBrandSpec = {
  id: "encore",
  slug: "encore.dev",
  siteUrl: "https://encore.dev",
  name: "Encore",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/encore/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 9.5C9.5 8.2 15.5 6.4 24 3.5V9.2C17.5 11.7 11 13.7 4 15.2V9.5ZM4 17.2C11 16 17.5 14.3 24 12.2V17.6C17.5 19.6 11 21.1 4 22V17.2ZM4 22.8H24V25.5H4V22.8Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Cloud Infra Automation",
  category: "Infra",
  tags: ["infra", "light", "swiss-grid", "putty-paper", "acid-lime"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "暖米纸酸绿"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Swiss Putty Paper"],
  goodForZh: ["后端架构平台", "基础设施自动化", "瑞士工程美学", "终端工具官网"],
  goodForEn: ["Backend Platforms", "Infra Automation", "Swiss Engineering", "CLI Tooling"],
  notForZh: ["深色赛博霓虹", "柔粉消费品", "重摄影旅游站"],
  notForEn: ["Dark Cyber Neon", "Soft Pastel Retail", "Photo-Heavy Travel"],
  summaryZh:
    "瑞士国际主义暖米建筑纸画布（#EEEEE1）配极紧行高 0.96 的 Suisse Int'l 60px 黑墨大字、全大写等宽导航、荧光酸绿（#E1FB15）CLI 复制按钮与高反差纯黑 #0C0C0C 终端舞台。",
  summaryEn:
    "Swiss-grid #EEEEE1 warm putty-paper canvas pairing ultra-tight (0.96 line-height) 60px Suisse Int'l black typography, uppercase monospace navigation, an #E1FB15 acid-lime CLI copy trigger, and a stark #0C0C0C terminal stage.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Suisse Int'l",
    body: "Suisse Int'l",
    mono: "Suisse Int'l Mono",
    tracking: "-0.038em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "swiss-blueprint",
  ctaLabel: "Get started",
  light: {
    canvas: "#EEEEE1",
    surface: "#FFFFFF",
    elevated: "#E7E7D9",
    border: "#D8D8CA",
    ink: "#111111",
    muted: "#57574F",
    accent: "#111111",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0C0C",
    surface: "#161614",
    elevated: "#22221E",
    border: "#32322C",
    ink: "#EEEEE1",
    muted: "#A3A396",
    accent: "#E1FB15",
    accentFg: "#111111"
  },
  rules: [
    "Anchor >= 85% of the page in warm architectural putty paper (#EEEEE1 and #E7E7D9) with stark #111111 ink and zero cold-gray wash.",
    "Set display titles in ultra-tight Suisse Int'l (Inter fallback): 60px / 600 weight / 0.96 line-height / -0.038em tracking.",
    "Use tracked uppercase 12px monospace (IBM Plex Mono fallback) for top navigation links, CLI kickers, and technical tabs.",
    "Create dramatic contrast via a single pitch-black (#0C0C0C) terminal showcase and a single acid-lime (#E1FB15) utility Copy button."
  ],
  rulesZh: [
    "保持 85% 以上页面为温润暖米建筑纸（#EEEEE1 与 #E7E7D9）配纯粹 #111111 黑墨字，彻底避开冰冷蓝灰。",
    "主标题严格维持瑞士海报式紧排（60px / 600 字重 / 0.96 行高 / -0.038em 负字距，开源平替 Inter）。",
    "顶部导航、CLI 眉标与步骤标签统一采用 12px 全大写等宽字体（开源平替 IBM Plex Mono）。",
    "视觉焦点只来自两处高反差锚点：全黑 #0C0C0C 终端实景框与右上 #E1FB15 荧光酸绿一键复制按钮。"
  ],
  antiAiRulesEn: [
    "NEVER swap the tactile #EEEEE1 putty-paper canvas for sterile #FFFFFF SaaS white or dark neon gradients.",
    "NEVER overuse #E1FB15 acid-lime across headlines or card fills; restrict it strictly to one compact utility action button.",
    "NEVER loosen H1 line-height to 1.4+; Encore's Swiss poster authority depends on ultra-tight 0.96 leading and -0.038em tracking.",
    "NEVER add floating pastel badges or decorative illustrations around the #0C0C0C terminal stage."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的纯白或暗黑渐变替代极具印刷纸张质感的 #EEEEE1 暖米建筑纸画布。",
    "严禁在大标题或整块卡片上滥用 #E1FB15 荧光酸绿，它只能作为单枚紧凑工具按钮点睛。",
    "严禁放宽主标题行高，0.96 紧行高与 -0.038em 负字距是瑞士网格秩序感的核心。",
    "严禁在纯黑终端实景外围堆砌悬浮彩色标签或卡通插画。"
  ],
  scraped: encoreScrapedData
};
