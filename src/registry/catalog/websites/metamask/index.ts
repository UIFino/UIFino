import type { CatalogBrandSpec } from "@/core/design-md";
import { metamaskScrapedData } from "./scraped";

export const metamaskSpec: CatalogBrandSpec = {
  id: "metamask",
  slug: "metamask.io",
  siteUrl: "https://metamask.io",
  name: "MetaMask",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/metamask/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 209 29"><clipPath id="wordmark-default_svg__a"><path d="M0 0h208.793v28.54H0z"></path></clipPath><g clip-path="url(#wordmark-default_svg__a)"><path d="M66.23 11.326h-4.837V7.463L72.83 0v5.738h7.088v5.588H72.83v8.213c0 2.1 1.238 3.263 3.413 3.263 1.05 0 2.063-.262 2.813-.75v5.513c-1.313.638-2.85.975-4.463.975-5.175 0-8.363-2.963-8.363-7.726zM29.779 0l-11.27 16.104L7.238 0 0 28.128h7.238l3.23-12.729 5.32 7.59h5.439l5.32-7.59 3.23 12.729h7.239zm58.505 14.814 7.38-1.345c-.255-1.74-1.58-2.518-4.192-2.518-3.15 0-6.826 1.088-9.264 2.738v-6c2.7-1.501 6.263-2.364 9.789-2.364 6.488 0 10.313 2.888 10.313 7.876v14.926h-6.563v-2.972c-1.433 2.157-3.902 3.385-6.938 3.385-4.576 0-7.726-2.813-7.726-6.938 0-3.6 2.438-5.926 7.2-6.788m1.687 4.575c-1.425.225-2.175.863-2.175 1.913 0 1.425 1.238 2.25 3.376 2.25 2.775 0 4.537-1.5 4.537-3.788V18.31zm-28.877-1.875v1.838H44.216c.895 2.43 3.253 3.638 7.126 3.638 2.738 0 5.85-.638 8.513-1.838v5.588c-2.437 1.125-5.963 1.8-9.226 1.8-8.213 0-13.276-4.388-13.276-11.476s4.95-11.739 12.001-11.739 11.739 4.763 11.739 12.189M44.08 14.589h10.166c-.62-2.402-2.362-3.75-5.043-3.75s-4.462 1.382-5.123 3.75M111.452 0l-7.238 28.128h7.238l3.23-12.729 5.321 7.59h5.438l5.321-7.59 3.23 12.729h7.238L133.992 0l-11.27 16.104zm51.755 13.201v14.927h-6.563v-2.973c-1.434 2.157-3.902 3.385-6.938 3.385-4.576 0-7.726-2.813-7.726-6.938 0-3.6 2.438-5.926 7.201-6.788l7.379-1.345c-.254-1.74-1.58-2.518-4.192-2.518-3.15 0-6.825 1.088-9.263 2.738v-6c2.7-1.501 6.263-2.364 9.788-2.364 6.488 0 10.314 2.888 10.314 7.876m-6.601 6.563V18.31l-5.738 1.08c-1.425.224-2.175.862-2.175 1.912 0 1.425 1.238 2.25 3.375 2.25 2.776 0 4.538-1.5 4.538-3.788M186.346.413v27.715h6.601V.413zm13.82 15.443 7.707-10.155h-7.763l-7.163 10.538 7.688 11.889h8.101zm-21.883-1.267-4.65-.975c-1.05-.225-1.575-.638-1.575-1.313 0-1.05 1.275-1.688 3.45-1.688 2.588 0 5.363.938 7.763 2.588V6.938c-2.325-1.05-4.95-1.613-7.613-1.613-6.188 0-10.088 2.926-10.088 7.501 0 3.413 2.137 5.55 6.15 6.338l4.2.825c1.238.225 1.801.675 1.801 1.425 0 1.163-1.388 1.838-3.676 1.838-2.887 0-6.075-1.088-8.363-2.738v6.226a19.3 19.3 0 0 0 8.213 1.8c6.451 0 10.276-2.85 10.276-7.688 0-3.413-1.988-5.438-5.888-6.263"></path></g></svg>',
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["light", "crypto-wallet", "condensed-type", "editorial-color", "high-contrast", "web3"],
  shortTagsZh: ["加密钱包", "极窄大字", "撞色板块", "黑白对撞"],
  shortTagsEn: ["Crypto Wallet", "Condensed", "Bold Color", "High Contrast"],
  goodForZh: ["消费级钱包", "交易产品页", "多板块官网", "品牌改版参考"],
  goodForEn: ["Consumer Wallet", "Trading Landing", "Editorial Grid", "Rebrand Ref"],
  notForZh: ["企业财务表", "极简纯文字", "科研论文网"],
  notForEn: ["Enterprise ERP", "Plain Text", "Academic Sites"],
  summaryZh:
    "以超紧字距 180px 窄体标题与 #FFFFFF / #F5F5F5 洁净画布建立强烈编辑张力，中段切入 #0A0A0A 纯黑专业交易幕布并借 #FA4B00 炽橙撞色横幅完成记忆收口。",
  summaryEn:
    "Pairs ultra-tight 180px condensed headlines across crisp #FFFFFF/#F5F5F5 planes with a dramatic #0A0A0A pro-trading break and punchy #FA4B00 orange editorial banners.",
  openFontAlt: "Archivo + Inter + JetBrains Mono",
  fonts: {
    display: "GrotzecCondensedLatin",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "12px", "20px", "100px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "editorial-condensed-flame-crypto-wallet",
  ctaLabel: "Get MetaMask",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#E9EDF6",
    border: "#E9EDF6",
    ink: "#0A0A0A",
    muted: "#393D46",
    accent: "#FA4B00",
    accentFg: "#0A0A0A"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141414",
    elevated: "#1E1E1E",
    border: "#2A2A2A",
    ink: "#FFFFFF",
    muted: "#A1A8B7",
    accent: "#FA4B00",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Drive visual hierarchy with tight-leading (`0.78–0.82`) condensed display headlines (`64px–180px`) anchored on flat #FFFFFF and #F5F5F5 surfaces.",
    "Interrupt the light editorial cadence with a single full-width #0A0A0A pro-trading band to differentiate advanced tools from consumer onboarding.",
    "Reserve `#FA4B00` flame orange for focal accents, high-energy split banners, and hover transitions while keeping primary CTAs crisp `#0A0A0A` pills (`100px` radius).",
    "Keep card elevation strictly flat (`box-shadow: none`) with generous `20px` corners and delicate `#E9EDF6` ice-blue hairline borders."
  ],
  rulesZh: [
    "以超紧行高（0.78～0.82）的 64px～180px 窄体大标题在 #FFFFFF 与 #F5F5F5 纯净底面上构建压倒性视觉层级。",
    "在明快浅色叙事中段切入整宽 #0A0A0A 纯黑专业交易板块，清晰区隔新手入口与高阶工具。",
    "将招牌 #FA4B00 炽橙克制留给焦点色块、撞色收口横幅与悬停反馈，常规主按钮采用利落的纯黑 100px 全圆角胶囊。",
    "所有功能卡片保持完全扁平（无阴影），搭配 20px 圆角与极细 #E9EDF6 雾蓝描边维持现代清爽度。"
  ],
  antiAiRulesEn: [
    "NEVER swap the sharp condensed editorial typography for generic rounded SaaS sans headings.",
    "NEVER smear heavy orange gradients across white body copy or neutral data tables.",
    "NEVER put white text directly over `#FA4B00` flame orange pills where contrast drops below WCAG AA.",
    "NEVER drown crisp illustrated trade cards inside muddy drop shadows or dark glass blur."
  ],
  antiAiRulesZh: [
    "严禁将锋利的极窄编辑体标题替换成平庸圆润的通用 SaaS 字体。",
    "严禁在白底正文或中立数据区大面积涂抹橙色模糊渐变。",
    "严禁在 #FA4B00 炽橙按钮背景上直接使用低对比度白字，必须配深墨黑 #0A0A0A。",
    "严禁给清爽扁平的插画交易卡片叠加脏灰投影或厚重毛玻璃效果。"
  ],
  scraped: metamaskScrapedData
};
