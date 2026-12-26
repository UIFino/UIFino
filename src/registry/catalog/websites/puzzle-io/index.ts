import type { CatalogBrandSpec } from "@/core/design-md";
import { puzzleIoScrapedData } from "./scraped";

export const puzzleIoSpec: CatalogBrandSpec = {
  id: "puzzle-io",
  slug: "puzzle.io",
  siteUrl: "https://puzzle.io",
  name: "Puzzle",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/puzzle-io/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 90 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.1885 28.0009C22.0246 28.0009 28.377 21.7329 28.377 14.0009C28.377 6.26888 22.0246 0.000862122 14.1885 0.000862122C6.35241 0.000862122 0 6.26888 0 14.0009C0 21.7329 6.35241 28.0009 14.1885 28.0009Z" fill="#61F6B0"/><path d="M12.0573 5.60022L7.80078 9.80022H12.0573V14.0002L7.80078 18.2002H12.0573V22.4002L16.3139 18.2002H12.0573V14.0002L16.3139 9.80022H12.0573V5.60022Z" fill="#F3EDFE"/><path fill-rule="evenodd" clip-rule="evenodd" d="M16.3139 18.2002C17.1524 18.2002 17.9826 18.0373 18.7572 17.7207C19.5319 17.4041 20.2357 16.94 20.8287 16.355C21.4215 15.77 21.8918 15.0755 22.2127 14.3111C22.5335 13.5468 22.6987 12.7276 22.6987 11.9002C22.6987 11.0729 22.5335 10.2537 22.2127 9.48934C21.8918 8.72494 21.4215 8.03046 20.8287 7.44544C20.2357 6.86044 19.5319 6.39638 18.7572 6.07978C17.9826 5.76317 17.1524 5.60022 16.3139 5.60022H12.0573V9.80022H7.80078V14.0002H12.0573V18.2002H7.80078V22.4002H12.0573V18.2002H16.3139ZM16.3139 14.0002V9.80022H12.0573V14.0002H16.3139Z" fill="#0A0B0B"/><path fill-rule="evenodd" clip-rule="evenodd" d="M88.3946 19.5051C87.6877 20.0748 86.7228 20.3639 85.4986 20.3639C84.0773 20.3639 82.9568 19.9473 82.1379 19.1055C81.319 18.2636 80.9141 17.0901 80.9141 15.5765C80.9141 14.0714 81.319 12.8894 82.1379 12.0475C82.9568 11.2057 84.0773 10.789 85.4986 10.789C86.8517 10.789 87.9463 11.2142 88.7652 12.0731C89.584 12.9319 89.9975 14.0459 89.9975 15.4064L89.9116 16.3588H83.4733C83.6889 17.5748 84.3611 18.1871 85.4986 18.1871C85.9469 18.1871 86.2915 18.1191 86.5242 17.9745C86.7107 17.8657 86.8907 17.7025 87.0569 17.4893H89.7738C89.5127 18.2979 89.0554 18.9722 88.3946 19.5051ZM85.4986 12.9659C84.4648 12.9659 83.7927 13.4847 83.4733 14.5306H87.4379C87.3431 14.0883 87.1363 13.7142 86.7999 13.4166C86.4642 13.119 86.0248 12.9659 85.4986 12.9659Z" fill="currentColor"/><path d="M76.5039 8.00027H78.9365L78.9772 20.1943H76.5039V8.00027Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M39.7207 16.3592V20.1943H37.0664V8.00027H42.1855C43.4523 8.00027 44.4951 8.39147 45.3051 9.17379C46.1067 9.96459 46.5117 10.968 46.5117 12.184C46.5117 13.4 46.1067 14.4034 45.3051 15.1857C44.4951 15.968 43.4523 16.3592 42.1855 16.3592H39.7207ZM41.9269 10.3557H39.7207V14.0123H41.9269C43.1421 14.0123 43.8659 13.315 43.8659 12.184C43.8659 11.053 43.1421 10.3557 41.9269 10.3557Z" fill="currentColor"/><path d="M65.8151 20.1941V18.0172H61.4027L65.7289 12.796V10.9678H58.4036V13.1447H62.5488L58.2227 18.3659V20.1941H65.8151Z" fill="currentColor"/><path d="M74.6432 20.1941V18.0172H70.2308L74.5571 12.796V10.9678H67.2317V13.1447H71.377L67.0508 18.3659V20.1941H74.6432Z" fill="currentColor"/><path d="M52.1541 17.7532C53.0644 17.7518 53.9169 17.0586 53.9169 16.2858V10.9255L56.3903 10.9248V16.2834L56.3871 16.2858C56.3485 17.4501 55.9531 18.4151 55.201 19.1734C54.4081 19.9642 53.3912 20.3639 52.1589 20.3639H52.1494C50.917 20.3639 49.9001 19.9642 49.1073 19.1734C48.3551 18.4151 47.9597 17.4501 47.9211 16.2858L47.918 16.2834V10.9248L50.3913 10.9255V16.2858C50.3913 17.0586 51.2438 17.7518 52.1541 17.7532Z" fill="currentColor"/></svg>',
  platformLabel: "Web · AI Accounting",
  category: "Fintech",
  tags: ["fintech", "light", "plum", "mint", "accounting", "ledger"],
  shortTagsZh: ["桌面网站", "金融支付", "深紫薄荷", "智能记账"],
  shortTagsEn: ["Website", "Fintech", "Plum Mint", "Accounting"],
  goodForZh: ["会计记账站", "创业财务页", "软件定价页", "数据台账页"],
  goodForEn: ["AI Accounting Apps", "Startup Finance", "SaaS Pricing Pages", "Ledger Workflows"],
  notForZh: ["暗黑游戏", "促销电商", "重工业网"],
  notForEn: ["Dark Gaming", "Flash-Sale Retail", "Heavy Industrial"],
  summaryZh:
    "以纯净白（#FFFFFF）与暖米白（#F5F5F1）1px 细线账本网格为基础，大胆引入 #2B1454 深梅紫舞台、#E6DEF8 薰衣草浅底与 #61F6B0 薄荷绿点缀，搭配 General Sans + JetBrains Mono 打造极具辨识度的现代 AI 记账官网。",
  summaryEn:
    "Pairs crisp #FFFFFF and #F5F5F1 1px ledger grids with bold #2B1454 deep-plum stages, #E6DEF8 lavender washes, and #61F6B0 mint accents alongside General Sans and JetBrains Mono for modern AI accounting.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Generalsans Webfont",
    body: "sans-serif",
    mono: "JetBrainsMono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "plum-mint-ledger-accounting",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F1",
    elevated: "#E6DEF8",
    border: "#DCDCD6",
    ink: "#0A0B0B",
    muted: "#525456",
    accent: "#2B1454",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#120C21",
    surface: "#1D1433",
    elevated: "#2B1E4A",
    border: "#3E2E63",
    ink: "#F7F6FA",
    muted: "#B0A6C8",
    accent: "#61F6B0",
    accentFg: "#0A0B0B"
  },
  rules: [
    "Frame KPI strips and pricing grids with crisp 1px #DCDCD6 ledger rules and sharp 4px corners instead of floating shadowed cards.",
    "Alternate airy white/cream bands (#FFFFFF / #F5F5F1) with bold full-bleed #2B1454 deep-plum showcase stages to spotlight product UI cards.",
    "Always pair #61F6B0 mint accents with crisp #0A0B0B dark ink (14.4:1 contrast) and clear 1px outlines.",
    "Render announcement bars, accounting KPIs, and transaction tags in JetBrains Mono with tabular-nums alignment."
  ],
  rulesZh: [
    "业绩指标带与定价卡片统一使用 1px #DCDCD6 细线与 4px 锐利微圆角组成账本网格，克制去除多余投影。",
    "在纯净白/暖米白画布间穿插通栏 #2B1454 深梅紫舞台，令白色财务 UI 演示框形成强烈聚焦反差。",
    "所有 #61F6B0 薄荷绿高亮按钮与徽章一律配 #0A0B0B 深炭黑墨色（对比度 14.4:1）并辅以 1px 清晰边框。",
    "顶部公告条、业绩数字与会计分类标签统一采用 JetBrains Mono 等宽字体并开启数字等宽对齐。"
  ],
  antiAiRulesEn: [
    "NEVER place white text over #61F6B0 mint green buttons; always use deep #0A0B0B ink for crisp legibility.",
    "NEVER replace Puzzle's crisp 4px ledger grid with overly bubbly 24px+ rounded cards and soft neon shadows.",
    "NEVER substitute generic blue banking templates for the signature deep-plum, lavender, and mint tri-color palette.",
    "NEVER omit real bookkeeping categorization UI previews in favor of abstract cartoon calculators."
  ],
  antiAiRulesZh: [
    "严禁在 #61F6B0 薄荷绿按钮或标签上配纯白文字，必须搭配高对比度 #0A0B0B 深炭黑字。",
    "严禁把利落的 4px 细线账本网格改成臃肿 24px 以上大圆角气泡或弥散发光阴影。",
    "严禁用千篇一律的银行蓝白套版覆盖 Puzzle 标志性的深梅紫、淡薰衣草与薄荷绿三色系统。",
    "严禁用廉价卡通计算器插画替代真实的智能分类记账与月结对账软件界面。"
  ],
  scraped: puzzleIoScrapedData
};
