import type { CatalogBrandSpec } from "@/core/design-md";
import { atipoFoundryScrapedData } from "./scraped";

export const atipoFoundrySpec: CatalogBrandSpec = {
  id: "atipo-foundry",
  slug: "atipofoundry.com",
  siteUrl: "https://www.atipofoundry.com",
  name: "atipo foundry",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/atipo-foundry/cover.webp",
  logoUrl: "/catalog/atipo-foundry/logo.png",
  platformLabel: "Web · Independent Digital Type Foundry",
  category: "Design",
  tags: ["design", "typography", "foundry", "monochrome", "swiss", "minimal"],
  shortTagsZh: ["独立铸字厂", "暖米印艺纸", "纯粹黑细线", "零圆角标本"],
  shortTagsEn: ["Type Foundry", "Warm Paper", "Black Rules", "Zero Radius"],
  goodForZh: ["字体样本站", "设计工作室", "出版物索引", "极简档案库"],
  goodForEn: ["Type Foundries", "Design Studios", "Print Archives", "Minimal Lists"],
  notForZh: ["花哨游戏网", "电商促销页", "霓虹赛博风"],
  notForEn: ["Flashy Games", "Promo Shops", "Neon Cyber"],
  summaryZh:
    "西班牙独立数字铸字厂 atipo foundry 展现了极致的印刷品克制：全站 97.6% 由 #F9F8F6 暖米印艺纸与 52 条锐利 1px 纯黑横线构成，顶栏反白纯黑 60px，零圆角零投影零多余彩图，纯粹以几何字形本身的张力征服眼球。",
  summaryEn:
    "Independent Spanish type foundry distilled to pure print essentials: 97.6% warm #F9F8F6 ivory paper structured by 52 razor-sharp 1px #000000 rules beneath an inverse 60px black bar—zero shadows, zero radii, pure letterform craft.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "atipo",
    body: "atipo",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "0px", "0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-paper-swiss-monochrome-foundry",
  ctaLabel: "Try Fonts",
  light: {
    canvas: "#F9F8F6",
    surface: "#FFFFFF",
    elevated: "#EFEDE8",
    border: "#000000",
    ink: "#000000",
    muted: "#52504B",
    accent: "#000000",
    accentFg: "#F9F8F6"
  },
  dark: {
    canvas: "#12110F",
    surface: "#1C1B18",
    elevated: "#262420",
    border: "#47433B",
    ink: "#F9F8F6",
    muted: "#B5AFA6",
    accent: "#F9F8F6",
    accentFg: "#12110F"
  },
  rules: [
    "Stick relentlessly to warm #F9F8F6 paper and pure #000000 ink/rules—color belongs nowhere in the UI chrome.",
    "Anchor the top edge with a crisp 60px inverse black bar, keeping navigation down to bare functional links.",
    "Use 0px sharp corners and 1px solid #000000 horizontal dividers instead of floating cards or drop shadows.",
    "Give monumental typeface specimens full width so typographic silhouettes drive visual hierarchy."
  ],
  rulesZh: [
    "极致坚持 #F9F8F6 暖米纸底与纯黑 #000000 墨线体系，不在交互壳体中掺入多余色彩。",
    "顶部固定 60px 纯黑反白导航条，仅保留核心功能文字链接。",
    "全站坚持 0px 锐利直角与 1px 实线横格分隔，彻底摒弃悬浮圆角卡片与投影。",
    "把整幅宽度留给巨型字型样本展示，依靠字体骨架与尺度反差制造视觉冲击。"
  ],
  antiAiRulesEn: [
    "NEVER round specimen cards, add frosted glass, or sprinkle accent colors over this monochrome print system.",
    "NEVER drop below high contrast; keep #000000 rules sharp against #F9F8F6 warm ivory.",
    "NEVER replace real custom letterforms with decorative icons or generic stock photos.",
    "NEVER invert dark-mode accents with white-on-white; use #12110F ink on #F9F8F6 buttons."
  ],
  antiAiRulesZh: [
    "严禁为单色印刷标本系统添加圆角卡片、毛玻璃或跳脱彩色点缀。",
    "严禁弱化线条对比度，务必保持 #000000 黑线与 #F9F8F6 暖米纸面的锐利反差。",
    "严禁用装饰性图标或通用素材图掩盖字体本身的造型力量。",
    "严禁在暗模式暖白 #F9F8F6 按钮上使用浅色字，必须配深炭底色 #12110F。"
  ],
  scraped: atipoFoundryScrapedData
};
