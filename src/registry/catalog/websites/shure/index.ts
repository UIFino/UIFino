import type { CatalogBrandSpec } from "@/core/design-md";
import { shureScrapedData } from "./scraped";

export const shureSpec: CatalogBrandSpec = {
  id: "shure",
  slug: "shure.com",
  siteUrl: "https://www.shure.com",
  name: "Shure",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/shure/cover.webp",
  logoUrl: "/catalog/shure/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["dark", "audio-hardware", "acid-lime", "industrial", "stage-gear", "high-contrast"],
  shortTagsZh: ["暗黑舞台", "荧光酸绿", "声学硬件", "工业硬朗"],
  shortTagsEn: ["Stage Dark", "Acid Lime", "Pro Audio", "Industrial"],
  goodForZh: ["演出硬件站", "耳机旗舰店", "声学工程页", "暗调电商站"],
  goodForEn: ["Live Audio Gear", "Headphone Flagships", "Acoustics Sites", "Dark Commerce"],
  notForZh: ["母婴温和站", "日系田园风", "复古书店页"],
  notForEn: ["Baby Care Sites", "Pastel Journals", "Vintage Bookshops"],
  summaryZh:
    "以纯粹的 #000000 舞台暗黑幕布与 #B2FF33 高饱和荧光酸绿构成极强品牌辨识度，搭配工业感紧凑大字与 3px 锋利直角按钮，塑造专业演艺声学旗舰气场。",
  summaryEn:
    "Pure #000000 stage obsidian electrified by signature #B2FF33 acid-lime accents, condensed industrial display type, and razor-sharp `3px` CTAs.",
  openFontAlt: "Archivo + Space Grotesk + JetBrains Mono",
  fonts: {
    display: "OstrichProperBold",
    body: "dinBold",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "3px", "4px", "8px"],
  defaultRadius: "3px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "obsidian-acid-lime-pro-audio-stage",
  ctaLabel: "Learn More",
  light: {
    canvas: "#F6F7F4",
    surface: "#FFFFFF",
    elevated: "#EBEDE8",
    border: "#D4D7CE",
    ink: "#0B0C0B",
    muted: "#50544E",
    accent: "#B2FF33",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#000000",
    surface: "#141416",
    elevated: "#1F1F23",
    border: "#333335",
    ink: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#B2FF33",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the entire experience on pure #000000 stage black and #141416 matte tiles, letting high-voltage #B2FF33 acid lime act as the unmistakable brand beacon.",
    "ALWAYS pair #B2FF33 lime buttons and badges with crisp #000000 ink (`>15:1` contrast) — never place white text over acid lime.",
    "Use punchy industrial headings (`Archivo` 700 / `Space Grotesk` 600) with crisp `1.0–1.2` line-height and sharp `3px`-radius buttons rather than soft pills.",
    "Frame hardware categories and case studies inside `1px solid #333335` dark hairline cards without ambient glow or frosted glass."
  ],
  rulesZh: [
    "全站以 #000000 纯黑舞台与 #141416 哑光炭灰卡片为基底，只用高饱和 #B2FF33 荧光酸绿作为唯一核心品牌灯塔。",
    "所有 #B2FF33 荧光酸绿按钮与标签必须搭配 #000000 纯黑文字（对比度超 15:1），严禁在酸绿底色上放白字。",
    "标题采用硬朗工业无衬线体（开源平替 Archivo / Space Grotesk），行高紧凑 1.0～1.2，按钮严守 3px 锋利微圆角。",
    "硬件品类与案例卡片统一采用 1px #333335 细描边，禁止滥用霓虹外发光与毛玻璃。"
  ],
  antiAiRulesEn: [
    "NEVER pair white foreground text with #B2FF33 lime surfaces; black ink is mandatory for legibility and Shure brand DNA.",
    "NEVER substitute the signature stark black stage with murky blue-slate SaaS dark gradients.",
    "NEVER scatter lime across full-bleed backgrounds or paragraph copy; reserve it for the logo, active borders, and primary triggers.",
    "NEVER round buttons into bubbly `999px` pills; sharp `3px` edges echo professional rack hardware."
  ],
  antiAiRulesZh: [
    "严禁在 #B2FF33 荧光酸绿底上排白色文字，必须用 #000000 纯黑字确保可读性与品牌气质。",
    "严禁把纯黑舞台替换为常见的廉价深蓝紫 SaaS 暗黑渐变。",
    "严禁大面积铺满酸绿色块或用于长段正文，仅限徽标、激活描边与主行动按钮。",
    "严禁把按钮改成圆滚滚的糖果胶囊，必须保持器械级 3px 硬朗切角。"
  ],
  scraped: shureScrapedData
};
