import type { CatalogBrandSpec } from "@/core/design-md";
import { affineScrapedData } from "./scraped";

export const affineSpec: CatalogBrandSpec = {
  id: "affine",
  slug: "affine.pro",
  siteUrl: "https://affine.pro",
  name: "AFFiNE",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/affine/cover.webp",
  logoUrl: "/catalog/affine/logo.png",
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "workspace", "opensource", "whiteboard", "sky-blue"],
  shortTagsZh: ["桌面网站", "效率办公", "暖白画布", "天蓝点缀"],
  shortTagsEn: ["Website", "Productivity", "Warm White", "Sky Blue"],
  goodForZh: ["知识库页", "协作白板", "开源官网", "定价方案"],
  goodForEn: ["Knowledge Base", "Whiteboard App", "OSS Workspace", "SaaS Pricing"],
  notForZh: ["暗黑游戏", "金融交易", "奢侈品店"],
  notForEn: ["Dark Gaming", "Trading Desk", "Luxury Retail"],
  summaryZh:
    "温润暖白画布（#F8F8F7 / #FFFFFF）配 90px 极紧负字距（-0.07em）Inter 大字与清亮天蓝（#1E96EB）满幅页脚，融合文档、无限白板与数据库的开源本地优先协作工作台官网。",
  summaryEn:
    "Warm ivory canvas (#F8F8F7 / #FFFFFF) featuring towering 90px tight-tracked (-0.07em) Inter display headlines and a signature full-bleed #1E96EB sky-blue footer for an open-source workspace.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "-0.07em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try AFFiNE",
  light: {
    canvas: "#F8F8F7",
    surface: "#FFFFFF",
    elevated: "#F0F0EE",
    border: "#E5E5E5",
    ink: "#000000",
    muted: "#424149",
    accent: "#0E70C2",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141416",
    surface: "#1C1C20",
    elevated: "#26262C",
    border: "#34343C",
    ink: "#F8F8F7",
    muted: "#A6A6AE",
    accent: "#3AA8F5",
    accentFg: "#0A1520"
  },
  rules: [
    "Keep >= 88% of viewport area on warm alabaster neutrals (#F8F8F7 canvas, #FFFFFF surfaces) with subtle 10%-black 1px borders.",
    "Set hero H1 at expressive 90px Inter medium (500) with 1.00 line-height and aggressive -0.07em negative tracking.",
    "Reserve #1E96EB / #0E70C2 sky blue for keyword highlights, primary CTA buttons, and the iconic full-bleed footer.",
    "Pair light docs and whiteboard mockups with clean 8px–12px corners and whisper-light shadows rather than heavy bevels."
  ],
  rulesZh: [
    "全页 88% 以上保持暖米白与纯白基底（#F8F8F7 / #FFFFFF），辅以 10% 透明黑 1px 细线构建轻盈空间。",
    "首屏 H1 放大至 90px Inter 500 字重，行高 1.00 并施加 -0.07em 极紧负字距，突出工具自信感。",
    "天蓝色（品牌 #1E96EB、按钮深蓝 #0E70C2 确保 AA 对比）仅克制用于强调词、主按钮与满幅品牌页脚。",
    "文档与白板实景图保持 8px–12px 克制圆角与极浅投影，避免厚重拟物与杂乱装饰。"
  ],
  antiAiRulesEn: [
    "NEVER drown AFFiNE's airy warm-white canvas in loud purple-pink AI mesh gradients.",
    "NEVER place white text over bright pastel sky blue below AA contrast; deepen button fills to #0E70C2 in light mode.",
    "NEVER swap authentic merged docs/whiteboard UI previews for generic cartoon productivity illustrations.",
    "NEVER clutter pricing cards with glowing outer shadows; maintain crisp 1px #E5E5E5 hairline separation."
  ],
  antiAiRulesZh: [
    "严禁在暖白协作画布上铺设喧宾夺主的粉紫 AI 弥散光斑。",
    "严禁在过浅的天蓝底上强写白字，浅色模式主按钮加深至 #0E70C2 确保 >= 4.5:1 对比。",
    "严禁用卡通插画替代真实的文档与无限白板融合界面预览。",
    "严禁给定价卡叠加发光外阴影，保持 1px #E5E5E5 干净细线秩序。"
  ],
  scraped: affineScrapedData
};
