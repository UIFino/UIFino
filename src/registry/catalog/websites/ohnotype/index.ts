import type { CatalogBrandSpec } from "@/core/design-md";
import { ohnotypeScrapedData } from "./scraped";

export const ohnotypeSpec: CatalogBrandSpec = {
  id: "ohnotype",
  slug: "ohnotype.co",
  siteUrl: "https://ohnotype.co",
  name: "OH no Type Co.",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ohnotype/cover.webp",
  logoUrl: "/catalog/ohnotype/logo.svg",
  platformLabel: "Web · Type Foundry",
  category: "Design",
  tags: ["design", "type-foundry", "monochrome", "brutalist", "masonry"],
  shortTagsZh: ["桌面网站", "设计创意", "黑白瀑布流", "独立字体厂"],
  shortTagsEn: ["Website", "Design", "Mono Masonry", "Type Foundry"],
  goodForZh: ["字体工作室", "海报画册站", "实验排版站", "品牌档案墙"],
  goodForEn: ["Type Foundries", "Poster Zines", "Type Labs", "Archives"],
  notForZh: ["后台管理系统", "财务报表端", "医疗问诊页"],
  notForEn: ["SaaS Consoles", "Ledger Tools", "Clinical Care"],
  summaryZh:
    "加州独立字体厂 OH no Type Co. 的纯粹黑白瀑布流官网：95.6% 纯白（#FFFFFF）画布配合锐利纯黑（#000000）无圆角细框，零装饰彩色，让数十幅张扬复古与现代实验的字形海报密集绽放。",
  summaryEn:
    "California indie foundry OH no Type Co. strips the interface down to 95.6% #FFFFFF and 4.4% stark #000000 ink with crisp 0px borders, letting an endless masonry wall of bold custom letterform posters steal the entire spotlight.",
  openFontAlt: "Bricolage Grotesque + Inter + JetBrains Mono",
  fonts: {
    display: "Covik Sans",
    body: "Covik Sans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "0px", "0px", "0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "monochrome-specimen-masonry",
  ctaLabel: "Browse Fonts",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#FFFFFF",
    border: "#000000",
    ink: "#000000",
    muted: "#525252",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#171717",
    elevated: "#242424",
    border: "#FFFFFF",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#FFFFFF",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Keep the shell strictly black-and-white (#FFFFFF canvas, #000000 ink and 1px solid dividers) with 0px border-radius everywhere.",
    "Pack expressive typographic specimen cards tightly in a 3-column desktop masonry wall without nested shadows or marketing copy bloat.",
    "Let custom letterforms carry 100% of the visual drama—contrasting heavy black blocks directly against bright paper specimen tiles.",
    "Keep navigation ultra-minimal so visitors jump straight into browsing retail and variable typefaces."
  ],
  rulesZh: [
    "全局外壳严格限定纯白（#FFFFFF）与纯黑（#000000）及 1px 实线边框，全程 0px 无圆角。",
    "桌面端以紧凑三列瀑布流陈列海量字体样张海报，杜绝多余阴影与冗余营销文案。",
    "完全交由字形本身制造视觉戏剧感，黑白反色样张块直接交错产生韵律节奏。",
    "导航保持极致克制，让访客打开页面瞬间沉浸于零售与可变字体画册。"
  ],
  antiAiRulesEn: [
    "NEVER round specimen frames or soften stark 1px #000000 hairline borders with drop shadows.",
    "NEVER inject trendy purple/blue SaaS gradients into a classic ink-on-paper foundry wall.",
    "NEVER bury giant expressive type posters under cookie-cutter card badges or star ratings.",
    "NEVER weaken pure #000000 contrast into timid mid-grey placeholders."
  ],
  antiAiRulesZh: [
    "严禁给直角样张海报增加大圆角或模糊投影。",
    "严禁在黑白纸墨质感的字厂画册中塞入流行紫蓝渐变。",
    "严禁在张力十足的字形海报上叠加花哨标签徽章或评分图标。",
    "严禁把利落纯黑对比度弱化成温吞发灰的平庸色调。"
  ],
  scraped: ohnotypeScrapedData
};
