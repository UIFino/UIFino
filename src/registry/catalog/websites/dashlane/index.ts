import type { CatalogBrandSpec } from "@/core/design-md";
import { dashlaneScrapedData } from "./scraped";

export const dashlaneSpec: CatalogBrandSpec = {
  id: "dashlane",
  slug: "dashlane.com",
  siteUrl: "https://www.dashlane.com",
  name: "Dashlane",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/dashlane/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9597 22.4773C10.9597 22.2883 10.7667 22.0994 10.4958 22.0237L7.24875 20.8516C6.70442 20.6245 6.08887 20.8892 6.08887 21.2684V29.7723C6.08887 29.9619 6.28187 30.189 6.47488 30.2647L9.79987 31.4367C10.3028 31.6257 10.9597 31.361 10.9597 30.9443V22.4779V22.4773Z" fill="currentColor"/><path d="M17.0479 20.0935C17.0479 19.9046 16.8549 19.7156 16.5839 19.6399L13.3369 18.4679C12.7926 18.2407 12.177 18.5054 12.177 18.8846V27.3885C12.177 27.5781 12.37 27.8052 12.563 27.8809L15.888 29.0529C16.3909 29.2419 17.0479 28.9772 17.0479 28.5605V20.0941V20.0935Z" fill="currentColor"/><path d="M10.9597 2.20975C10.9597 2.02077 10.7667 1.83179 10.4958 1.75608L7.24875 0.584071C6.70442 0.356942 6.08887 0.621628 6.08887 1.00077V9.50471C6.08887 9.69428 6.28187 9.92141 6.47488 9.99712L9.79987 11.1691C10.3028 11.3581 10.9597 11.0934 10.9597 10.6767V2.20975Z" fill="currentColor"/><path d="M17.0479 5.78689C17.0479 5.59792 16.8549 5.40894 16.5839 5.33323L13.3369 4.16122C12.7926 3.93409 12.177 4.19878 12.177 4.57792V13.0819C12.177 13.2714 12.37 13.4986 12.563 13.5743L15.888 14.7463C16.3909 14.9353 17.0479 14.6706 17.0479 14.2539V5.78689Z" fill="currentColor"/><path d="M23.1368 10.5564C23.1368 10.3674 22.9437 10.1785 22.6728 10.1028L19.4258 8.93075C18.8814 8.70362 18.2659 8.96831 18.2659 9.34745V22.6205C18.2659 22.8101 18.4589 23.0372 18.6519 23.1129L21.9769 24.2849C22.4798 24.4739 23.1368 24.2092 23.1368 23.7925V10.5564Z" fill="currentColor"/><path d="M4.87088 2.21034C4.87088 2.02137 4.67787 1.83179 4.40693 1.75608L1.15988 0.584071C0.618601 0.356942 0 0.621628 0 1.00077V29.7741C0 29.963 0.193007 30.1902 0.386625 30.2659L3.711 31.4379C4.21392 31.6269 4.87088 31.3622 4.87088 30.9455V2.21034Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Credential Security",
  category: "Security",
  tags: ["security", "dark", "espresso", "periwinkle", "editorial-light"],
  shortTagsZh: ["安全合规", "暖黑暗调", "紫蓝青撞", "轻字排版"],
  shortTagsEn: ["Security", "Warm Dark", "Periwinkle", "Light Type"],
  goodForZh: ["凭证安全官网", "暗色企业定价", "风控监测台", "安全报告页"],
  goodForEn: ["Credential Security", "Dark Enterprise Pricing", "Risk Monitors", "Threat Reports"],
  notForZh: ["儿童启蒙站", "甜美快消品", "高饱和促销"],
  notForEn: ["Kids Learning Sites", "Pastel Consumer Goods", "Flash-Sale Banners"],
  summaryZh:
    "罕见的深棕黑（#200F0A）暖暗主画布搭配暗梅紫（#2B2538）模块卡、亮紫蓝（#858DF9）锐利 4px 方形主按钮与冰青色（#A2F6F5）1px 细线，全站采用 300 轻字重 Saans 舒展大字，塑造极具辨识度的现代企业安全美学。",
  summaryEn:
    "Distinctive warm espresso-obsidian (#200F0A) canvas paired with muted plum (#2B2538) panels, sharp 4px periwinkle (#858DF9) CTAs, #A2F6F5 ice-cyan hairlines, and airy 300-weight Saans display typography.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Saans",
    body: "Saans",
    mono: "JetBrains Mono",
    tracking: "0.01em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "espresso-periwinkle-security",
  ctaLabel: "Contact Sales",
  light: {
    canvas: "#FCFAF9",
    surface: "#F3EEEB",
    elevated: "#FFFFFF",
    border: "#DDD2CC",
    ink: "#200F0A",
    muted: "#5E504B",
    accent: "#5A62D6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#200F0A",
    surface: "#2B2538",
    elevated: "#34283A",
    border: "#4D3F3B",
    ink: "#FCFAF9",
    muted: "#A69F9D",
    accent: "#858DF9",
    accentFg: "#1D0E09"
  },
  rules: [
    "Anchor the dark experience on Dashlane's warm espresso-obsidian canvas (#200F0A) rather than cold pure black (#000000), elevating feature blocks in #2B2538 muted plum.",
    "Set H1 (72px), H2 (56px), and body copy (18px) in refined 300 light-weight geometric sans with slightly open positive tracking (+0.01em to +0.02em) for an editorial security tone.",
    "Pair sharp 4px-radius #858DF9 periwinkle buttons strictly with deep #1D0E09 espresso text (6:1 contrast), and use #A2F6F5 ice-cyan exclusively for 1px hairline rules and metric indicators.",
    "Organize dense enterprise pricing specifications into hairline-divided dark comparison tables rather than heavy boxed cards."
  ],
  rulesZh: [
    "暗色基底坚持采用温润的深棕黑（#200F0A）而非冰冷纯黑（#000000），业务卡片通过暗梅紫（#2B2538）与 1px 暖棕边（#4D3F3B）拉出克制层级。",
    "全站标题（72px / 56px）与正文（18px）统一使用 300 轻字重无衬线体并微放正字距（+0.01em～+0.02em），形成区别于粗黑安全站的舒展高级感。",
    "主行动按钮严守 4px 锐利小圆角，亮紫蓝背景（#858DF9）必须配深棕黑文字（#1D0E09）确保 6:1 以上对比度；冰青色（#A2F6F5）仅用于 1px 细线与指标点缀。",
    "高密度企业定价矩阵采用暗底细横线四列对账表呈现，避免厚重色块堆叠造成阅读压迫。"
  ],
  antiAiRulesEn: [
    "NEVER swap Dashlane's signature warm #200F0A espresso-dark background for generic cold #090D16 SaaS navy or pure #000000.",
    "NEVER set white text on bright #858DF9 periwinkle CTA buttons; keep #1D0E09 dark ink for crisp readability.",
    "NEVER override the refined 300-weight open-tracked typography with heavy 800-weight condensed shouting headlines.",
    "NEVER bloat Dashlane's sharp 4px button corners into oversized 9999px bubbly pills or neon glassmorphic blobs."
  ],
  antiAiRulesZh: [
    "严禁把极具辨识度的暖深棕黑（#200F0A）画布替换成千篇一律的冷藏青或纯黑模板底色。",
    "严禁在 #858DF9 浅紫蓝主按钮上放白色文字，必须配 #1D0E09 深棕黑字保持清晰可读。",
    "严禁把舒展的 300 轻字重正字距标题改成厚重 800 超粗压缩大字，破坏编辑级克制气质。",
    "严禁将锐利的 4px 按钮与 8px 卡片圆角随意改造成臃肿全胶囊或发光玻璃拟态泡泡。"
  ],
  scraped: dashlaneScrapedData
};
