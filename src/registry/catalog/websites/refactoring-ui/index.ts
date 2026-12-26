import type { CatalogBrandSpec } from "@/core/design-md";
import { refactoringUiScrapedData } from "./scraped";

export const refactoringUiSpec: CatalogBrandSpec = {
  id: "refactoring-ui",
  slug: "refactoringui.com",
  siteUrl: "https://www.refactoringui.com",
  name: "Refactoring UI",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/refactoring-ui/cover.webp",
  logoUrl: "/catalog/refactoring-ui/logo.png",
  platformLabel: "Web · Practical UI Design Book",
  category: "Education",
  tags: ["education", "light", "ui-design", "tailwind", "sky", "slate"],
  shortTagsZh: ["界面改丑", "石板天青", "前后对比", "清朗留白"],
  shortTagsEn: ["UI Book", "Slate & Sky", "Before/After", "Airy Light"],
  goodForZh: ["设计电子书", "课程落地页", "组件画廊站", "开发指南网"],
  goodForEn: ["Design Books", "Course Landings", "Asset Packs", "UI Guides"],
  notForZh: ["重度暗黑台", "新闻门户网", "秒杀零售页"],
  notForEn: ["Dark Consoles", "News Portals", "Flash-Sale Stores"],
  summaryZh:
    "Tailwind CSS 主创团队打造的经典界面设计教材官网：纯白与冷雾石板灰（#F8FAFC）铺陈舒展阅读节奏，64px 极克制 400 字重紧距 Inter 标题搭配高可读天青（#74D4FF）胶囊主按钮与直观「好坏 UI 并排对比」示例。",
  summaryEn:
    "Classic practical UI guide from the creators of Tailwind CSS: luminous white and #F8FAFC slate bands paired with restrained 400-weight 64px Inter headlines, accessible #74D4FF sky pill CTAs, and unmistakable before-and-after interface critiques.",
  openFontAlt: "Inter + Fira Code",
  fonts: {
    display: "Inter var",
    body: "Inter var",
    mono: "Fira Code VF",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "tailwind-slate-sky-ui-book-landing",
  ctaLabel: "Get two free chapters",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8FAFC",
    elevated: "#F1F5F9",
    border: "#E2E8F0",
    ink: "#0F172B",
    muted: "#45556C",
    accent: "#74D4FF",
    accentFg: "#0F172B"
  },
  dark: {
    canvas: "#0F172B",
    surface: "#1B263B",
    elevated: "#26344E",
    border: "#384866",
    ink: "#F8FAFC",
    muted: "#9FB0C9",
    accent: "#74D4FF",
    accentFg: "#0F172B"
  },
  rules: [
    "Alternate deep slate navy (#0F172B) book/pricing anchors against expansive luminous white (#FFFFFF) and Slate 50 (#F8FAFC) teaching bands.",
    "Always pair #74D4FF sky-blue pill buttons with dark #0F172B slate ink (never white) to deliver effortless crisp contrast.",
    "Use restrained 400-weight Inter display headlines tightened to -0.05em tracking rather than bulky heavy 800-weight marketing slogans.",
    "Show, don't just tell: present real before-and-after interface comparison cards framed cleanly with 1px slate rings and subtle shadows."
  ],
  rulesZh: [
    "用深海石板蓝（#0F172B）书封与定价锚点交替纯净白底（#FFFFFF）及冷雾灰（#F8FAFC）教学展示带。",
    "明亮天青（#74D4FF）胶囊主按钮必须搭配深石板黑 #0F172B 文字，确保极高清晰可读度。",
    "标题刻意克制在 400 常规字重与 -0.05em 紧凑字距（Inter），凸显高级工程审美而非厚重粗体口号。",
    "坚持直观教学法：用 1px 细环轻阴影卡片直接并排呈现「修改前 / 修改后」真实界面案例。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on #74D4FF sky-blue pill buttons; always pair sky cyan with dark #0F172B ink.",
    "NEVER bloat restrained 400-weight tight Inter headlines into garish gradient bold slogans.",
    "NEVER hide concrete UI comparison examples behind vague abstract 3D illustrations.",
    "NEVER add heavy dark borders or neon drop shadows around clean Slate 50 preview panels."
  ],
  antiAiRulesZh: [
    "严禁在 #74D4FF 天青亮色按钮上放白字，必须配深石板黑 #0F172B 文字。",
    "严禁把优雅紧致的 400 字重 Inter 大标改成笨重花哨的粗体彩虹字。",
    "严禁用空洞抽象 3D 插画取代具体直观的好坏界面对比案例。",
    "严禁给冷雾灰展示卡片叠加厚重黑框或霓虹发光投影。"
  ],
  scraped: refactoringUiScrapedData
};
