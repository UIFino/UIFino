import type { CatalogBrandSpec } from "@/core/design-md";
import { clickhouseScrapedData } from "./scraped";

export const clickhouseSpec: CatalogBrandSpec = {
  id: "clickhouse",
  slug: "clickhouse.com",
  siteUrl: "https://clickhouse.com",
  name: "ClickHouse",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/clickhouse/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="4" width="3" height="20" rx="0.5" fill="currentColor"/><rect x="7.2" y="4" width="3" height="20" rx="0.5" fill="currentColor"/><rect x="12.4" y="4" width="3" height="20" rx="0.5" fill="currentColor"/><rect x="17.6" y="4" width="3" height="20" rx="0.5" fill="currentColor"/><rect x="22.8" y="11.5" width="3" height="5" rx="0.5" fill="currentColor"/></svg>',
  platformLabel: "Web · Real-Time OLAP",
  category: "Infra",
  tags: ["infra", "dark", "olap", "lemon-yellow", "hairline-grid"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "黑曜柠檬黄"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Obsidian & Yellow"],
  goodForZh: ["实时数据库", "可观测平台", "高吞吐基础设施", "性能基准展示"],
  goodForEn: ["Real-Time Databases", "Observability", "High-Throughput Infra", "Benchmark Storytelling"],
  notForZh: ["柔和轻生活方式", "低对比奶油风", "重插画营销页"],
  notForEn: ["Soft Lifestyle", "Low-Contrast Pastel", "Illustration-Heavy Sites"],
  summaryZh:
    "极简暖黑曜石画布（#131312）配 72px 紧排纯白大字、硬朗 4px 微圆角柠檬黄（#FAFF69）主按钮与零阴影 3×2 细线能力矩阵，以高对比工程秩序诠释毫秒级分析速度。",
  summaryEn:
    "Obsidian canvas (#131312) anchored by tight-leaded 72px white typography, sharp 4px-radius #FAFF69 lemon-yellow CTAs, and flat 3x2 hairline grids expressing raw analytical speed.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Basier",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "olap-engine",
  ctaLabel: "Start free cloud trial",
  light: {
    canvas: "#FAFAF8",
    surface: "#FFFFFF",
    elevated: "#F2F2EE",
    border: "#E2E2DC",
    ink: "#131312",
    muted: "#5A5A54",
    accent: "#B8BF00",
    accentFg: "#131312"
  },
  dark: {
    canvas: "#131312",
    surface: "#1C1C1A",
    elevated: "#252522",
    border: "#2E2E2A",
    ink: "#FFFFFF",
    muted: "#A1A19B",
    accent: "#FAFF69",
    accentFg: "#131312"
  },
  rules: [
    "Keep >= 88% of viewport area in warm obsidian (#131312) and flat charcoal surfaces (#1C1C1A) separated strictly by 1px hairline borders.",
    "Reserve high-energy lemon yellow (#FAFF69) exclusively for primary 4px-radius CTAs, active metric accents, and subtle hero focal glows on #131312 ink.",
    "Pair 72px Basier (Plus Jakarta Sans alt) 600-weight headlines at 1.0 line-height with crisp 18px Inter body copy and monospace CLI commands.",
    "Prefer sharp 0px–4px radii across capability grids, benchmark panels, and action buttons rather than rounded consumer pills."
  ],
  rulesZh: [
    "保持 88% 以上页面为 #131312 暖黑曜石底与 #1C1C1A 扁平炭灰面板，层次完全靠 1px 极细框线而非弥散阴影区分。",
    "高能量柠檬黄（#FAFF69）仅用于 4px 微圆角主行动按钮、关键性能柱状条与局部焦点强调，按钮文字严格采用 #131312 深黑保证超高对比度。",
    "主标题采用 72px Basier（开源平替 Plus Jakarta Sans）600 字重配 1.0 紧行高，正文用 18px Inter，命令片段用等宽字体。",
    "能力矩阵与控制台组件统一保持 0px–4px 硬朗小圆角，杜绝圆润消费级大胶囊。"
  ],
  antiAiRulesEn: [
    "NEVER flood cards or headlines with purple-blue AI gradients; ClickHouse's visual voltage comes solely from #FAFF69 lemon yellow against #131312 obsidian.",
    "NEVER use pill-shaped buttons or 24px card corners on the 3x2 capability matrix; keep crisp 0px grid dividers and 4px button corners.",
    "NEVER put white text on the #FAFF69 yellow button; always pair #FAFF69 with #131312 deep obsidian text for WCAG AAA legibility.",
    "NEVER replace concrete CLI install lines and latency benchmarks with decorative abstract 3D database cylinders."
  ],
  antiAiRulesZh: [
    "严禁堆砌蓝紫渐变霓虹光晕，页面的视觉张力只来自 #FAFF69 柠檬黄与 #131312 纯粹暖黑曜石的高对比碰撞。",
    "严禁把 3×2 能力矩阵与主按钮改成 24px 大圆角或全圆胶囊，必须坚持 0px 网格分割线与 4px 锐利微圆角。",
    "严禁在 #FAFF69 亮黄按钮上使用白色文字，必须配 #131312 深黑字以确保极致可读性。",
    "严禁用抽象 3D 圆柱数据库插画替代真实一键 curl 命令与可量化吞吐基准数据。"
  ],
  scraped: clickhouseScrapedData
};
