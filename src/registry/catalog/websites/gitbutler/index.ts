import type { CatalogBrandSpec } from "@/core/design-md";
import { gitbutlerScrapedData } from "./scraped";

export const gitbutlerSpec: CatalogBrandSpec = {
  id: "gitbutler",
  slug: "gitbutler.com",
  siteUrl: "https://gitbutler.com",
  name: "GitButler",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/gitbutler/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 23 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 22V0L11.4819 9.63333L23 0V22L11.4819 12.4L0 22Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "git", "warm-stone", "aqua", "editorial"],
  shortTagsZh: ["版本控制", "暖石青绿", "复古展示体", "轻插画风"],
  shortTagsEn: ["Git Client", "Warm Aqua", "Display Serif", "Playful Dev"],
  goodForZh: ["开发者客户端", "命令行工具", "开源工具站", "AI开发平台"],
  goodForEn: ["Dev Client", "CLI Tooling", "OSS Landing", "Agent Tools"],
  notForZh: ["严肃金融站", "暗黑游戏页", "医疗报告网"],
  notForEn: ["Bank Portal", "Dark Games", "Medical Doc"],
  summaryZh:
    "极具人文温度的开发者工具美学：以 58.5% 暖石米白（#F3F2F1）与 16.9% 清新浅青（#D3F3F3）交替铺陈，配深棕炭终端卡（#272321）、个性复古大标与原创手绘插画，打破冰冷科技模板感。",
  summaryEn:
    "A warm, approachable developer-tool aesthetic pairing 58.5% #F3F2F1 stone canvas with 16.9% #D3F3F3 aqua bands, #272321 warm-charcoal terminal cards, expressive editorial headings, and playful bespoke illustrations.",
  openFontAlt: "Fraunces + Inter + Geist Mono",
  fonts: {
    display: "But Head",
    body: "Inter",
    mono: "Geist Mono",
    tracking: "tight",
    serif: true
  },
  radiusScale: ["0px", "6px", "8px", "10px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-stone-aqua-illustrated-git-client",
  ctaLabel: "Download",
  light: {
    canvas: "#F3F2F1",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#CAC6C3",
    ink: "#1C1917",
    muted: "#655B54",
    accent: "#147D7D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1C1917",
    surface: "#272321",
    elevated: "#342F2C",
    border: "#4A433E",
    ink: "#F3F2F1",
    muted: "#B5ACA5",
    accent: "#4AD4D4",
    accentFg: "#141210"
  },
  rules: [
    "Ground the primary reading flow in warm stone (#F3F2F1) paired with warm-espresso #1C1917 ink and 1px #CAC6C3 hairline borders.",
    "Break up long developer documentation bands using refreshing pastel-aqua (#D3F3F3) sections rather than heavy dark voids.",
    "Contrast soft editorial light surfaces against warm-charcoal (#272321) CLI showcase panels with Geist Mono commands.",
    "Use darkened teal (#147D7D with white text in light mode; #4AD4D4 with #141210 dark ink in dark mode) for crisp accessible CTAs."
  ],
  rulesZh: [
    "全局以暖石米白（#F3F2F1）衬托深棕黑（#1C1917）文字与 1px #CAC6C3 细边，传递纸本亲和力。",
    "长页面中段穿插柔和浅青（#D3F3F3）功能区，轻松打破工具官网单调节奏。",
    "用深棕炭（#272321）命令行演示窗与 Geist Mono 代码形成柔和而清晰的明暗对比。",
    "强调色严格区分明暗对比度（浅色 #147D7D 配白字，暗色 #4AD4D4 配深炭字 #141210）。"
  ],
  antiAiRulesEn: [
    "NEVER overwrite GitButler's warm #F3F2F1 stone character with sterile pure-black neon SaaS templates.",
    "NEVER place white text directly over bright pastel #25B1B1 teal buttons — darken to #147D7D for AA contrast.",
    "NEVER replace the warm #272321 terminal surface with cold harsh #000000 pure black boxes.",
    "NEVER strip away the playful serif headline voice in favor of generic ultra-bold geometric sans."
  ],
  antiAiRulesZh: [
    "严禁用冰冷的纯黑霓虹 SaaS 模板抹杀暖石 #F3F2F1 与浅青的人文气质。",
    "严禁在明亮青色（#25B1B1）底上直接放白字，浅色模式必须加深至 #147D7D 保证 AA 对比度。",
    "严禁用刺眼的纯黑（#000000）终端框替代温润和谐的深棕炭（#272321）。",
    "严禁用毫无个性的粗黑无衬线体取代极具辨识度的复古衬线标题。"
  ],
  scraped: gitbutlerScrapedData
};
