import type { CatalogBrandSpec } from "@/core/design-md";
import { signozScrapedData } from "./scraped";

export const signozSpec: CatalogBrandSpec = {
  id: "signoz",
  slug: "signoz.io",
  siteUrl: "https://signoz.io",
  name: "SigNoz",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/signoz/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="20" height="20" rx="5" fill="currentColor"/><path d="M8.5 14C10 11 12 9.5 14 9.5C16 9.5 18 11 19.5 14C18 17 16 18.5 14 18.5C12 18.5 10 17 8.5 14Z" stroke="#0A0C10" stroke-width="2"/><circle cx="14" cy="14" r="2" fill="#0A0C10"/></svg>',
  platformLabel: "Web · Open-Source OpenTelemetry Observability",
  category: "Infra",
  tags: ["infra", "dark", "cobalt", "observability", "compact"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "碳黑钴蓝"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Carbon & Cobalt"],
  goodForZh: ["开源可观测平台", "运维监控控制台", "工程工具产品站", "高密度仪表官网"],
  goodForEn: ["Open-Source APM Sites", "Observability Consoles", "DevOps Tooling", "Telemetry Portals"],
  notForZh: ["暖色生活方式站", "高留白艺术画廊", "圆润消费社交页"],
  notForEn: ["Warm Lifestyle Sites", "Editorial Galleries", "Bubbly Consumer Apps"],
  summaryZh:
    "采用沉静克制的 #0A0C10 深碳黑画布与极弱点阵世界底纹，56px 紧凑顶栏集成了 ⌘K 文档搜索与 32.8k 星标，首屏以 60px Inter 500 冰白/银灰双阶字色标题、3px 锐角 #4E74F8 钴蓝行动键与 1px 细线三栏证言框构建纯正 SRE 工具美学。",
  summaryEn:
    "Restrained #0A0C10 carbon canvas over a subtle dot-matrix backdrop, pairing a compact 56px ⌘K navbar, 60px Inter 500 dual-tone headlines, 3px #4E74F8 cobalt CTAs, and 1px hairline proof grids.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.023em",
    serif: false
  },
  radiusScale: ["0px", "3px", "4px", "8px"],
  defaultRadius: "3px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 56],
  archetype: "otel-observability-dark",
  ctaLabel: "Get Started - Free",
  light: {
    canvas: "#F6F7F9",
    surface: "#FFFFFF",
    elevated: "#ECEFF4",
    border: "#D4DAE3",
    ink: "#0A0C10",
    muted: "#576071",
    accent: "#4E74F8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0C10",
    surface: "#14171F",
    elevated: "#23262E",
    border: "#1E222B",
    ink: "#ECEEF2",
    muted: "#ADB4C2",
    accent: "#4E74F8",
    accentFg: "#ECEEF2"
  },
  rules: [
    "Anchor the dark UI in #0A0C10 deep carbon with razor-clean 1px #1E222B / #23262E hairline divisions and subtle dot-matrix background textures.",
    "Use two-tone typographic hierarchy in hero titles—crisp #ECEEF2 for the core thesis and #ADB4C2 silver-slate for the secondary clause—at 500 medium weight.",
    "Keep interactive button corners strictly at 3px sharp rectangles (#4E74F8 cobalt primary, #23262E graphite secondary) to mirror precision telemetry tooling.",
    "Integrate utility-first developer affordances directly in the 56px navbar (⌘K quick search and live GitHub star badge)."
  ],
  rulesZh: [
    "主画布稳定落在 #0A0C10 深碳黑，搭配 1px #1E222B / #23262E 细线网格与极低亮度点阵底纹。",
    "首屏主标采用 500 中等字重与冰白 #ECEEF2 / 银灰 #ADB4C2 双阶对比区分核心主张与补充语义，沉稳克制。",
    "所有主次按钮严格保持 3px 利落微圆角（#4E74F8 钴蓝主按钮配 #23262E 石墨灰次按钮），贴合专业监控仪器质感。",
    "在 56px 紧凑顶栏中自然内嵌 ⌘K 文档检索与 GitHub 星标数，服务研发工程师直达效率。"
  ],
  antiAiRulesEn: [
    "NEVER blow out SigNoz's calm #0A0C10 carbon surface with oversized purple-pink AI neon blobs.",
    "NEVER round the signature 3px sharp rectangular cobalt buttons into 9999px glossy capsules.",
    "NEVER push the 500-weight Inter display headings to heavy 800 bold weights that break the quiet precision tone.",
    "NEVER omit the 1px #1E222B grid borders separating testimonial and metric columns."
  ],
  antiAiRulesZh: [
    "严禁在 #0A0C10 沉静碳黑画布上叠加浮夸紫粉霓虹弥散光晕。",
    "严禁将标志性的 3px 锐利钴蓝矩形按钮改成 9999px 圆润大胶囊。",
    "严禁把 500 中等字重标题加重成笨拙的 800 粗体，破坏监控工具的冷静秩序。",
    "严禁取消 1px #1E222B 细线表格边框，导致客户证言与遥测模块失去精密网格感。"
  ],
  scraped: signozScrapedData
};
