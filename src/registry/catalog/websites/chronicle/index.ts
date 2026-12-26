import type { CatalogBrandSpec } from "@/core/design-md";
import { chronicleScrapedData } from "./scraped";

export const chronicleSpec: CatalogBrandSpec = {
  id: "chronicle",
  slug: "chroniclehq.com",
  siteUrl: "https://chroniclehq.com",
  name: "Chronicle",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/chronicle/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.731 3.43c1.295 2.776 4.11 4.706 7.367 4.706v2.827h-.028c-4.479 0-8.124 3.65-8.124 8.136H8.122v-.002c0-4.096 2.255-7.675 5.588-9.556a11 11 0 0 1-3.387-2.992c.616-.97 1.09-2.02 1.408-3.12ZM10.946 0c0 2.929-1.138 5.68-3.207 7.752a11 11 0 0 1-2.346 1.793c1.32.751 2.469 1.77 3.375 2.98a12.2 12.2 0 0 0-1.415 3.101c-1.25-2.655-3.894-4.529-6.98-4.669q-.187.006-.373.006V8.12q.188 0 .373.006a8.07 8.07 0 0 0 5.372-2.374A8.08 8.08 0 0 0 8.122 0h2.824Z"/></svg>',
  platformLabel: "Web · SaaS",
  category: "Productivity",
  tags: ["light", "swiss", "monochrome", "presentations", "hairline"],
  shortTagsZh: ["桌面网站", "效率办公", "浅色主调", "瑞士极简"],
  shortTagsEn: ["Website", "Productivity", "Light-First", "Swiss Minimal"],
  goodForZh: ["演示工具", "商务官网", "模板画廊", "四档定价"],
  goodForEn: ["AI Slide Builders", "Executive B2B SaaS", "Template Showcases", "4-Tier Minimal Pricing"],
  notForZh: ["游戏社区", "促销电商", "暗黑终端"],
  notForEn: ["Gaming Communities", "Flash-Sale Retail", "Dark CLI Terminals"],
  summaryZh:
    "瑞士建筑感柔灰画布（#F3F3F3）配零投影 1px 细线容器、400 常规字重紧字距 Diatype 大标题与利落 4px 圆角纯黑按钮，高可信度商业演示工具官网范式。",
  summaryEn:
    "Swiss architectural #F3F3F3 neutral canvas paired with flat 1px hairline containers, regular-weight tight-tracked Diatype headlines, and sharp 4px-radius black actions.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Diatype",
    body: "Diatype",
    mono: "ui-monospace",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Try for free",
  light: {
    canvas: "#F3F3F3",
    surface: "#FFFFFF",
    elevated: "#E1E1E1",
    border: "#E2E2E2",
    ink: "#050505",
    muted: "#595959",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0C0C",
    surface: "#161616",
    elevated: "#222222",
    border: "#2E2E2E",
    ink: "#F3F3F3",
    muted: "#9E9E9E",
    accent: "#F3F3F3",
    accentFg: "#050505"
  },
  rules: [
    "Build 99% of the marketing chrome in calibrated monochrome neutrals (#F3F3F3 canvas, #E1E1E1 inset frames, #FFFFFF cards, #000000 CTAs) so colorful slide artwork carries all visual contrast.",
    "Set H1 (54px) and H2 (48px) in regular 400 weight neo-grotesk (Inter fallback) with tight -0.03em letter-spacing and 1.05 line-height rather than heavy bold display weights.",
    "Keep buttons razor-crisp with 4px border-radius, 36px compact height, zero drop shadows, and simple 200ms linear hover darkening.",
    "Separate sticky header (54px), 4-tier pricing cards, and FAQ accordions exclusively with flat 1px #E2E2E2 hairlines instead of elevation shadows."
  ],
  rulesZh: [
    "将 99% 官网外壳严格控制在中性单色阶（#F3F3F3 画布、#E1E1E1 内嵌灰箱、#FFFFFF 卡片与 #000000 按钮），把色彩焦点完全让位给真实幻灯片内容。",
    "H1（54px）与 H2（48px）坚持使用 400 常规字重无衬线（开源平替 Inter），配合 -0.03em 紧字距与 1.05 行高营造克制冷静的瑞士编排感。",
    "主次按钮统一采用 4px 微圆角、36px 精炼高度与零阴影平涂，悬停态仅做 200ms 线性明度变化。",
    "54px 顶栏、四档定价列与折叠问答全部依靠 1px #E2E2E2 细线分隔，杜绝堆叠大面积弥散阴影。"
  ],
  antiAiRulesEn: [
    "NEVER decorate the monochrome #F3F3F3 Swiss shell with purple/blue aurora gradients or glowing AI sparkles.",
    "NEVER inflate buttons into oversized 9999px glossy pills; keep 4px sharp architectural corners.",
    "NEVER apply heavy 800-weight headlines or drop-shadowed glass cards across the neutral gallery.",
    "NEVER replace crisp financial charts and real deck templates with abstract 3D geometric renders."
  ],
  antiAiRulesZh: [
    "严禁在单色瑞士灰外壳（#F3F3F3）上叠加紫蓝极光渐变背景或发光 AI 星星图标。",
    "严禁把 4px 锐利建筑风按钮膨胀成高饱和发光全圆角大胶囊。",
    "严禁使用 800 极粗标题字重或厚重悬浮毛玻璃阴影破坏平直网格秩序。",
    "严禁用抽象 3D 几何球体替代真实的商业图表与高密度幻灯片模板演示。"
  ],
  scraped: chronicleScrapedData
};
