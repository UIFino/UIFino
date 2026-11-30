import type { CatalogBrandSpec } from "@/core/design-md";
import { upstashScrapedData } from "./scraped";

export const upstashSpec: CatalogBrandSpec = {
  id: "upstash",
  slug: "upstash.com",
  siteUrl: "https://upstash.com",
  name: "Upstash",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/upstash/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 4C9.37 4 4 9.37 4 16s5.37 12 12 12c4.42 0 8.28-2.39 10.36-5.95l-3.46-2A8 8 0 1 1 24 16h4C28 9.37 22.63 4 16 4Z" fill="#00E9A3"/><path d="M16 10a6 6 0 1 0 5.2 9l-3.46-2a2 2 0 1 1-1.74-3v-4Z" fill="#047857"/></svg>',
  platformLabel: "Web · Serverless Data",
  category: "Infra",
  tags: ["infra", "light", "emerald", "serverless", "code-first"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "薄荷翠绿"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Mint Emerald"],
  goodForZh: ["无服缓存", "数据官网", "开发文档", "按次计费"],
  goodForEn: ["Serverless Data", "Cloud Landing", "SDK Docs", "Pay-Per-Request"],
  notForZh: ["暖调餐饮", "暗黑游戏", "重图门户"],
  notForEn: ["Warm Dining", "Dark Gaming", "Image-Heavy Portals"],
  summaryZh:
    "通透白底（#FFFFFF）与清雅薄荷浅洗（#ECFDF5）搭配深松绿正文墨色（#022C22）、128px Inter Tight 巨幅紧排标题与纯黑（#09090B）多语言 SDK 代码演示台，极具辨识度的无服务器数据平台美学。",
  summaryEn:
    "Crisp white canvas (#FFFFFF) and soft mint washes (#ECFDF5) anchored by deep pine ink (#022C22), massive 128px Inter Tight display type, and a #09090B SDK code stage.",
  openFontAlt: "Inter Tight + Inter + JetBrains Mono",
  fonts: {
    display: "Inter Tight",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "9999px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "serverless-data",
  ctaLabel: "Start for Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#ECFDF5",
    elevated: "#F4FBF8",
    border: "#D1FAE5",
    ink: "#022C22",
    muted: "#065F46",
    accent: "#10B981",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#09090B",
    surface: "#121715",
    elevated: "#1A2320",
    border: "#23362F",
    ink: "#ECFDF5",
    muted: "#86EFAC",
    accent: "#34D399",
    accentFg: "#022C22"
  },
  rules: [
    "Replace neutral black body text with deep pine (#022C22) and forest emerald (#065F46) on #FFFFFF and #ECFDF5 surfaces for cohesive botanical freshness.",
    "Scale the hero H1 aggressively (Inter Tight 700, 128px on desktop, 1.00 line-height, -0.025em tracking) while keeping surrounding chrome ultra-minimal.",
    "Anchor interactive multi-product tabs (Redis, QStash, Workflow, Vector) directly below the hero fold, paired with a high-contrast #09090B SDK code window.",
    "Use 16px-radius soft-mint feature cards (#ECFDF5) with subtle 8% emerald hairlines rather than drop shadows."
  ],
  rulesZh: [
    "正文与卡片标题统一采用深松绿（#022C22）与森林绿（#065F46）替代生硬纯黑，与纯白和 #ECFDF5 薄荷底形成通透生态感。",
    "首屏主标大方拉开字阶（Inter Tight 700 / 128px / 行高 1.00 / -0.025em 字距），外围导航保持极简低干扰。",
    "首屏下方直接排布多产品切换标签舱，并配深炭黑（#09090B）TypeScript/Python 真实代码演示窗形成明暗焦点。",
    "特性卡片统一使用 16px 圆角浅薄荷底与 8% 透明度翠绿细边，放弃多余弥散阴影。"
  ],
  antiAiRulesEn: [
    "NEVER flood cards with neon #00FF88 glow or dark-matrix hacker clichés; keep the main marketing surface bright, crisp white + soft mint.",
    "NEVER mix cold slate-blue buttons into the emerald/pine color hierarchy; keep interactive states strictly within #10B981 / #059669 / #ECFDF5.",
    "NEVER hide code examples behind marketing fluff; surface real Redis/Vector SDK snippets in a crisp #09090B editor right above the second fold.",
    "NEVER crowd the top bar with multi-tier dropdown badges; keep links understated in muted pine-gray."
  ],
  antiAiRulesZh: [
    "严禁堆砌荧光黑客绿霓虹发光或暗黑矩阵背景，全站营销面坚持通透明快的纯白与浅薄荷基调。",
    "严禁在翠绿松绿体系里混入冷灰蓝按钮，交互态严格收敛在 #10B981 / #059669 / #ECFDF5 色阶内。",
    "严禁隐藏真实 SDK 调用示例，首屏下折即刻展示纯黑多语言代码窗与一键复制提示词。",
    "严禁在顶栏堆叠繁杂角标与彩色标签，导航项保持轻盈克制的单行排布。"
  ],
  scraped: upstashScrapedData
};
