import type { CatalogBrandSpec } from "@/core/design-md";
import { midjourneyScrapedData } from "./scraped";

export const midjourneySpec: CatalogBrandSpec = {
  id: "midjourney",
  slug: "midjourney.com",
  siteUrl: "https://www.midjourney.com",
  name: "Midjourney",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/midjourney/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 17C7 17 11 16 14 14C16.5 12.2 18.5 8.5 19.5 4.5C15.5 6.5 12.2 9.5 9.8 13.2L4 17Z\" stroke=\"#EBF8FF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M9.5 13.5C10.5 10.5 11.2 7.5 11 4.5C8.5 7 6.5 10.5 6 14.5\" stroke=\"#63B3ED\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M3 19.5H21\" stroke=\"#63B3ED\" stroke-width=\"1.4\" stroke-linecap=\"round\"/></svg>",
  platformLabel: "Web · Independent AI Research Lab",
  category: "AI & LLM",
  tags: [
    "ai",
    "dark",
    "monospace",
    "ascii",
    "art-lab"
  ],
  shortTagsZh: [
    "桌面网站",
    "人工智能",
    "深靛终端",
    "艺术实验"
  ],
  shortTagsEn: [
    "Website",
    "AI & LLM",
    "Midnight Lab",
    "ASCII Mono"
  ],
  goodForZh: [
    "研究实验",
    "创意艺术",
    "视觉画廊",
    "极客主页"
  ],
  goodForEn: [
    "Research Labs",
    "Generative Art",
    "Visual Galleries",
    "Avant-Garde Sites"
  ],
  notForZh: [
    "传统企业",
    "电商导购",
    "表单后台"
  ],
  notForEn: [
    "Corporate B2B",
    "E-Commerce",
    "Admin Forms"
  ],
  summaryZh: "极具反商业气质的深午夜靛黑画布（#06051D 占比 98.5%），以首屏曲面 ASCII 提示词瀑布矩阵、全站纯等宽 JetBrains Mono 排版、冷星蓝点阵雕塑方格（#63B3ED / #314062）与极简悬浮胶囊入口展现独立研究实验室的诗意克制。",
  summaryEn: "Anti-corporate midnight indigo canvas (#06051D at 98.5%) pairing a curved ASCII prompt-matrix hero, pure JetBrains Mono typography, cyan-lit stippled sculpture tiles (#63B3ED / #314062), and a floating pill action dock.",
  openFontAlt: "JetBrains Mono + Space Mono",
  fonts: {
    display: "JetBrains Mono",
    body: "JetBrains Mono",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: [
    "8px",
    "12px",
    "9999px"
  ],
  defaultRadius: "9999px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    48,
    80
  ],
  archetype: "ascii-research-lab",
  ctaLabel: "Sign up",
  light: {
    canvas: "#F4F6FA",
    surface: "#FFFFFF",
    elevated: "#E8EDF5",
    border: "#CBD5E1",
    ink: "#06051D",
    muted: "#475569",
    accent: "#2563EB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#06051D",
    surface: "#0F1C36",
    elevated: "#1D2A4A",
    border: "#314062",
    ink: "#FFFFFF",
    muted: "#A3B8D8",
    accent: "#63B3ED",
    accentFg: "#06051D"
  },
  rules: [
    "Commit to a single unbroken #06051D deep midnight canvas across the entire narrative, letting luminous cyan/indigo stipple art emerge organically from darkness.",
    "Set every single heading, paragraph, and action label in JetBrains Mono (30px section headers, 16px wide-tracked prose) with zero sans-serif mixing.",
    "Cluster primary navigation into one floating frosted pill dock (Sign up / Log in / Explore) anchored beneath the ASCII prompt-stream hero.",
    "Present research themes in a disciplined 4x2 square monochrome-indigo gallery grid with crisp 1px #314062 framing."
  ],
  rulesZh: [
    "整站坚持连贯的 #06051D 深午夜靛黑底板，让青蓝点阵光晕雕塑插画从暗场中自然浮现。",
    "全站标题、正文与按钮统一使用 JetBrains Mono 等宽字体（章节标题 30px、正文 16px 舒展行距），杜绝混搭商业无衬线。",
    "核心操作收束为首屏 ASCII 提示词矩阵下方的单组悬浮半透明胶囊坞（Sign up / Log in / Explore）。",
    "研究项目以 4×2 规整正方形深靛点阵艺术卡阵列呈现，保留 1px #314062 微蓝描边。"
  ],
  antiAiRulesEn: [
    "NEVER replace the calm single-column JetBrains Mono manifesto with multi-column SaaS feature checklists or pricing tiers.",
    "NEVER turn the #06051D midnight backdrop into generic pure #000000 or bright rainbow neon.",
    "NEVER add heavy drop shadows around the 4x2 artwork tiles."
  ],
  antiAiRulesZh: [
    "严禁把简洁的等宽研究宣言改成多列 SaaS 功能勾选表或商业定价卡。",
    "严禁把 #06051D 深午夜靛黑底色换成无色相纯黑或廉价彩虹霓虹。",
    "严禁给 4×2 艺术方格叠加厚重外发光或冗余文字标签。"
  ],
  scraped: midjourneyScrapedData
};
