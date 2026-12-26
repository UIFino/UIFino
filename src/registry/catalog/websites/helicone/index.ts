import type { CatalogBrandSpec } from "@/core/design-md";
import { heliconeScrapedData } from "./scraped";

export const heliconeSpec: CatalogBrandSpec = {
  id: "helicone",
  slug: "helicone.ai",
  siteUrl: "https://www.helicone.ai",
  name: "Helicone",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/helicone/cover.webp",
  logoUrl: "/catalog/helicone/logo.svg",
  platformLabel: "Web · LLM Gateway",
  category: "Infra",
  tags: ["infra", "light", "sky-blue", "llm-ops", "sdk-console"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "晴空冰蓝"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Airy Sky Blue"],
  goodForZh: ["AI网关", "大模型监控", "用量计费", "开发者文档"],
  goodForEn: ["AI Gateways", "LLM Observability", "Token Analytics", "Developer Docs"],
  notForZh: ["暗黑游戏站", "奢华杂志", "重摄影站"],
  notForEn: ["Dark Gaming", "Luxury Editorial", "Photo Galleries"],
  summaryZh:
    "通透晴空浅色系统：纯白（#FFFFFF）与冰川浅蓝（#F2F9FC）构筑轻盈空间，搭配 84px Inter 600 巨字标题、#0CA5EA 天蓝行动键与局部嵌入式 #24292E 深灰单行 SDK 代码窗。",
  summaryEn:
    "Airy sky-blue light system built on #FFFFFF and #F2F9FC mist surfaces, 84px Inter 600 headlines, #0CA5EA sky-cyan accents, and localized #24292E dark SDK code consoles.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "llm-gateway",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F9FC",
    elevated: "#E2F1FD",
    border: "#D1DAE3",
    ink: "#09090B",
    muted: "#5D6673",
    accent: "#0369A1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B1117",
    surface: "#121A24",
    elevated: "#1C2735",
    border: "#263547",
    ink: "#F4F8FC",
    muted: "#9CB0C4",
    accent: "#38BDF8",
    accentFg: "#081421"
  },
  rules: [
    "Keep >= 90% of viewport area in airy white (#FFFFFF) and glacier-mist (#F2F9FC) bands framed by subtle 1px #E2E8F0 borders.",
    "Use sky cyan (#0CA5EA) for atmospheric washes and badges while anchoring white-text CTAs in deeper WCAG-AA #0369A1 sky blue.",
    "Embed focused #24292E dark code frames showing concrete one-line OpenAI baseURL proxy integration set in 14px JetBrains Mono.",
    "Set hero H1 headlines bold and tight (84px, 600 weight, 1.00 line-height, -0.03em tracking) in pure #09090B ink."
  ],
  rulesZh: [
    "保持 90% 以上视口为纯净白底（#FFFFFF）与冰川浅蓝（#F2F9FC），模块间以轻量 1px #E2E8F0 灰蓝细线划分。",
    "亮天蓝（#0CA5EA）用于氛围背景与标签装饰，白字主按钮则下沉至满足高对比度的深晴蓝（#0369A1）。",
    "局部嵌入 #24292E 深灰终端卡片，配合 14px JetBrains Mono 清晰呈现一行 baseURL 代理接入代码。",
    "首屏标题采用 84px Inter 600 粗体配 1.00 紧行高与 -0.03em 负字距，以纯粹 #09090B 黑字压阵。"
  ],
  antiAiRulesEn: [
    "NEVER drown Helicone's clean sky-blue light aesthetic in dark purple-cyan neon gradients.",
    "NEVER put unreadable white text on pale #38BDF8 or light cyan fills without darkening to #0369A1.",
    "NEVER hide the concrete one-line SDK integration snippet behind abstract 3D cloud-brain illustrations.",
    "NEVER stack heavy drop-shadows onto flat #F2F9FC metric cards."
  ],
  antiAiRulesZh: [
    "严禁把清爽的晴空浅蓝体系改成千篇一律的暗黑紫青霓虹风。",
    "严禁在浅青亮蓝底色上直接使用白字，确保按钮满足 WCAG AA 可读对比。",
    "严禁用抽象 3D 大脑插画替代真实一行 SDK 代理接入代码。",
    "严禁给轻盈扁平的 #F2F9FC 指标卡堆砌厚重黑阴影。"
  ],
  scraped: heliconeScrapedData
};
