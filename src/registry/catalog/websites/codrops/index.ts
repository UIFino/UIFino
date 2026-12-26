import type { CatalogBrandSpec } from "@/core/design-md";
import { codropsScrapedData } from "./scraped";

export const codropsSpec: CatalogBrandSpec = {
  id: "codrops",
  slug: "tympanus.net/codrops",
  siteUrl: "https://tympanus.net/codrops/",
  name: "Codrops",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/codrops/cover.webp",
  logoUrl: "/catalog/codrops/logo.png",
  platformLabel: "Web · Creative Frontend Publication",
  category: "Media",
  tags: ["media", "frontend", "creative-coding", "editorial", "webgl", "neutral"],
  shortTagsZh: ["创意前端刊", "纸感浅灰底", "负字距黑标", "图卡瀑布流"],
  shortTagsEn: ["Frontend Mag", "Paper Neutral", "Tight Sans", "Visual Feed"],
  goodForZh: ["设计灵感刊", "创意技术站", "作品精选墙", "开源周刊页"],
  goodForEn: ["Design Zines", "Creative Tech", "Demo Indexes", "Dev News"],
  notForZh: ["银行核心网", "重表单后台", "低幼动画站"],
  notForEn: ["Core Banking", "Heavy Forms", "Kids Portals"],
  summaryZh:
    "自 2009 年起深耕创意前端与 WebGL 实验的标杆电子刊物：全站以 #F7F7F7 / #E8E8E8 克制中性纸灰打底，把彩色空间 100% 让渡给前沿网页作品截图，配搭负字距（-0.025em）Inter 标题与利落石墨黑（#1D1D1F）交互控件。",
  summaryEn:
    "Long-running creative frontend journal built on quiet #F7F7F7 / #E8E8E8 paper neutrals so vibrant WebGL demos take center stage, unified by tight -0.025em Inter typography and crisp #1D1D1F graphite accents.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "InterVariable",
    body: "InterVariable",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "neutral-paper-creative-frontend-zine",
  ctaLabel: "Explore Demos",
  light: {
    canvas: "#F7F7F7",
    surface: "#FFFFFF",
    elevated: "#E8E8E8",
    border: "#D4D4D4",
    ink: "#26272E",
    muted: "#595B63",
    accent: "#1D1D1F",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E121D",
    surface: "#161B29",
    elevated: "#1F2638",
    border: "#333D54",
    ink: "#FEFEFE",
    muted: "#A5AEBE",
    accent: "#6FA8FF",
    accentFg: "#0E121D"
  },
  rules: [
    "Keep chrome strictly neutral (#F7F7F7 canvas, #E8E8E8 tiles, #26272E ink) so colorful creative coding thumbnails never clash.",
    "Use tight negative tracking (-0.025em) on bold Inter mastheads and article titles for punchy editorial rhythm.",
    "Avoid heavy card borders or blurred shadows; rely on consistent grid gutters and crisp aspect ratios.",
    "Use quiet #1D1D1F monochrome controls in light mode and switch to high-contrast #6FA8FF with #0E121D ink in dark mode."
  ],
  rulesZh: [
    "UI 框架严格保持中性无彩（#F7F7F7 纸底 / #E8E8E8 灰垫 / #26272E 墨字），绝不与彩色作品图抢戏。",
    "刊头字标与文章标题统一采用 -0.025em 紧凑负字距，强化当代设计杂志的锋利节奏感。",
    "摈弃粗重边框与模糊投影，全靠整齐列距与严格图幅比例建立秩序。",
    "亮模式采用利落石墨黑（#1D1D1F）控件，暗模式切换至高亮蓝（#6FA8FF）配深海蓝黑文字。"
  ],
  antiAiRulesEn: [
    "NEVER inject loud neon gradients or decorative blobs into the neutral newsprint frame.",
    "NEVER wrap gallery screenshots in triple nested shadows or glowing frames.",
    "NEVER use airy loose tracking on short editorial card titles; keep headlines tight and grounded.",
    "NEVER place white ink over bright #6FA8FF dark-mode highlights; pair with #0E121D ink."
  ],
  antiAiRulesZh: [
    "严禁在中性纸感刊物框架中随意填充高饱和渐变背景或装饰气泡。",
    "严禁给作品封面图嵌套多层投影或发光霓虹框。",
    "严禁在短标题上使用过于松散的字距，务必保持紧凑干练的杂志气质。",
    "严禁在暗模式亮蓝 #6FA8FF 元素上放白字，必须使用 #0E121D 深底墨色。"
  ],
  scraped: codropsScrapedData
};
