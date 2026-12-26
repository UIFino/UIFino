import type { CatalogBrandSpec } from "@/core/design-md";
import { framerScrapedData } from "./scraped";

export const framerSpec: CatalogBrandSpec = {
  id: "framer",
  slug: "framer.com",
  siteUrl: "https://www.framer.com",
  name: "Framer",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/framer/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 3H19V10H12L5 3Z\" fill=\"currentColor\"/><path d=\"M5 10H12L19 17H5V10Z\" fill=\"currentColor\"/><path d=\"M5 17H12V22L5 17Z\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · Visual Site Builder & AI Agent",
  category: "Content & Community",
  tags: [
    "content",
    "dark",
    "electric-blue",
    "design-tool",
    "pitch-black"
  ],
  shortTagsZh: [
    "纯黑画布",
    "电光蓝焦",
    "设计工具",
    "锐角白钮"
  ],
  shortTagsEn: [
    "Pitch Black",
    "Electric Blue",
    "Canvas Stage",
    "Sharp White CTA"
  ],
  goodForZh: [
    "建站工具",
    "设计社区",
    "交互作品集",
    "智能画布"
  ],
  goodForEn: [
    "Site Builders",
    "Design Tools",
    "Interactive Portfolios",
    "AI Canvas Apps"
  ],
  notForZh: [
    "暖纸长文",
    "保守银行",
    "低饱和政务"
  ],
  notForEn: [
    "Warm Paper Blogs",
    "Legacy Banks",
    "Conservative Gov"
  ],
  summaryZh: "纯粹深黑画布（#000000 占 71.0% / #111111 占 19.7%）托举高饱和电光蓝光效交互舞台（#0099FF）、GT Walsheim 54px 紧凑标题（-2.16px）与纯白 8px 锐角主按钮，兼具专业画布精密感与前沿 AI 交互张力。",
  summaryEn: "True pitch-black canvas (#000000 at 71.0% / #111111 at 19.7%) spotlighting electric-blue (#0099FF) interactive agent stages, tight 54px GT Walsheim display headlines (-2.16px), and sharp white 8px CTAs.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "GT Walsheim Medium",
    body: "Inter Variable",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: [
    "8px",
    "12px",
    "16px",
    "20px"
  ],
  defaultRadius: "8px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    54,
    64
  ],
  archetype: "developer-tool",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EBEBEB",
    border: "#E0E0E0",
    ink: "#050505",
    muted: "#666666",
    accent: "#0070E0",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#111111",
    elevated: "#171717",
    border: "#242424",
    ink: "#FFFFFF",
    muted: "#999999",
    accent: "#0099FF",
    accentFg: "#000000"
  },
  rules: [
    "Build on true #000000 pitch-black backgrounds with #111111 and #171717 matte dark card elevations.",
    "Use crisp white 8px-radius CTAs (#FFFFFF fill, #050505 ink) for primary conversion and reserve #0099FF electric blue strictly for active canvas focus rings and luminous hero demonstrations.",
    "Set GT Walsheim (or Plus Jakarta Sans) headlines tight at 54px/500 with 1.0 line-height and -2.16px tracking.",
    "Pair Inter Variable body copy (#999999 secondary / #FFFFFF primary) with JetBrains Mono (13px) for MCP/endpoint badges."
  ],
  rulesZh: [
    "全局采用绝对纯黑（#000000）作画布底板，卡片与演示容器按 #111111 → #171717 两级建立暗面层级。",
    "核心转化按钮（Get started for free / Sign up）保持纯白底黑字 8px 圆角；电光蓝（#0099FF）严格用于画布选中框与 AI 交互焦点的发光描边。",
    "H1/H2 统一 54px/500 紧行高（1.0）配 -2.16px 紧字距，形成极高密度的设计工具辨识度。",
    "正文以 Inter Variable（#999999 辅文）搭配 13px JetBrains Mono 等宽端点标签呈现。"
  ],
  antiAiRulesEn: [
    "NEVER muddy Framer's #000000 obsidian stage with washed-out dark slate grays.",
    "NEVER scatter #0099FF electric blue across every text link and card border—concentrate it inside interactive canvas focus states.",
    "NEVER soften the sharp 8px white CTA buttons into bubbly pastel pills.",
    "NEVER loosen the tight -2.16px headline tracking into airy editorial spacing."
  ],
  antiAiRulesZh: [
    "严禁把 Framer 标志性的绝对纯黑（#000000）冲淡成发灰的蓝黑面板。",
    "严禁把电光蓝（#0099FF）铺满所有普通链接和静态边框，必须聚焦在交互画布焦点上。",
    "严禁将纯白 8px 利落主钮改成圆滚滚的彩色渐变胶囊。",
    "严禁放松标题 -2.16px 紧字距，保持工具感高精度排版密度。"
  ],
  scraped: framerScrapedData
};
