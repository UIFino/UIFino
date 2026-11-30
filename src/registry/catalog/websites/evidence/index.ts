import type { CatalogBrandSpec } from "@/core/design-md";
import { evidenceScrapedData } from "./scraped";

export const evidenceSpec: CatalogBrandSpec = {
  id: "evidence",
  slug: "evidence.dev",
  siteUrl: "https://evidence.dev",
  name: "Evidence",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/evidence/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4.5" y="5.5" width="19" height="17" rx="3" stroke="currentColor" stroke-width="2"/><path d="M8.5 16.5L12.5 12.5L15.5 15L19.5 10.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · BI as Code & Analytics Agents",
  category: "Infra",
  tags: ["infra", "light", "monochrome", "bi-as-code", "geist"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "纸白单色风"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Paper Monochrome BI"],
  goodForZh: ["BI-as-Code 数据应用", "极简纸白分析产品", "Geist 单色工程工具", "出版级商业报表站"],
  goodForEn: ["BI-as-Code Products", "Paper-White Analytics Tools", "Monochrome Geist DevTools", "Data Reporting SaaS"],
  notForZh: ["重度霓虹暗黑炫技站", "彩色渐变营销页", "高饱和娱乐内容站"],
  notForEn: ["Neon Dark Showcase Sites", "Rainbow Gradient Landers", "High-Saturation Consumer Apps"],
  summaryZh:
    "以出版级纸白 #FCFCFC 画布搭配全栈 Geist 排版与黑白灰阶克制体系：首屏 48px Geist 500 标题用实黑 #000000 与银灰 #A3A3A3 自然分层，配 #171717 炭黑 9999px 全圆角胶囊按钮与高拟真双栏 BI-as-Code 实景报告台，将一切品牌噪音让位给清晰可信的数据图表。",
  summaryEn:
    "Publication-grade #FCFCFC paper-white canvas styled in strict monochrome Geist typography—splitting its 48px headline across #000000 black and #A3A3A3 silver above #171717 pill CTAs and a serene dual-pane BI-as-code workspace.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "16px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "paper-monochrome-bi-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FCFCFC",
    surface: "#FFFFFF",
    elevated: "#F5F5F5",
    border: "#E5E5E5",
    ink: "#000000",
    muted: "#737373",
    accent: "#171717",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141414",
    elevated: "#1C1C1C",
    border: "#262626",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#FAFAFA",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Maintain a calm, editorial paper-white #FCFCFC canvas paired with pure #FFFFFF report frames and 1px #E5E5E5 neutral hairlines.",
    "Use two-tone 48px Geist 500 headlines (#000000 primary phrase + #A3A3A3 secondary continuation) to establish hierarchy without color noise.",
    "Keep chrome strictly monochrome (#171717 pill primary CTAs, #FFFFFF outline pills) so data lines and charts inside the report frame hold 100% of the chromatic focus.",
    "Showcase authentic SQL + Markdown workflows and readable business charts right inside the hero rather than abstract illustrations."
  ],
  rulesZh: [
    "坚持冷静的 #FCFCFC 纸白画布、#FFFFFF 纯白报告面板与 1px #E5E5E5 极细灰框，营造出版级数据阅读秩序。",
    "首屏 48px Geist 500 主标以 #000000 实黑与 #A3A3A3 银灰双阶区分主次，不靠彩色渐变制造层级。",
    "外围控件严格保持 #171717 炭黑胶囊与白底描边单色体系，将全部色彩注意力留给画布内部的数据折线与指标变化。",
    "在首屏直接呈现双栏智能体对话与可审计业务折线看板，而非空泛抽象插画。"
  ],
  antiAiRulesEn: [
    "NEVER paint Evidence's serene paper-white monochrome interface with loud purple/cyan SaaS gradients.",
    "NEVER swap the #171717 charcoal 9999px pill CTA for glowing neon blue buttons.",
    "NEVER replace the real dual-pane BI report preview with generic floating 3D pie-chart clipart.",
    "NEVER mix heavy drop shadows or thick dark borders onto the subtle #FCFCFC / #E5E5E5 surface hierarchy."
  ],
  antiAiRulesZh: [
    "严禁把沉静优雅的纸白单色 BI 界面涂满刺眼的紫青 SaaS 渐变。",
    "严禁把 #171717 炭黑全圆角胶囊主按钮替换成发光霓虹蓝按钮。",
    "严禁把真实的双栏 BI-as-Code 报告实景窗换成廉价悬浮 3D 饼图插画。",
    "严禁在轻盈的 #FCFCFC 与 #E5E5E5 表面层级上叠加厚重投影或粗黑边框。"
  ],
  scraped: evidenceScrapedData
};
