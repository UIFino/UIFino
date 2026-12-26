import type { CatalogBrandSpec } from "@/core/design-md";
import { protonScrapedData } from "./scraped";

export const protonSpec: CatalogBrandSpec = {
  id: "proton",
  slug: "proton.me",
  siteUrl: "https://proton.me",
  name: "Proton",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/proton/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.474 17.75V24h4.401v-5.979c0-.582.232-1.14.645-1.551a2.204 2.204 0 0 1 1.556-.643h4.513a7.955 7.955 0 0 0 5.612-2.318 7.907 7.907 0 0 0 2.325-5.595 7.91 7.91 0 0 0-2.325-5.596A7.958 7.958 0 0 0 13.587 0H2.474v7.812h4.401V4.129h6.416c.995 0 1.951.394 2.656 1.097.704.7 1.1 1.653 1.101 2.646a3.742 3.742 0 0 1-1.101 2.648 3.766 3.766 0 0 1-2.656 1.097H8.627a6.158 6.158 0 0 0-4.352 1.795 6.133 6.133 0 0 0-1.801 4.338Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Encrypted Privacy Suite",
  category: "Security",
  tags: ["security", "privacy", "light", "violet", "serif", "swiss", "pills"],
  shortTagsZh: ["隐私安全", "瑞士加密", "衬线标语", "深紫亮白"],
  shortTagsEn: ["Privacy Suite", "Swiss E2EE", "Serif Titles", "Violet Light"],
  goodForZh: ["安全套件站", "隐私产品页", "加密通信页", "企业信任页"],
  goodForEn: ["Privacy Suites", "Encrypted Mail", "Security SaaS", "Trust Portals"],
  notForZh: ["暗黑极客风", "潮流电商页", "游戏娱乐站"],
  notForEn: ["Dark Dev CLIs", "Streetwear Shops", "Gaming Hubs"],
  summaryZh:
    "以纯净白画布（#FFFFFF 占 71.1%）承托深靛紫（#372580）人文衬线大标题与电光紫（#6D4AFF）全圆胶囊按钮，用克制透明的 48px 顶栏、柔和淡紫光晕与清晰留白诠释瑞士级隐私信任感。",
  summaryEn:
    "A crisp white canvas (#FFFFFF at 71.1%) pairing deep-indigo (#372580) editorial serif headlines with electric-violet (#6D4AFF) pill CTAs, an airy 48px transparent header, and calm lavender glows for Swiss-grade privacy trust.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "ProtonSerif",
    body: "ProtonSans",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: true
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 80],
  archetype: "swiss-violet-serif-privacy-suite",
  ctaLabel: "Create a free account",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F2EEFF",
    border: "#E5E7EB",
    ink: "#372580",
    muted: "#4A5565",
    accent: "#6D4AFF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1B1340",
    surface: "#261C54",
    elevated: "#372580",
    border: "#4D3CA0",
    ink: "#FFFFFF",
    muted: "#C4BEE0",
    accent: "#947BFF",
    accentFg: "#1B1340"
  },
  rules: [
    "Keep the dominant white canvas (#FFFFFF at ~71%) bright and airy, reserving deep indigo (#372580) and midnight violet (#1B1340) for display ink, business banners, and closing CTAs.",
    "Pair tight-tracked (-0.04em) 400-weight editorial serif titles (Newsreader / ProtonSerif) with crisp 14px–16px humanist sans copy to balance authority with warmth.",
    "Use electric violet (#6D4AFF) exclusively for high-priority pill CTAs, active tier outlines, and check indicators — never flood body cards with saturated purple.",
    "Frame product UI mockups inside clean hairline (#E5E7EB) or soft lavender containers with generous vertical whitespace between ecosystem chapters."
  ],
  rulesZh: [
    "维持约 71% 的纯净白主画布（#FFFFFF），仅将深靛紫（#372580）与午夜紫（#1B1340）用于主标文字、企业横幅与底部收口带。",
    "采用 -0.04em 紧凑字距的 400 字重人文衬线大标题（ProtonSerif / Newsreader）搭配 14px～16px 清爽无衬线正文，兼顾权威感与亲和力。",
    "电光紫（#6D4AFF）严格限定于全圆胶囊主钮、推荐套餐描边与对比勾选点，避免大面积高饱和紫底轰炸。",
    "产品界面演示卡置于 #E5E7EB 极细灰框或柔和淡紫留白容器内，用宽松段间距建立清晰的多产品阅读秩序。"
  ],
  antiAiRulesEn: [
    "NEVER replace the calm editorial serif headline voice with bold geometric all-caps hype slogans.",
    "NEVER turn Proton's trust-focused white layout into a dark cyberpunk shield-and-matrix template.",
    "NEVER abuse multi-color neon gradients across cards; stick strictly to the white / #372580 / #6D4AFF triad.",
    "NEVER squeeze pricing comparison columns without breathing room; preserve generous row padding and hairline borders."
  ],
  antiAiRulesZh: [
    "严禁把沉稳的人文衬线主标替换成粗重全大写营销口号。",
    "严禁把面向大众的纯净白隐私套件改造成赛博暗黑盾牌代码风模板。",
    "严禁在卡片上叠加多彩霓虹渐变，严守纯白 / 深靛紫（#372580） / 电光紫（#6D4AFF）三元色阶。",
    "严禁把定价对比表压得密不透风，必须保留充足行高与 #E5E7EB 细分割线呼吸感。"
  ],
  scraped: protonScrapedData
};
