import type { CatalogBrandSpec } from "@/core/design-md";
import { encoreScrapedData } from "./scraped";

export const encoreSpec: CatalogBrandSpec = {
  id: "encore",
  slug: "encore.dev",
  siteUrl: "https://encore.dev",
  name: "Encore",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/encore/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 527.7 102.2" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M490.2,35.7c-10.4-0.1-16.8,6.3-15.2,22.1c9.1-3.6,18.4-7.9,27.7-13.1C500,36.6,493,35.7,490.2,35.7z M494.2,102.2c-26.3-0.2-42.6-17-42.6-44c0-26.7,15.2-43.3,39.7-43.3c20.6,0,33.5,12.9,37.4,37.3c-14.2,9.4-30,17.7-46.6,24.1 c0,0,4.3,3.1,13.2,3h32.4v22.9H494.2z M242.4,102.2V52.8c0-11.1-3-14.3-13.3-14.3h-11v63.7H195V15.9h36.7 c22.7,0,33.7,10.4,33.7,31.9v54.4H242.4z M312.7,102.2c-26.4,0-42.8-16.3-42.8-42.9c0-26.8,16.3-43.3,42.6-43.3h10v23.6h-8.4 c-13,0.2-20.4,7.4-20.4,19.8c0,12,7.4,19,20.4,19.1h8.8v23.7H312.7z M406.8,102.2V47.8c0-21.5,11-31.9,33.7-31.9h10.7v22.6h-8 c-10.3,0-13.3,3.2-13.3,14.3v49.4H406.8z M152.4,35.7c-10.4-0.1-16.8,6.3-15.2,22.1c9.1-3.6,18.4-7.9,27.7-13.1 C162.2,36.6,155.2,35.7,152.4,35.7z M156.4,102.2c-26.3-0.2-42.6-17-42.6-44c0-26.7,15.2-43.3,39.7-43.3 c20.6,0,33.5,12.9,37.4,37.3c-14.2,9.4-30,17.7-46.6,24.1c0,0,4.3,3.1,13.2,3h32.4v22.9H156.4z M90.9,79.2v23H0V32.8 c14.4-3.1,28.7-7.1,42.6-12C59.2,15,75.3,8.1,90.9,0v25.6C77.7,32,64,37.6,50.1,42.5C34.4,48,18.3,52.4,2,55.8V56 c30.1-2.8,59.7-7.7,88.9-14.5V65C61.7,71.6,32,76.3,2,79v0.2H90.9z M324.7,59c0,27.7,14.6,44.9,38.8,44.9s38.8-17.2,38.8-44.9 c0.1-14.7-3.8-26.1-11.5-33.8c-6.7-6.8-16.4-10.5-27.3-10.5s-20.6,3.7-27.3,10.5C328.5,33,324.6,44.4,324.7,59z M346.9,59.4 c0-13.1,6.7-22,16.6-22s16.6,8.8,16.6,22c0,13.1-6.6,21.6-16.6,21.6C353.5,81,346.9,72.5,346.9,59.4z"/></svg>',
  platformLabel: "Web · Agentic Cloud Infra",
  category: "Infra",
  tags: ["infra", "light", "swiss-paper", "acid-lime", "wireframe"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "米纸酸黄"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Paper & Lime"],
  goodForZh: ["云基建平台", "后端框架", "分布式追踪", "技术白皮书"],
  goodForEn: ["Cloud Infra Platforms", "Backend Frameworks", "Distributed Tracing", "Technical Playbooks"],
  notForZh: ["暗黑游戏站", "奢华彩妆", "多图电商"],
  notForEn: ["Dark Gaming Portals", "Luxury Beauty", "Image-Heavy Retail"],
  summaryZh:
    "瑞士编辑级暖米纸画布（#EEEEE1）配极紧排 60px Suisse Int'l 双色对比大标题、锐利等轴线框拓扑图与点睛荧光酸黄（#E3FF00）操作按钮，以极低噪点印刷秩序诠释 AI 时代的真实云基础设施。",
  summaryEn:
    "Swiss editorial warm paper canvas (#EEEEE1) paired with tightly tracked 60px dual-tone Suisse Int'l display headlines, crisp isometric wireframe topologies, and razor-sharp #E3FF00 electric-lime action highlights.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "suisseIntl",
    body: "suisseIntl",
    mono: "suisseIntlMono",
    tracking: "-0.038em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "9999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "swiss-infra",
  ctaLabel: "Start for free",
  light: {
    canvas: "#EEEEE1",
    surface: "#FAFAF7",
    elevated: "#E7E7D9",
    border: "#D1D1C2",
    ink: "#111111",
    muted: "#4F4F49",
    accent: "#E3FF00",
    accentFg: "#111111"
  },
  dark: {
    canvas: "#111111",
    surface: "#1A1A18",
    elevated: "#242420",
    border: "#2E2E2A",
    ink: "#EEEEE1",
    muted: "#A1A196",
    accent: "#E3FF00",
    accentFg: "#111111"
  },
  rules: [
    "Anchor >= 88% of viewport area in warm Swiss-paper neutrals (#EEEEE1 canvas, #E7E7D9 recessed bands, #FAFAF7 cards) framed strictly by 1px rgba(20,20,20,0.10) hairlines.",
    "Reserve electric acid lime (#E3FF00) exclusively for primary 4px-radius buttons, CLI Copy boxes, and micro status highlights paired strictly with #111111 ink.",
    "Set H1 (60px, -0.038em tracking, 0.96 line-height) in Suisse Int'l (Inter alt) using muted-vs-solid dual-tone headline contrast, paired with tracked uppercase monospace eyebrows.",
    "Use razor-sharp 1px isometric wireframe diagrams and real distributed trace timelines instead of generic dark-neon cloud gradients."
  ],
  rulesZh: [
    "保持 88% 以上页面为暖米瑞士纸中性阶（#EEEEE1 主画布、#E7E7D9 浅分层、#FAFAF7 卡片），层次仅靠 1px rgba(20,20,20,0.10) 细线划分。",
    "标志性荧光酸黄（#E3FF00）仅克制用于 4px 小圆角主按钮、CLI 复制框与微型状态角标，前景文字严格配 #111111 深墨黑。",
    "主标题（60px、-0.038em 紧字距、0.96 行高）采用 Suisse Int'l（开源平替 Inter）灰黑双阶对比排版，眉标统一使用宽字距大写等宽体。",
    "用极细单色等轴线框拓扑与真实请求链路追踪窗替代千篇一律的黑底蓝紫云服务插画。"
  ],
  antiAiRulesEn: [
    "NEVER repaint Encore's signature #EEEEE1 warm cream canvas into dark generic purple-neon SaaS gradients.",
    "NEVER place white text on #E3FF00 electric lime buttons; always pair #E3FF00 with #111111 deep ink for high legibility.",
    "NEVER inflate the crisp 4px architectural panels into bubbly 24px cards with blurred drop-shadows.",
    "NEVER replace real distributed trace error spans and isometric wireframe cubes with stock server photography."
  ],
  antiAiRulesZh: [
    "严禁将标志性的 #EEEEE1 暖米纸画布替换成千篇一律的黑底蓝紫渐变 SaaS 风格。",
    "严禁在 #E3FF00 荧光酸黄按钮上使用白色文字，必须配 #111111 深墨黑确保极致对比度。",
    "严禁把 4px 利落纸感方框改成 24px 以上臃肿大圆角气泡或叠加弥散黑阴影。",
    "严禁用普通机房图库照片替代真实请求链路追踪报错卡片与单色等轴线框结构图。"
  ],
  scraped: encoreScrapedData
};
