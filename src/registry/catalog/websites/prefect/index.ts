import type { CatalogBrandSpec } from "@/core/design-md";
import { prefectScrapedData } from "./scraped";

export const prefectSpec: CatalogBrandSpec = {
  id: "prefect",
  slug: "prefect.io",
  siteUrl: "https://www.prefect.io",
  name: "Prefect",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/prefect/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 6.5L14 3.5L20 6.5V16.5L14 19.5V24.5L8 21.5V6.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 6.5L14 9.5L20 6.5M14 9.5V19.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · Resilient Workflow & Agent Orchestration",
  category: "Infra",
  tags: ["infra", "dark", "luminous-grid", "warm-sand", "orchestration"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "暗夜流光网格"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Luminous Grid Dark"],
  goodForZh: ["工作流编排引擎站", "微光坐标网格暗黑风", "Python 基础设施官网", "高可靠智能体编排"],
  goodForEn: ["Workflow Orchestration", "Edge-Lit Grid Dark UI", "Python Infra Platforms", "Resilient Agent Ops"],
  notForZh: ["高饱和电商促销页", "轻快粉彩生活站", "厚重拟物设计"],
  notForEn: ["Loud Retail Promos", "Pastel Lifestyle Sites", "Heavy Skeuomorphic UI"],
  summaryZh:
    "以深邃 #06000E 暗夜大方格坐标网格为舞台，仅在少数格线交汇处透出暖金与冰蓝微光，上方配极具辨识度的 #DFB887 暖沙金通告带，中央以 64px Articulat 500 排出干脆的「Trust your process, not your agents.」与 4px 纯白反色主按钮及真人头像演示钮，冷峻克制却富有人情味。",
  summaryEn:
    "Architectural #06000E dark grid pierced by sparse warm-gold and ice-blue edge gleams, crowned by a #DFB887 sand banner and 64px centered Articulat typography above crisp 4px white and team-avatar CTAs.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "articulat",
    body: "articulat",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px", "9999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "luminous-grid-orchestration-dark",
  ctaLabel: "Start free",
  light: {
    canvas: "#F9F7F4",
    surface: "#FFFFFF",
    elevated: "#F2EDE6",
    border: "#E2DBD0",
    ink: "#06000E",
    muted: "#575262",
    accent: "#2563EB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#06000E",
    surface: "#0B0911",
    elevated: "#15121C",
    border: "#231B33",
    ink: "#FFFFFF",
    muted: "#A8A4B3",
    accent: "#4DA8FF",
    accentFg: "#06000E"
  },
  rules: [
    "Build atmospheric restraint using a crisp 120px architectural grid on #06000E with only two or three precision edge-lit cells in warm amber and ice blue.",
    "Contrast a matte #DFB887 warm sand announcement bar against the deep dark canvas to break monochrome monotony.",
    "Use sharp 4px pure #FFFFFF primary buttons paired with humanizing team-avatar outlined demo buttons.",
    "Maintain strict vertical rhythm with right-edge dot pagination and clean centered 64px Articulat statements."
  ],
  rulesZh: [
    "在 #06000E 深梅暗底铺设 120px 大尺寸建筑方格，仅极克制地点亮两三处暖金与冰蓝微光边线，绝不泛滥发光。",
    "用顶部哑光 #DFB887 暖沙金细条与冷峻暗夜画布撞色，瞬间建立高级视觉辨识度。",
    "采用干脆的 4px 微圆角纯白主按钮，搭配嵌入真人团队头像的暗框 Book a demo 按钮平衡冰冷感。",
    "坚持大留白居中 64px Articulat 宣言式排版与右侧极简圆点章节导览。"
  ],
  antiAiRulesEn: [
    "NEVER flood Prefect's restrained edge-lit architectural grid with pulsing rainbow neon spotlights.",
    "NEVER round the razor-sharp 4px pure white CTA into soft bubbly pills.",
    "NEVER replace the warm #DFB887 sand announcement contrast with generic purple gradients.",
    "NEVER clutter the serene hero grid with dense floating marketing widgets."
  ],
  antiAiRulesZh: [
    "严禁把克制的边缘微光建筑网格涂满五颜六色的赛博霓虹探照灯。",
    "严禁把锋利干练的 4px 纯白主按钮改成圆鼓鼓的软萌大胶囊。",
    "严禁把高级哑光 #DFB887 暖沙金公告条替换成平庸的紫蓝渐变条。",
    "严禁在极简暗夜首屏网格中塞入杂乱的悬浮营销小挂件。"
  ],
  scraped: prefectScrapedData
};
