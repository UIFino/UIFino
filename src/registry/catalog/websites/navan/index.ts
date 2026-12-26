import type { CatalogBrandSpec } from "@/core/design-md";
import { navanScrapedData } from "./scraped";

export const navanSpec: CatalogBrandSpec = {
  id: "navan",
  slug: "navan.com",
  siteUrl: "https://navan.com",
  name: "Navan",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/navan/cover.webp",
  logoSvg: '<svg width="90" height="20" viewBox="0 0 1026 231" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#a)" fill="currentColor"><path d="M197.1 227.2h-46.7c-2.6-149.1-9-185.6-29.4-185.6-27.9 0-52.5 84.2-79.4 185.6H0V3.2h45.8v102.4C65.3 44.8 88.3 0 127.7 0c57 0 66.5 69.8 69.4 227.2ZM426.9 227.2h-42.6c-42.5-39.7-80.6-70.4-104.3-70.4-10.2 0-16.3 6-18.9 18.3L250 227.2h-34.5C241.9 120 256 0 321.3 0c65.3 0 79.3 119.7 105.6 227.2Zm-154-103c2.6-.4 5.5-.7 8.4-.7 26.2 0 54.7 18 84.8 42.6-17-76.8-31-124.5-50.9-124.5-16.6 0-29.4 31.7-42.2 82.6ZM408.6 3.2H456c22.4 105 38 185.6 62 185.6S559.8 105 581.5 3.2H616c-26.6 107.2-40.3 227.2-103.7 227.2-63.3 0-77.4-120-103.7-227.2ZM809 227.2h-42.6c-42.6-39.7-80.6-70.4-104.3-70.4-10.3 0-16.3 6-18.9 18.3L632 227.2h-34.6C624 120 638.1 0 703.4 0S782.7 119.7 809 227.2Zm-154-103c2.6-.4 5.5-.7 8.4-.7 26.2 0 54.7 18 84.8 42.6-17-76.8-31-124.5-51-124.5-16.6 0-29.4 31.7-42.2 82.6ZM1025.3 227.2h-46.8c-2.5-149.1-9-185.6-29.4-185.6-27.8 0-52.5 84.2-79.4 185.6h-41.6V3.2H874v102.4C893.4 44.8 916.5 0 956 0c56.9 0 66.5 69.8 69.4 227.2Z"></path></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h1025.3v230.4H0z"></path></clipPath></defs></svg>',
  platformLabel: "Web · Travel & Expense",
  category: "Fintech",
  tags: ["fintech", "light", "royal-plum", "violet", "expense", "enterprise"],
  shortTagsZh: ["桌面网站", "金融支付", "皇家紫白", "差旅费控"],
  shortTagsEn: ["Website", "Fintech", "Royal Plum", "Expense SaaS"],
  goodForZh: ["差旅费控站", "企业卡平台", "报销自动化", "企业财税页"],
  goodForEn: ["Corporate Expense", "Business Travel", "Spend Management", "Enterprise Fintech"],
  notForZh: ["硬核极客端", "街头潮牌店", "儿童教育页"],
  notForEn: ["CLI Dev Tools", "Streetwear Shops", "Kids Education"],
  summaryZh:
    "以纯净白与浅薰衣草底板（#F5F3FA）为主体，顶部与底部由厚重 #15002C 深皇家紫锚定，主操作采用 #5A2AE8 电光紫，并辅以真实差旅摄影与暗黑 AI 助手舞台建立企业级可信度。",
  summaryEn:
    "Frames airy #FFFFFF and #F5F3FA lavender product chapters between a deep #15002C royal-plum banner and footer, uniting #5A2AE8 electric-violet CTAs with documentary travel photography.",
  openFontAlt: "Plus Jakarta Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "Sanomat",
    body: "Inter",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "royal-plum-corporate-expense",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F3FA",
    elevated: "#EDE7F8",
    border: "#E1D9F0",
    ink: "#15002C",
    muted: "#5A4B6E",
    accent: "#5A2AE8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#10041F",
    surface: "#1A0B2E",
    elevated: "#261240",
    border: "#351B57",
    ink: "#F7F5FC",
    muted: "#ADA0C4",
    accent: "#9F7FFF",
    accentFg: "#10041F"
  },
  rules: [
    "Use deep royal plum (#15002C) instead of flat neutral black for primary ink, AI feature stages, and the anchor footer.",
    "Reserve electric violet (#5A2AE8 in light, #9F7FFF with #10041F ink in dark) strictly for primary CTAs and focal card highlights.",
    "Pair warm documentary business-travel photography alongside crisp rounded-16px light-lavender UI product previews.",
    "Maintain generous vertical rhythm with alternating light white, lavender mist, and single dark AI demo chapters."
  ],
  rulesZh: [
    "采用深皇家紫 #15002C 替代死板纯黑作为主文字、AI 舞台与底部页脚基准色。",
    "电光紫（浅色 #5A2AE8 / 深色 #9F7FFF 配 #10041F 墨字）仅限主按钮与关键聚焦状态。",
    "将真实商务差旅纪实摄影与 16px 圆角浅薰衣草界面演示卡片有机结合。",
    "保持宽敞纵向呼吸，以纯白、淡紫灰与单段暗黑 AI 舞台形成清晰叙事节奏。"
  ],
  antiAiRulesEn: [
    "NEVER pair white text on light #9F7FFF dark-mode violet highlights.",
    "NEVER replace authentic executive and travel photography with generic 3D floating airplanes.",
    "NEVER turn the clean #F5F3FA lavender card grid into heavily shadowed multi-gradient glass panels.",
    "NEVER crowd the streamlined navigation bar with redundant secondary dropdown buttons."
  ],
  antiAiRulesZh: [
    "严禁在深色模式亮紫 #9F7FFF 高亮色上配白字，必须使用 #10041F 深紫墨字。",
    "严禁用廉价 3D 悬浮飞机插画取代真实商务差旅与客户访谈摄影。",
    "严禁给 #F5F3FA 浅薰衣草功能卡堆叠厚重阴影或多重渐变玻璃态。",
    "严禁在顶部导航栏塞入臃肿冗杂的重复二级操作按钮。"
  ],
  scraped: navanScrapedData
};
