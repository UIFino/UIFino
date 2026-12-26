import type { CatalogBrandSpec } from "@/core/design-md";
import { brexScrapedData } from "./scraped";

export const brexSpec: CatalogBrandSpec = {
  id: "brex",
  slug: "brex.com",
  siteUrl: "https://www.brex.com",
  name: "Brex",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/brex/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 5.5H14.5C17.2 5.5 19 7 19 9.2C19 10.7 18 11.7 16.6 12.1C18.3 12.6 19.5 13.8 19.5 15.6C19.5 18 17.5 19.5 14.5 19.5H4V5.5ZM7.4 8.3V11.1H13.6C14.8 11.1 15.5 10.5 15.5 9.7C15.5 8.8 14.8 8.3 13.6 8.3H7.4ZM7.4 13.7V16.7H14C15.3 16.7 16 16.1 16 15.2C16 14.3 15.3 13.7 14 13.7H7.4Z\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · Global Corporate Finance",
  category: "Fintech",
  tags: [
    "fintech",
    "light",
    "vermilion-orange",
    "bento-5col",
    "enterprise"
  ],
  shortTagsZh: [
    "桌面网站",
    "金融支付",
    "朱砂橙点",
    "五列卡片"
  ],
  shortTagsEn: [
    "Website",
    "Fintech",
    "Vermilion Orange",
    "5-Card Suite"
  ],
  goodForZh: [
    "全球商旅卡",
    "企业级财资",
    "多币种对账",
    "企业金融"
  ],
  goodForEn: [
    "Global Cards",
    "Enterprise Treasury",
    "Expense Control",
    "B2B Fintech"
  ],
  notForZh: [
    "柔和粉彩",
    "文艺博客",
    "暗黑游戏"
  ],
  notForEn: [
    "Pastel Lifestyle",
    "Literary Blogs",
    "Dark Gaming"
  ],
  summaryZh: "利落纯白（#FFFFFF 占 63.1%）与冷雾灰卡片（#F3F3F7）承托高能量朱砂橙行动钮（#FF3D00）、Inter 72px/600 紧凑大标题与硬件实体卡片摄影，下方五列功能矩阵清晰呈现商旅、费控、账单与资金管理全景。",
  summaryEn: "Crisp white (#FFFFFF at 63.1%) and cool mist cards (#F3F3F7) energized by vermilion-orange CTAs (#FF3D00), tight 72px/600 Inter display type, studio card-and-mobile photography, and a signature 5-column product bento.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "6px",
    "10px",
    "12px",
    "16px"
  ],
  defaultRadius: "8px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    60,
    80
  ],
  archetype: "enterprise-fintech",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F3F7",
    elevated: "#F9F9FB",
    border: "#E4E5EC",
    ink: "#15191E",
    muted: "#60646C",
    accent: "#FF3D00",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000710",
    surface: "#0E1622",
    elevated: "#182231",
    border: "#263245",
    ink: "#FCFCFD",
    muted: "#8B8D98",
    accent: "#FF3D00",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Reserve vivid vermilion orange (#FF3D00) strictly for primary Get Started CTAs, key metric callouts (e.g. 756 hours), and video action links.",
    "Set Inter Display headlines heavy and tight: H1 72px/600 (-1.44px tracking) and H2 48px/600 (-0.96px tracking) in #15191E deep slate.",
    "Use cool light-gray #F3F3F7 cards (12px radius, borderless) across the 5-column product matrix so crisp UI widgets pop cleanly.",
    "Pair the top #000710 obsidian announcement banner with a 60px pure-white sticky header and full-bleed studio hardware photography."
  ],
  rulesZh: [
    "高能量朱砂橙（#FF3D00）严格限定于主按钮（Get started）、核心效率数字（756 hours）与视频入口，保持克制冲击力。",
    "主视觉排版采用 Inter 粗体紧字距：H1 72px/600（-1.44px）、H2 48px/600（-0.96px），深板岩墨色 #15191E。",
    "五列核心产品矩阵采用无边框浅雾灰卡面（#F3F3F7、12px 圆角），让底部实体黑卡、报销单与折线图成为主角。",
    "顶部深墨公告条（#000710）衔接 60px 洁白导航与右侧高质感实体卡片 + 手机钱包摄影。"
  ],
  antiAiRulesEn: [
    "NEVER muddy #FF3D00 vermilion orange into soft pastel peach or orange-pink gradients.",
    "NEVER add heavy drop shadows to the 5-column #F3F3F7 product cards—flat tonal contrast keeps the grid executive-clean.",
    "NEVER break the tight 1.0 line-height (72px/72px) on Brex hero headlines.",
    "NEVER replace studio corporate card photography and real spend widgets with generic cartoon coin illustrations."
  ],
  antiAiRulesZh: [
    "严禁把纯正朱砂橙（#FF3D00）柔化成粉橙渐变或低饱和马卡龙色。",
    "严禁给 #F3F3F7 五列产品卡片堆加重阴影，依赖纯净色阶对比保持商务利落感。",
    "首屏大标题必须保持 1.0 紧行高（72px / 72px）与 -1.44px 紧字距，切忌松散。",
    "严禁用廉价卡通金币插画替代高质感实体金属商务卡与真实费控组件。"
  ],
  scraped: brexScrapedData
};
