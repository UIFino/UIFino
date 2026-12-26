import type { CatalogBrandSpec } from "@/core/design-md";
import { foundryEthScrapedData } from "./scraped";

export const foundryEthSpec: CatalogBrandSpec = {
  id: "foundry-eth",
  slug: "getfoundry.sh",
  siteUrl: "https://getfoundry.sh",
  name: "Foundry",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/foundry-eth/cover.webp",
  logoUrl: "/catalog/foundry-eth/logo.png",
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["light", "ethereum", "rust-toolchain", "forge", "geist", "gold-accent"],
  shortTagsZh: ["合约工具", "暖纸白底", "熔金主色", "极简文档"],
  shortTagsEn: ["Smart Contracts", "Paper Light", "Forge Gold", "Clean Docs"],
  goodForZh: ["命令行工具", "链上开发框架", "技术指南站", "开源日志页"],
  goodForEn: ["CLI Toolchains", "Web3 Frameworks", "Dev Guides", "Changelog Sites"],
  notForZh: ["生活电商站", "社交短视频", "艺术摄影展"],
  notForEn: ["Lifestyle Shops", "Video Feeds", "Photo Galleries"],
  summaryZh:
    "由 Paradigm 推出的智能合约开发工具链官网：温润 #FAFAFA 纸白底与暗金铁砧版画形成鲜明记忆点，搭配 #F6B128 熔金按钮、Geist 字体排版及清晰的 Forge/Cast/Anvil/Chisel 四宫格导航。",
  summaryEn:
    "Paradigm's Ethereum smart-contract toolchain homepage balancing a calm #FAFAFA paper canvas and `Geist` typography against a bold dark-gold anvil banner and #F6B128 molten-gold CTAs.",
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
  archetype: "paper-anvil-ethereum-toolchain-docs",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#E9E9E9",
    ink: "#2B2B2B",
    muted: "#6B6B6F",
    accent: "#F6B128",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#11100E",
    surface: "#1A1815",
    elevated: "#25221D",
    border: "#343028",
    ink: "#F5F3EF",
    muted: "#A8A298",
    accent: "#F6B128",
    accentFg: "#000000"
  },
  rules: [
    "Anchor documentation and landing views on calm #FAFAFA off-white with crisp #FFFFFF `1px solid #E9E9E9` cards and zero ambient drop shadows.",
    "Always render #F6B128 molten-gold buttons with solid #000000 ink (`>11:1` contrast) to echo the dark-gold anvil brand mark.",
    "Pair tight-tracked `Geist` display headings (`24px–32px`, `500`, `-0.025em`) with `Geist Mono` CLI installation strips (`curl ... | bash && foundryup`).",
    "Present sub-tools (Forge, Cast, Anvil, Chisel) in balanced 2x2 hairline grids with concise one-line descriptions."
  ],
  rulesZh: [
    "主画布克制使用 #FAFAFA 暖纸白，所有卡片统一为 #FFFFFF 底配 1px #E9E9E9 细描边，彻底去除投影。",
    "所有 #F6B128 熔金强调按钮必须配 #000000 纯黑文字（对比度超 11:1），呼应铁砧版画视觉基因。",
    "标题采用 500 字重 Geist 字体与 -0.025em 紧字距，与 Geist Mono 单行安装脚本栏形成清晰工程师秩序。",
    "四大子工具（Forge、Cast、Anvil、Chisel）采用对称 2x2 网格卡片呈现，每张只保留一句核心职责。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on #F6B128 gold surfaces; high-contrast black ink is mandatory.",
    "NEVER dress a Rust smart-contract toolchain in glowing sci-fi neon purple or floating crypto coins.",
    "NEVER bloat focused documentation changelogs with marketing popups or video hero auto-play.",
    "NEVER add heavy shadows around hairline tool cards."
  ],
  antiAiRulesZh: [
    "严禁在 #F6B128 熔金底色上放置白字，必须使用 #000000 黑字确保锐利可读。",
    "严禁把硬核 Rust 智能合约工具链渲染成浮夸赛博紫霓虹或旋转金币。",
    "严禁在专注阅读的文档与更新日志页插入营销弹窗或自动播放视频。",
    "严禁为 1px 细线工具卡叠加厚重阴影。"
  ],
  scraped: foundryEthScrapedData
};
