import type { CatalogBrandSpec } from "@/core/design-md";
import { heliconeScrapedData } from "./scraped";

export const heliconeSpec: CatalogBrandSpec = {
  id: "helicone",
  slug: "helicone.ai",
  siteUrl: "https://www.helicone.ai",
  name: "Helicone",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/helicone/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 4L22.5 8.8V19.2L14 24L5.5 19.2V8.8L14 4Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M9.5 11.5L18.5 16.5M18.5 11.5L9.5 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · AI Gateway & LLM Observability",
  category: "Infra",
  tags: ["infra", "light", "sky-blue", "dashboard", "gateway"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "晴空蓝白"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Bright Sky & White"],
  goodForZh: ["AI 网关监控台", "轻量数据看板站", "晴空蓝 SaaS 官网", "多模型聚合平台"],
  goodForEn: ["AI Gateway Portals", "Bright Analytics SaaS", "LLM Observability", "Multi-Model Hubs"],
  notForZh: ["深暗赛博极客站", "复古衬线文化站", "高密度纯黑终端"],
  notForEn: ["Dark Cyberpunk Sites", "Vintage Serif Blogs", "Pure Black Terminals"],
  summaryZh:
    "以明快通透的 #FFFFFF 亮白画布配高饱和 #0EA5E9 晴空蓝顶条、84px 黑蓝双色粗体主标（Build Reliable / AI Apps）与错落悬浮的大模型白卡片，下方无缝露出真实明亮的请求量、错误环图与模型成本看板，呈现极强亲和力的现代 AI 基础设施形象。",
  summaryEn:
    "Bright #FFFFFF canvas led by an #0EA5E9 sky-blue banner, 84px Inter 600 black-and-sky headline, floating tilted white AI provider tiles, and an immediate light-mode LLM cost and telemetry dashboard.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "14px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "bright-sky-gateway-light",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8FAFC",
    elevated: "#F3F4F6",
    border: "#D1D5DC",
    ink: "#09090B",
    muted: "#5D6673",
    accent: "#0EA5E9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B111A",
    surface: "#121B29",
    elevated: "#1A2638",
    border: "#27374F",
    ink: "#F8FAFC",
    muted: "#94A3B8",
    accent: "#32ACEB",
    accentFg: "#0B111A"
  },
  rules: [
    "Keep the entire brand voice sunlit and approachable with #FFFFFF canvases, #F8FAFC soft containers, and crisp #0EA5E9 sky-blue anchors.",
    "Use bold 84px Inter 600 two-line hero headlines splitting obsidian #09090B and #0EA5E9 sky blue to immediately signal clarity and energy.",
    "Present real multi-series light-mode dashboards (request counts, error rings, model bars) framed in 14px white cards with soft #E2F1FD active chips.",
    "Balance technical credibility (YC badge, 6.3K stars, one-line proxy code) with lively floating 16px white provider tiles."
  ],
  rulesZh: [
    "全站保持阳光通透的浅色基调，以 #FFFFFF 纯白画布、#F8FAFC 浅雾容器与明快 #0EA5E9 晴空蓝建立直观亲和力。",
    "首屏 84px Inter 600 大标题通过深墨 #09090B 与晴空蓝 #0EA5E9 上下分行撞色，快速锚定视觉焦点。",
    "在 14px 圆角清爽白框中展示真实的浅色多维监控看板，选中态统一使用 #E2F1FD 冰蓝柔和底。",
    "兼顾开发者硬核信任背书（YC 标志、6.3K 星标、一行接入）与轻快悬浮的 16px 大模型图标白卡。"
  ],
  antiAiRulesEn: [
    "NEVER invert Helicone's sunlit sky-blue identity into a dark moody neon-purple AI landing page.",
    "NEVER swap #0EA5E9 sky blue for dull corporate navy or muddy teal gradients.",
    "NEVER bury the live light-mode telemetry dashboard below three screens of abstract marketing copy.",
    "NEVER crowd floating white provider cards with heavy dark borders or saturated backgrounds."
  ],
  antiAiRulesZh: [
    "严禁把晴朗明快的蓝白品牌气质强行改成沉重暗黑紫光 AI 模板。",
    "严禁把鲜活的 #0EA5E9 晴空蓝替换成沉闷的老派藏青或发灰的蓝绿渐变。",
    "严禁把真实的浅色监控看板藏到三屏之下，首屏必须直接露出真实数据图表。",
    "严禁给悬浮白底模型图标卡加上厚重黑边框或杂乱彩底。"
  ],
  scraped: heliconeScrapedData
};
