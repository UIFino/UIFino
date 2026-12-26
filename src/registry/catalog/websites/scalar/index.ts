import type { CatalogBrandSpec } from "@/core/design-md";
import { scalarScrapedData } from "./scraped";

export const scalarSpec: CatalogBrandSpec = {
  id: "scalar",
  slug: "scalar.com",
  siteUrl: "https://scalar.com",
  name: "Scalar",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/scalar/cover.webp",
  logoUrl: "/catalog/scalar/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "openapi", "mcp", "minimal", "monochrome"],
  shortTagsZh: ["接口文档", "黑白极简风", "自然风景带", "超薄顶栏"],
  shortTagsEn: ["API Infra", "Monochrome", "Scenic Hero", "Slim Header"],
  goodForZh: ["API平台站", "开源文档站", "MCP服务页", "开发者定价"],
  goodForEn: ["API Platform", "OSS Docs", "MCP Service", "Dev Pricing"],
  notForZh: ["暗黑游戏站", "霓虹潮牌网", "高饱和促销"],
  notForEn: ["Dark Gaming", "Neon Street", "Loud Promo"],
  summaryZh:
    "独具诗意的黑白极简 API 基础设施官网：以纯白（#FFFFFF）与浅灰（#F6F6F6 / #FBFBFB）搭配 1px #DFDFDF 细线与 48px 超薄顶栏，全站 UI 保持单色黑白克制，反衬出一幅清新宽幅草原横幅与编辑感插画。",
  summaryEn:
    "Poetic monochrome API infrastructure design pairing crisp #FFFFFF and #F6F6F6 / #FBFBFB planes with 1px #DFDFDF hairlines, a 48px ultra-slim topbar, and solid black pills letting a serene meadow horizon and bespoke illustrations shine.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "8px", "999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "monochrome-paper-scenic-openapi-platform",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#FFFFFF",
    border: "#DFDFDF",
    ink: "#1B1B1B",
    muted: "#707070",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1E1E1E",
    elevated: "#282828",
    border: "#363636",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Keep UI chrome strictly monochrome (#FFFFFF, #F6F6F6, #DFDFDF borders, #000000 pills) so photographic and illustrated focal bands pop effortlessly.",
    "Maintain a whisper-thin 48px top header with a crisp 1px #DFDFDF bottom divider and understated typography (24px headings, 16px prose).",
    "Use full-pill (999px) solid black primary CTAs exclusively to punctuate otherwise square/8px architectural diagrams.",
    "Leverage calm JetBrains Mono snippets (llms.txt, OpenAPI YAML) directly inside flat light-gray #F6F6F6 panels."
  ],
  rulesZh: [
    "所有界面框架严格保持黑白灰单色（#FFFFFF / #F6F6F6 / #DFDFDF / #000000），把色彩完全让位给风景横幅与插画。",
    "保持 48px 超薄顶栏配 1px #DFDFDF 底线，以及内敛紧凑的字阶（24px 标题 / 16px 正文）。",
    "用全圆角（999px）纯黑胶囊主按钮在直角与 8px 细线图表间制造精准点击焦点。",
    "将 llms.txt 与 OpenAPI 代码示例直接置入扁平 #F6F6F6 浅灰面板中，保持阅读零负担。"
  ],
  antiAiRulesEn: [
    "NEVER drown Scalar's poetic monochrome whitespace in purple/blue neon SaaS glow gradients.",
    "NEVER shout with oversized 72px bold marketing headlines when calm 24px engineering clarity defines the brand.",
    "NEVER replace crisp 1px #DFDFDF flat borders with thick ambient drop shadows.",
    "NEVER scatter saturated accent colors across every UI chip — keep buttons stark black and white."
  ],
  antiAiRulesZh: [
    "严禁在克制的黑白灰留白中叠加紫蓝霓虹 SaaS 光晕渐变。",
    "严禁用浮夸的 72px 粗暴营销大标题破坏 24px 冷静工程师语感。",
    "严禁用厚重模糊阴影替代精致的 1px #DFDFDF 平面细边。",
    "严禁在每个标签上随意涂抹高饱和彩色，操作控件必须维持纯粹黑白对比。"
  ],
  scraped: scalarScrapedData
};
