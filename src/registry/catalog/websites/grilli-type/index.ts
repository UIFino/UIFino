import type { CatalogBrandSpec } from "@/core/design-md";
import { grilliTypeScrapedData } from "./scraped";

export const grilliTypeSpec: CatalogBrandSpec = {
  id: "grilli-type",
  slug: "grillitype.com",
  siteUrl: "https://www.grillitype.com",
  name: "Grilli Type",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/grilli-type/cover.webp",
  logoUrl: "/catalog/grilli-type/logo.png",
  platformLabel: "Web · Swiss Type Foundry",
  category: "Design",
  tags: ["design", "swiss-grid", "type-foundry", "pastel-cards", "monochrome"],
  shortTagsZh: ["桌面网站", "设计创意", "瑞士白底风", "柔彩字样墙"],
  shortTagsEn: ["Website", "Design", "Swiss Foundry", "Pastel Cards"],
  goodForZh: ["字体工作室", "品牌设计", "作品集展", "创意电商"],
  goodForEn: ["Type Foundries", "Brand Studios", "Portfolios", "Creative Shops"],
  notForZh: ["传统金融", "高密报表", "重度运维"],
  notForEn: ["Legacy Banking", "Dense Dashboards", "DevOps UIs"],
  summaryZh:
    "当代瑞士字体厂典范：超过 73% 的纯净画廊白（#FFFFFF）承载紧排巨型无衬线样张与商业定制案例，点缀薰衣草紫（#D0BEFF）、珊瑚橙（#FF8C5D）与银灰平涂三连卡，末段以纯黑目录稳健收束。",
  summaryEn:
    "Contemporary Swiss foundry gallery keeping 73%+ crisp #FFFFFF canvas so bold type specimens shine, punctuated by flat #D0BEFF lavender, #FF8C5D coral, and #C4C4C4 cards above a stark #000000 footer.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "sans",
    body: "sans",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "swiss-pastel-type-gallery",
  ctaLabel: "Try fonts",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#D0BEFF",
    border: "#A8A8A8",
    ink: "#000000",
    muted: "#525252",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D0D0D",
    surface: "#1A1A1A",
    elevated: "#262626",
    border: "#3F3F3F",
    ink: "#FFFFFF",
    muted: "#B5B5B5",
    accent: "#D0BEFF",
    accentFg: "#000000"
  },
  rules: [
    "Preserve 70%+ crisp #FFFFFF gallery whitespace so colorful specimen posters and custom wordmarks carry the visual energy.",
    "Use flat pastel accent cards (#D0BEFF lavender, #FF8C5D coral, #C4C4C4 silver) without drop shadows or glossy blurs.",
    "Set monumental tight-tracked grotesque display headings paired with disciplined neutral black-and-white navigation chrome.",
    "Include an oversized interactive type-tester prompt band above the clean pitch-black #000000 Swiss directory footer."
  ],
  rulesZh: [
    "保持超过 70% 的纯净 #FFFFFF 画廊留白，将视觉舞台彻底交给高张力字体样张与品牌案例。",
    "引导模块采用无投影、无毛玻璃的柔和纯平色块（#D0BEFF 薰衣草紫、#FF8C5D 珊瑚橙、#C4C4C4 银灰）。",
    "以紧排超大号几何无衬线标题搭配极致克制的黑白导航与箭头交互。",
    "纯黑 #000000 瑞士多栏页脚上方保留极具互动感的巨幅试字栏“Type...”。"
  ],
  antiAiRulesEn: [
    "NEVER crowd Grilli Type's serene white gallery with heavy blurred shadows or neon gradients.",
    "NEVER tint the navigation chrome with noisy multi-color buttons; keep chrome strictly monochrome black and white.",
    "NEVER use pale #D0BEFF or #FFD500 text directly against white backgrounds.",
    "NEVER substitute generic stock photos for authentic typographic specimens and in-use photography."
  ],
  antiAiRulesZh: [
    "严禁在瑞士纯白画廊中堆砌厚重模糊投影或花哨霓虹渐变。",
    "严禁把导航栏染成五颜六色，始终维持极简黑白秩序。",
    "严禁在白底上直接使用浅薰衣草（#D0BEFF）或明黄（#FFD500）正文文字。",
    "严禁用通用办公摄影图替代真实的字体样张与应用实拍。"
  ],
  scraped: grilliTypeScrapedData
};
