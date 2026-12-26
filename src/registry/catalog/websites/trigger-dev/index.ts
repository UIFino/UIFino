import type { CatalogBrandSpec } from "@/core/design-md";
import { triggerDevScrapedData } from "./scraped";

export const triggerDevSpec: CatalogBrandSpec = {
  id: "trigger-dev",
  slug: "trigger.dev",
  siteUrl: "https://trigger.dev",
  name: "Trigger.dev",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/trigger-dev/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3L21.5 19.5H2.5L12 3Z" stroke="#A8FF53" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 10.5L15.4 16.5H8.6L12 10.5Z" fill="#826DFF"/></svg>',
  platformLabel: "Web · Durable AI Workflows",
  category: "DevTools",
  tags: ["devtools", "dark", "lime", "workflows", "agents"],
  shortTagsZh: ["桌面网站", "开发工具", "炭黑酸绿", "工作流台"],
  shortTagsEn: ["Website", "DevTools", "Charcoal Lime", "Workflow UI"],
  goodForZh: ["任务编排", "代理平台", "日志监控", "开源工具"],
  goodForEn: ["Task Queues", "AI Agents", "Log Streams", "Open Source"],
  notForZh: ["暖白博客", "奢侈电商", "轻柔健康"],
  notForEn: ["Warm Blogs", "Luxury Retail", "Soft Wellness"],
  summaryZh:
    "深炭黑工程底板（#121317）配 1px #1C1E21 零间隙细线格栅、4px 锐角酸柠檬绿主行动钮（#A8FF53）与靛紫代码高亮（#9C9AF2），结合斜视耗时瀑布流与三色状态机节点图构建高密度后台任务视觉体系。",
  summaryEn:
    "Deep charcoal (#121317) engineering canvas with zero-gap 1px #1C1E21 grids, 4px sharp acid-lime (#A8FF53) CTAs, indigo (#9C9AF2) code accents, perspective trace waterfalls, and tri-color DAG diagrams.",
  openFontAlt: "Plus Jakarta Sans + Geist + Geist Mono",
  fonts: {
    display: "Satoshi-Variable",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 60, 88],
  archetype: "deploy-grid",
  ctaLabel: "Start building now >",
  light: {
    canvas: "#F5F6F8",
    surface: "#FFFFFF",
    elevated: "#ECEDF1",
    border: "#D5D8DF",
    ink: "#121317",
    muted: "#575C68",
    accent: "#4E8E10",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121317",
    surface: "#15171A",
    elevated: "#1A1C20",
    border: "#1C1E21",
    ink: "#E8E9EC",
    muted: "#878C99",
    accent: "#A8FF53",
    accentFg: "#121317"
  },
  rules: [
    "Build dense developer surfaces on #121317 / #15171A charcoal with zero-gap 1px #1C1E21 dividers and tight 4px button/control corners rather than bubbly pills.",
    "Reserve acid lime #A8FF53 (with #121317 ink) for primary CTAs, nav hover highlights, and the recommended Hobby pricing frame; pair with #9C9AF2 indigo for syntax and secondary accents.",
    "Pair 60px Satoshi-Variable (or Plus Jakarta Sans) display titles with Geist 18px body copy and Geist Mono 14px code blocks to balance friendliness with terminal precision.",
    "Use semantic tri-color DAG node diagrams (lime, indigo, magenta) and compact micro-icons before list/footer items to aid rapid scanning."
  ],
  rulesZh: [
    "基于 #121317 / #15171A 深炭黑构建零间隙 1px #1C1E21 细线格栅，控件统一采用 4px 锐利小圆角，杜绝蓬松大胶囊。",
    "酸柠檬绿 #A8FF53（配 #121317 深黑墨字）严格限定于主按钮、导航悬停高亮与 Hobby 套餐推荐框，辅以 #9C9AF2 靛紫承担语法与图标点缀。",
    "标题选用 60px Satoshi-Variable（平替 Plus Jakarta Sans），正文与代码分别配 Geist 18px 与 Geist Mono 14px，兼顾现代感与终端可读性。",
    "用酸绿/靛紫/品红三色极简状态机连线图解复杂工作流，并在标签、特性与页脚目录前配 14px 线性微图标提升扫读效率。"
  ],
  antiAiRulesEn: [
    "NEVER round buttons into 9999px pills or cards into 24px bubbles; Trigger.dev's crisp IDE feel depends on 4px micro-radii and 0px grid cells.",
    "NEVER put light gray or white text on #A8FF53 acid-lime surfaces; always use #121317 dark ink.",
    "NEVER add heavy green outer box-shadows around the lime CTA or Hobby pricing card; keep highlights flat with crisp 1px borders.",
    "NEVER replace real TypeScript workflow tabs and execution waterfall bars with generic abstract gradient blobs."
  ],
  antiAiRulesZh: [
    "严禁把按钮改成 9999px 圆胶囊或给卡片加 24px 大圆角，4px 锐角与 0px 细线格是 Trigger.dev 的硬核工程气质所在。",
    "严禁在 #A8FF53 柠檬绿底上放浅色或白色字，必须采用 #121317 深炭墨字。",
    "严禁给亮绿主按钮或主推定价列加弥散荧光阴影，保持扁平填充与 1px 利落描边。",
    "严禁用抽象发光球体替代真实 TypeScript 任务代码标签与斜视耗时瀑布流。"
  ],
  scraped: triggerDevScrapedData
};
