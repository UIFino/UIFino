import type { CatalogBrandSpec } from "@/core/design-md";
import { argentScrapedData } from "./scraped";

export const argentSpec: CatalogBrandSpec = {
  id: "argent",
  slug: "argent.xyz",
  siteUrl: "https://www.argent.xyz",
  name: "Ready (Argent)",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/argent/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none"><path fill="#FF875B" d="M125.733 8.209H74.266c-1.72 0-3.098 1.43-3.135 3.207-1.04 49.959-26.327 97.375-69.852 130.961a3.32 3.32 0 0 0-.686 4.512l30.113 43.037c1.024 1.464 3.02 1.795 4.425.719 27.215-20.863 49.105-46.031 64.869-73.927 15.764 27.896 37.655 53.064 64.87 73.927 1.404 1.076 3.4.745 4.426-.719l30.112-43.037a3.324 3.324 0 0 0-.686-4.512c-43.526-33.586-68.813-81.002-69.852-130.961-.037-1.777-1.417-3.207-3.137-3.207"/></svg>',
  platformLabel: "Web · Smart Wallet",
  category: "Crypto",
  tags: ["crypto", "wallet", "bold-condensed", "editorial-light", "coral-accent"],
  shortTagsZh: ["桌面网站", "加密前沿", "粗黑冲击风", "智能钱包"],
  shortTagsEn: ["Website", "Crypto", "Bold Display", "Smart Wallet"],
  goodForZh: ["消费级钱包页", "社区权益卡", "体育联名营销", "移动应用发布"],
  goodForEn: ["Consumer Wallets", "Fan Reward Cards", "Sports Collabs", "Mobile Launches"],
  notForZh: ["极客命令行", "暗黑数据台", "学术论文站"],
  notForEn: ["CLI Docs", "Dark Analytics", "Academic Papers"],
  summaryZh:
    "原 Argent 全面焕新为 Ready 消费级加密钱包：用极具张力的 #F9F9F9 亮底搭配 96px 超粗窄体全大写 Barlow Condensed 标题，穿插满幅赛场狂欢摄影横带与高辨识珊瑚橙（#FF6A3D）点缀，底部以纯黑移动应用商店徽章收官。",
  summaryEn:
    "Argent reimagined as Ready: high-energy consumer crypto aesthetics balancing a clean #F9F9F9 canvas against monumental 96px black-weight Barlow Condensed uppercase type, full-bleed community photography strips, punchy #FF6A3D coral highlights, and a stark #000000 download footer.",
  openFontAlt: "Archivo + Inter + JetBrains Mono",
  fonts: {
    display: "Barlow Condensed",
    body: "Barlow",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "24px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "bold-consumer-wallet",
  ctaLabel: "Partner with us",
  light: {
    canvas: "#F9F9F9",
    surface: "#FFFFFF",
    elevated: "#F4F4F1",
    border: "#E2E2DE",
    ink: "#171717",
    muted: "#6B6B6B",
    accent: "#FF6A3D",
    accentFg: "#0A0A0A"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#171717",
    elevated: "#242424",
    border: "#333333",
    ink: "#F9F9F9",
    muted: "#A3A3A3",
    accent: "#FF875B",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Set monumental uppercase headlines in 900-weight condensed sans (Barlow Condensed / Archivo alt) at tight 0.90 line-height.",
    "Break up clean #F9F9F9 editorial copy bands with full-bleed documentary photography strips for athletic warmth.",
    "Keep accent colors surgical—pair stark #171717 ink with occasional #FF6A3D coral highlights and #1179F4 utility links.",
    "Close decisively on a solid #000000 footer carrying high-contrast Google Play and App Store badges."
  ],
  rulesZh: [
    "核心大标题采用 900 字重超粗窄体全大写（Barlow Condensed / Archivo 平替），行高收紧至 0.90。",
    "在清爽 #F9F9F9 排版带间穿插满幅真实社区摄影横幅，注入体育与线下归属感。",
    "强调色克制精准：主墨用 #171717 黑，仅以珊瑚橙 #FF6A3D 点睛与 #1179F4 承载辅助按钮。",
    "底部果断切入纯黑 #000000 收尾，醒目陈列双端应用商店下载徽章。"
  ],
  antiAiRulesEn: [
    "NEVER drown Ready's vibrant daylight #F9F9F9 editorial energy in dark cyberpunk neon.",
    "NEVER loosen the punchy 0.90 condensed headline leading into airy wide-spaced paragraph type.",
    "NEVER put white text on bright #FF6A3D coral badges—pair bright coral with #0A0A0A ink.",
    "NEVER replace full-bleed community photography with generic glossy 3D coin renders."
  ],
  antiAiRulesZh: [
    "严禁把 Ready 明快鲜活的日间社区感改成阴沉的赛博霓虹暗黑风。",
    "严禁拉松 0.90 紧凑大标题行高，削弱海报级冲击力。",
    "严禁在亮珊瑚橙 #FF6A3D 按钮上放白字——必须使用 #0A0A0A 深黑前景。",
    "严禁用廉价光面 3D 金币渲染图替代真实社区与赛场纪实摄影。"
  ],
  scraped: argentScrapedData
};
