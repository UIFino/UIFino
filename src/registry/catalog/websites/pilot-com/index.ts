import type { CatalogBrandSpec } from "@/core/design-md";
import { pilotComScrapedData } from "./scraped";

export const pilotComSpec: CatalogBrandSpec = {
  id: "pilot-com",
  slug: "pilot.com",
  siteUrl: "https://pilot.com",
  name: "Pilot",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pilot-com/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 65 35" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M20.8789 0.338501H25.2389V4.6989H20.8789V0.338501Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M23.0946 0.338501C21.8796 0.338501 20.8789 1.3392 20.8789 2.5187C20.8789 3.7337 21.8796 4.6989 23.0946 4.6989C24.3096 4.6989 25.2389 3.7337 25.2389 2.5187C25.2389 1.3392 24.3096 0.338501 23.0946 0.338501Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M28.1873 27.3569H31.2606V0.552917H28.1873V27.3569ZM43.1102 9.13032C37.7138 9.13032 33.7464 13.276 33.7464 18.4226C33.7464 23.5687 37.7138 27.7146 43.1102 27.7146C48.471 27.7146 52.4377 23.5687 52.4377 18.4226C52.4377 13.276 48.471 9.13032 43.1102 9.13032ZM43.1102 24.8552C39.3933 24.8552 36.8915 21.9962 36.8915 18.4226C36.8915 14.8486 39.3933 11.9893 43.1102 11.9893C46.827 11.9893 49.293 14.8486 49.293 18.4226C49.293 21.9962 46.827 24.8552 43.1102 24.8552ZM64.8236 12.311V9.48772H59.6774V4.77752L56.6038 6.32292V9.48762H52.8155V12.3111H56.6038V22.0678C56.6038 25.7847 58.9624 27.536 62.0716 27.536C63.1796 27.536 64.0731 27.3569 64.8236 27.1067V24.355C64.2518 24.5693 63.394 24.7125 62.6434 24.7125C60.7134 24.7125 59.6774 23.962 59.6774 21.6748V12.311H64.8236ZM9.3452 9.06772C6.9324 9.06772 4.7336 9.98242 3.0754 11.4835V9.47292H0V34.8263H3.0753V25.3423C4.7335 26.8435 6.9323 27.7579 9.3451 27.7579C14.5065 27.7579 18.6901 23.5742 18.6901 18.4128C18.6901 13.2518 14.5066 9.06772 9.3452 9.06772ZM9.3451 24.6826C5.8825 24.6826 3.0753 21.8754 3.0753 18.4128C3.0753 14.9502 5.8825 12.143 9.3451 12.143C12.8077 12.143 15.6149 14.9502 15.6149 18.4128C15.6149 21.8754 12.8077 24.6826 9.3451 24.6826Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.34488 15.9677C8.02488 15.9677 6.95508 17.0375 6.95508 18.3575C6.95508 19.6771 8.02488 20.7472 9.34488 20.7472C10.6649 20.7472 11.7346 19.6771 11.7346 18.3575C11.7346 17.0375 10.6649 15.9677 9.34488 15.9677ZM18.7943 9.48767L19.6528 12.3111H21.5198V27.3569H24.5932V9.48767H18.7943Z"/></svg>',
  platformLabel: "Web · Startup Finance",
  category: "Fintech",
  tags: ["fintech", "light", "violet", "ice-blue", "bookkeeping", "warm-yellow"],
  shortTagsZh: ["桌面网站", "金融支付", "深紫冰蓝", "初创记账"],
  shortTagsEn: ["Website", "Fintech", "Violet Cyan", "Bookkeeping"],
  goodForZh: ["记账服务站", "财税定价页", "初创财务页", "专家顾问站"],
  goodForEn: ["Bookkeeping Platforms", "Tax Pricing Pages", "Startup Finance", "Advisory Services"],
  notForZh: ["暗黑游戏", "重工业端", "奢品画廊"],
  notForEn: ["Dark Gaming", "Heavy Industry", "Luxury Galleries"],
  summaryZh:
    "以高亲和力深皇紫（#281350）首屏搭配清爽天青冰蓝（#E7F9FF）、奶油黄（#FCF3D6）色块与亮琥珀黄（#FFD967）按钮，结合 Euclid Circular B 几何标题、Space Mono 等宽眉标与真人 CPA 肖像，让枯燥初创财务变得温暖明快。",
  summaryEn:
    "Pairs an imperial #281350 violet hero with airy #E7F9FF ice-blue and #FCF3D6 butter-cream bands, #FFD967 warm-yellow dark-stage CTAs, Euclid Circular B geometry, Space Mono labels, and real CPA advisor portraits.",
  openFontAlt: "Plus Jakarta Sans + Inter + Space Mono",
  fonts: {
    display: "Euclid Circular B",
    body: "Euclid Circular B",
    mono: "Spacemono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "violet-cyan-startup-bookkeeping",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F5FC",
    elevated: "#E7F9FF",
    border: "#E9E7ED",
    ink: "#281350",
    muted: "#5C5270",
    accent: "#5931DC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#170C2E",
    surface: "#281350",
    elevated: "#371D6B",
    border: "#4B2F87",
    ink: "#FFFFFF",
    muted: "#C4B6E0",
    accent: "#FFD967",
    accentFg: "#281350"
  },
  rules: [
    "Anchor light-mode copy in deep #281350 imperial violet rather than sterile #000000 to keep typography unmistakably branded.",
    "Alternate #281350 dark violet heroes, #E7F9FF ice-blue product stages, #FCF3D6 warm-cream guidance bands, and crisp #FFFFFF pricing tables.",
    "Pair #FFD967 warm-yellow buttons exclusively with #281350 deep-violet text (11.8:1 contrast) on dark surfaces, and #5931DC electric violet with white text on light surfaces.",
    "Balance software dashboard previews with real CPA advisor portraits and Space Mono uppercase section eyebrows."
  ],
  rulesZh: [
    "浅色区块主文字统一采用 #281350 深皇紫而非死黑，塑造独特温润的品牌辨识度。",
    "节奏上交替运用 #281350 深紫首屏、#E7F9FF 天青冰蓝功能带、#FCF3D6 暖奶油黄模块与洁白定价卡片。",
    "暗底亮黄按钮（#FFD967）严禁配白字，统一配 #281350 深紫字（对比度 11.8:1）；浅底则配 #5931DC 电光紫实心按钮。",
    "将真实损益报表界面与真人财税专家肖像及 Space Mono 等宽眉标有机结合，强化信任亲和力。"
  ],
  antiAiRulesEn: [
    "NEVER place white text over #FFD967 warm-yellow buttons; deep #281350 violet ink is required.",
    "NEVER replace Pilot's friendly pastel cyan and butter-cream pacing with cold slate-gray enterprise walls.",
    "NEVER drop heavy neon purple box-shadows around pricing tiers; keep crisp 1px #E9E7ED hairlines.",
    "NEVER hide human expertise behind faceless abstract icons; pair dashboards with authentic team portraits."
  ],
  antiAiRulesZh: [
    "严禁在 #FFD967 亮黄按钮上使用白色文字，必须搭配 #281350 深紫墨色。",
    "严禁用冰冷灰黑企业墙面取代 Pilot 明快温暖的冰蓝与奶油黄色块节奏。",
    "严禁给三档定价卡片添加发散霓虹紫阴影，保持克制的 1px #E9E7ED 细边框。",
    "严禁用抽象无脸图标替代真实 CPA 专家肖像，避免丧失会计服务的人文信任。"
  ],
  scraped: pilotComScrapedData
};
