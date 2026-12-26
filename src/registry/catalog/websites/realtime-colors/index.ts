import type { CatalogBrandSpec } from "@/core/design-md";
import { realtimeColorsScrapedData } from "./scraped";

export const realtimeColorsSpec: CatalogBrandSpec = {
  id: "realtime-colors",
  slug: "realtimecolors.com",
  siteUrl: "https://www.realtimecolors.com",
  name: "Realtime Colors",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/realtime-colors/cover.webp",
  logoUrl: "/catalog/realtime-colors/logo.png",
  platformLabel: "Web · Color Palette Tool",
  category: "Design",
  tags: ["design", "color-palette", "typography", "bento", "indigo"],
  shortTagsZh: ["桌面网站", "设计创意", "配色实验台", "靛蓝便当格"],
  shortTagsEn: ["Website", "Design", "Palette Tool", "Indigo Bento"],
  goodForZh: ["配色工具站", "字体预览页", "设计资源站", "独立产品页"],
  goodForEn: ["Color Tools", "Font Preview", "Design Utils", "Indie SaaS"],
  notForZh: ["重型金融后台", "医疗问诊页", "暗黑游戏站"],
  notForEn: ["Finance Admin", "Clinical Care", "Dark Gaming"],
  summaryZh:
    "设计师高频配色预览工具 Realtime Colors 的示范级官网：以清透微紫白（#FBFBFE）为主底，搭配高对比度电靛蓝（#2F27CE / #433BFF）与淡薰衣草（#DEDCFF）色块演示真实五色令牌体系。",
  summaryEn:
    "Popular palette visualizer Realtime Colors serves as its own living token demo: crisp #FBFBFE canvas, deep #050315 ink, #DEDCFF lavender secondary surfaces, and high-contrast #2F27CE electric indigo CTAs and bento metrics.",
  openFontAlt: "Inter + Fira Code",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "Fira Code",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "interactive-palette-sandbox",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FBFBFE",
    surface: "#EFEFFD",
    elevated: "#FFFFFF",
    border: "#D4D2F0",
    ink: "#050315",
    muted: "#4F4D66",
    accent: "#2F27CE",
    accentFg: "#FBFBFE"
  },
  dark: {
    canvas: "#050315",
    surface: "#110E26",
    elevated: "#1C173B",
    border: "#2E2759",
    ink: "#FBFBFE",
    muted: "#A6A3C4",
    accent: "#7E78FF",
    accentFg: "#050315"
  },
  rules: [
    "Apply a strict five-token palette discipline: near-white canvas (#FBFBFE), midnight ink (#050315), lavender secondary (#DEDCFF), primary indigo (#2F27CE), and accent blue (#433BFF).",
    "Use an asymmetric geometric Mondrian composition in the hero to showcase color balance before users touch any controls.",
    "Anchor quantitative social proof (300K+ users, free tier, upvotes) inside bold flat indigo and near-black bento blocks.",
    "Keep typography grounded in clear Inter hierarchy (67px H1, 50px H2) paired with Fira Code for exportable token snippets."
  ],
  rulesZh: [
    "严格执行五令牌配色纪律：微紫白底（#FBFBFE）、午夜黑字（#050315）、薰衣草辅面（#DEDCFF）、主色靛蓝（#2F27CE）与亮蓝强调（#433BFF）。",
    "首屏右侧采用几何蒙德里安拼块，直观呈现色彩面积占比与层级对比。",
    "用高对比度纯平靛蓝与炭黑便当格承接核心用户数与好评指标，视线一目了然。",
    "全站以稳健 Inter 字阶（67px H1、50px H2）搭配 Fira Code 等宽导出代码片段。"
  ],
  antiAiRulesEn: [
    "NEVER swap the disciplined flat five-token system for noisy multi-stop rainbow gradients.",
    "NEVER bury the crisp Mondrian swatch composition behind dark translucent overlays.",
    "NEVER clutter feature bento blocks with heavy blurred shadows or glossy 3D icons.",
    "NEVER lower ink contrast on #DEDCFF lavender or #2F27CE indigo cards below WCAG AA."
  ],
  antiAiRulesZh: [
    "严禁用杂乱彩虹渐变破坏严谨克制的五令牌平面配色体系。",
    "严禁用半透明暗色遮罩盖住首屏几何蒙德里安色块构图。",
    "严禁在便当格指标卡片上堆砌厚重模糊投影或油腻 3D 图标。",
    "严禁降低薰衣草辅面与靛蓝主色卡片的文字对比度。"
  ],
  scraped: realtimeColorsScrapedData
};
