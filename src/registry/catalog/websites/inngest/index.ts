import type { CatalogBrandSpec } from "@/core/design-md";
import { inngestScrapedData } from "./scraped";

export const inngestSpec: CatalogBrandSpec = {
  id: "inngest",
  slug: "inngest.com",
  siteUrl: "https://www.inngest.com",
  name: "Inngest",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/inngest/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="20" height="20" rx="3" stroke="currentColor" stroke-width="2"/><path d="M9 19V9H12.5V19H9ZM15.5 19V9H19V19H15.5Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Event-Driven Durable Execution Platform",
  category: "Infra",
  tags: ["infra", "dark", "industrial", "vermilion", "durable-workflows"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "工业炭黑朱红"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Industrial Vermilion Dark"],
  goodForZh: ["持久化工作流引擎站", "硬核工业炭黑极客站", "事件队列开发者工具", "实时步骤追踪展示"],
  goodForEn: ["Durable Execution Platforms", "Industrial Charcoal DevTools", "Event Queue Infrastructure", "Live Step-Trace UIs"],
  notForZh: ["柔和暖白生活博客", "轻盈粉彩消费应用", "高端奢侈时尚站"],
  notForEn: ["Soft Warm Lifestyle Blogs", "Pastel Consumer Apps", "Luxury Fashion Sites"],
  summaryZh:
    "采用带细腻胶片颗粒感的 #0C0A09 工业暖炭黑画布，配全大写 72px WhyteV1 粗犷宣言主标（MAKE EVERY BACKEND UNBREAKABLE.）、高能量 #F76246 朱红橙活动条与 6px 行动钮，并列 `npm install inngest` 终端盒，右侧直接运行真实 TypeScript `step.run` 状态节点流，工业硬件质感拉满。",
  summaryEn:
    "Tactile film-grain #0C0A09 industrial charcoal canvas pairing uppercase 72px WhyteV1 headlines, high-energy #F76246 vermilion CTAs, an inline npm install command box, and a live emerald-badged step.run code execution graph.",
  openFontAlt: "Space Grotesk + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "WhyteV1",
    body: "CircularXX",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "8px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "industrial-vermilion-workflow-dark",
  ctaLabel: "START FREE",
  light: {
    canvas: "#F6F5F2",
    surface: "#FFFFFF",
    elevated: "#EBE9E4",
    border: "#D8D4CC",
    ink: "#0C0A09",
    muted: "#5C5852",
    accent: "#F76246",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0A09",
    surface: "#1C1C1C",
    elevated: "#212121",
    border: "#33312E",
    ink: "#F6F6F6",
    muted: "#B3B3B3",
    accent: "#F76246",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Establish tactile industrial grit with warm #0C0A09 charcoal grain, #1C1C1C dark steel panels, and #33312E hairline borders.",
    "Pair all-caps 72px geometric WhyteV1 display headlines with crisp uppercase monospace navigation and CLI install boxes.",
    "Use punchy #F76246 vermilion orange strictly for top announcement strips and primary 6px START FREE CTAs, letting emerald #22C55E signify COMPLETED execution states.",
    "Put real TypeScript step.run code and connected execution nodes directly in the right half of the hero."
  ],
  rulesZh: [
    "以带微颗粒质感的 #0C0A09 暖炭黑、#1C1C1C 深灰铁板与 #33312E 细线框塑造硬核工业后端气息。",
    "采用全大写 72px WhyteV1 几何大字搭配全大写等宽导航与一键复制 `npm install inngest` 终端盒。",
    "高能量 #F76246 朱红橙专用于顶部公告与 6px 主行动键，执行状态统一用 #22C55E 翠绿 COMPLETED 徽章表达。",
    "首屏右侧直接展示真实的 TypeScript `step.run` 代码块与连线执行流，拒绝虚构概念插画。"
  ],
  antiAiRulesEn: [
    "NEVER soften Inngest's gritty #0C0A09 industrial charcoal aesthetic into a glossy blue-purple glassmorphic SaaS template.",
    "NEVER replace the real `step.run` code execution graph with decorative floating icons.",
    "NEVER swap #F76246 vermilion orange for generic neon cyan or pastel coral.",
    "NEVER hide the inline `npm install` developer affordance behind three marketing clicks."
  ],
  antiAiRulesZh: [
    "严禁把硬核颗粒感的 #0C0A09 工业炭黑风格软化成圆滑的蓝紫毛玻璃 SaaS 模板。",
    "严禁把真实可运行的 `step.run` 代码节点流替换成华而不实的漂浮装饰图标。",
    "严禁把极富辨识度的 #F76246 朱红橙替换成泛滥的霓虹青或粉珊瑚色。",
    "严禁把首屏开箱即用的 `npm install` 终端命令盒藏到深层文档页面。"
  ],
  scraped: inngestScrapedData
};
