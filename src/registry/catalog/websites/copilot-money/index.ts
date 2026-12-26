import type { CatalogBrandSpec } from "@/core/design-md";
import { copilotMoneyScrapedData } from "./scraped";

export const copilotMoneySpec: CatalogBrandSpec = {
  id: "copilot-money",
  slug: "copilot.money",
  siteUrl: "https://copilot.money",
  name: "Copilot Money",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/copilot-money/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false"><path d="M32.6404 2.31057e-09C38.0167 9.42722e-07 40.7051 -0.000147969 42.7586 1.04618C44.5649 1.96652 46.0334 3.43517 46.9538 5.24139C48.0001 7.29493 48 9.98377 48 15.3603V32.6404C48 38.0168 48.0001 40.7051 46.9538 42.7586C46.0334 44.5649 44.5649 46.0334 42.7586 46.9538C40.7051 48.0001 38.0167 48 32.6404 48H15.3603C9.98377 48 7.29493 48.0001 5.24139 46.9538C3.43517 46.0334 1.96652 44.5649 1.04618 42.7586C-0.000131452 40.7051 -9.37664e-07 38.0167 2.18013e-09 32.6404V15.3603C9.42247e-07 9.98377 -0.000167833 7.29493 1.04618 5.24139C1.96654 3.43518 3.43518 1.96654 5.24139 1.04618C7.29493 -0.00016728 9.98377 -9.37756e-07 15.3603 2.31057e-09H32.6404ZM37.8327 12.1166C38.2551 10.9089 37.0925 9.74625 35.8848 10.1687C27.1011 13.2424 18.4951 16.4966 10.0691 19.9293C8.83357 20.4324 8.7958 22.169 10.0081 22.7284C13.3015 24.2463 16.6197 25.7874 19.9608 27.3542C20.2624 27.4958 20.5056 27.739 20.6473 28.0406C22.2139 31.3828 23.7552 34.6993 25.273 37.9926C25.8311 39.204 27.5676 39.1674 28.0707 37.9316C31.5034 29.5057 34.7579 20.9002 37.8327 12.1166Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · Personal Finance",
  category: "Fintech",
  tags: ["fintech", "light", "sky-blue", "pastel", "consumer", "budgeting"],
  shortTagsZh: ["桌面网站", "个人理财", "晴空雾蓝", "柔彩卡片"],
  shortTagsEn: ["Website", "Fintech", "Sky Mist", "Budgeting"],
  goodForZh: ["个人理财页", "智能记账站", "消费级应用", "隐私宣言页"],
  goodForEn: ["Personal Finance", "Smart Budgeting", "Consumer Apps", "Privacy Showcase"],
  notForZh: ["暗黑终端页", "硬核加密站", "多租户后台"],
  notForEn: ["Dark Terminals", "Degen Crypto", "Enterprise Admin"],
  summaryZh:
    "以晴空雾蓝（#F1F7FE）渐变与纯白（#FFFFFF）卡片营造轻盈透气的消费级理财体验，穿插淡紫/奶油/薄荷微彩功能板与 #0C1224 午夜深蓝隐私专章，精致耐看。",
  summaryEn:
    "Pairs airy sky-mist (#F1F7FE) gradients and crisp white (#FFFFFF) surfaces with whisper-soft lavender, butter, and mint feature cards, anchored by a deep midnight-navy privacy chapter.",
  openFontAlt: "Plus Jakarta Sans + Inter + Geist Mono",
  fonts: {
    display: "Matter",
    body: "Matter",
    mono: "Geist Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["16px", "28px", "9999px"],
  defaultRadius: "24px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "airy-sky-blue-pastel-personal-finance",
  ctaLabel: "Get Started",
  light: {
    canvas: "#F1F7FE",
    surface: "#FFFFFF",
    elevated: "#F9FAFB",
    border: "#DCE6F4",
    ink: "#143352",
    muted: "#53657B",
    accent: "#285CD4",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C1224",
    surface: "#131C36",
    elevated: "#1B2748",
    border: "#293961",
    ink: "#F1F7FE",
    muted: "#9FB0C8",
    accent: "#6B9BFF",
    accentFg: "#081020"
  },
  rules: [
    "Anchor >= 85% of the canvas in #F1F7FE sky mist and #FFFFFF cards, reserving #437CEF/#285CD4 cobalt for primary pill CTAs and active states.",
    "Differentiate sequential feature modules with whisper-light pastel tints (#FBF9FF, #F8FAFF, #FFFCF6, #F7FDFA) rather than harsh saturated fills.",
    "Use deep navy ink (#143352) instead of pure black for softer yet high-contrast editorial typography across all light cards.",
    "Insert one full-bleed midnight navy (#0C1224) privacy chapter to create dramatic pacing before App Store ratings and closing pricing."
  ],
  rulesZh: [
    "保持 85% 以上 #F1F7FE 晴空雾蓝与 #FFFFFF 纯白基底，仅在主按钮与重点状态使用钴蓝强调。",
    "用极浅粉紫/冰蓝/奶油/薄荷微彩底板（#FBF9FF 等）区分连续功能模块，温和不刺眼。",
    "浅色文字采用深海军蓝 #143352 替代死黑，在高可读前提下延续柔润品牌调性。",
    "在口碑与定价之前插入一屏 #0C1224 午夜深蓝隐私专章，制造克制的视觉节奏转折。"
  ],
  antiAiRulesEn: [
    "NEVER drown the delicate sky-mist pastel surfaces under heavy dark drop shadows or neon glows.",
    "NEVER replace #143352 navy typography with pure harsh #000000 headings across the hero.",
    "NEVER pair pure white text on bright #6B9BFF dark-mode accents; keep #081020 dark ink.",
    "NEVER cram multiple complex pricing tiers where a single crisp membership plan defines the brand."
  ],
  antiAiRulesZh: [
    "严禁在轻盈的雾蓝粉彩卡片上堆砌厚重黑影或刺眼霓虹发光边框。",
    "严禁把温润的 #143352 深海军蓝标题替换成生硬纯黑 #000000。",
    "严禁在深色模式亮蓝 #6B9BFF 强调按钮上配纯白文字，应使用 #081020 深墨字。",
    "严禁把简洁直观的单一定价方案拆成冗杂多档企业报价矩阵。"
  ],
  scraped: copilotMoneyScrapedData
};
