import type { CatalogBrandSpec } from "@/core/design-md";
import { privyScrapedData } from "./scraped";

export const privySpec: CatalogBrandSpec = {
  id: "privy",
  slug: "privy.io",
  siteUrl: "https://www.privy.io",
  name: "Privy",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/privy/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 216 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M157.546 25.557H156.893L148.396 1H138.444V2.015L150.43 36.308H163.647L175.636 2.015V1H166.117L157.542 25.556H157.546Z"/><path d="M135.867 1H125.972V36.304H135.867V1.001Z"/><path d="M205.067 0.952H214.586V1.975C214.586 1.975 201.496 39.432 201.235 40.168C199.291 45.687 195.283 47.416 190.137 47.416H178.088V39.238H190.417L177.397 1.982V0.96H187.349L195.846 25.52H196.499L205.074 0.956H205.067ZM90.569 18.609C90.569 29.514 84.456 37.212 75.52 37.212C70.609 37.212 66.661 34.088 64.97 32.039C64.903 31.961 64.836 31.864 64.769 31.771H64.153V47.405H54.13V0.997H63.564V6.575H64.172C66.795 2.284 71.001 0 75.501 0C84.154 0 90.569 7.706 90.569 18.609ZM80.549 18.613C80.549 11.369 77.172 7.668 72.508 7.668C67.844 7.668 64.623 11.291 64.623 18.613C64.623 25.936 67.844 29.558 72.508 29.558C77.251 29.558 80.549 25.858 80.549 18.613ZM115.428 0.955H122.772V9.718H112.271C107.406 9.718 106.085 12.689 106.085 17.539V36.268H96.062V17.041H96.024V10.302C95.89 9.439 95.371 9.067 94.315 9.067H91.114V0.96H105.461V6.575H106.058C107.801 1.729 110.783 0.956 115.428 0.956Z"/><path d="M18.658 37.189C28.96 37.189 37.316 28.862 37.316 18.594C37.316 8.326 28.96 0 18.658 0C8.355 -0.001 0 8.326 0 18.594C0 28.861 8.355 37.188 18.658 37.188ZM18.658 48C25.699 48 31.408 46.803 31.408 45.333C31.408 43.865 25.703 42.667 18.658 42.667C11.612 42.667 5.907 43.865 5.907 45.333C5.907 46.803 11.612 48 18.658 48Z"/></svg>',
  platformLabel: "Web · Wallet Infra",
  category: "Crypto",
  tags: ["crypto", "light", "indigo", "bento", "wallet-infra", "developer"],
  shortTagsZh: ["桌面网站", "加密前沿", "温润紫白", "嵌入式钱包"],
  shortTagsEn: ["Website", "Crypto", "Periwinkle", "Wallet Infra"],
  goodForZh: ["基础设施站", "钱包开发台", "软件定价页", "金融科技站"],
  goodForEn: ["Wallet Infrastructure", "Developer Platforms", "SaaS Pricing Pages", "Programmable Fintech"],
  notForZh: ["促销电商", "暗黑游戏", "重彩海报"],
  notForEn: ["Promo E-Commerce", "Dark Gaming", "Heavy Neon Posters"],
  summaryZh:
    "以极净纯白主画布（#FFFFFF）搭配雾灰卡片（#F8F9FC）、淡靛紫柔光（#EBECFF）与 #4A32E8 电光靛紫强调，首屏用真实嵌入式钱包登录卡片搭配 58px 紧字距 Acid Grotesk 标题，并在定价页以 #15123A 深靛对比表拉开质感层次。",
  summaryEn:
    "Pairs an airy #FFFFFF canvas with #F8F9FC mist bento tiles, #EBECFF periwinkle atmosphere, and #4A32E8 electric indigo accents, anchoring the hero with a live embedded-wallet modal and contrasting pricing with a #15123A midnight matrix.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "FFF Acid Grotesk Normal",
    body: "Inter-Medium",
    mono: "Inter",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["8px", "16px", "20px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "periwinkle-wallet-infra-bento",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F9FC",
    elevated: "#EBECFF",
    border: "#E6E6EC",
    ink: "#010110",
    muted: "#52526B",
    accent: "#4A32E8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B091A",
    surface: "#15123A",
    elevated: "#1F1B4D",
    border: "#2E2966",
    ink: "#F8F9FC",
    muted: "#A5A2CC",
    accent: "#6D58FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor >= 80% of marketing layouts in crisp #FFFFFF and #F8F9FC cool-mist surfaces, introducing #EBECFF lavender washes and #4A32E8 indigo strictly for visual framing and KPI emphasis.",
    "Set display typography (58px H1, 42px H2) at calm 400–500 weight with tight -0.03em tracking over #010110 deep obsidian-indigo ink.",
    "Present product mechanics inside generous 16px–20px rounded bento containers showcasing interactive login modals, passkeys, and stablecoin flows rather than abstract vector clipart.",
    "Use a full-bleed #15123A deep-indigo section exclusively to elevate dense comparison tables on pricing routes while keeping FAQ and CTA bands airy white."
  ],
  rulesZh: [
    "全站 80% 以上版面保持 #FFFFFF 纯白与 #F8F9FC 冷雾灰底板，将 #EBECFF 淡靛紫与 #4A32E8 电光靛紫克制用于首屏柔光容器、图标与关键数据强调。",
    "58px 首屏主标题与 42px 章节标题采用 400～500 轻盈字重与 -0.03em 负字距，搭配 #010110 曜石靛黑文字增强现代编辑质感。",
    "所有核心能力均放入 16px～20px 圆角便当盒卡片，直接展示真实无感钱包登录弹窗、生物识别通行密钥与稳定币流转界面。",
    "在定价页以通栏 #15123A 深靛夜色区块承载高密度功能对比矩阵，其余问答与收尾转化区回归大留白洁白画布。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Privy's editorial white-and-periwinkle system with dark cyberpunk black backgrounds or neon-green matrix rain.",
    "NEVER apply heavy 700–800 bold weights or rainbow gradients to Acid Grotesk headings; restraint at regular-medium weight is core to the aesthetic.",
    "NEVER cram multiple loud primary CTA colors onto one section; pair deep #010110 pill buttons with #E6E6EC outline secondary triggers.",
    "NEVER substitute generic cryptocurrency coin illustrations for clean embedded-auth modal widgets and structured enterprise security prisms."
  ],
  antiAiRulesZh: [
    "严禁用赛博暗黑底板或荧光绿代码雨破坏 Privy 温润洁净的白底淡紫金融基建气质。",
    "严禁把纤细克制的无衬线大标题改成笨重 800 粗体或套用多色渐变文字，保持 400～500 字重的轻盈秩序。",
    "严禁在单屏堆砌多种高饱和彩色按钮，统一以 #010110 深墨胶囊主按钮配 #E6E6EC 极细灰框次按钮。",
    "严禁用廉价硬币或锁链卡通图替代真实嵌入式钱包登录弹窗组件与结构化企业安全展示。"
  ],
  scraped: privyScrapedData
};
