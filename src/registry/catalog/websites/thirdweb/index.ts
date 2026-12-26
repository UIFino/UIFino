import type { CatalogBrandSpec } from "@/core/design-md";
import { thirdwebScrapedData } from "./scraped";

export const thirdwebSpec: CatalogBrandSpec = {
  id: "thirdweb",
  slug: "thirdweb.com",
  siteUrl: "https://thirdweb.com",
  name: "thirdweb",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/thirdweb/cover.webp",
  logoUrl: "/catalog/thirdweb/logo.png",
  platformLabel: "Web · Crypto",
  category: "Crypto",
  tags: ["dark", "web3-infra", "ai-agents", "obsidian", "magenta-accent", "bento"],
  shortTagsZh: ["链上基建", "纯黑暗房", "电光洋红", "双列卡片"],
  shortTagsEn: ["Web3 Infra", "Obsidian", "Magenta", "Dark Bento"],
  goodForZh: ["开发者平台", "智能代理站", "暗调定价页", "api工具站"],
  goodForEn: ["Dev Platforms", "Agent Infra", "Dark Pricing", "API Products"],
  notForZh: ["母婴生活店", "田园博客站", "传统纸媒网"],
  notForEn: ["Baby Care", "Pastel Blogs", "Print Zines"],
  summaryZh:
    "以纯粹 #000000 极黑画布与 #0F0F0F 细框暗面 Bento 卡片承载 AI 代理与 Web3 支付基建，仅借 #F213A4 电光洋红与 #2663EB 钴蓝按钮点亮视觉焦点。",
  summaryEn:
    "Builds a razor-sharp #000000 obsidian platform for AI agents and Web3 payments using `1px solid #262626` dark bento cards punctuated by #F213A4 magenta and #2663EB cobalt triggers.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "obsidian-magenta-web3-agent-infra",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F4",
    border: "#E0E0E5",
    ink: "#0A0A0A",
    muted: "#5C5C66",
    accent: "#C80D87",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0F0F0F",
    elevated: "#1A1A1A",
    border: "#262626",
    ink: "#F5F5F5",
    muted: "#A3A3A3",
    accent: "#C80D87",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor the dark UI on pure #000000 canvas with #0F0F0F elevated cards separated solely by crisp `1px solid #262626` borders.",
    "Reserve electric magenta #F213A4 strictly for hero CTAs and brand glow marks; pair featured pricing tiers with restrained #2663EB cobalt buttons.",
    "Set headings in semibold `Inter` (`32px–48px`) with aggressive `-0.03em` to `-0.04em` tracking for sharp modern engineering poise.",
    "Display partner ecosystems (Safe, Animoca, Coinbase) in flat monochrome strips so logos support authority without clutter."
  ],
  rulesZh: [
    "主体画布保持纯粹 #000000 极黑底与 #0F0F0F 面板，仅用 1px #262626 细描边切分空间层级。",
    "电光洋红 #F213A4 克制用于徽标与首屏主按钮，定价主力方案辅以干净钴蓝 #2663EB 触发钮。",
    "标题选用 600 字重 Inter（32px～48px）配合 -0.03em～-0.04em 紧字距，打造精密工程气质。",
    "合作伙伴墙（Safe、Animoca、Coinbase）严格去色单色排版，避免花哨喧宾夺主。"
  ],
  antiAiRulesEn: [
    "NEVER smear heavy neon pink halos across entire card grids or text blocks.",
    "NEVER substitute the stark pure-black canvas with muddy blue-purple SaaS gradients.",
    "NEVER overload the centered multi-auth login card with marketing sidebars or distracting promos.",
    "NEVER round clean technical bento cards into bubbly shadowed pills."
  ],
  antiAiRulesZh: [
    "严禁把荧光粉光晕涂满整个卡片背景或长段正文。",
    "严禁将纯黑画布替换成平庸的灰蓝紫 SaaS 渐变。",
    "严禁在居中极简认证卡片旁堆砌干扰性营销广告。",
    "严禁给克制硬朗的 Bento 卡片叠加厚重模糊投影。"
  ],
  scraped: thirdwebScrapedData
};
