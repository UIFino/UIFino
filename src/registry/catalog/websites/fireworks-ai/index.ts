import type { CatalogBrandSpec } from "@/core/design-md";
import { fireworksAiScrapedData } from "./scraped";

export const fireworksAiSpec: CatalogBrandSpec = {
  id: "fireworks-ai",
  slug: "fireworks.ai",
  siteUrl: "https://fireworks.ai",
  name: "Fireworks AI",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/fireworks-ai/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 4V11M14 17V24M4 14H11M17 14H24M7 7L11.5 11.5M16.5 16.5L21 21M21 7L16.5 11.5M11.5 16.5L7 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Production AI Inference & Fine-Tuning Cloud",
  category: "AI & LLM",
  tags: ["ai", "light", "warm-ivory", "deep-plum", "editorial-serif"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "象牙深梅衬线"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Warm Ivory & Deep Plum"],
  goodForZh: ["高端杂志风 AI 推理云", "暖象牙与深梅红品牌", "人文衬线科研平台", "去冰冷感技术官网"],
  goodForEn: ["Editorial AI Inference Clouds", "Warm Ivory & Plum Brands", "Humanist Serif Tech Sites", "High-Craft AI Infrastructure"],
  notForZh: ["纯黑霓虹极客终端", "粗犷高饱和游戏站", "高密度监控大屏"],
  notForEn: ["Pure Black Neon Terminals", "Loud Gaming Portals", "Dense Ops Dashboards"],
  summaryZh:
    "在一众冰冷暗黑 AI 基础设施中独树一帜的高级暖调编辑风：温润 #F9F7F5 象牙纸白底配 56px SharpSerifText 精致衬线大标题、极具气场的 #280016 深梅紫红胶囊主按钮与一抹柔和暖杏桃霞光客户带，将极速模型推理云演绎出顶级独立出版物般的优雅质感。",
  summaryEn:
    "A standout warm-editorial voice among AI clouds: #F9F7F5 ivory paper paired with 56px SharpSerifText headlines, poised #280016 deep plum pill CTAs, and a soft peach-rose luminous logo band.",
  openFontAlt: "Newsreader + DM Sans + IBM Plex Mono",
  fonts: {
    display: "sharpSerifText",
    body: "monumentGrotesk",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "6px", "12px", "16px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "ivory-plum-editorial-inference-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#F9F7F5",
    surface: "#F4F0EC",
    elevated: "#FFFFFF",
    border: "#E2DDD8",
    ink: "#280016",
    muted: "#6E5D66",
    accent: "#A71E7E",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#280016",
    surface: "#360722",
    elevated: "#4D0F31",
    border: "#681F47",
    ink: "#F9F7F5",
    muted: "#C9B3BF",
    accent: "#F484B8",
    accentFg: "#280016"
  },
  rules: [
    "Replace sterile #FFFFFF / #000000 defaults with warm ivory #F9F7F5 paper canvases and rich #280016 deep plum ink.",
    "Pair 56px regular-weight editorial serifs (SharpSerifText / Newsreader) with crisp uppercase monospace eyebrows and Monument Grotesk / DM Sans body copy.",
    "Use subtle atmospheric peach-rose horizontal washes to elevate monochrome customer proof strips without clutter.",
    "Anchor primary CTAs and footers in solid #280016 deep plum, shifting into #A71E7E berry magenta strictly on hover or emphasis."
  ],
  rulesZh: [
    "以温润 #F9F7F5 象牙纸白替代冰冷纯白，以极具深度的 #280016 深梅紫红替代生硬纯黑作为全站主墨与页脚底色。",
    "采用 56px 常规体精致衬线主标（SharpSerifText / Newsreader），搭配全大写等宽小眉标与现代无衬线正文形成出版级对比。",
    "用轻盈渐染的暖杏桃与淡玫红横向光带承托客户徽标墙，增添温度而不显花哨。",
    "主按钮坚持实心 #280016 深梅全圆角胶囊，仅在悬停与关键数据点亮 #A71E7E 洋玫红。"
  ],
  antiAiRulesEn: [
    "NEVER invert Fireworks AI's refined #F9F7F5 warm ivory and #280016 deep plum palette into a cold black-cyan AI template.",
    "NEVER replace the literary 56px serif headline with chunky all-caps neon sans-serif.",
    "NEVER turn the delicate peach-rose wash into harsh saturated rainbow gradients.",
    "NEVER cover the serene warm paper whitespace with heavy gray borders or drop-shadow cards."
  ],
  antiAiRulesZh: [
    "严禁把温润高级的 #F9F7F5 象牙白与深梅紫红配色改造成冰冷暗黑霓虹青模板。",
    "严禁把富有人文书卷气的 56px 衬线主标替换成粗重发光的无衬线大字。",
    "严禁把克制柔和的暖杏桃浅霞光带改成刺眼的高饱和彩虹渐变。",
    "严禁在雅致纸白大留白上堆叠厚重阴影与生硬深灰卡片框。"
  ],
  scraped: fireworksAiScrapedData
};
