import type { CatalogBrandSpec } from "@/core/design-md";
import { turborepoScrapedData } from "./scraped";

export const turborepoSpec: CatalogBrandSpec = {
  id: "turborepo",
  slug: "turborepo.com",
  siteUrl: "https://turborepo.com",
  name: "Turborepo",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/turborepo/cover.webp",
  logoUrl: "/catalog/turborepo/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "monorepo", "vercel", "geist", "minimal"],
  shortTagsZh: ["构建系统", "建筑级极简", "单色黑白灰", "紧凑几何体"],
  shortTagsEn: ["Build System", "Vercel Minimal", "Monochrome", "Geist Type"],
  goodForZh: ["开发者官网", "开源文档站", "基础设施页", "指标展示页"],
  goodForEn: ["Dev Platform", "OSS Docs", "Infra Site", "Metrics Hub"],
  notForZh: ["霓虹潮流站", "复古画报网", "美食电商页"],
  notForEn: ["Neon Trend", "Retro Zine", "Food Retail"],
  summaryZh:
    "Vercel Geist 建筑级极简标杆：91.6% 柔白画布（#FAFAFA）配 8.3% 纯白卡片（#FFFFFF）与 1px #E6E6E6 发丝边，极度克制的黑白灰秩序下以蓝红渐变弧形仪表盘和超紧字距 GeistSans 成为全场视觉锚点。",
  summaryEn:
    "Vercel's architectural Geist minimalism across 91.6% #FAFAFA canvas and 8.3% #FFFFFF cards edged by 1px #E6E6E6 rules, anchored solely by a precision blue-to-crimson arc gauge and ultra-tight GeistSans typography.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "architectural-geist-monochrome-monorepo-build",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#E6E6E6",
    ink: "#0A0A0A",
    muted: "#525252",
    accent: "#171717",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141414",
    elevated: "#1F1F1F",
    border: "#2E2E2E",
    ink: "#FAFAFA",
    muted: "#A1A1A1",
    accent: "#FAFAFA",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Build the global canvas out of ultra-restrained #FAFAFA paper framing crisp #FFFFFF cards separated by 1px #E6E6E6 hairlines.",
    "Keep the entire UI monochrome (#0A0A0A ink, #525252 muted, #171717 primary CTAs) so the single blue-to-crimson gauge diagram dominates.",
    "Use medium-light Geist (450–500 weight) with aggressive negative display tracking (-3.84px H1, -2.4px H2) paired with tabular Geist Mono metrics.",
    "Eliminate heavy drop shadows entirely; express elevation purely through subtle 1px hairline rings and flat luminance steps."
  ],
  rulesZh: [
    "以克制柔和的浅灰（#FAFAFA）全局底衬托纯白（#FFFFFF）卡片与 1px #E6E6E6 极细边界。",
    "全站UI严格维持单色黑白灰（#0A0A0A 文字、#171717 主按钮），把唯一高饱和视觉留给蓝红弧形仪表盘。",
    "大标题采用中等偏轻字重 Geist（450–500）配激进负字距（-3.84px H1），关键数字统一使用等宽 Geist Mono。",
    "彻底去除模糊投影，仅依靠 1px 细环与细微明度差表达空间层级。"
  ],
  antiAiRulesEn: [
    "NEVER scatter rainbow accent badges across Vercel's strict monochrome #FAFAFA layout.",
    "NEVER swap refined 450–500 weight tight-tracked Geist titles for chunky bold generic sans-serif.",
    "NEVER add soft blurry elevation shadows beneath #FFFFFF feature boxes.",
    "NEVER clutter the 64px header with flashy promo banners or thick bottom rules."
  ],
  antiAiRulesZh: [
    "严禁在严格的黑白灰 #FAFAFA 秩序中到处堆叠彩虹渐变小标签。",
    "严禁用笨重粗黑的默认无衬线体替代轻盈紧字距的 Geist 标题气质。",
    "严禁给纯白特性卡添加发脏模糊的外投影。",
    "严禁给 64px 极简顶栏塞入花哨促销条或粗重底边线。"
  ],
  scraped: turborepoScrapedData
};
