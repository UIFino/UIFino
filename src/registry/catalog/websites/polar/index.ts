import type { CatalogBrandSpec } from "@/core/design-md";
import { polarScrapedData } from "./scraped";

export const polarSpec: CatalogBrandSpec = {
  id: "polar",
  slug: "polar.sh",
  siteUrl: "https://polar.sh",
  name: "Polar",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/polar/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 3V21M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M5 12H8M16 12H19\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>",
  platformLabel: "Web · AI & OSS Billing Platform",
  category: "Fintech",
  tags: [
    "fintech",
    "dark",
    "monochrome",
    "usage-billing",
    "developer"
  ],
  shortTagsZh: [
    "极简纯黑",
    "用量计费",
    "哑光黑卡",
    "开源变现"
  ],
  shortTagsEn: [
    "Monochrome Dark",
    "Usage Billing",
    "Matte Dark Card",
    "SaaS Billing"
  ],
  goodForZh: [
    "开源变现",
    "按量计费",
    "订阅收银台",
    "极简金融"
  ],
  goodForEn: [
    "AI Usage Billing",
    "OSS Monetization",
    "SaaS Checkouts",
    "Developer Fintech"
  ],
  notForZh: [
    "多彩消费品",
    "低龄产品",
    "暖色纸张站"
  ],
  notForEn: [
    "Colorful Retail",
    "Playful Kids Apps",
    "Warm Paper Blogs"
  ],
  summaryZh: "近乎零彩度的纯黑曜画布（#090909 占 80.5%）与暗炭卡片面（#111111 占 19.3%），以 PP Neue Montreal 轻雅常规字重配纯白胶囊主按钮（Get Started）与精致暗色金属卡渲染，展现极客级极简克制。",
  summaryEn: "Near-achromatic obsidian canvas (#090909 at 80.5%) and matte carbon surfaces (#111111 at 19.3%), pairing airy PP Neue Montreal regular typography with stark white pill CTAs and sculptural dark hardware-style billing cards.",
  openFontAlt: "Inter + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "PP Neue Montreal",
    body: "PP Neue Montreal",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: [
    "8px",
    "12px",
    "16px",
    "9999px"
  ],
  defaultRadius: "9999px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    56,
    72
  ],
  archetype: "developer-tool",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#E5E5E5",
    ink: "#090909",
    muted: "#6B6B6B",
    accent: "#090909",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090909",
    surface: "#111111",
    elevated: "#1A1A1A",
    border: "#242424",
    ink: "#FFFFFF",
    muted: "#858585",
    accent: "#FFFFFF",
    accentFg: "#090909"
  },
  rules: [
    "Commit to strict monochrome dark architecture: #090909 canvas, #111111 card wells, #242424 hairline separators, and #FFFFFF / #858585 two-step text hierarchy.",
    "Use crisp pure-white full-pill CTAs (#FFFFFF fill, #090909 ink, 9999px radius) as the sole high-contrast action beacon.",
    "Render PP Neue Montreal (or Inter) strictly at 400 regular weight across H1 (36px), H2 (48px), and H3 (24px)—rely on white vs #858585 contrast instead of bold weight.",
    "Showcase real dark-mode subscription tables and matte black billing cards lit by subtle specular rim highlights."
  ],
  rulesZh: [
    "贯彻极致单色暗黑架构：#090909 主画布、#111111 卡片槽位、#242424 1px 细边，文字仅用 #FFFFFF 与 #858585 两档明度区分。",
    "唯一高对比视觉锚点为纯白全圆角胶囊主按钮（#FFFFFF 底色 + #090909 黑字 + 右箭头）。",
    "全站标题（H1 36px / H2 48px / H3 24px）统一使用 400 常规字重，以纯白与中灰双行叙事替代粗黑压迫感。",
    "首屏用哑光黑金属卡片与真实暗黑订阅台实景图建立专业可信的 AI 用量计费质感。"
  ],
  antiAiRulesEn: [
    "NEVER inject neon cyan, electric purple, or rainbow gradient borders into Polar's museum-grade monochrome dark UI.",
    "NEVER use heavy 700–800 bold headings—Polar's quiet confidence comes from crisp 400 weight white-over-gray pairing.",
    "NEVER add cluttered icon badges next to every feature list item.",
    "NEVER swap Polar's crisp white capsule button for frosted pill chrome or colored gradient shadows."
  ],
  antiAiRulesZh: [
    "严禁在 Polar 的极致黑白暗色画廊中混入荧光紫、霓虹青或炫彩描边。",
    "严禁使用 700–800 粗体大字，Polar 的高级感来自 400 常规字重的纯白与中灰并置。",
    "严禁在右侧功能特性列表前堆砌花哨彩色小图标。",
    "严禁把纯白高对比胶囊按钮改成半透明磨砂按钮或带彩色外发光的渐变动效按钮。"
  ],
  scraped: polarScrapedData
};
