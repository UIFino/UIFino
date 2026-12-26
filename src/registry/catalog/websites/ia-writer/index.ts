import type { CatalogBrandSpec } from "@/core/design-md";
import { iaWriterScrapedData } from "./scraped";

export const iaWriterSpec: CatalogBrandSpec = {
  id: "ia-writer",
  slug: "ia.net/writer",
  siteUrl: "https://ia.net/writer",
  name: "iA Writer",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ia-writer/cover.webp",
  logoUrl: "/catalog/ia-writer/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "swiss", "markdown", "cyan", "typography"],
  shortTagsZh: ["桌面网站", "效率办公", "瑞士极简", "晴空青蓝"],
  shortTagsEn: ["Website", "Productivity", "Swiss Minimal", "Focus Cyan"],
  goodForZh: ["纯文本写作", "编辑部站", "独立软件", "设计作品"],
  goodForEn: ["Plain Text", "Editorial", "Indie Tool", "Design Hub"],
  notForZh: ["重度电商", "游戏门户", "数据大屏"],
  notForEn: ["Heavy Shop", "Game Portal", "Data Wall"],
  summaryZh:
    "传承瑞士国际主义信息设计精神，以 71% 微灰纸感底（#F9F9F9 / #F7F7F7）配合鲜明晴空青蓝（#00C3FF / #006FA3）光标色与纯黑板块，构筑极致克制专注的写作工具与设计矩阵。",
  summaryEn:
    "Swiss typographic discipline built on 71% paper-white canvas (#F9F9F9 / #F7F7F7), signature focus cyan (#00C3FF / #006FA3), and high-contrast monochrome editorial blocks.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "iASansDay",
    body: "iASansDay",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try iA Writer",
  light: {
    canvas: "#F9F9F9",
    surface: "#FFFFFF",
    elevated: "#F0F0F0",
    border: "#DCDCDC",
    ink: "#1A1A1A",
    muted: "#595959",
    accent: "#006FA3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D0D0D",
    surface: "#141414",
    elevated: "#1F1F1F",
    border: "#333333",
    ink: "#F9F9F9",
    muted: "#B3B3B3",
    accent: "#00C3FF",
    accentFg: "#0D0D0D"
  },
  rules: [
    "Anchor primary layout on subtle warm-white paper (#F9F9F9 / #F7F7F7) with crisp #1A1A1A ink.",
    "Use iconic focus cyan (#00C3FF graphic / #006FA3 AA-safe button fill) as the singular bright signal.",
    "Let stark black (#000000 / #141414) editorial blocks puncture the white rhythm with museum-like contrast.",
    "Pair disciplined sans-serif grids with calm JetBrains Mono accents echoing plain-text Markdown craft."
  ],
  rulesZh: [
    "主体画布保持微灰纸感纯白（#F9F9F9 / #F7F7F7），配深墨灰（#1A1A1A）确保纯净阅读。",
    "仅以标志性晴空青蓝（视觉 #00C3FF、浅底按钮加深至 #006FA3 达标 AA）作为单一聚焦信号。",
    "穿插纯黑（#000000 / #141414）展览级内容块，营造博物馆画册般对比节奏。",
    "严谨无衬线网格搭配克制 JetBrains Mono 等宽点缀，呼应纯文本写作基因。"
  ],
  antiAiRulesEn: [
    "NEVER add soft purple glow clouds or glassmorphic chrome onto iA's razor-sharp Swiss grid.",
    "NEVER put white text on raw #00C3FF cyan below AA contrast; darken button fills to #006FA3.",
    "NEVER decorate pages with generic stock illustrations; rely on bold typography and real UI.",
    "NEVER clutter the slim 46px header bar with promotional banners."
  ],
  antiAiRulesZh: [
    "严禁在瑞士极简网格上叠加紫光弥散晕染或浮夸毛玻璃特效。",
    "严禁在偏亮的 #00C3FF 蓝底上强写白字，浅色模式按钮须加深至 #006FA3。",
    "严禁堆砌泛化装饰插画，依靠严谨字体排版与真实界面说话。",
    "严禁在 46px 纤细导航栏上添加繁琐促销横条。"
  ],
  scraped: iaWriterScrapedData
};
