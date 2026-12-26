import type { CatalogBrandSpec } from "@/core/design-md";
import { northflankScrapedData } from "./scraped";

export const northflankSpec: CatalogBrandSpec = {
  id: "northflank",
  slug: "northflank.com",
  siteUrl: "https://northflank.com",
  name: "Northflank",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/northflank/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 21.5L9.8 6.5H13.4L14.8 14.5L18.2 6.5H23L18.2 21.5H14.6L13.2 13.5L9.8 21.5H5Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · Autonomous Runtime",
  category: "Infra",
  tags: ["infra", "dark", "mint-neon", "zero-radius", "voxel"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "直角薄荷绿"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Sharp Mint Grid"],
  goodForZh: ["容器编排云", "AI 沙箱运行态", "多云 BYOC 控制台", "开发者算力平台"],
  goodForEn: ["Container Clouds", "AI Agent Sandboxes", "Multi-Cloud BYOC", "Developer Compute"],
  notForZh: ["暖色生活方式", "圆润卡通应用", "纯文字博客"],
  notForEn: ["Warm Lifestyle", "Playful Consumer Apps", "Text-Only Blogs"],
  summaryZh:
    "冷冽深石板画布（#0E0F11）配 0px 零圆角精密细线网格、极紧凑 -0.045em 字距 68px Inter 标题、带 [D]/[B] 快捷键提示的荧光薄荷绿（#40F8AE）2px 微圆角主按钮与等轴像素沙箱集群图。",
  summaryEn:
    "Deep slate #0E0F11 canvas with zero-radius hairline grids, tightly tracked (-0.045em) 68px Inter headlines, #40F8AE mint 2px-radius hotkey buttons, and an isometric voxel cluster visualizer.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.045em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "6px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "runtime-grid",
  ctaLabel: "Deploy now",
  light: {
    canvas: "#F7F8FA",
    surface: "#FFFFFF",
    elevated: "#EEF0F3",
    border: "#DCDFE5",
    ink: "#0E0F11",
    muted: "#565B65",
    accent: "#0D9F6E",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0F11",
    surface: "#121315",
    elevated: "#17181B",
    border: "#2A2C31",
    ink: "#FFFFFF",
    muted: "#9A9EA7",
    accent: "#40F8AE",
    accentFg: "#0E0F11"
  },
  rules: [
    "Anchor >= 92% of the viewport in deep cool slate (#0E0F11 and #121315) partitioned by razor-sharp 0px-radius 1px rgba(255,255,255,0.08) grid lines.",
    "Style primary actions as low-fill translucent mint (#40F8AE at 12%) with 35% mint borders, 2px radius, and inline monospace keycap hints ([D], [B]).",
    "Set H1 (68px) in Inter 500 with aggressive -0.045em negative tracking and pair workload legends, CLI prompts, and SDK code strictly in JetBrains Mono.",
    "Use disciplined semantic micro-accents (mint #40F8AE for sandboxes, cobalt #38A3FF for services, lavender #A78BFA for databases) exclusively inside technical diagrams."
  ],
  rulesZh: [
    "保持 92% 以上界面为冷调深石板底（#0E0F11 与 #121315），所有能力区与客户徽标格坚持 0px 直角与 1px 极淡白线连续划分。",
    "主行动按钮采用 2px 微圆角、12% 荧光薄荷绿底配 35% 绿描边（#40F8AE），并内嵌 [D] / [B] 键盘快捷键方框强化极客效率感。",
    "主标题采用 68px Inter 500 配紧凑 -0.045em 负字距，所有命令行提示、工作负载计数与 SDK 代码严格采用 JetBrains Mono。",
    "薄荷绿（沙箱）、钴蓝（服务）、薰衣草紫（数据库）三类高亮语义色仅克制用于等轴体素拓扑与状态微方点。"
  ],
  antiAiRulesEn: [
    "NEVER round Northflank's signature 0px architectural capability grid into soft 16px floating cards with heavy drop shadows.",
    "NEVER drown the hero in generic glowing neon green gradients; #40F8AE mint belongs strictly in hairline button borders, cursor blocks, and voxel telemetry.",
    "NEVER omit keyboard-first cues like [D]/[B] keycaps and live CLI prompts (`agent > open a preview`); they define the autonomous runtime identity.",
    "NEVER swap the crisp isometric voxel cluster diagram for generic stock server-rack photos."
  ],
  antiAiRulesZh: [
    "严禁把标志性的 0px 直角连续网格改成 16px 大圆角悬浮阴影卡片，直角细线秩序是 Northflank 最鲜明的结构基因。",
    "严禁给背景铺满赛博绿发光渐变，#40F8AE 薄荷绿只用在主按钮细框、终端光标与体素节点上。",
    "严禁删去 [D]/[B] 键盘快捷键方框与真实 CLI 指令提示，它们直接传递开发者自治运行态定位。",
    "严禁用普通机房摄影图替代等轴像素集群与真实容器/数据库分层示意。"
  ],
  scraped: northflankScrapedData
};
