import type { CatalogBrandSpec } from "@/core/design-md";
import { plainScrapedData } from "./scraped";

export const plainSpec: CatalogBrandSpec = {
  id: "plain",
  slug: "plain.com",
  siteUrl: "https://www.plain.com",
  name: "Plain",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/plain/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"4\" width=\"11\" height=\"7\" rx=\"3.5\" fill=\"#1AD379\"/><rect x=\"3\" y=\"13\" width=\"18\" height=\"7\" rx=\"3.5\" fill=\"#193227\"/></svg>",
  platformLabel: "Web · B2B Support Infrastructure",
  category: "Productivity",
  tags: [
    "productivity",
    "light",
    "support",
    "forest-green",
    "b2b"
  ],
  shortTagsZh: [
    "纯白画布",
    "深松绿调",
    "工单工作台",
    "全圆胶囊"
  ],
  shortTagsEn: [
    "Crisp White",
    "Forest Green",
    "Support Workspace",
    "Pill CTAs"
  ],
  goodForZh: [
    "技术客服",
    "工单协作",
    "研发支持",
    "协作工作台"
  ],
  goodForEn: [
    "B2B Support",
    "Ticketing Tools",
    "Agent Workspaces",
    "Developer SaaS"
  ],
  notForZh: [
    "霓虹暗黑",
    "娱乐社交",
    "重电商促销"
  ],
  notForEn: [
    "Neon Gaming",
    "Consumer Social",
    "Heavy Retail"
  ],
  summaryZh: "纯净白底（#FFFFFF 占 75.4%）配深松绿全圆角胶囊主按钮（#193227）、暖石次级面（#F7F5F3）与 ABC Favorit 48px 紧字距标题，首屏叠加深色终端与 Sidekick 对话线程卡，奠定现代技术客服工具的理性秩序。",
  summaryEn: "Crisp white canvas (#FFFFFF at 75.4%) paired with deep forest-green pill CTAs (#193227), warm stone surfaces (#F7F5F3), and tight 48px ABC Favorit typography framing a layered terminal and Sidekick thread mockup.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "ABC Favorit Medium",
    body: "ABC Favorit Regular",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "8px",
    "12px",
    "16px",
    "9999px"
  ],
  defaultRadius: "12px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    56,
    72
  ],
  archetype: "editorial-saas",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F5F3",
    elevated: "#FBFBFA",
    border: "#E8E6E1",
    ink: "#252D2A",
    muted: "#636370",
    accent: "#193227",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A2414",
    surface: "#193227",
    elevated: "#28060E",
    border: "#2C5240",
    ink: "#FFFFFF",
    muted: "#9AF6BB",
    accent: "#1AD379",
    accentFg: "#0A2414"
  },
  rules: [
    "Keep 75%+ of the canvas crisp #FFFFFF accented by warm stone #F7F5F3 panels and deep forest #193227 narrative sections.",
    "Style primary action buttons as uppercase full-pill capsules (#193227 fill, #FFFFFF ink) paired with 1px outlined secondary pills.",
    "Set H1 at 48px/500 with -1px letter-spacing and H2 at 38px/500 (-0.75px tracking) in tight geometric sans-serif.",
    "Use layered realistic UI frames (dark terminal behind light support thread) with diffuse shadows rather than abstract illustrations."
  ],
  rulesZh: [
    "页面主画布保持 75% 以上纯白（#FFFFFF），穿插暖石（#F7F5F3）与深松绿（#193227）高对比叙述带。",
    "主行动按钮采用全大写圆角胶囊（#193227 实底配白字），次级按钮使用同尺寸 1px 深松绿细描边胶囊。",
    "H1 固定 48px/500（-1px 字距）、H2 为 38px/500（-0.75px 字距），呈现精准利落的 B2B 工程排版。",
    "首屏直接叠放暗色终端与纯白工单会话卡，用真实工作台界面替代抽象矢量插画。"
  ],
  antiAiRulesEn: [
    "NEVER swap Plain's #193227 forest green for generic #3B82F6 blue or purple AI mesh gradients.",
    "NEVER apply neon outer glows to product cards—keep soft neutral drop shadows on pure white.",
    "NEVER center-align the hero; preserve the asymmetric left-copy / right-layered-UI split.",
    "NEVER replace the warm oxblood #28060E and #F7F5F3 stone alternation with uniform dark SaaS gray."
  ],
  antiAiRulesZh: [
    "严禁把深松绿（#193227）替换成俗套 SaaS 蓝或紫色 AI 发光渐变。",
    "严禁给产品界面卡片加荧光外发光，只保留纯净白底上的柔和弥散投影。",
    "首屏严禁对称居中堆砌，需保持左文右叠层工作台的非对称视觉张力。",
    "严禁丢掉暖酒红（#28060E）与暖石浅灰（#F7F5F3）交替叙事板块，防止整站沦为单调白底模板。"
  ],
  scraped: plainScrapedData
};
