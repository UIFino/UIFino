import type { CatalogBrandSpec } from "@/core/design-md";
import { phaseDevScrapedData } from "./scraped";

export const phaseDevSpec: CatalogBrandSpec = {
  id: "phase-dev",
  slug: "phase.dev",
  siteUrl: "https://phase.dev",
  name: "Phase",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/phase-dev/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 2048 2048" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M858.55 1649.97L792.324 1974.43L866.973 1989.67L933.275 1664.84C962.927 1668.95 993.215 1671.08 1024 1671.08C1385.19 1671.08 1678 1378.27 1678 1017.08C1678 714.831 1472.97 460.472 1194.4 385.499L1258.14 73.2368L1183.49 58L1119.8 370.044C1088.53 365.454 1056.54 363.078 1024 363.078C662.806 363.078 370 655.883 370 1017.08C370 1321.11 577.465 1576.69 858.55 1649.97ZM962.067 1523.77C982.368 1526.23 1003.04 1527.49 1024 1527.49C1305.89 1527.49 1534.41 1298.97 1534.41 1017.08C1534.41 784.318 1378.61 587.947 1165.61 526.563L962.067 1523.77ZM1091.02 511.024L887.326 1508.99C671.798 1449.23 513.586 1251.63 513.586 1017.08C513.586 735.183 742.106 506.663 1024 506.663C1046.72 506.663 1069.09 508.147 1091.02 511.024Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Open-Source Secrets Manager",
  category: "Security",
  tags: ["security", "secrets", "dark", "emerald", "monospace", "open-source", "ai-agents"],
  shortTagsZh: ["密钥管理", "曜黑翡翠", "等宽导航", "开源安全"],
  shortTagsEn: ["Secrets Vault", "Obsidian Mint", "Mono Nav", "Open Source"],
  goodForZh: ["开发者安全", "密钥控制台", "开源工具站", "合规工程页"],
  goodForEn: ["Dev Security", "Secrets Tools", "Open Source", "CLI Dashboards"],
  notForZh: ["温暖生活方式", "儿童教育站", "时尚画报风"],
  notForEn: ["Warm Lifestyle", "Kids Learning", "Fashion Zines"],
  summaryZh:
    "以深曜黑画布（#09090B 占 84.4%）和 #27272A 精细描边构筑冷静工程秩序，仅在首屏微光、状态胶囊与关键操作上点缀翡翠绿（#34D399），配合宽字距 JetBrains Mono 导航呈现硬核开源安全质感。",
  summaryEn:
    "An obsidian canvas (#09090B at 84.4%) structured by crisp #27272A hairlines, accented sparingly with emerald (#34D399) hero glow, signal pills, and wide-tracked JetBrains Mono navigation for an open-source security tool feel.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "obsidian-emerald-secrets-vault",
  ctaLabel: "Get started free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F5",
    elevated: "#ECFDF5",
    border: "#E4E4E7",
    ink: "#09090B",
    muted: "#52525B",
    accent: "#047857",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#09090B",
    surface: "#171717",
    elevated: "#18181B",
    border: "#27272A",
    ink: "#F4F4F5",
    muted: "#A1A1AA",
    accent: "#34D399",
    accentFg: "#09090B"
  },
  rules: [
    "Anchor the dark UI strictly on obsidian #09090B with #171717 cards separated by 1px #27272A hairlines instead of heavy drop shadows.",
    "Reserve emerald #34D399 exclusively for the soft hero radial glow, live secret status chips, and primary conversion triggers with dark #09090B ink.",
    "Pair tight-tracked 500-weight Inter headlines (48px / 30px) with wide-tracked (+0.12em) JetBrains Mono navigation and release-version labels.",
    "Keep console previews, CLI snippets, and pricing comparison rows aligned to a disciplined 1200px grid with generous vertical breathing room."
  ],
  rulesZh: [
    "深色界面严守 #09090B 曜石黑底与 #171717 卡片层，以 1px #27272A 细线描边替代厚重阴影。",
    "翡翠绿（#34D399）仅用于首屏柔光、实时状态胶囊与核心主按钮，亮绿按钮必须配深曜黑（#09090B）前景字保证高对比度。",
    "以紧凑 500 字重 Inter 标题（48px / 30px）搭配宽字距（+0.12em）JetBrains Mono 导航与版本日期标签。",
    "控制台演示、CLI 代码块与定价对比行严格对齐 1200px 容器网格并留出克制的纵向呼吸间距。"
  ],
  antiAiRulesEn: [
    "NEVER drown the dark canvas in glowing neon green borders or Matrix-style falling code tropes.",
    "NEVER put white text on #34D399 emerald buttons; always pair bright mint fills with deep #09090B ink.",
    "NEVER inflate hero headings to heavy 800-weight all-caps slogans; keep calm 500-weight sentence case.",
    "NEVER clutter changelog timelines with multicolored badges; preserve quiet monospace timestamps and hairline dividers."
  ],
  antiAiRulesZh: [
    "严禁在暗底上铺满发光霓虹绿粗框或黑客帝国式字符雨噱头。",
    "严禁在 #34D399 亮翡翠绿按钮上使用白字导致对比度发虚，必须配 #09090B 深色文字。",
    "严禁把首屏主标拉成 800 超粗全大写叫卖口号，保持 500 字重沉稳句首大写。",
    "严禁在更新日志时间线堆砌五颜六色的标签胶囊，保留克制的等宽日期与细分割线。"
  ],
  scraped: phaseDevScrapedData
};
