import type { CatalogBrandSpec } from "@/core/design-md";
import { increaseScrapedData } from "./scraped";

export const increaseSpec: CatalogBrandSpec = {
  id: "increase",
  slug: "increase.com",
  siteUrl: "https://increase.com",
  name: "Increase",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/increase/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 100 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="2.86" width="4" height="10.14"/><rect x="8.5" y="1.86" width="4" height="11.14"/><rect x="16" y="0.86" width="4" height="12.14"/><path d="M16 6.5L12.5 1.86V8.36L16 13V6.5Z"/><path d="M26.004 6.931C26.004 4.636 26.871 3.361 28.537 3.361C29.778 3.361 30.407 4.058 30.611 5.146H34.079C33.586 2.477 31.852 0.658 28.537 0.658C24.712 0.658 22.366 3.293 22.366 6.931C22.366 10.586 24.712 13.204 28.537 13.204C31.852 13.204 33.586 11.368 34.079 8.716H30.611C30.407 9.804 29.778 10.501 28.537 10.501C26.871 10.501 26.004 9.243 26.004 6.931Z"/><path d="M39.8796 13V9.124H41.7326L43.8746 13H47.6996L45.1496 8.546C46.4586 7.9 47.3596 6.744 47.3596 4.993C47.3596 2.273 45.5066 0.861999 42.4466 0.861999H36.3776V13H39.8796ZM39.8796 6.404V3.582H41.9366C43.3646 3.582 43.8576 4.058 43.8576 4.993C43.8576 5.928 43.3646 6.404 41.9366 6.404H39.8796Z"/><path d="M59.653 13V10.28H53.38V8.257H58.735V5.537H53.38V3.582H59.483V0.861999H49.878V13H59.653Z"/><path d="M71.3255 13H74.9635L70.1525 0.861999H66.1235L61.3295 13H64.8145L65.6645 10.739H70.5095L71.3255 13ZM68.0955 4.245H68.1465L69.5235 8.036H66.6675L68.0955 4.245Z"/><path d="M75.9798 9.209C76.2518 11.878 78.5128 13.204 81.8278 13.204C84.7348 13.204 87.0638 11.776 87.0638 9.311C87.0638 7.288 85.8908 6.115 83.6978 5.724L81.4198 5.316C80.3828 5.129 79.8388 4.976 79.8388 4.296C79.8388 3.599 80.5188 3.174 81.4878 3.174C82.6438 3.174 83.4258 3.633 83.4938 4.551H86.8598C86.6048 2.154 84.8028 0.658 81.4538 0.658C78.5638 0.658 76.3368 2.154 76.3368 4.585C76.3368 6.778 77.7988 7.798 79.8218 8.138L81.8958 8.495C83.0688 8.699 83.5448 8.903 83.5448 9.566C83.5448 10.365 82.6437 10.705 81.6917 10.705C80.6547 10.705 79.5328 10.348 79.4308 9.209H75.9798Z"/><path d="M99.0584 13V10.28H92.7854V8.257H98.1404V5.537H92.7854V3.582H98.8884V0.861999H89.2834V13H99.0584Z"/></svg>',
  platformLabel: "Web · Banking API",
  category: "Fintech",
  tags: ["fintech", "light", "slate-navy", "api-bank", "lime", "developer"],
  shortTagsZh: ["桌面网站", "金融支付", "石板蓝灰", "银行接口"],
  shortTagsEn: ["Website", "Fintech", "Slate Navy", "Banking API"],
  goodForZh: ["清算接口站", "银行基建页", "开发者财务", "技术官网页"],
  goodForEn: ["Banking API Platforms", "US Clearing Rails", "Developer Fintech", "B2B Infrastructure"],
  notForZh: ["娱乐社区", "促销电商", "时尚杂志"],
  notForEn: ["Social Media", "Flash-Sale Retail", "Fashion Editorials"],
  summaryZh:
    "以纯净白（#FFFFFF）与冷雾浅灰（#F5F6F7）搭配 #151E29 深石板暗黑 API 代码段，首屏点缀几何蓝绿折线彩带，并用 Input Mono 呈现裸金属级全美支付通道工程质感。",
  summaryEn:
    "Unites crisp #FFFFFF and #F5F6F7 surfaces with a #151E29 deep-slate API stage, folded blue-lime geometric hero ribbons, and disciplined Input Mono telemetry for bare-metal US banking rails.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "TT Interphases Pro",
    body: "TT Interphases Pro",
    mono: "Input Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "slate-navy-bare-metal-bank-api",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F6F7",
    elevated: "#EDF1F5",
    border: "#E1E5E9",
    ink: "#1D2A36",
    muted: "#526270",
    accent: "#151E29",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D1726",
    surface: "#151E29",
    elevated: "#1D2A36",
    border: "#2A394A",
    ink: "#FFFFFF",
    muted: "#A4B2C0",
    accent: "#B8F25A",
    accentFg: "#0D1726"
  },
  rules: [
    "Keep >= 78% of light layouts in crisp #FFFFFF and #F5F6F7 neutrals with #1D2A36 slate-navy ink rather than harsh pure black.",
    "Pair bright #B8F25A lime accents in dark mode strictly with deep #0D1726 ink for effortless readability.",
    "Dedicate a full-bleed #151E29 slate-navy band to authentic REST API requests, webhook JSON payloads, and monospace routing numbers.",
    "Use restrained 6px–8px border radii and flat 1px #E1E5E9 borders across all payment-rail bento cards."
  ],
  rulesZh: [
    "浅色页面 78% 以上保持 #FFFFFF 纯白与 #F5F6F7 冷雾灰底板，文字统一采用 #1D2A36 深蓝灰以降低冷硬感。",
    "深色模式下亮黄绿 #B8F25A 高亮色统一配 #0D1726 深蓝黑文字，确保极高对比度。",
    "中段切入通栏 #151E29 深石板暗黑舞台，集中展示真实 REST API 请求、Webhook JSON 与路由号码。",
    "全站清算通道卡片保持 6px～8px 克制圆角与扁平 1px #E1E5E9 细框，杜绝多余装饰阴影。"
  ],
  antiAiRulesEn: [
    "NEVER pair white text on #B8F25A lime highlights; always anchor bright lime with #0D1726 dark ink.",
    "NEVER clutter bare-metal API sections with generic cartoon piggy banks or neon cyberpunk halos.",
    "NEVER replace crisp 1px #E1E5E9 hairline containers with oversized 24px+ rounded bubble cards.",
    "NEVER hide live payment-rail endpoints (ACH, Wire, FedNow) behind vague marketing buzzwords."
  ],
  antiAiRulesZh: [
    "严禁在明亮 #B8F25A 黄绿高亮上配纯白文字，必须搭配 #0D1726 深色墨字。",
    "严禁在底层银行接口区块堆砌卡通存钱罐或赛博霓虹光晕。",
    "严禁把 1px 细框模块改成臃肿 24px 以上大圆角气泡或夸张外投影。",
    "严禁用空泛口号替代真实的 ACH/Wire/FedNow 支付接口代码与响应示例。"
  ],
  scraped: increaseScrapedData
};
