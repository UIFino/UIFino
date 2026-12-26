import type { CatalogBrandSpec } from "@/core/design-md";
import { semgrepScrapedData } from "./scraped";

export const semgrepSpec: CatalogBrandSpec = {
  id: "semgrep",
  slug: "semgrep.dev",
  siteUrl: "https://semgrep.dev",
  name: "Semgrep",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/semgrep/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M412 151.864C467.228 151.864 512 198.487 512 256C512 313.512 467.228 360.136 412 360.136C356.772 360.136 312 313.512 312 256C312.001 232.304 319.763 209.316 334.004 190.834C339.799 197.771 341.895 201.879 348 212.263H351.5C348.408 204.311 343.861 196.575 337.736 186.27C356.697 164.37 383.684 151.867 412 151.864ZM412 197.684C381.072 197.684 356 223.793 356 256C356 288.207 381.072 314.316 412 314.316C442.928 314.316 468 288.207 468 256C468 223.793 442.928 197.684 412 197.684Z" fill="#13BF95"/><path d="M256 151.864C200.772 151.864 156 198.488 156 256C156.008 279.683 163.768 302.655 178 321.127C178.042 321.073 178.07 321.031 178.111 320.977C178.124 320.993 178.136 321.01 178.148 321.026C179.109 319.769 180.032 318.482 180.936 317.18C185.133 311.457 188.036 306.658 190.863 299.395C191.117 298.816 191.375 298.239 191.619 297.654H195C194.276 300.765 193.26 303.815 192.006 306.906C189.211 313.149 185.736 319.797 182.205 325.765C182.148 325.861 182.104 325.945 182.047 326.041C200.988 347.743 227.839 360.122 256 360.136C284.161 360.122 311.012 347.743 329.953 326.041C329.896 325.945 329.852 325.861 329.795 325.765C326.264 319.797 322.789 313.149 319.994 306.906C318.74 303.815 317.724 300.765 317 297.654H320.381C320.625 298.239 320.883 298.816 321.137 299.395C323.964 306.658 326.867 311.457 331.064 317.18C331.968 318.482 332.891 319.769 333.852 321.026C333.864 321.01 333.876 320.993 333.889 320.977C333.93 321.031 333.958 321.073 334 321.127C348.232 302.655 355.992 279.683 356 256C356 198.488 311.228 151.864 256 151.864ZM256 197.684C286.928 197.684 312 223.793 312 256C312 288.207 286.928 314.316 256 314.316C225.072 314.316 200 288.207 200 256C200 254.994 200.024 253.994 200.072 253C201.572 222.188 226.039 197.684 256 197.684Z" fill="#13BF95"/><path d="M100 151.864C44.7715 151.864 0 198.487 0 256C0 313.512 44.7715 360.136 100 360.136C155.228 360.136 200 313.512 200 256C199.999 232.304 192.237 209.316 177.996 190.834C172.201 197.771 170.105 201.879 164 212.263H160.5C163.592 204.311 168.139 196.575 174.264 186.27C155.303 164.37 128.316 151.867 100 151.864ZM100 197.684C130.928 197.684 156 223.793 156 256C156 288.207 130.928 314.316 100 314.316C69.0721 314.316 44 288.207 44 256C44 223.793 69.0721 197.684 100 197.684Z" fill="#13BF95"/></svg>',
  platformLabel: "Web · Code Security",
  category: "Security",
  tags: ["security", "sast", "sage-mint", "light", "developer"],
  shortTagsZh: ["安全合规", "代码扫描", "鼠尾薄荷", "翠绿松调"],
  shortTagsEn: ["Security", "SAST", "Sage Mint", "Pine & Emerald"],
  goodForZh: ["代码扫描官网", "开源安全工具", "开发者定价表", "分屏登录页"],
  goodForEn: ["Code Security Sites", "Open-Source AppSec", "Dev Pricing Matrices", "Split SSO Login"],
  notForZh: ["重奢时尚站", "暗黑娱乐站", "儿童游戏页"],
  notForEn: ["Luxury Fashion Houses", "Dark Gaming Portals", "Kids Arcade Sites"],
  summaryZh:
    "以温润鼠尾草薄荷（#DEEDE8）与纯净白（#FFFFFF）替代传统冷峻安全黑底，配深松绿（#314944）标题字色、-0.06em 紧凑 60px Inter 排版与高辨识度亮翠绿（#13BF95）三环品牌标，展现冷静克制的开发者安全美学。",
  summaryEn:
    "Refreshes security UI by pairing calming sage-mint (#DEEDE8) and pure white (#FFFFFF) surfaces with deep pine ink (#314944), tight -0.06em 60px Inter headlines, and a bright emerald (#13BF95) three-ring mark.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.06em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "sage-mint-code-security",
  ctaLabel: "Start Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#DEEDE8",
    elevated: "#F3F6F6",
    border: "#C8DDD6",
    ink: "#212529",
    muted: "#4F6B64",
    accent: "#13BF95",
    accentFg: "#0F241F"
  },
  dark: {
    canvas: "#141D1B",
    surface: "#1F2B28",
    elevated: "#2A3835",
    border: "#3D524D",
    ink: "#F2F7F5",
    muted: "#9EADAA",
    accent: "#2ACFA6",
    accentFg: "#0F241F"
  },
  rules: [
    "Anchor the light aesthetic on generous pure #FFFFFF and sage-mint (#DEEDE8) zones, saving deep pine-slate (#384240) strictly for the footer, login showcase panel, and high-contrast banners.",
    "Set hero H1 at 60px regular 400-weight Inter with aggressive -0.06em tracking in pine forest (#314944) rather than heavy bold black type.",
    "Pair bright emerald (#13BF95 / #2ACFA6) actions strictly with deep #0F241F pine-black ink (>= 6.8:1 contrast), never washed-out white text.",
    "Use subtle 1px sage-tinted borders (#C8DDD6) and clean 8px–12px corners so dense 4-column security matrices remain calm and scannable."
  ],
  rulesZh: [
    "浅色基调以大面积纯白（#FFFFFF）与鼠尾草薄荷（#DEEDE8）铺陈，深灰松绿（#384240）严格收敛于页脚、登录右栏与重点反差横幅。",
    "首屏主标题选用 60px 400 轻常规字重 Inter 并收紧字距至 -0.06em，配松林深绿（#314944）形成不同于常规粗黑标题的冷静气质。",
    "亮翠绿按钮（#13BF95 / #2ACFA6）必须搭配深松黑文字（#0F241F），确保 6.8:1 以上高可读对比度，严禁配白字融底。",
    "全站保持 1px 薄荷灰细边框（#C8DDD6）与 8px～12px 克制圆角，让四列安全扫描对比矩阵依旧清透易读。"
  ],
  antiAiRulesEn: [
    "NEVER set white text on bright #13BF95 or #2ACFA6 emerald buttons; always pair emerald surfaces with #0F241F deep ink.",
    "NEVER convert Semgrep's calm botanical sage-mint palette into sinister black-and-neon-red hacker aesthetics.",
    "NEVER pile heavy dark drop-shadows onto feature cards; rely on #DEEDE8 vs. #FFFFFF value shifts and 1px #C8DDD6 hairlines.",
    "NEVER substitute heavy 800-weight shouting display fonts for the poised 400-weight tight-tracked Inter hierarchy."
  ],
  antiAiRulesZh: [
    "严禁在 #13BF95 或 #2ACFA6 亮翠绿按钮上放白色文字，必须用 #0F241F 深松黑字保证可读性。",
    "严禁把温润舒缓的鼠尾草薄荷安全美学魔改成阴暗红黑霓虹黑客风。",
    "严禁给功能卡片叠加厚重发脏的投影，靠 #DEEDE8 与 #FFFFFF 底色差及 1px 细边拉开层次。",
    "严禁用粗重 800 字重大标题替代原本轻盈克制的 400 字重紧字距 Inter 排版节奏。"
  ],
  scraped: semgrepScrapedData
};
