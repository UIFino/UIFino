import type { CatalogBrandSpec } from "@/core/design-md";
import { drizzleScrapedData } from "./scraped";

export const drizzleSpec: CatalogBrandSpec = {
  id: "drizzle",
  slug: "orm.drizzle.team",
  siteUrl: "https://orm.drizzle.team",
  name: "Drizzle ORM",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/drizzle/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 19L10.5 9M12.5 19L17 9M19 19L22.5 11.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Headless TypeScript SQL ORM",
  category: "Infra",
  tags: ["infra", "light", "minimal", "doodle", "typescript"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "极简手绘"],
  shortTagsEn: ["Website", "Infra", "Light-First", "White & Sketch"],
  goodForZh: ["开源工具库主页", "独立开发者产品站", "极简技术文档站", "反套路极客落地页"],
  goodForEn: ["OSS Library Homepages", "Indie DevTool Sites", "Minimalist Docs", "Playful Geek Landings"],
  notForZh: ["重装企业级后台", "深空炫彩大屏", "传统金融门户"],
  notForEn: ["Heavy Enterprise Suites", "Dark Neon Dashboards", "Formal FinTech Portals"],
  summaryZh:
    "以高达 98% 纯白 #FFFFFF 极致留白、1024px 紧致单轨与原生系统无衬线字体彻底剥离企业营销包装，借顶部极细弧边胶囊导航、#F6F6F7 浅灰快捷工具砖、手绘马克笔批注与水滴简笔画小游戏塑造真实松弛的开源极客魅力。",
  summaryEn:
    "98% pure #FFFFFF whitespace on a compact 1024px rail with native system sans typography, centered pill navigation, #F6F6F7 quick-action tiles, hand-drawn marker annotations, and doodle raindrop mascots.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "ui-sans-serif",
    body: "ui-sans-serif",
    mono: "Menlo",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "10px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "indie-oss-minimal-light",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F7",
    elevated: "#EFEFF2",
    border: "#E8E8E8",
    ink: "#222222",
    muted: "#626262",
    accent: "#3B82F6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111111",
    surface: "#1A1A1C",
    elevated: "#242428",
    border: "#2E2E34",
    ink: "#F4F4F5",
    muted: "#9A9AA6",
    accent: "#C5F74F",
    accentFg: "#111111"
  },
  rules: [
    "Keep the reading surface overwhelmingly pure #FFFFFF inside a disciplined 1024px center rail so code blocks and hand-drawn illustrations breathe naturally.",
    "Use subtle #F6F6F7 light-gray action tiles with #E8E8E8 hairline borders and dark #222222 labels instead of loud full-bleed colored hero buttons.",
    "Contrast crisp native sans-serif UI text and Menlo / JetBrains Mono SQL snippets against playful hand-drawn marker strokes (#3B82F6) and status green (#4BB74B) progress bars.",
    "Maintain compact, information-dense developer ergonomics—keep headlines around 32px–40px rather than bloated 88px enterprise banners."
  ],
  rulesZh: [
    "维持 98% 纯白 #FFFFFF 主画布与 1024px 紧致阅读中轴，让原生代码片与手绘插画在呼吸留白里自然发声。",
    "首屏操作入口采用低噪 #F6F6F7 浅灰快捷工具砖配 #E8E8E8 极细描边，避免俗套的高饱和企业营销大按钮。",
    "用工整系统无衬线字体与等宽代码片段反衬手写蓝色涂鸦（#3B82F6）与 #4BB74B 发布绿条，打造真诚幽默的开源人格。",
    "保持克制紧凑的开发者尺度（主标 32px–40px），拒绝臃肿浮夸的巨幅 SaaS 广告排版。"
  ],
  antiAiRulesEn: [
    "NEVER wrap Drizzle's minimal white canvas in dark-mode purple glows, 3D glass cards, or oversized 72px SaaS marketing headlines.",
    "NEVER replace the #F6F6F7 quiet action tiles with multi-color gradient buttons that scream generic startup template.",
    "NEVER widen the intimate 1024px developer rail into a sprawling 1600px enterprise marketing wall.",
    "NEVER swap the charming hand-drawn marker doodles for stiff isometric corporate vector art."
  ],
  antiAiRulesZh: [
    "严禁在 Drizzle 极简纯白画布上套用暗黑紫光、3D 毛玻璃或 72px 巨型企业营销大字。",
    "严禁把安静务实的 #F6F6F7 浅灰快捷砖改成花哨渐变大按钮，破坏独立开源团队质感。",
    "严禁把 1024px 紧凑开发者中轴拉宽成松散的 1600px 企业宣讲墙。",
    "严禁把幽默手绘涂鸦与水滴小人替换成呆板的商务等距矢量插画。"
  ],
  scraped: drizzleScrapedData
};
