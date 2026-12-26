import type { CatalogBrandSpec } from "@/core/design-md";
import { qontoScrapedData } from "./scraped";

export const qontoSpec: CatalogBrandSpec = {
  id: "qonto",
  slug: "qonto.com",
  siteUrl: "https://qonto.com",
  name: "Qonto",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/qonto/cover.webp",
  logoSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="82" height="24" viewBox="0 0 82 24" fill="none" aria-hidden="true" class="logo logo"> <g clip-path="url(#clip0_8047_1293)"> <path d="M42.0568 23.1253H45.1924V14.0659C45.1924 11.8462 46.6873 10.167 48.6803 10.167C50.6734 10.167 52.3143 11.8462 52.3143 14.0659V23.1209H55.6862V13.8286C55.6862 9.89892 52.5806 6.93188 49.1786 6.93188C47.89 6.93188 46.3565 7.34507 45.1924 8.98903V7.29232H42.0568V23.1253Z" fill="currentColor"></path> <path d="M73.8516 6.92749C69.307 6.92749 65.8234 10.6154 65.8234 15.2659C65.8234 20.0352 69.3113 23.4813 73.8516 23.4813C78.5121 23.4813 82 20.0308 82 15.2659C82 10.6198 78.5121 6.92749 73.8516 6.92749ZM73.8516 20.1539C71.3001 20.1539 69.191 17.9956 69.191 15.2659C69.191 12.3868 71.3001 10.2594 73.8516 10.2594C76.5491 10.2594 78.6281 12.3868 78.6281 15.2659C78.6281 17.9956 76.5491 20.1539 73.8516 20.1539Z" fill="currentColor"></path> <path d="M65.2348 23.1252V19.7977C62.8895 20.9977 60.6903 20.0395 60.6903 17.3977V10.4967H64.8826V7.28786H60.6903V3.20874H57.4386V16.8263C57.4429 22.4043 61.1628 24.3252 65.2348 23.1252Z" fill="currentColor"></path> <path d="M32.1514 6.92749C27.6068 6.92749 24.1232 10.6154 24.1232 15.2659C24.1232 20.0352 27.6111 23.4813 32.1514 23.4813C36.8119 23.4813 40.2998 20.0308 40.2998 15.2659C40.2955 10.6198 36.8076 6.92749 32.1514 6.92749ZM32.1514 20.1539C29.5741 20.1539 27.4908 17.9956 27.4908 15.2659C27.4908 12.3868 29.5698 10.2594 32.1514 10.2594C34.8188 10.2594 36.9279 12.3868 36.9279 15.2659C36.9279 17.9956 34.8145 20.1539 32.1514 20.1539Z" fill="currentColor"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M0 11.8198C0 5.01099 4.89251 0 11.2841 0C17.8175 0 22.7143 5.01099 22.7143 11.8198C22.7143 15.0108 21.5472 17.8667 19.5922 19.954C20.4874 20.2473 21.4701 20.4512 22.5472 20.5714L22.1777 24C19.9817 23.755 18.0572 23.1983 16.395 22.3223C14.8746 23.0692 13.1458 23.4857 11.2841 23.4857C4.89251 23.4857 0 18.356 0 11.8198ZM11.2841 20.0352C11.9228 20.0352 12.5365 19.9669 13.1197 19.8363C11.6342 18.2601 10.4946 16.2439 9.68659 13.7758L12.8824 12.6813C13.6769 15.1072 14.8103 16.9278 16.3708 18.2161C18.0764 16.7474 19.108 14.4899 19.1104 11.8198C19.1104 6.93187 15.8287 3.33187 11.2841 3.33187C6.85553 3.33187 3.60388 6.93187 3.60388 11.8198C3.60388 16.5846 6.85983 20.0352 11.2841 20.0352Z" fill="currentColor"></path> </g> <defs> <clipPath id="clip0_8047_1293"> <rect width="82" height="24" fill="white"></rect> </clipPath> </defs> </svg>',
  platformLabel: "Web · Business Banking",
  category: "Fintech",
  tags: ["fintech", "light", "monochrome", "cobalt", "banking", "sme"],
  shortTagsZh: ["桌面网站", "金融支付", "黑白钴蓝", "企业银行"],
  shortTagsEn: ["Website", "Fintech", "Noir Cobalt", "Business Bank"],
  goodForZh: ["企业银行站", "财资管理页", "开票财务页", "欧洲金融站"],
  goodForEn: ["Business Banking", "Treasury SaaS", "Automated Invoicing", "SME Finance"],
  notForZh: ["儿童娱乐页", "复古花店站", "重度游戏页"],
  notForEn: ["Kids Games", "Vintage Florists", "Heavy Gaming"],
  summaryZh:
    "以 61% 纯白与暖浅灰（#F5F5F5）搭配 38% 锐利曜石黑（#050505 / #1D1D1B）打造法式高对比企业银行气质，辅以极克制的 #0247F6 钴蓝点睛与大号黑白页脚字标。",
  summaryEn:
    "Contrasts 61% pure #FFFFFF and #F5F5F5 neutrals against bold #050505 obsidian product chapters, surgical #0247F6 cobalt highlights, and a confident monochrome wordmark footer.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "QontoSans",
    body: "QontoSans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "french-monochrome-business-banking",
  ctaLabel: "Open an account",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EBEBEB",
    border: "#E0E0E0",
    ink: "#050505",
    muted: "#525252",
    accent: "#0247F6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#050505",
    surface: "#141414",
    elevated: "#1F1F1F",
    border: "#2E2E2E",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#6694FF",
    accentFg: "#04102E"
  },
  rules: [
    "Build crisp editorial cadence by alternating pure #FFFFFF chapters with bold full-bleed #050505 dark banking stages.",
    "Reserve cobalt blue (#0247F6 light / #6694FF dark with #04102E ink) strictly for active links and key highlights.",
    "Pair tight 700-weight 56px hero headings with clean 8px-radius solid-black primary buttons.",
    "Include concrete Trustpilot ratings and crisp real mobile/desktop banking mockups inside every product block."
  ],
  rulesZh: [
    "通过纯净白 #FFFFFF 与通栏曜石黑 #050505 模块强力交替，营造高级法式企业银行秩序。",
    "钴蓝（浅色 #0247F6 / 深色 #6694FF 配 #04102E 深墨字）仅作极克制的状态与链接点睛。",
    "主标题采用 700 粗体紧凑 56px 排版，按钮统一为利落 8px 圆角纯黑矩形。",
    "每个功能区均内嵌真实多端账务 UI 预览与 Trustpilot 口碑背书，强化决策信任。"
  ],
  antiAiRulesEn: [
    "NEVER drown crisp monochrome banking layouts in rainbow gradients or decorative glow orbs.",
    "NEVER place white text over bright #6694FF dark-mode cobalt highlights.",
    "NEVER replace concrete invoicing and card controls with vague abstract illustrations.",
    "NEVER mix sloppy pastel card colors into the disciplined black-white-cobalt palette."
  ],
  antiAiRulesZh: [
    "严禁在克制的黑白企业银行体系中混入花哨彩虹渐变或装饰性光晕。",
    "严禁在深色模式亮蓝 #6694FF 高亮色上配纯白文字。",
    "严禁用抽象空洞插画替代真实的开票、对账与商务卡管理界面。",
    "严禁随意引入破坏黑白钴蓝纯粹秩序的杂乱马卡龙色块。"
  ],
  scraped: qontoScrapedData
};
