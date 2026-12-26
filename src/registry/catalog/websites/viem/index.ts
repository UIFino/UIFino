import type { CatalogBrandSpec } from "@/core/design-md";
import { viemScrapedData } from "./scraped";

export const viemSpec: CatalogBrandSpec = {
  id: "viem",
  slug: "viem.sh",
  siteUrl: "https://viem.sh",
  name: "Viem",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/viem/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 615 224" fill="none"><path d="M83.3 220.4L135.66 96.98C142.8 79.64 145.52 77.94 160.14 77.94V70.8H107.1V77.94C120.7 77.94 127.16 78.62 127.16 85.76C127.16 88.48 126.48 91.88 124.44 96.98L94.18 172.46L61.54 95.96C59.84 91.2 58.82 87.8 58.82 85.42C58.82 78.62 65.28 77.94 76.84 77.94V70.8H1.02V77.94C14.96 77.94 17 80.66 23.8 95.62L81.26 220.4H83.3ZM171.915 22.52C171.915 34.08 181.775 43.26 193.335 43.26C204.895 43.26 214.415 34.08 214.415 22.52C214.415 10.62 204.895 1.77999 193.335 1.77999C181.775 1.77999 171.915 10.62 171.915 22.52ZM175.995 96.3V191.5C175.995 208.16 172.595 209.86 157.295 209.86V217H231.075V209.86C215.775 209.86 212.375 208.16 212.375 191.5V70.8H157.295V77.94C172.595 77.94 175.995 79.64 175.995 96.3ZM298.103 76.58C316.123 76.58 324.623 93.92 325.643 118.06H264.783C267.503 90.86 280.423 76.58 298.103 76.58ZM359.303 187.76L354.883 183.68C345.703 195.92 334.483 201.36 320.203 201.36C287.223 201.36 264.103 171.44 264.103 130.3C264.103 128.94 264.103 127.58 264.103 126.56H356.923C356.923 98.34 338.223 67.4 299.123 67.4C263.763 67.4 229.763 101.06 229.763 145.94C229.763 189.8 262.743 220.4 302.863 220.4C324.623 220.4 346.043 209.18 359.303 187.76ZM434.132 209.86C418.832 209.86 415.432 208.16 415.432 191.5V104.8C421.212 93.92 430.732 86.78 442.292 86.78C459.972 86.78 468.812 98.34 468.812 122.82V191.5C468.812 208.16 465.412 209.86 450.112 209.86V217H523.892V209.86C508.252 209.86 504.852 208.16 504.852 191.5V117.04C504.852 113.64 504.512 109.9 504.172 106.84C508.932 95.96 519.132 86.78 531.712 86.78C549.732 86.78 558.572 98.34 558.572 122.82V191.5C558.572 208.16 555.172 209.86 539.872 209.86V217H613.652V209.86C598.012 209.86 594.612 208.16 594.612 191.5V117.04C594.612 89.84 581.692 67.4 550.752 67.4C525.932 67.4 509.272 86.44 503.152 100.38C498.392 81.34 485.472 67.4 460.992 67.4C438.212 67.4 422.232 83.72 415.432 97.32V70.8H360.352V77.94C375.652 77.94 379.052 79.64 379.052 96.3V191.5C379.052 208.16 375.652 209.86 360.352 209.86V217H434.132V209.86Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["light", "ethereum", "typescript", "docs", "geist", "amber-accent"],
  shortTagsZh: ["链上开发", "浅底文档", "琥珀橙点", "极简工程"],
  shortTagsEn: ["Ethereum SDK", "Light Docs", "Amber Accent", "Minimal Eng"],
  goodForZh: ["开源文档站", "链上工具库", "类型接口页", "开发者主页"],
  goodForEn: ["OSS Doc Sites", "Web3 Libraries", "TypeScript SDKs", "Dev Homepages"],
  notForZh: ["奢侈品画册", "社交信息流", "重游戏官网"],
  notForEn: ["Luxury Lookbooks", "Social Feeds", "Heavy Game Sites"],
  summaryZh:
    "以温润 #FAFAFA 纸白画布、克制 Geist 字体排印与 1px 浅灰描边构建出极具书卷工程感的以太坊 TypeScript 文档主页，并以高辨识度 #FF9318 琥珀橙主按钮点亮焦点。",
  summaryEn:
    "Refines Ethereum TypeScript tooling into an airy #FAFAFA editorial docs homepage driven by `Geist` typography, crisp 1px hairlines, and high-contrast #FF9318 amber CTAs.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "ui-monospace",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-paper-ethereum-sdk-docs",
  ctaLabel: "Get started",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#E9E9E9",
    ink: "#2B2B2B",
    muted: "#6B6B6F",
    accent: "#FF9318",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#0F0F11",
    surface: "#18181B",
    elevated: "#232327",
    border: "#2E2E33",
    ink: "#F4F4F5",
    muted: "#A1A1AA",
    accent: "#FF9318",
    accentFg: "#000000"
  },
  rules: [
    "Rest the layout on calm #FAFAFA paper off-white with pure #FFFFFF 1px-bordered code and feature cards, avoiding heavy shadows or gradients.",
    "Always pair #FF9318 amber CTAs with solid #000000 ink (`>9:1` contrast) to keep primary actions crisp and unmistakable.",
    "Set section headings in medium-weight `Geist` (`32px`, `500`, `-0.025em`) paired with `Geist Mono` install commands and inline syntax blocks.",
    "Display ecosystem sponsors in quiet, monochrome tiered rows so third-party logos never compete with the hero code example."
  ],
  rulesZh: [
    "全站以温润 #FAFAFA 纸白画布铺底，仅靠纯白 #FFFFFF 卡片与 1px #E9E9E9 细描边组织层级，零浮夸投影与渐变。",
    "所有 #FF9318 琥珀橙主按钮必须搭配 #000000 纯黑文字（对比度超 9:1），保障清晰锋利的可读性。",
    "章节标题统一采用 500 字重 Geist 字体（32px、-0.025em 紧字距），与 Geist Mono 安装命令及代码示例浑然一体。",
    "生态赞助商墙采用分级单色排版，克制衬托开源背书而绝不抢夺首屏代码示例焦点。"
  ],
  antiAiRulesEn: [
    "NEVER drown an Ethereum TypeScript SDK in dark cyber-purple neon tokens, floating 3D coins, or matrix rain.",
    "NEVER put white text on top of #FF9318 amber buttons; always use deep #000000 ink.",
    "NEVER bloat minimalist documentation grids with marketing carousels or animated glassmorphic hero blobs.",
    "NEVER clutter sponsor walls with colorful rainbow badges; keep ecosystem marks monochrome."
  ],
  antiAiRulesZh: [
    "严禁将以太坊 TypeScript 开发库包装成紫蓝赛博霓虹、悬浮 3D 金币或暗黑数据雨。",
    "严禁在 #FF9318 琥珀橙按钮上排白字，必须使用高对比 #000000 黑字。",
    "严禁在克制的文档网格中塞入营销轮播或毛玻璃背景光球。",
    "严禁给赞助商矩阵加上杂乱彩色底块，必须保持单色克制排版。"
  ],
  scraped: viemScrapedData
};
