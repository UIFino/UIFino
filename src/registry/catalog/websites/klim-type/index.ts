import type { CatalogBrandSpec } from "@/core/design-md";
import { klimTypeScrapedData } from "./scraped";

export const klimTypeSpec: CatalogBrandSpec = {
  id: "klim-type",
  slug: "klim.co.nz",
  siteUrl: "https://klim.co.nz",
  name: "Klim Type Foundry",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/klim-type/cover.webp",
  logoUrl: "/catalog/klim-type/logo.png",
  platformLabel: "Web · Independent Type Foundry & Specimen Archive",
  category: "Design",
  tags: ["design", "dark", "typography", "foundry", "brutalist", "zero-radius"],
  shortTagsZh: ["字体厂牌", "纯黑暗房", "零圆角格", "色带样张"],
  shortTagsEn: ["Type Foundry", "Pure Black", "Zero Radius", "Specimen Bands"],
  goodForZh: ["字体展示站", "设计机构网", "出版物索引", "作品集画廊"],
  goodForEn: ["Type Foundries", "Design Studios", "Editorial Indexes", "Art Archives"],
  notForZh: ["消费电商页", "圆润卡通站", "重型财务表"],
  notForEn: ["Consumer Retail", "Playful Apps", "ERP Consoles"],
  summaryZh:
    "零圆角纯黑暗房画布（#000000）将界面装饰降至绝对极简，以满幅朱红（#C53606）、铬黄（#FFCC01）、电光钴蓝（#0D15F2）样张色带与黑白实物画廊让字形本身成为唯一主角，树立殿堂级字体厂牌数字美学。",
  summaryEn:
    "Zero-radius pitch-black canvas (#000000) stripping UI chrome to near zero so full-bleed vermilion (#C53606), chrome-yellow (#FFCC01), and electric-blue (#0D15F2) specimen bands and monochrome editorial galleries let letterforms take center stage.",
  openFontAlt: "Newsreader + Inter + IBM Plex Mono",
  fonts: {
    display: "Tiempos Headline",
    body: "Söhne",
    mono: "Söhne Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "monolithic-type-foundry-gallery",
  ctaLabel: "See all fonts",
  light: {
    canvas: "#F5F5F0",
    surface: "#FFFFFF",
    elevated: "#E9E9E3",
    border: "#CFCFC7",
    ink: "#0A0A0A",
    muted: "#52524E",
    accent: "#B83206",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#141414",
    elevated: "#1F1F1F",
    border: "#303030",
    ink: "#FFFFFF",
    muted: "#9A9A9A",
    accent: "#FF5C28",
    accentFg: "#000000"
  },
  rules: [
    "Enforce strict 0px sharp geometry across every specimen band, photograph, input field, and button—never introduce rounded SaaS cards.",
    "Keep chrome weight whisper-quiet (52px black top bar, 12px–15px Söhne metadata) so full-bleed color specimen bands carry 100% of the visual drama.",
    "Desaturate supporting editorial photography (Fonts in Use and Blog covers) to crisp monochrome so color stays reserved for typeface identity bands.",
    "Stack retail catalog rows edge-to-edge in each family's own face and color, eliminating redundant marketing taglines."
  ],
  rulesZh: [
    "全站严格恪守 0px 锐利直角，所有色带、摄影图块、输入框与按钮绝不出现圆角卡片。",
    "导航与元信息压至极致克制（52px 纯黑顶栏、12px～15px Söhne 灰字），让满幅字体色带承载全部视觉张力。",
    "实战案例（Fonts in Use）与考据博客封面统一去色为高反差黑白摄影，确保色彩专属于字体身份色带。",
    "字库目录直接用各字体本身排印通栏色带，以纯粹字形之美替代冗长营销话术。"
  ],
  antiAiRulesEn: [
    "NEVER apply soft drop shadows, glassmorphism blur, or 16px rounded cards to a Klim-inspired foundry interface.",
    "NEVER overlay gradients or glowing halos onto the pitch-black #000000 background; keep every color band dead-flat solid ink.",
    "NEVER use generic marketing hero templates with feature checklists; let typography specimens and essays speak directly.",
    "NEVER mix full-color stock photos into the monochrome Fonts in Use or Blog grids."
  ],
  antiAiRulesZh: [
    "严禁添加柔和投影、毛玻璃模糊或 16px 圆角卡片破坏零圆角建筑排印秩序。",
    "严禁在纯黑底面叠加发光渐变光斑，每一道色带必须保持干脆纯粹的实色油墨质感。",
    "严禁套用三栏图标卖点营销首屏，必须由字体样张与深度考据长文直抒主体。",
    "严禁在黑白实战画廊与考据博客矩阵中混入高饱和彩色图库照片。"
  ],
  scraped: klimTypeScrapedData
};
