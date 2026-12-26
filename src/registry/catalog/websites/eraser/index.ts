import type { CatalogBrandSpec } from "@/core/design-md";
import { eraserScrapedData } from "./scraped";

export const eraserSpec: CatalogBrandSpec = {
  id: "eraser",
  slug: "eraser.io",
  siteUrl: "https://www.eraser.io",
  name: "Eraser",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/eraser/cover.webp",
  logoUrl: "/catalog/eraser/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "architecture", "diagrams", "monochrome", "drafting"],
  shortTagsZh: ["桌面网站", "效率办公", "图纸白底", "极简炭黑"],
  shortTagsEn: ["Website", "Productivity", "Drafting Light", "Monochrome"],
  goodForZh: ["架构画板", "技术绘图", "工程评审", "系统文档"],
  goodForEn: ["Arch Canvas", "Tech Diagrams", "Eng Review", "System Docs"],
  notForZh: ["娱乐综艺", "美食电商", "霓虹潮牌"],
  notForEn: ["Variety Media", "Food Retail", "Neon Apparel"],
  summaryZh:
    "采用制图纸般温润的暖米白底（#FCFBF9）与纯净白画布（#FFFFFF），搭配 -0.045em 紧字距 78px Inter 粗标题、#171717 炭黑按钮及等宽 CMDB 元数据标签，尽显工程图纸的理性克制。",
  summaryEn:
    "Drafting-paper aesthetic combining warm alabaster (#FCFBF9), pure white panels (#FFFFFF), tight -0.045em 78px Inter display type, #171717 obsidian CTAs, and crisp monospace technical node labels.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.045em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try Eraser free",
  light: {
    canvas: "#FCFBF9",
    surface: "#FFFFFF",
    elevated: "#F6F3FF",
    border: "#ECECEC",
    ink: "#242424",
    muted: "#595959",
    accent: "#171717",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1A1A1A",
    elevated: "#242424",
    border: "#333333",
    ink: "#FCFBF9",
    muted: "#A8A8A8",
    accent: "#F6F3FF",
    accentFg: "#171717"
  },
  rules: [
    "Anchor >= 94% of viewport area on warm drafting-paper neutrals (#FCFBF9 canvas and #FFFFFF panels).",
    "Use #171717 monochrome buttons and #242424 ink with ultra-fine #ECECEC / #F1F1F1 borders instead of loud brand fills.",
    "Pair tightly tracked Inter display headings (78px / 44px semibold) with small uppercase JetBrains Mono technical tags.",
    "Keep architectural diagram containers flat and crisp with restrained 8px–12px corners and barely-there shadows."
  ],
  rulesZh: [
    "全站 94% 以上面积保持制图纸暖米白（#FCFBF9）与纯白（#FFFFFF）中性基底。",
    "主按钮与核心文字收敛于 #171717 / #242424 单色体系，以 #ECECEC / #F1F1F1 极细线框定层次。",
    "紧密负字距 Inter 标题（78px / 44px）搭配精致大写 JetBrains Mono 技术标签，传递专业工程感。",
    "架构图示卡片保持扁平克制，仅用 8px–12px 圆角与微弱阴影避免浮夸立体效果。"
  ],
  antiAiRulesEn: [
    "NEVER paint Eraser's architectural drafting canvas with saturated purple-pink AI gradients.",
    "NEVER inflate subtle drafting hairlines into thick dark borders or glowing glass cards.",
    "NEVER replace real cloud/CMDB architecture diagrams with generic hand-drawn cartoons.",
    "NEVER introduce competing accent colors across pricing tiers; preserve monochrome editorial clarity."
  ],
  antiAiRulesZh: [
    "严禁在制图纸般的理性画布上铺设高饱和粉紫 AI 弥散渐变。",
    "严禁将精致细线框加粗成厚重黑框或强发光毛玻璃卡片。",
    "严禁用泛化卡通插画取代真实的云架构与 CMDB 拓扑图示。",
    "严禁在定价档位中混入杂乱强调色，务必维持单色编辑秩序。"
  ],
  scraped: eraserScrapedData
};
