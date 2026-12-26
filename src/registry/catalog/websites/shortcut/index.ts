import type { CatalogBrandSpec } from "@/core/design-md";
import { shortcutScrapedData } from "./scraped";

export const shortcutSpec: CatalogBrandSpec = {
  id: "shortcut",
  slug: "shortcut.com",
  siteUrl: "https://www.shortcut.com",
  name: "Shortcut",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/shortcut/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.78658 2L22.0466 2L15.5905 8.89299L21.9228 15.0351L15.399 22L1.0957 21.9965L7.57884 15.0747L1.27161 8.95722L7.78658 2ZM8.74305 16.2038L4.8355 20.3758L13.0465 20.3778L8.74305 16.2038ZM15.0198 20.0327L9.85175 15.0201L14.4818 10.0767L19.6499 15.0896L15.0198 20.0327ZM13.3177 8.94749L8.68754 13.8909L3.54441 8.90257L8.17421 3.95848L13.3177 8.94749ZM14.4264 7.76377L18.306 3.62162L10.156 3.62162L14.4264 7.76377Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Issue Tracking",
  category: "Productivity",
  tags: ["productivity", "deep-indigo", "warm-cream", "ai-agents", "agile"],
  shortTagsZh: ["桌面网站", "效率办公", "深靛首屏风", "电靛暖米"],
  shortTagsEn: ["Website", "Productivity", "Deep Indigo", "Warm Cream"],
  goodForZh: ["敏捷管理", "研发协作", "代理工作流", "指南文档"],
  goodForEn: ["Agile Tracking", "Engineering Ops", "Agent Workflows", "Guide Libraries"],
  notForZh: ["奢华时尚", "复古印刷", "生活社区"],
  notForEn: ["Luxury Fashion", "Vintage Print", "Lifestyle Apps"],
  summaryZh:
    "以深海靛蓝（#13153D / #08093F）强力统领首屏与代码模块，主体切入通透纯白（#FFFFFF）与暖米色（#F9F6F0）平衡冷感，配 8px 圆角电靛紫（#494BCB）主按钮，展现干练现代的软件项目管理美学。",
  summaryEn:
    "Commanding #13153D / #08093F deep-indigo hero and CLI bands balanced by bright #FFFFFF docs/pricing matrices, #F9F6F0 warm-cream reliefs, and crisp 8px #494BCB action buttons.",
  openFontAlt: "Plus Jakarta Sans + Inter + Geist Mono",
  fonts: {
    display: "Satoshi",
    body: "Inter Variable",
    mono: "Geist Mono Variable",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "8px", "10px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "deep-indigo-agile-tracker",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8FAFC",
    elevated: "#F9F6F0",
    border: "#E5E7EB",
    ink: "#08093F",
    muted: "#575B6B",
    accent: "#494BCB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#08093F",
    surface: "#13153D",
    elevated: "#1E2258",
    border: "#2E336E",
    ink: "#FFFFFF",
    muted: "#B4B7D6",
    accent: "#8A8CFF",
    accentFg: "#08093F"
  },
  rules: [
    "Anchor top hero, MCP developer console, and footer bands in rich deep indigo (#13153D / #08093F) rather than pure neutral black.",
    "Balance heavy indigo chapters with expansive #FFFFFF feature/pricing matrices and occasional #F9F6F0 warm-cream storytelling cards.",
    "Style primary buttons at 8px radius with electric indigo (#494BCB) fills and crisp white labels.",
    "Set confident 48px bold geometric headings (Plus Jakarta Sans alt) paired with Inter body copy and Geist Mono CLI instructions."
  ],
  rulesZh: [
    "在首屏、MCP 终端块与页脚采用深海靛蓝（#13153D / #08093F）建立品牌辨识度，避免单调纯黑。",
    "在正文、定价与指南区切换至通透纯白（#FFFFFF）并点缀暖米色（#F9F6F0），有效缓解高密冷感。",
    "主行动按钮统一采用 8px 圆角电靛紫（#494BCB）与纯白字。",
    "标题采用 48px 粗体几何无衬线（Plus Jakarta Sans 平替），正文配 Inter，命令行片段配 Geist Mono。"
  ],
  antiAiRulesEn: [
    "NEVER swap Shortcut's deep #13153D navy-indigo foundation for flat washed-out gray backgrounds.",
    "NEVER flood pricing tables and guide cards with neon purple glow gradients.",
    "NEVER replace crisp 8px buttons with overly bubbly full-pill buttons.",
    "NEVER omit the warm-cream #F9F6F0 pacing breaks in long agile landing flows."
  ],
  antiAiRulesZh: [
    "严禁用寡淡浅灰底替换标志性的 #13153D 深靛蓝首屏主基调。",
    "严禁在定价比较表与指南文档卡片铺满霓虹紫发光渐变。",
    "严禁把干练的 8px 按钮改成臃肿的全圆胶囊按钮。",
    "严禁忽略长页面中段起调节作用的 #F9F6F0 暖米色过渡带。"
  ],
  scraped: shortcutScrapedData
};
