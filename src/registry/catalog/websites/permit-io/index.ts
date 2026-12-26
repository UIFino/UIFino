import type { CatalogBrandSpec } from "@/core/design-md";
import { permitIoScrapedData } from "./scraped";

export const permitIoSpec: CatalogBrandSpec = {
  id: "permit-io",
  slug: "permit.io",
  siteUrl: "https://www.permit.io",
  name: "Permit.io",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/permit-io/cover.webp",
  logoUrl: "/catalog/permit-io/logo.svg",
  platformLabel: "Web · Authorization API",
  category: "Security",
  tags: ["security", "iam", "dark", "violet", "orange"],
  shortTagsZh: ["安全合规", "权限引擎", "深海夜蓝", "紫橙撞色"],
  shortTagsEn: ["Security", "IAM AuthZ", "Midnight Navy", "Violet & Orange"],
  goodForZh: ["权限控制官网", "安全开发平台", "暗色定价矩阵", "策略可视化页"],
  goodForEn: ["Authorization Platforms", "Developer IAM Sites", "Dark Pricing Matrices", "Policy Builders"],
  notForZh: ["极简黑白杂志", "生鲜零售页", "儿童绘本社区"],
  notForEn: ["Monochrome Print Zines", "Grocery Storefronts", "Kids Storybook Apps"],
  summaryZh:
    "深海夜蓝（#050816）暗黑主画布搭配 15%～35% 透明度电紫（#875CFF）细线边框与信号暖橙（#F57100）高反差行动点，首屏以温暖柴犬守卫实景摄影破局冰冷安全叙事，搭配 60px Manrope 粗体排版极具辨识度。",
  summaryEn:
    "Midnight-navy (#050816) canvas framed by crisp translucent violet (#875CFF) hairlines and vivid signal-orange (#F57100) CTAs, pairing warm editorial watchdog hero photography with bold 60px Manrope display typography.",
  openFontAlt: "Manrope + JetBrains Mono",
  fonts: {
    display: "Manrope",
    body: "Manrope",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "midnight-violet-orange-authz",
  ctaLabel: "Start Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F3FF",
    elevated: "#ECE8FC",
    border: "#DDD6F8",
    ink: "#0B1020",
    muted: "#4F5A73",
    accent: "#BD5400",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#050816",
    surface: "#0B1020",
    elevated: "#131830",
    border: "#2B244E",
    ink: "#EAEDF5",
    muted: "#94A3B8",
    accent: "#F57100",
    accentFg: "#0A0602"
  },
  rules: [
    "Keep ~90% of the dark UI rooted in deep midnight navy (#050816 / #0B1020) so translucent violet hairlines (rgba(135,92,255,0.2)) and orange CTAs feel crisp and restrained.",
    "Set hero H1 at 60px bold 700-weight Manrope with tight 1.00 line-height and -0.025em tracking over atmospheric photography with smooth dark bottom fade.",
    "Pair bright signal-orange (#F57100) dark-mode buttons strictly with deep #0A0602 ink (~6.9:1 contrast), and use deeper #C85A00 with white text in light mode.",
    "Separate dense RBAC/ABAC/ReBAC pricing rows via subtle 1px translucent rules rather than heavy filled alternating stripes."
  ],
  rulesZh: [
    "保持约 90% 画面沉淀在深海夜蓝（#050816 / #0B1020）中性暗面，仅让微透电紫细框（#875CFF）与暖橙按钮成为焦点。",
    "首屏主标题采用 60px 700 粗体 Manrope（行高 1.00、字距 -0.025em），叠加在底部柔和暗化的实景摄影之上提升情感记忆度。",
    "暗色模式亮橙主按钮（#F57100）必须搭配深棕黑文字（#0A0602）保证近 7:1 对比度；浅色模式使用加深橙（#C85A00）配纯白字。",
    "多档细粒度权限对比表使用 1px 低透明度细横线区隔参数行，避免厚重斑马纹破坏暗夜秩序。"
  ],
  antiAiRulesEn: [
    "NEVER put pure white text directly on #F57100 orange CTAs; pair signal orange with deep #0A0602 dark ink.",
    "NEVER replace Permit.io's memorable warm photography and orange-violet accent tension with generic cyan-blue hacker templates.",
    "NEVER wrap pricing cards in loud glowing neon box-shadows; rely on crisp 1px rgba(135,92,255,0.25) borders.",
    "NEVER sacrifice readability with low-contrast muted gray body copy over dark violet gradients; keep primary body at #EAEDF5 / #CBD5E1."
  ],
  antiAiRulesZh: [
    "严禁在 #F57100 亮暖橙按钮上放置纯白文字，必须搭配 #0A0602 深棕黑前景字防止融底。",
    "严禁用千篇一律的青蓝黑客线条模板替换品牌独有的暖调摄影与紫橙撞色张力。",
    "严禁给定价卡叠加刺眼霓虹紫发光外阴影，坚持克制的 1px 半透电紫细描边。",
    "严禁在深紫渐变底上放置过暗灰字，正文严格维持 #EAEDF5 / #CBD5E1 高清晰度层级。"
  ],
  scraped: permitIoScrapedData
};
