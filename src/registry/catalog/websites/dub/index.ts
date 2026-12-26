import type { CatalogBrandSpec } from "@/core/design-md";
import { dubScrapedData } from "./scraped";

export const dubSpec: CatalogBrandSpec = {
  id: "dub",
  slug: "dub.co",
  siteUrl: "https://dub.co",
  name: "Dub",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/dub/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"9.5\" cy=\"12\" r=\"5\" stroke=\"currentColor\" stroke-width=\"2.4\"/><path d=\"M14.5 5V17\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"18.2\" cy=\"15.8\" r=\"1.8\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · Link Attribution Platform",
  category: "Content & Community",
  tags: [
    "content",
    "light",
    "monochrome",
    "grid-hairlines",
    "analytics"
  ],
  shortTagsZh: [
    "桌面网站",
    "内容社区",
    "极简黑白",
    "归因分析"
  ],
  shortTagsEn: [
    "Website",
    "Content & Community",
    "Crisp White",
    "Link Analytics"
  ],
  goodForZh: [
    "短链统计",
    "联盟分销",
    "数据看板",
    "白底工具"
  ],
  goodForEn: [
    "Short-Link Tools",
    "Affiliate Dashboards",
    "Conversion SaaS",
    "Minimalist Web Apps"
  ],
  notForZh: [
    "重度摄影",
    "荧光暗黑",
    "艺术杂志"
  ],
  notForEn: [
    "Editorial Photo Sites",
    "Neon Dark Apps",
    "Literary Magazines"
  ],
  summaryZh: "极简纯白与微灰方格画布（#FFFFFF 46.2% / #FAFAFA 37.8%）配 1px #E5E5E5 细边框、Satoshi 48px/500 居中大标题与深炭黑 8px 按钮（#171717），以柔和三色微标切换卡（Affiliate / Analytics / Short Links）展示高精致度归因面板。",
  summaryEn: "Crisp white and subtle square-grid canvas (#FFFFFF 46.2% / #FAFAFA 37.8%) with 1px #E5E5E5 hairlines, 48px/500 Satoshi display headlines, sharp #171717 obsidian buttons, and pastel-badged product switcher tabs framing live link analytics.",
  openFontAlt: "Plus Jakarta Sans + Inter + Geist Mono",
  fonts: {
    display: "Satoshi",
    body: "Inter",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "6px",
    "8px",
    "12px",
    "9999px"
  ],
  defaultRadius: "8px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    32,
    48,
    64
  ],
  archetype: "developer-tool",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F5F5F5",
    border: "#E5E5E5",
    ink: "#171717",
    muted: "#525252",
    accent: "#171717",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#171717",
    elevated: "#262626",
    border: "#333333",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#FFFFFF",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Keep 84% of the viewport pure #FFFFFF and #FAFAFA neutral surfaces framed by hairline 1px #E5E5E5 borders and a faint hero graph-paper grid.",
    "Use high-contrast #171717 obsidian 8px-radius buttons for primary CTAs paired with crisp white #E5E5E5-bordered secondary buttons.",
    "Reserve soft semantic color (violet, emerald, amber) strictly for compact 16px category icon chips inside segmented feature tabs and tabular metrics.",
    "Display real multi-column analytics & partner tables inside soft translucent pastel-glow window frames directly below the hero fold."
  ],
  rulesZh: [
    "全站 84% 以上面积保持 #FFFFFF 与 #FAFAFA 极简中性浅底，搭配 1px #E5E5E5 细边框与首屏微弱建筑方格底纹。",
    "主行动按钮统一采用 #171717 炭黑 8px 圆角实底，次级按钮为纯白底配 1px 浅灰细描边。",
    "彩色语义严格收敛于 16px 迷你功能图标块（紫/绿/橙）与等宽统计数字（Geist Mono），保持工具界面的克制高级感。",
    "首屏下方以微弱弥散彩虹柔边包裹真实联盟与转化数据表格窗口，直白呈现产品完成度。"
  ],
  antiAiRulesEn: [
    "NEVER drown Dub's crisp monochrome white aesthetic in heavy blue or purple page gradients.",
    "NEVER replace 1px #E5E5E5 structural borders with thick 2px borders or heavy dark drop shadows.",
    "NEVER swap Geist Mono tabular figures on click/revenue counters for proportional fonts.",
    "NEVER use oversized pill buttons where compact 8px #171717 action rectangles anchor the grid."
  ],
  antiAiRulesZh: [
    "严禁给极简白底叠加大面积蓝紫饱和渐变背景，只保留产品演示框外沿的极淡弥散光晕。",
    "严禁把 1px #E5E5E5 细边框替换成粗黑边框或浓重黑投影。",
    "点击量与归因金额计数器必须使用等宽字体（Geist Mono），切勿改回比例字体导致数字抖动。",
    "严禁用浮夸全胶囊大按钮替代克制的 8px 圆角 #171717 炭黑操作钮。"
  ],
  scraped: dubScrapedData
};
