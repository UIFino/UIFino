import type { CatalogBrandSpec } from "@/core/design-md";
import { unitCoScrapedData } from "./scraped";

export const unitCoSpec: CatalogBrandSpec = {
  id: "unit-co",
  slug: "unit.co",
  siteUrl: "https://www.unit.co",
  name: "Unit",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/unit-co/cover.webp",
  logoSvg:
    '<svg width="64" height="35" viewBox="0 0 64 35" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.8214 28.8745H8.14446C6.14771 28.8745 5.40228 27.1045 5.40228 24.6646L5.39893 11.9383H0L0 24.6646C0 30.1328 3.80589 34.2544 8.85304 34.2544H18.2287V11.9383H12.8214V28.8745Z" fill="currentColor"/><path d="M27.5149 17.3181H32.1919C34.1886 17.3181 34.9341 19.0881 34.9341 21.528L34.9358 34.2544H40.3347V21.528C40.3347 16.0598 36.5288 11.9383 31.4816 11.9383H22.106V34.2544H27.5133V17.3181H27.5149Z" fill="currentColor"/><path d="M44.2178 34.2544H49.7105V10.1434L44.2178 12.42V34.2544Z" fill="currentColor"/><path d="M63.7121 29.663L63.6736 29.6646C63.2666 29.718 62.826 29.743 62.367 29.743C61.1693 29.743 60.3183 29.4146 59.8359 28.768C59.335 28.0947 59.0804 26.928 59.0804 25.2997V16.375H63.9986V11.7184H59.0804V6.04022L53.5894 8.31683V25.3414C53.5894 26.758 53.715 28.0363 53.9629 29.143C54.2142 30.2713 54.6564 31.2479 55.2762 32.0446C55.8994 32.8495 56.7537 33.4729 57.814 33.8945C58.8593 34.3112 60.1743 34.5212 61.7187 34.5212C62.4357 34.5212 63.1191 34.4762 63.7523 34.3895L64.0003 34.3545V29.663H63.7121Z" fill="currentColor"/><path d="M44.2178 0.521484V8.19296L49.7105 5.91635V0.521484H44.2178Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Embedded Banking",
  category: "Fintech",
  tags: ["fintech", "light", "iridescent", "mint", "embedded-banking", "minimal"],
  shortTagsZh: ["桌面网站", "金融支付", "虹彩极简", "嵌入银行"],
  shortTagsEn: ["Website", "Fintech", "Iridescent", "Banking API"],
  goodForZh: ["嵌入金融站", "银行组件页", "企业财资页", "基础设施站"],
  goodForEn: ["Embedded Finance", "Banking Platforms", "Treasury SaaS", "API Infrastructure"],
  notForZh: ["潮流电商", "游戏社区", "短视频应用"],
  notForEn: ["Streetwear Retail", "Gaming Hubs", "Short-Video Apps"],
  summaryZh:
    "以 78% 纯净白画布与冰雾青灰底板（#F9FBFB / #EFF6F6）营造克制的瑞士金融秩序，首屏融入轻柔虹彩光雾与 40px 纯黑胶囊按钮，中段辅以深黑控制台与 #5BFFBB 薄荷点缀。",
  summaryEn:
    "Balances 78% crisp #FFFFFF canvas and icy teal-tinted surfaces (#F9FBFB / #EFF6F6) with a subtle iridescent hero aura, 40px pure-black pill CTAs, a dark API console band, and #5BFFBB mint accents.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Suisse International",
    body: "Suisse International",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "12px", "40px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "swiss-iridescent-embedded-banking",
  ctaLabel: "Talk to our team",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F8F8",
    elevated: "#EFF6F6",
    border: "#DDE5E5",
    ink: "#0A0D0D",
    muted: "#4E5B5B",
    accent: "#0D6E52",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#070A0A",
    surface: "#111717",
    elevated: "#182121",
    border: "#202B2B",
    ink: "#F2F7F6",
    muted: "#95A5A4",
    accent: "#5BFFBB",
    accentFg: "#042217"
  },
  rules: [
    "Preserve >= 75% airy #FFFFFF and #EFF6F6 ice-tinted neutrals so the hero iridescent aura reads like frosted institutional glass.",
    "Use regular-weight 400 display typography (64px / 1.00 line-height) for Suisse-style calm authority instead of heavy bold marketing titles.",
    "Pair every #5BFFBB electric-mint accent in dark mode with deep #042217 ink; never use white text on mint.",
    "Ground all primary actions in sharp 40px-radius pure-black pills with cubic-bezier(0.625, 0.05, 0, 1) hover transitions."
  ],
  rulesZh: [
    "保持 75% 以上 #FFFFFF 与 #EFF6F6 冰雾中性留白，让首屏虹彩光晕呈现克制的机构级磨砂质感。",
    "主标题采用 400 常规字重与 1.0 紧凑行高（64px），以瑞士排版克制感替代浮夸粗黑标语。",
    "深色模式下亮薄荷 #5BFFBB 强调色必须配 #042217 深墨绿文字，严禁白字撞亮绿。",
    "主按钮统一采用 40px 胶囊纯黑形态，配平滑贝塞尔过渡（425ms）体现精密质感。"
  ],
  antiAiRulesEn: [
    "NEVER swamp light sections with heavy neon purple-blue gradients; keep color strictly confined to the soft hero mist and mint highlights.",
    "NEVER put white text over #5BFFBB electric mint badges or CTAs.",
    "NEVER replace clean embedded banking UI mockups with generic 3D glossy credit cards floating in space.",
    "NEVER bump display headline weights up to 800/900 bold; preserve the quiet 400-weight editorial poise."
  ],
  antiAiRulesZh: [
    "严禁在浅色区铺满浓重赛博紫蓝渐变，色彩仅限首屏淡雅光雾与局部薄荷点缀。",
    "严禁在 #5BFFBB 荧光薄荷高亮按钮或角标上使用纯白文字。",
    "严禁用浮夸 3D 发光悬浮银行卡替代真实的账户、交易与审批界面演示。",
    "严禁将大标题粗暴拉到 800/900 超粗字重，必须保持 400 字重的克制秩序。"
  ],
  scraped: unitCoScrapedData
};
