import type { CatalogBrandSpec } from "@/core/design-md";
import { mistralScrapedData } from "./scraped";

export const mistralSpec: CatalogBrandSpec = {
  id: "mistral",
  slug: "mistral.ai",
  siteUrl: "https://mistral.ai",
  name: "Mistral AI",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/mistral/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 28 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"0\" y=\"0\" width=\"4\" height=\"4\" fill=\"#FFD800\"/><rect x=\"24\" y=\"0\" width=\"4\" height=\"4\" fill=\"#FFD800\"/><rect x=\"0\" y=\"4\" width=\"8\" height=\"4\" fill=\"#FFAF00\"/><rect x=\"20\" y=\"4\" width=\"8\" height=\"4\" fill=\"#FFAF00\"/><rect x=\"0\" y=\"8\" width=\"12\" height=\"4\" fill=\"#FF8204\"/><rect x=\"16\" y=\"8\" width=\"12\" height=\"4\" fill=\"#FF8204\"/><rect x=\"0\" y=\"12\" width=\"4\" height=\"4\" fill=\"#FF5229\"/><rect x=\"12\" y=\"12\" width=\"4\" height=\"4\" fill=\"#FF5229\"/><rect x=\"24\" y=\"12\" width=\"4\" height=\"4\" fill=\"#FF5229\"/><rect x=\"0\" y=\"16\" width=\"8\" height=\"4\" fill=\"#E51300\"/><rect x=\"20\" y=\"16\" width=\"8\" height=\"4\" fill=\"#E51300\"/></svg>",
  platformLabel: "Web · Frontier Open AI Models",
  category: "AI & LLM",
  tags: [
    "ai",
    "light",
    "pixel",
    "warm-cream",
    "orange"
  ],
  shortTagsZh: [
    "暖米网格",
    "像素火焰",
    "直角构图",
    "开源模型"
  ],
  shortTagsEn: [
    "Warm Ivory Grid",
    "Pixel Flame",
    "Sharp Rects",
    "Open Models"
  ],
  goodForZh: [
    "模型官网",
    "开源平台",
    "创意科技",
    "欧陆简约"
  ],
  goodForEn: [
    "AI Model Labs",
    "Open-Source Hubs",
    "Creative Tech",
    "European Minimal"
  ],
  notForZh: [
    "柔和粉彩",
    "重暗黑风",
    "传统金融"
  ],
  notForEn: [
    "Pastel Lifestyle",
    "Heavy Dark UI",
    "Legacy Banking"
  ],
  summaryZh: "暖米白建筑画布（#FBFBF8 / #F5F4EF）配 1px #E4E3DE 极细方格网，用像素火焰阶梯色带（#FF8204 / #FF5229 / #E51300 / #C4001D）、复古像素小猫与旗帜彩蛋及 56px ALTMistral 几何大标题打造极具辨识度的法式开源 AI 视觉。",
  summaryEn: "Warm cream architectural grid (#FBFBF8 / #F5F4EF) with 1px #E4E3DE hairlines, stepped pixel flame-orange blocks (#FF8204 / #FF5229 / #E51300), playful pixel sprites, and crisp 56px ALTMistral headlines.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "ALTMistral",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px",
    "6px",
    "10px"
  ],
  defaultRadius: "0px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    49,
    80
  ],
  archetype: "pixel-swiss-grid",
  ctaLabel: "Start building",
  light: {
    canvas: "#FBFBF8",
    surface: "#F5F4EF",
    elevated: "#FFFFFF",
    border: "#E4E3DE",
    ink: "#151524",
    muted: "#585866",
    accent: "#FF5229",
    accentFg: "#151524"
  },
  dark: {
    canvas: "#151524",
    surface: "#1E1E30",
    elevated: "#28283E",
    border: "#31313A",
    ink: "#FBFBF8",
    muted: "#A6A6B8",
    accent: "#FF8204",
    accentFg: "#151524"
  },
  rules: [
    "Build layouts on a warm cream #FBFBF8 canvas divided by crisp 1px #E4E3DE hairline cells and zero-radius architectural blocks.",
    "Use Mistral's signature stepped sunset-pixel spectrum (#FF8204 amber -> #FF5229 vermilion -> #E51300 red) as geometric edge accents and pixel sprites—never blurry gradients.",
    "Keep the 60px top bar flush and razor-sharp with a solid #07070B rectangular Start building button on the far right edge.",
    "Place enterprise customer logos inside equal-width 1px bordered grid cells directly under the hero headline."
  ],
  rulesZh: [
    "以 #FBFBF8 暖米白画布搭配 1px #E4E3DE 瑞士网格细线，坚持直角几何分区与零模糊渐变原则。",
    "将标志性火焰像素阶梯色（#FF8204 → #FF5229 → #E51300）用于像素徽标、边缘积木块与微精灵点缀，绝不做成模糊光晕。",
    "60px 紧凑顶栏右侧以纯黑直角 Start building 按钮无缝贴合网线，强化欧洲工业平面设计感。",
    "客户徽标墙采用等宽 1px 网格方格排布，紧贴首屏像素阶梯色带之下形成干净的水平视觉分割。"
  ],
  antiAiRulesEn: [
    "NEVER soften Mistral's stepped pixel orange blocks into blurry CSS radial glows.",
    "NEVER round off the architectural grid cells into bubbly 24px cards.",
    "NEVER swap the warm #FBFBF8 ivory canvas for cold #FFFFFF or dark purple AI clichés.",
    "NEVER drop the crisp 1px #E4E3DE editorial hairlines that separate model benchmarks and news rows."
  ],
  antiAiRulesZh: [
    "严禁把 Mistral 的阶梯像素橙红积木模糊化为渐变光斑。",
    "严禁把瑞士方格网改成大圆角气泡卡片。",
    "严禁将 #FBFBF8 暖米白底板替换成冷纯白或暗紫科技模板。",
    "严禁去掉贯穿首页与列表的 1px #E4E3DE 瑞士网格细线，否则会丧失工程刊物骨相。"
  ],
  scraped: mistralScrapedData
};
