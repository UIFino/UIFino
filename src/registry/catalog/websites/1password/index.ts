import type { CatalogBrandSpec } from "@/core/design-md";
import { onePasswordScrapedData } from "./scraped";

export const onePasswordSpec: CatalogBrandSpec = {
  id: "1password",
  slug: "1password.com",
  siteUrl: "https://1password.com",
  name: "1Password",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/1password/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M32 16c0-8.836-7.164-16-16-16S0 7.164 0 16c0 8.837 7.164 16 16 16s16-7.163 16-16ZM13.063 6.989c-.101.199-.101.459-.101.98v4.107c0 .13 0 .195.017.256a.464.464 0 0 0 .07.148c.036.05.087.092.188.174l1.079.876c.121.099.182.148.204.208.02.052.02.11 0 .162-.022.059-.083.108-.204.207l-1.08.877c-.1.082-.15.123-.187.173a.463.463 0 0 0-.07.149c-.017.06-.017.125-.017.255v8.47c0 .521 0 .782.101.98a.93.93 0 0 0 .407.407c.198.101.459.101.98.101h3.1c.521 0 .781 0 .98-.101a.93.93 0 0 0 .407-.407c.101-.198.101-.459.101-.98v-4.107c0-.13 0-.195-.016-.255a.465.465 0 0 0-.071-.149 1.019 1.019 0 0 0-.188-.174l-1.079-.876c-.121-.099-.182-.148-.204-.208a.232.232 0 0 1 0-.161c.022-.06.083-.11.204-.208l1.08-.877c.1-.081.15-.122.187-.173a.466.466 0 0 0 .07-.149c.017-.06.017-.125.017-.255V7.97c0-.521 0-.781-.101-.98a.93.93 0 0 0-.407-.407c-.199-.101-.459-.101-.98-.101h-3.1c-.521 0-.781 0-.98.101a.93.93 0 0 0-.407.407Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Unified Identity & Credential Security",
  category: "Security",
  tags: ["security", "dark", "royal-blue", "enterprise", "passkeys", "pills"],
  shortTagsZh: ["身份安全", "深炭蓝光", "纤细无衬", "全圆胶囊"],
  shortTagsEn: ["Identity Vault", "Charcoal Blue", "Light Display", "Pill CTAs"],
  goodForZh: ["安全管理台", "企业信任页", "加密架构页", "身份认证站"],
  goodForEn: ["Security SaaS", "Trust Portals", "Auth Platforms", "Enterprise IAM"],
  notForZh: ["波普潮玩站", "温暖纸媒风", "低龄教育页"],
  notForEn: ["Pop Toy Stores", "Editorial Zines", "Kids Learning"],
  summaryZh:
    "深炭黑主画布（#1D1D21 占 64%+）点缀香槟金顶带（#CBB88E）与皇家蓝（#145FE4）底光，用 300 纤细字重 64px 标题、全圆胶囊按钮与高反差纯白控制台卡片构建冷静权威的现代企业安全美学。",
  summaryEn:
    "Deep charcoal canvas (#1D1D21 at 64%+) accented by a champagne-gold top banner (#CBB88E) and luminous #145FE4 royal-blue stage lighting, pairing 300-weight 64px titles and pill buttons with crisp white product UI frames.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "agileSans",
    body: "agileSans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["12px", "20px", "24px", "9999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 84],
  archetype: "charcoal-royal-security-vault",
  ctaLabel: "Get started free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F7FA",
    elevated: "#EBF3FD",
    border: "#D6DEEA",
    ink: "#14161A",
    muted: "#505663",
    accent: "#145FE4",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1D1D21",
    surface: "#25262C",
    elevated: "#2E3038",
    border: "#3D404B",
    ink: "#FFFFFF",
    muted: "#A8AAB4",
    accent: "#4C8DFF",
    accentFg: "#0B1220"
  },
  rules: [
    "Anchor the dark charcoal canvas (#1D1D21) with deliberate royal-blue (#145FE4) illumination strictly beneath the hero console and Gartner leadership banner.",
    "Use 300-weight display typography at 52px–64px to convey calm architectural authority instead of heavy bold marketing slogans.",
    "Contrast dark editorial chapters against crisp #FFFFFF rounded-20px UI cards so real security dashboards stay effortlessly readable.",
    "Maintain full-pill (9999px) primary and secondary action buttons consistently across dark, royal-blue, and light white sections."
  ],
  rulesZh: [
    "深炭黑主画布（#1D1D21）上的皇家蓝（#145FE4）发光区域严控在首屏控制台背光与权威报告通栏，杜绝满屏滥用渐变。",
    "大标题坚持 300 纤细字重（52px～64px），以建筑级冷静克制替代粗重叫卖式字形。",
    "在暗黑叙事章中嵌入 20px 圆角的纯净白微缩 UI 卡片，确保真实安全控制台与权限图表一目了然。",
    "全站跨深炭、皇家蓝与纯白章节统一使用全圆胶囊（9999px）主次行动按钮保持手势识别一致。"
  ],
  antiAiRulesEn: [
    "NEVER swap the disciplined royal-blue #145FE4 glow for cyberpunk neon purple-pink gradients.",
    "NEVER render heavy 800-weight uppercase headlines; 1Password's calm voice relies on refined 300-weight sentence case.",
    "NEVER bury product screenshots in murky low-contrast dark-on-dark overlays; elevate white UI frames crisply against #1D1D21.",
    "NEVER clutter the pricing page with flashing discount ribbons; keep the light-blue-trimmed 4-column enterprise cards calm."
  ],
  antiAiRulesZh: [
    "严禁把克制的皇家蓝（#145FE4）背光替换成赛博紫粉霓虹渐变。",
    "严禁堆砌 800 超粗全大写标题，必须保留 300 纤细字重的沉稳安全语调。",
    "严禁把后台控制台界面压暗成低对比暗灰图，必须用纯白圆角卡在深炭底上形成清晰焦距。",
    "严禁在企业定价页塞满闪烁红标折扣条，保持浅冰蓝描边四列套餐卡的冷静秩序。"
  ],
  scraped: onePasswordScrapedData
};
