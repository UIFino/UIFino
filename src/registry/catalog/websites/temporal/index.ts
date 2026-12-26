import type { CatalogBrandSpec } from "@/core/design-md";
import { temporalScrapedData } from "./scraped";

export const temporalSpec: CatalogBrandSpec = {
  id: "temporal",
  slug: "temporal.io",
  siteUrl: "https://temporal.io",
  name: "Temporal",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/temporal/cover.webp",
  logoUrl: "/catalog/temporal/logo.svg",
  platformLabel: "Web · Infra",
  category: "Infra",
  tags: ["dark", "infra", "workflow", "durable-execution", "amber", "indigo"],
  shortTagsZh: ["耐久执行", "哑光黑金紫", "极细无衬线", "代码可视化"],
  shortTagsEn: ["Workflow Cloud", "Matte Amber", "Light 300 Type", "Code Replay"],
  goodForZh: ["基础设施站", "云引擎官网", "AI编排平台", "企业定价页"],
  goodForEn: ["Infra Cloud", "Engine Site", "AI Workflows", "Cloud Pricing"],
  notForZh: ["暖调餐饮网", "甜美零售页", "白纸出版风"],
  notForEn: ["Warm Food", "Sweet Shop", "Paper Zine"],
  summaryZh:
    "极具建筑克制感的耐久执行引擎官网：74.6% 哑光炭黑（#141414）与 12.4% 纯黑交替构筑沉稳技术底色，采用 300 极细字重 Aeonik 大标题，搭配琥珀金（#FECB2F）与深邃靛紫（#444CE7）点亮代码演示与转化节点。",
  summaryEn:
    "Architectural durable-execution infrastructure design grounded in 74.6% matte #141414 charcoal and 12.4% deep black bands, elevated by airy 300-weight Aeonik display headlines and crisp #FECB2F amber / #444CE7 indigo highlights.",
  openFontAlt: "Outfit + Inter + JetBrains Mono",
  fonts: {
    display: "Aeonik",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "8px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "matte-charcoal-amber-indigo-durable-execution",
  ctaLabel: "Start Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F7FA",
    elevated: "#FFFFFF",
    border: "#D8DEE9",
    ink: "#141414",
    muted: "#4B5563",
    accent: "#444CE7",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1E293B",
    elevated: "#243349",
    border: "#374761",
    ink: "#F8FAFC",
    muted: "#92A4C3",
    accent: "#FECB2F",
    accentFg: "#141414"
  },
  rules: [
    "Build dark enterprise infrastructure screens across matte charcoal (#141414) and pure black bands framed by crisp #243349 / #374761 rules.",
    "Use ultra-light 300-weight display typography (64px H1 / 48px H2) to achieve refined precision instead of shouty heavy bold headings.",
    "Reserve warm amber (#FECB2F paired with #141414 ink) strictly for hero CTAs and standout data callouts (~1.5% share).",
    "Frame workflow code tabs with crisp #444CE7 indigo active borders and pill selectors (9999px) inside clean slate containers."
  ],
  rulesZh: [
    "深色企业级架构铺设哑光炭黑（#141414）与纯黑交替底段，统一用 #243349 / #374761 细边分隔。",
    "大标题采用极细 300 字重几何无衬线（64px H1 / 48px H2），呈现精致克制的高级工程质感。",
    "琥珀金（#FECB2F 配深黑字 #141414）严格控制在约 1.5%，仅用于主按钮与核心重点提示。",
    "代码演示选项卡使用全圆角胶囊（9999px）配 #444CE7 靛紫激活边框，清晰引导状态切换。"
  ],
  antiAiRulesEn: [
    "NEVER place white text atop bright amber #FECB2F buttons — always use crisp #141414 dark ink.",
    "NEVER replace airy 300-weight display titles with clumsy 800/900 extra-bold headings.",
    "NEVER flood reading sections with saturated purple/yellow gradients; reserve glow strictly for hero and closing banners.",
    "NEVER bury runnable workflow code under abstract 3D blobs instead of crisp dark code panels."
  ],
  antiAiRulesZh: [
    "严禁在亮琥珀金（#FECB2F）按钮上直接放白字，必须使用深黑 #141414 前景字。",
    "严禁用笨重 800/900 粗黑标题破坏轻盈 300 字重的精致技术语感。",
    "严禁在正文阅读区大面积铺满紫黄光晕渐变，流光只留在首屏与结尾横幅。",
    "严禁用抽象 3D 气泡遮盖可执行工作流代码演示窗口。"
  ],
  scraped: temporalScrapedData
};
