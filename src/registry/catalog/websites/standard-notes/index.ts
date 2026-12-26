import type { CatalogBrandSpec } from "@/core/design-md";
import { standardNotesScrapedData } from "./scraped";

export const standardNotesSpec: CatalogBrandSpec = {
  id: "standard-notes",
  slug: "standardnotes.com",
  siteUrl: "https://standardnotes.com",
  name: "Standard Notes",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/standard-notes/cover.webp",
  logoUrl: "/catalog/standard-notes/logo.png",
  platformLabel: "Web · Security",
  category: "Security",
  tags: ["light", "encrypted-notes", "privacy", "proton-family", "trust-blue", "clean-saas"],
  shortTagsZh: ["加密笔记", "清爽白底", "信任湛蓝", "端到端锁"],
  shortTagsEn: ["E2E Notes", "Cool Light", "Trust Blue", "Zero Trust"],
  goodForZh: ["隐私应用站", "笔记工具页", "安全订阅页", "开源文档站"],
  goodForEn: ["Privacy Apps", "Note Platforms", "Security SaaS", "OSS Showcases"],
  notForZh: ["重度游戏端", "霓虹潮牌店", "短视频社区"],
  notForEn: ["Heavy Gaming", "Neon Fashion", "Video Feeds"],
  summaryZh:
    "以清朗 #F8F9FC 冷白画布搭配厚重暗蓝雪山数字金库插画与克制 #086DD6 信任湛蓝，传递 Proton 生态下端到端加密笔记应用的沉稳可靠感。",
  summaryEn:
    "Combines an airy #F8F9FC cool-light canvas and disciplined #086DD6 trust-blue actions with moody dark-navy vault artwork for calm, end-to-end encrypted note-taking.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Lato",
    body: "Lato",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "cool-paper-trust-blue-encrypted-vault",
  ctaLabel: "Get Started",
  light: {
    canvas: "#F8F9FC",
    surface: "#FFFFFF",
    elevated: "#EEF1F6",
    border: "#CCD2DA",
    ink: "#181818",
    muted: "#5A626D",
    accent: "#086DD6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#081828",
    surface: "#0F2438",
    elevated: "#17324C",
    border: "#284766",
    ink: "#F4F7FB",
    muted: "#9EB2C7",
    accent: "#4DA3FF",
    accentFg: "#061423"
  },
  rules: [
    "Ground the interface in cool #F8F9FC off-white and crisp #FFFFFF plan cards framed by `1px solid #CCD2DA` hairlines with zero heavy shadows.",
    "Reserve #086DD6 trust blue for primary buttons, inline emphasis, and key longevity metrics (`100%`, `50 years`), keeping ink `#181818` and `#313944` calm and neutral.",
    "Punctuate light educational sections with occasional dark-navy vault illustrations so cryptographic strength feels tangible without intimidating readers.",
    "Keep pricing comparisons and FAQs spacious, scannable, and uncluttered by promotional popups."
  ],
  rulesZh: [
    "以清朗 #F8F9FC 冷白底与 #FFFFFF 纯白卡片为主体，配合 1px #CCD2DA 细线构建干净克制的阅读环境。",
    "#086DD6 信任湛蓝严格聚焦于主行动钮、链接强调与核心可信指标（100% 开源、50 年持久承诺）。",
    "在浅底说明区块之间穿插深海蓝金库插画，温和且具象地传达端到端零知识加密安全感。",
    "订阅方案矩阵与隐私 FAQ 保持宽裕行高与纯粹表格秩序，摒弃干扰性促销角标。"
  ],
  antiAiRulesEn: [
    "NEVER drown an encrypted note-taking app in aggressive hacker terminals, green code rain, or alarmist padlock spam.",
    "NEVER scatter unrestrained neon cyan glows across standard light-mode pricing tables.",
    "NEVER wrap clean comparison rows in heavy drop-shadowed cards.",
    "NEVER replace calm trust-blue hierarchy with rainbow gradient buttons."
  ],
  antiAiRulesZh: [
    "严禁将注重长期书写体验的加密笔记应用做成骇人的黑客代码雨或警报风。",
    "严禁在浅底订阅表上滥用刺眼的荧光青外发光。",
    "严禁给简洁的功能对比表格叠加厚重卡片阴影。",
    "严禁使用彩虹渐变按钮破坏稳重的信任湛蓝体系。"
  ],
  scraped: standardNotesScrapedData
};
