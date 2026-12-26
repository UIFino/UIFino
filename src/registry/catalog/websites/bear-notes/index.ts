import type { CatalogBrandSpec } from "@/core/design-md";
import { bearNotesScrapedData } from "./scraped";

export const bearNotesSpec: CatalogBrandSpec = {
  id: "bear-notes",
  slug: "bear.app",
  siteUrl: "https://bear.app",
  name: "Bear",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bear-notes/cover.webp",
  logoUrl: "/catalog/bear-notes/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "markdown", "apple-native", "crimson", "editorial"],
  shortTagsZh: ["桌面网站", "效率办公", "素净冷灰", "熊红点缀"],
  shortTagsEn: ["Website", "Productivity", "Soft Mist", "Bear Crimson"],
  goodForZh: ["写作应用", "笔记工具", "原生软件", "独立官网"],
  goodForEn: ["Writing App", "Note Tool", "Native App", "Indie Site"],
  notForZh: ["金融终端", "暗黑电竞", "企业ERP"],
  notForEn: ["Trading Desk", "Dark Gaming", "Heavy ERP"],
  summaryZh:
    "以温润冷雾灰（#F3F5F7，51.2%）与纯白画布（#FFFFFF，36.5%）营造纸张般舒朗的 Apple 原生写作氛围，点缀 0.5% 标志性绯红（#DD4C4F / #C63134）与轻盈有机粉彩色块。",
  summaryEn:
    "Serene cool-mist (#F3F5F7) and pure white (#FFFFFF) canvas celebrating Apple-native craft, punctuated by signature crimson (#DD4C4F / #C63134) badges and gentle organic pastel shapes.",
  openFontAlt: "DM Sans + Inter + JetBrains Mono",
  fonts: {
    display: "bearsansheadline",
    body: "bearsans",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "14px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try Bear Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F5F7",
    elevated: "#F7F7F7",
    border: "#E2E6EA",
    ink: "#333333",
    muted: "#5E6266",
    accent: "#C63134",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1A1A1A",
    surface: "#242424",
    elevated: "#303030",
    border: "#404040",
    ink: "#F3F5F7",
    muted: "#B3B8BD",
    accent: "#FF787A",
    accentFg: "#1A1A1A"
  },
  rules: [
    "Preserve airy white (#FFFFFF) and cool mist (#F3F5F7) breathing room across ~88% of viewport space.",
    "Use regular-weight (400) humanist display headings in calm charcoal (#333333) rather than heavy bold black.",
    "Restrict Bear crimson (#DD4C4F brand / #C63134 AA button fill) to badges, Pro callouts, and key CTAs.",
    "Pair authentic macOS/iOS app previews with subtle organic pastel shapes instead of hard card grids."
  ],
  rulesZh: [
    "约 88% 视口面积保持纯白（#FFFFFF）与冷雾灰（#F3F5F7）充沛留白。",
    "主标题采用柔和 400 字重人文无衬线体配炭灰墨色（#333333），避免喧嚣粗黑。",
    "熊红主色（视觉 #DD4C4F、按钮加深至 #C63134 达标 AA）仅克制用于 Pro 徽章与订阅按钮。",
    "真实多端应用窗口搭配轻巧有机粉彩底形，摒弃生硬密排边框网格。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Bear's calm literary aesthetic with neon AI glow gradients or dark glass boxes.",
    "NEVER render white text over bright pastel pink below AA contrast; deepen crimson buttons to #C63134.",
    "NEVER force heavy 700–900 bold headlines over Bear's serene regular-weight typography.",
    "NEVER swap authentic native app screenshots for generic vector cartoon stationery."
  ],
  antiAiRulesZh: [
    "严禁在安静纸感写作官网上铺设刺眼霓虹 AI 光晕或暗黑毛玻璃框。",
    "严禁在过亮粉红底上直写白字，主按钮须加深至 #C63134 确保 >= 4.5:1。",
    "严禁用粗黑夸张字重破坏标志性的轻盈 400 字重排版气质。",
    "严禁用通用文具卡通插画替代真实的原生多端应用截图。"
  ],
  scraped: bearNotesScrapedData
};
