import type { CatalogBrandSpec } from "@/core/design-md";
import { pineconeScrapedData } from "./scraped";

export const pineconeSpec: CatalogBrandSpec = {
  id: "pinecone",
  slug: "pinecone.io",
  siteUrl: "https://www.pinecone.io",
  name: "Pinecone",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pinecone/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 4L18 9H10L14 4ZM8 11L12 16H4L8 11ZM20 11L24 16H16L20 11ZM14 15L18.5 21H9.5L14 15Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Managed AI Vector Knowledge Platform",
  category: "Infra",
  tags: ["infra", "light", "cobalt", "sharp", "dot-matrix"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "宝蓝直角"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Electric Cobalt & Grid"],
  goodForZh: ["向量检索官网", "瑞士工程风格站", "AI 知识库门户", "精密企业云主页"],
  goodForEn: ["Vector Search Portals", "Swiss Engineering Sites", "AI Knowledge Clouds", "Precision Enterprise Sites"],
  notForZh: ["暖复古插画博客", "高圆角卡通社区", "暗黑炫光游戏页"],
  notForEn: ["Warm Retro Blogs", "Bubbly Consumer Apps", "Dark Neon Gaming"],
  summaryZh:
    "贯彻瑞士国际主义精密制图美学的 #FBFBFC 浅白网格官网：以极致纯正的 #002BFF 电光宝蓝主色贯穿 0px 绝对直角顶栏按钮、微十字角标行动键与旋转点阵箭头矢量雕塑，搭配 44px GT Planar 700 克制字阶与微点格企业背书条，冷静理性又极富张力。",
  summaryEn:
    "Swiss-precision #FBFBFC drafting-grid site driven by pure #002BFF electric cobalt across flush 0px navbar cells, crosshair-cornered CTAs, and a rotating dot-matrix arrow spiral with crisp 44px GT Planar typography.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "gtPlanar",
    body: "gtPlanar",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 74],
  archetype: "swiss-cobalt-vector-light",
  ctaLabel: "Start building",
  light: {
    canvas: "#FBFBFC",
    surface: "#FFFFFF",
    elevated: "#F8FAFC",
    border: "#E7E5E4",
    ink: "#1C1917",
    muted: "#4B5563",
    accent: "#002BFF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0D12",
    surface: "#14161F",
    elevated: "#1C1F2B",
    border: "#2A2E3F",
    ink: "#FBFBFC",
    muted: "#9CA3AF",
    accent: "#3B66FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Maintain razor-sharp 0px geometry across every button, role switcher, navbar cell, and card, accented with subtle L-shaped registration crosshairs around hero CTAs.",
    "Use pure International Klein / electric cobalt (#002BFF) as the single chromatic voice against #FBFBFC paper and #1C1917 charcoal ink.",
    "Replace generic 3D blobs with structured dot-matrix vector graphics and micro-grid backgrounds that express mathematical embedding spaces.",
    "Keep hero headlines crisp and medium-scaled (44px) paired with uppercase tracked #002BFF monospace kickers for disciplined Swiss proportion."
  ],
  rulesZh: [
    "全站所有按钮、角色切换器、顶栏工具格与卡片严格保持 0px 绝对直角，并在首屏主次按钮四角饰以精密微十字定位标。",
    "仅以纯正电光宝蓝 #002BFF 作为唯一高饱和色，与 #FBFBFC 工程白底和 #1C1917 深炭墨形成极高辨识度的瑞士双色秩序。",
    "用点阵矢量箭头雕塑与微点格底纹表达高维向量空间，彻底摒弃俗套 3D 发光球。",
    "首屏标题克制控制在 44px 紧致比例，配大写宽字距 #002BFF 等宽眉标呈现精准建筑感。"
  ],
  antiAiRulesEn: [
    "NEVER round Pinecone's 0px sharp Swiss rectangles into 12px–9999px bubbly SaaS buttons.",
    "NEVER muddy #002BFF electric cobalt into pastel sky blue or purple gradients.",
    "NEVER blow up the disciplined 44px hero typography into bloated 84px marketing banners.",
    "NEVER remove the 1px #E7E5E4 flush grid dividers in the 74px top utility bar."
  ],
  antiAiRulesZh: [
    "严禁将 Pinecone 的 0px 绝对直角瑞士方框按钮改成大圆角胶囊。",
    "严禁把高纯度 #002BFF 电光宝蓝稀释成粉嫩天蓝或紫蓝渐变。",
    "严禁把克制精准的 44px 首屏标题膨胀成 84px 浮夸大字报。",
    "严禁去掉 74px 顶栏按钮之间的 1px #E7E5E4 无缝拼接竖线。"
  ],
  scraped: pineconeScrapedData
};
