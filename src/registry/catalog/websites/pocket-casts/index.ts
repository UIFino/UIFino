import type { CatalogBrandSpec } from "@/core/design-md";
import { pocketCastsScrapedData } from "./scraped";

export const pocketCastsSpec: CatalogBrandSpec = {
  id: "pocket-casts",
  slug: "pocketcasts.com",
  siteUrl: "https://pocketcasts.com",
  name: "Pocket Casts",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pocket-casts/cover.webp",
  logoUrl: "/catalog/pocket-casts/logo.png",
  platformLabel: "Web · Podcast Listening App",
  category: "Media",
  tags: ["media", "podcasts", "audio", "minimal", "obsidian", "red"],
  shortTagsZh: ["播客音频", "白黑对撞", "声波红标", "利落排版"],
  shortTagsEn: ["Podcast App", "Clean Contrast", "Red Emblem", "Audio UI"],
  goodForZh: ["播客客户端", "音频订阅站", "电台内容页", "创作者播客"],
  goodForEn: ["Podcast Players", "Audio Platforms", "Radio Hubs", "Creator Feeds"],
  notForZh: ["重度报表台", "纸质古籍刊", "炫彩潮牌网"],
  notForEn: ["Heavy BI Tools", "Print Journals", "Neon Fashion"],
  summaryZh:
    "老牌跨平台播客产品官网典范：克制的纯白（#FFFFFF）与冷雾灰（#F7F9FA）功能带承接强冲击 #121212 黑曜播放器首屏，鲜红声波圆标点亮品牌记忆，大字号紧凑 Retina 无衬线让音频内容与专辑封面自带焦点。",
  summaryEn:
    "Cross-platform podcast app benchmark pairing crisp #FFFFFF and #F7F9FA feature bands with a dramatic #121212 obsidian player hero, letting the iconic broadcast-red mark and colorful show art drive visual energy.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Retina",
    body: "SF Pro Text",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "crisp-white-obsidian-podcast-app",
  ctaLabel: "Listen on web",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F9FA",
    elevated: "#ECEFF2",
    border: "#D7DDE3",
    ink: "#1E1E1F",
    muted: "#5E6470",
    accent: "#C82822",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1C1D1F",
    elevated: "#26282B",
    border: "#393C40",
    ink: "#F5F7F9",
    muted: "#A3ACB8",
    accent: "#F43E37",
    accentFg: "#121212"
  },
  rules: [
    "Alternate stark #121212 obsidian showcase stages with airy #FFFFFF and #F7F9FA bands so dark player UI and colorful show artwork pop effortlessly.",
    "Reserve broadcast red (#C82822 light / #F43E37 dark) strictly for brand marks, active indicators, and high-priority listening cues.",
    "Use bold, tight (-0.02em) grotesque headings (Inter fallback for Retina) for punchy product statements paired with clean medium-weight UI controls.",
    "Keep controls grounded at 8px radius with flat crisp edges rather than bouncy gradient pills."
  ],
  rulesZh: [
    "用高对比度 #121212 黑曜播放器舞台与清爽 #FFFFFF / #F7F9FA 功能带交替节奏，让暗色播放器和彩色播客封面脱颖而出。",
    "声波红（浅色 #C82822 / 暗色 #F43E37）克制用于品牌徽标、激活态与关键收听引导，避免满屏铺红。",
    "主标语使用紧凑字距（-0.02em）粗体无衬线（Inter 平替 Retina），保证音频卖点一眼可读。",
    "交互按钮与输入控件坚持克制的 8px 硬朗圆角与扁平轮廓，避免浮夸渐变大胶囊。"
  ],
  antiAiRulesEn: [
    "NEVER drown clean white/obsidian layouts in glowing purple-pink audio-wave gradients.",
    "NEVER over-saturate whole sections in solid red; keep broadcast red strictly as a crisp brand accent.",
    "NEVER blur album artwork under muddy glass overlays; show square podcast covers cleanly.",
    "NEVER use loose editorial serifs for technical listening utility controls."
  ],
  antiAiRulesZh: [
    "严禁在纯净黑白音频布局中堆叠发光紫粉声波渐变。",
    "严禁把大面积背景刷成刺眼正红，必须将声波红控制在点睛徽标与小面积强调。",
    "严禁用浑浊毛玻璃遮盖播客专辑封面，应保留 1:1 清晰方图。",
    "严禁在功能按钮与播放控制区混用松散复古衬线。"
  ],
  scraped: pocketCastsScrapedData
};
