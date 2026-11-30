import type { CatalogBrandSpec } from "@/core/design-md";
import { pulumiScrapedData } from "./scraped";

export const pulumiSpec: CatalogBrandSpec = {
  id: "pulumi",
  slug: "pulumi.com",
  siteUrl: "https://www.pulumi.com",
  name: "Pulumi",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pulumi/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 4L23 9V19L14 24L5 19V9L14 4Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M14 4V24M5 9L14 14L23 9" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · Multi-Language Infrastructure as Code",
  category: "Infra",
  tags: ["infra", "light", "violet", "iac", "framed-hero"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "白框深紫"],
  shortTagsEn: ["Website", "Infra", "Light-First", "White & Deep Violet"],
  goodForZh: ["云基建平台官网", "企业开发工具站", "IaC 文档门户", "深浅双反差首页"],
  goodForEn: ["Cloud Infra Platforms", "Enterprise DevTools", "IaC Portals", "Contrast-Framed Heroes"],
  notForZh: ["全黑极客终端站", "暖纸复古博客", "极简无色财务台"],
  notForEn: ["Pure Black Terminals", "Warm Paper Blogs", "Monochrome Ledgers"],
  summaryZh:
    "以洁净 #FFFFFF 纯白外框与 #F5F5FF 淡紫雾内容区形成高可读浅色主体，却在首屏果断嵌套一张 16px 圆角 #231F33 深紫黑电路主画框，配 60px 超紧凑负字距（-0.05em）薰衣草紫与纯白双色标题及 6px #5A30C5 皇家紫行动键，兼顾明快企业信赖与极客张力。",
  summaryEn:
    "Crisp #FFFFFF and #F5F5FF light shell anchored by a dramatic 16px-rounded #231F33 deep-violet framed hero card, ultra-tight (-0.05em) 60px lavender-white display copy, and sharp 6px #5A30C5 royal-violet CTAs.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "16px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 65],
  archetype: "framed-dark-hero-iac-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5FF",
    elevated: "#EDEBFB",
    border: "#E0DFE2",
    ink: "#2E2932",
    muted: "#56535A",
    accent: "#5A30C5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191625",
    surface: "#231F33",
    elevated: "#2E2942",
    border: "#423C59",
    ink: "#FFFFFF",
    muted: "#C4BFE0",
    accent: "#9077F3",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Establish a crisp white #FFFFFF chrome (65px navbar + logo wall + documentation sections) and place a single bold #231F33 rounded hero showcase container at the top of the page.",
    "Use high-contrast lavender (#A697FC) on the lead phrase and pure #FFFFFF on the second line inside dark #231F33 surfaces, set in tight-tracked (-0.05em) Inter 600.",
    "Standardize primary conversion buttons on 6px sharp corners filled in #5A30C5 royal violet with clean #FFFFFF labels across both light and dark blocks.",
    "Keep secondary light surfaces softly tinted in #F5F5FF lavender mist framed by 1px #E0DFE2 plum-gray borders."
  ],
  rulesZh: [
    "整体采用纯白 #FFFFFF 企业级清爽骨架（65px 顶栏 + 客户墙 + 特性区），仅在首屏嵌套一张 16px 圆角 #231F33 深紫黑主画框制造强烈视觉焦点。",
    "深紫黑主画框内采用 -0.05em 超紧负字距 Inter 600 标题，以 #A697FC 薰衣草紫与纯白分行呼应。",
    "全站主转化按钮统一使用 6px 利落圆角与 #5A30C5 皇家紫实心填色，横跨明暗区域保持一致的品牌识别。",
    "浅色次级卡片采用极柔 #F5F5FF 淡紫雾底配 1px #E0DFE2 浅紫灰细描边。"
  ],
  antiAiRulesEn: [
    "NEVER invert the entire page into dark mode; Pulumi's distinction comes from framing a rich #231F33 dark hero inside a bright #FFFFFF enterprise canvas.",
    "NEVER replace #5A30C5 royal violet with neon magenta or generic blue-purple rainbow gradients.",
    "NEVER inflate the crisp 6px buttons into oversized 9999px pills.",
    "NEVER drop the subtle plum undertone in #2E2932 / #56535A / #E0DFE2 neutrals."
  ],
  antiAiRulesZh: [
    "严禁把整站彻底反转为纯暗黑主题，Pulumi 的节奏美感来自亮白骨架嵌套深紫黑首屏画框的强烈反差。",
    "严禁把沉稳的 #5A30C5 皇家紫替换成廉价粉紫霓虹渐变。",
    "严禁将 6px 利落矩形按钮膨胀成大圆角胶囊。",
    "严禁把带微紫倾向的 #2E2932 / #56535A / #E0DFE2 中性色阶替换成毫无温度的默认冷灰。"
  ],
  scraped: pulumiScrapedData
};
