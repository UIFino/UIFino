import type { CatalogBrandSpec } from "@/core/design-md";
import { rabbyScrapedData } from "./scraped";

export const rabbySpec: CatalogBrandSpec = {
  id: "rabby",
  slug: "rabby.io",
  siteUrl: "https://rabby.io",
  name: "Rabby Wallet",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/rabby/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="60" rx="30" fill="#4C65FF"/><path d="M49.5682 32.4834C51.1205 29.0038 43.4461 19.2823 36.1145 15.2322C31.4931 12.0946 26.6776 12.5256 25.7023 13.9033C23.562 16.9267 32.7896 19.4885 38.9609 22.478C37.6343 23.0561 36.3842 24.0936 35.6491 25.4203C33.3484 22.9001 28.2986 20.7298 22.3733 22.478C18.3803 23.6561 15.0619 26.4334 13.7793 30.6283C13.4677 30.4894 13.1226 30.4121 12.7596 30.4121C11.3714 30.4121 10.2461 31.5413 10.2461 32.9341C10.2461 34.327 11.3714 35.4561 12.7596 35.4561C13.0169 35.4561 13.8214 35.2829 13.8214 35.2829L26.6776 35.3764C21.5361 43.5603 17.4729 44.7567 17.4729 46.1745C17.4729 47.5923 21.3607 47.2081 22.8205 46.6796C29.8085 44.1497 37.3141 36.2649 38.602 33.9951C44.0106 34.6722 48.556 34.7522 49.5682 32.4834Z" fill="#FFFFFF"/><path d="M25.5469 15.4553C25.9841 14.5891 28.9178 14.4941 32.9004 16.3762C35.8254 17.7586 38.9406 20.8445 39.1211 21.6096C39.1996 21.9423 39.2455 22.3655 38.96 22.4788C33.8691 20.0129 26.6999 17.8384 25.5469 15.4553Z" fill="#8697FF" fill-opacity="0.65"/><path d="M13.6244 34.7477C14.0958 38.7686 16.3732 40.3444 21.0271 40.8107C25.6809 41.277 28.3504 40.9642 31.9044 41.2886C34.8726 41.5596 37.523 43.0773 38.5062 42.5528C39.391 42.0808 38.896 40.3755 37.712 39.2814C36.1772 37.8632 34.053 36.8771 30.3154 36.5272C31.0603 34.4809 30.8515 31.6117 29.6947 30.0507C28.022 27.7936 24.9346 26.7731 21.0271 27.219C16.9446 27.6848 13.0327 29.7015 13.6244 34.7477Z" fill="#D1D8FF"/></svg>',
  platformLabel: "Web · EVM Wallet",
  category: "Crypto",
  tags: ["crypto", "light", "wallet", "royal-blue", "evm", "security"],
  shortTagsZh: ["桌面网站", "加密前沿", "蓝白清爽", "钱包官网"],
  shortTagsEn: ["Website", "Crypto", "Royal Blue", "EVM Wallet"],
  goodForZh: ["钱包落地页", "安全工具站", "客户端下载", "多链产品页"],
  goodForEn: ["Wallet Landing Pages", "Security Tool Sites", "Multi-Platform Downloads", "DeFi Utility Apps"],
  notForZh: ["暗黑朋克", "时尚杂志", "奢品画廊"],
  notForEn: ["Cyberpunk Dark Sites", "Fashion Editorials", "Luxury Galleries"],
  summaryZh:
    "摒弃 Web3 常见暗黑霓虹套路，采用清爽淡靛蓝画布（#EDF0FF）与纯白内容区，配皇家蓝主行动色（#4C65FF）、深藏青墨色（#192945）及高密度 4×2 真实钱包风控界面画廊，树立实用安全型多链钱包官网范式。",
  summaryEn:
    "Breaks away from dark neon crypto clichés with a clean #EDF0FF lavender-blue hero, pure white content bands, #4C65FF royal-blue accents, deep #192945 navy ink, and an 8-card pre-sign security UI showcase.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SF Pro",
    body: "Inter",
    mono: "monospace",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "light-security-wallet-landing",
  ctaLabel: "Download",
  light: {
    canvas: "#FFFFFF",
    surface: "#EDF0FF",
    elevated: "#E0E6FF",
    border: "#D2DAFA",
    ink: "#192945",
    muted: "#556178",
    accent: "#4C65FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D1221",
    surface: "#151C32",
    elevated: "#1E2744",
    border: "#2C385E",
    ink: "#F4F6FF",
    muted: "#9BA7C6",
    accent: "#6E84FF",
    accentFg: "#0B0F1C"
  },
  rules: [
    "Pair a soft #EDF0FF pale-indigo hero canopy with pure #FFFFFF mid-page sections, reserving saturated #4C65FF royal blue strictly for Download buttons, headline emphasis, and the closing platform matrix.",
    "Use deep #192945 navy instead of harsh #000000 for primary typography, keeping 60px hero headlines centered with tight -0.02em tracking.",
    "Lead product explanation with a 4x2 grid of authentic pre-sign simulation and risk-warning wallet UI screens framed in crisp 16px rounded borders.",
    "Keep client download actions immediately scannable with 12px rounded buttons and dedicated Extension / Mobile / Desktop grouping cards."
  ],
  rulesZh: [
    "首屏以轻盈的 #EDF0FF 淡靛蓝底色铺陈，中段切回 #FFFFFF 纯白内容画布，将高饱和 #4C65FF 皇家蓝收敛于主标题关键词、下载按钮与多端下载矩阵。",
    "主标题与卡片标题优先使用 #192945 深藏青而非死黑，60px 居中主标题保持 -0.02em 紧凑字距并配高可读冷灰说明文字。",
    "核心功能区直接陈列 4×2 真实钱包签名前模拟、余额变动与风险告警实景界面，用 16px 圆角浅框统一包裹。",
    "所有下载动作采用 12px 规整圆角按钮，文末以扩展、移动、桌面三端卡片分组降低用户安装决策成本。"
  ],
  antiAiRulesEn: [
    "NEVER drown a utility wallet landing page in pitch-black backgrounds, glowing cyan grids, or floating 3D metallic coins.",
    "NEVER replace real transaction-simulation UI previews with generic padlock icons or abstract blockchain node cartoons.",
    "NEVER apply multi-stop purple-pink-orange rainbow gradients to primary Download buttons; stick to crisp solid #4C65FF royal blue.",
    "NEVER hide audit transparency; surface SlowMist, Least Authority, and open-source GitHub trust signals right beside download actions."
  ],
  antiAiRulesZh: [
    "严禁把实用安全钱包做成纯黑背景配霓虹青紫光效或悬浮 3D 金属代币的俗套加密模版。",
    "严禁用空洞的挂锁矢量插画或抽象节点连线图替代真实的交易签名前模拟与风险拦截界面截图。",
    "严禁给主下载按钮套用紫粉橙多色彩虹渐变，始终保持干净利落的实心 #4C65FF 皇家蓝。",
    "严禁把安全审计信息藏进不起眼角落，须在首屏信任条与页脚清晰呈现开源代码库与审计机构背书。"
  ],
  scraped: rabbyScrapedData
};
