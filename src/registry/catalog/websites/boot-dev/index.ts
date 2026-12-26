import type { CatalogBrandSpec } from "@/core/design-md";
import { bootDevScrapedData } from "./scraped";

export const bootDevSpec: CatalogBrandSpec = {
  id: "boot-dev",
  slug: "boot.dev",
  siteUrl: "https://www.boot.dev",
  name: "Boot.dev",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/boot-dev/cover.webp",
  logoUrl: "/catalog/boot-dev/logo.png",
  platformLabel: "Web · Gamified Backend Academy",
  category: "Education",
  tags: ["education", "dark", "gamified", "backend", "gold", "rpg"],
  shortTagsZh: ["后端闯关", "石板古金", "游戏升级", "复古衬线"],
  shortTagsEn: ["Gamified Ed", "Slate Gold", "Backend", "RPG Theme"],
  goodForZh: ["编程闯关网", "游戏化教育", "后端技能树", "极客社区页"],
  goodForEn: ["Gamified Coding", "Backend Schools", "Developer RPGs", "Course Decks"],
  notForZh: ["医疗诊断台", "极简纸刊站", "纯白政务网"],
  notForEn: ["Clinical Tools", "Print Journals", "Gov Portals"],
  summaryZh:
    "游戏化后端工程闯关平台典范：摒弃冷冽霓虹纯黑，选用深邃石板蓝灰（#252936 / #202330）镶嵌 1px 古铜琥珀金（#D69E02）装备框，搭配 Fraunces 复古粗衬线标题、DM Sans 清晰说明与等宽终端实战演练窗。",
  summaryEn:
    "Gamified backend-engineering academy trading sterile neon black for deep slate-navy (#252936 / #202330) surfaces trimmed in 1px antique gold (#D69E02), pairing expressive Fraunces display headings with DM Sans copy and JetBrains Mono sandboxes.",
  openFontAlt: "Fraunces + DM Sans + JetBrains Mono",
  fonts: {
    display: "Arcuata",
    body: "DMSans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["4px", "6px", "8px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "slate-gold-rpg-backend-academy",
  ctaLabel: "Write some code",
  light: {
    canvas: "#FAF8F2",
    surface: "#FFFFFF",
    elevated: "#F2ECE0",
    border: "#DDD2B8",
    ink: "#1C1E2A",
    muted: "#575B6B",
    accent: "#8C6300",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#252936",
    surface: "#202330",
    elevated: "#2E3345",
    border: "#4E5564",
    ink: "#E8ECF1",
    muted: "#A3B3C7",
    accent: "#D69E02",
    accentFg: "#1C1E2A"
  },
  rules: [
    "Anchor the dark theme on atmospheric slate-navy (#252936 / #202330) rather than flat #000000 so antique-gold borders feel warm and tactile.",
    "Use #D69E02 antique gold sparingly on primary CTAs, active card frames, and FAQ dividers, pairing gold fills strictly with dark #1C1E2A ink.",
    "Contrast expressive serif display titles (Fraunces fallback) with clean DM Sans UI prose and JetBrains Mono coding-arena editors.",
    "Keep course tiles framed tightly like RPG deck cards with crisp 1px borders and 4–8px restrained radii."
  ],
  rulesZh: [
    "暗底采用温润深石板蓝灰（#252936 / #202330）而非死板纯黑，让古铜金色框线呈现精致奇幻材质感。",
    "古铜金（#D69E02）克制用于主按钮、核心课程描边与分割线，亮金按钮文字必须配深炭黑 #1C1E2A。",
    "用充满故事感的复古衬线标题（Fraunces 平替）对话清爽 DM Sans 正文与 JetBrains Mono 代码沙盒。",
    "课程模块统一保持装备卡牌般规整比例、1px 细金边框与 4–8px 克制圆角。"
  ],
  antiAiRulesEn: [
    "NEVER place white text over #D69E02 bright gold buttons; pair gold strictly with dark #1C1E2A ink.",
    "NEVER swap the cozy slate-and-gold RPG theme for generic glowing purple-cyan SaaS gradients.",
    "NEVER round course deck frames into soft bubbly 24px+ consumer pills.",
    "NEVER remove the real browser code editor showcases in favor of generic stock illustrations."
  ],
  antiAiRulesZh: [
    "严禁在 #D69E02 亮古金按钮上放白字，必须配深炭黑 #1C1E2A 墨色。",
    "严禁将极具辨识度的石板古金奇幻氛围改成泛滥紫青科技渐变。",
    "严禁把硬朗装备卡牌改成 24px 以上肥厚气泡圆角。",
    "严禁用通用摆拍图取代真实在线代码闯关编辑器画面。"
  ],
  scraped: bootDevScrapedData
};
