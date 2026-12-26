import type { CatalogBrandSpec } from "@/core/design-md";
import { sentineloneScrapedData } from "./scraped";

export const sentineloneSpec: CatalogBrandSpec = {
  id: "sentinelone",
  slug: "sentinelone.com",
  siteUrl: "https://www.sentinelone.com",
  name: "SentinelOne",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/sentinelone/cover.webp",
  logoUrl: "/catalog/sentinelone/logo.png",
  platformLabel: "Web · Security",
  category: "Security",
  tags: ["light", "cybersecurity", "ai-security", "electric-violet", "sharp-corners", "enterprise"],
  shortTagsZh: ["AI安全", "电光紫黑", "锐利直角", "评测背书"],
  shortTagsEn: ["AI Security", "Violet Dark", "Sharp Grid", "Enterprise"],
  goodForZh: ["安全平台站", "企业AI官网", "产品演示页", "权威报告墙"],
  goodForEn: ["Security Hub", "Enterprise AI", "Demo Landing", "Proof Wall"],
  notForZh: ["温馨美食站", "田园手工店", "圆润卡通页"],
  notForEn: ["Food Blogs", "Craft Shops", "Kids Playful"],
  summaryZh:
    "将企业级冷峻白底与 #0B0C1B / #140D33 深紫黑叙事剧场精准交错，全程坚持 0px 锐利直角并借 #6100FF 电光紫点燃高对比 CTA 与品牌记忆点。",
  summaryEn:
    "Alternates stark #FFFFFF enterprise proof bands with atmospheric #0B0C1B/#140D33 midnight-violet stages, enforcing crisp `0px` corners energized by high-contrast `#6100FF` electric violet triggers.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "sentinelSans",
    body: "sentinelSans",
    mono: "JetBrains Mono",
    tracking: "0px",
    serif: false
  },
  radiusScale: ["0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "midnight-violet-sharp-enterprise-security",
  ctaLabel: "Get a Demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#EFEFF4",
    border: "#E2E2EC",
    ink: "#080808",
    muted: "#5A5C76",
    accent: "#6100FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0C1B",
    surface: "#140D33",
    elevated: "#20164A",
    border: "#2E2558",
    ink: "#FFFFFF",
    muted: "#A6A8C2",
    accent: "#9A63FF",
    accentFg: "#0B0C1B"
  },
  rules: [
    "Alternate stark `#FFFFFF` capability/proof sections with deep `#0B0C1B` and `#140D33` midnight-violet hero stages.",
    "Preserve razor-sharp `0px` corners on buttons, tabs, proof cards, and dashboard frames to emphasize precision cybersecurity DNA.",
    "Anchor primary interactions in saturated `#6100FF` violet paired with crisp `#FFFFFF` text (8.27:1 WCAG AAA contrast).",
    "Frame analyst ratings (Gartner, IDC) cleanly inside airy bordered tiles using disciplined `#5A5C76` slate metadata."
  ],
  rulesZh: [
    "在纯净 #FFFFFF 能力评测区块与深邃 #0B0C1B / #140D33 紫黑主视觉幕布间大幅切换节奏。",
    "按钮、选项卡、报告卡与界面预览统一采用锐利 0px 直角，强化冷峻精密的网络安全气质。",
    "核心按钮统一采用高饱和 #6100FF 电光紫配纯白文字，确保达到 8.27:1 超高可读对比度。",
    "将 Gartner、IDC 等权威评级收拢进极细边框浅底网格中，以冷静 #5A5C76 灰紫字收敛视觉密度。"
  ],
  antiAiRulesEn: [
    "NEVER round crisp enterprise security CTAs into soft pill buttons.",
    "NEVER smear heavy neon purple glows behind dense white-ground body paragraphs.",
    "NEVER place dark text directly on saturated `#6100FF` violet fills.",
    "NEVER clutter analyst proof grids with flashy icons or conflicting accent hues."
  ],
  antiAiRulesZh: [
    "严禁把冷峻的直角安全平台按钮改成圆润胶囊造型。",
    "严禁在白底长段正文背后涂抹弥散荧光紫光晕。",
    "严禁在饱和 #6100FF 紫底上叠加低对比度暗色文字。",
    "严禁在权威评级墙内混入花哨杂色图标。"
  ],
  scraped: sentineloneScrapedData
};
