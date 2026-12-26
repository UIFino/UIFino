import type { CatalogBrandSpec } from "@/core/design-md";
import { crispScrapedData } from "./scraped";

export const crispSpec: CatalogBrandSpec = {
  id: "crisp",
  slug: "crisp.chat",
  siteUrl: "https://crisp.chat",
  name: "Crisp",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/crisp/cover.webp",
  logoUrl: "/catalog/crisp/logo.png",
  platformLabel: "Web · AI Customer Support",
  category: "Enterprise",
  tags: ["enterprise", "customer-support", "sky-blue", "cobalt", "crm"],
  shortTagsZh: ["企业服务", "智能客服", "晴空天蓝", "皇室蓝框"],
  shortTagsEn: ["Enterprise", "AI Support", "Sky Blue", "Cobalt CRM"],
  goodForZh: ["企业客服官网", "多渠道工作台", "软件定价页", "工单协作平台"],
  goodForEn: ["Support SaaS", "Shared Inboxes", "Pricing Tables", "CRM Platforms"],
  notForZh: ["暗黑朋克风", "奢侈品画册", "重文本学术站"],
  notForEn: ["Dark Cyberpunk", "Luxury Lookbooks", "Dense Academia"],
  summaryZh:
    "以轻快晴空蓝（#71B9ED）首屏与纯白（#FFFFFF）多栏画布构建高亲和力客服 SaaS 体验，配合皇室蓝（#0D66E9）功能容器、1px 淡雾灰描边（#EAECF5）以及深墨海军蓝（#050C23）转化横幅，兼顾明朗呼吸感与专业多渠道信息密度。",
  summaryEn:
    "Combines an airy sky-blue (#71B9ED) hero and pure white (#FFFFFF) canvas with cobalt (#0D66E9) showcase blocks, crisp #EAECF5 hairline cards, and a deep navy (#050C23) closing banner for approachable yet structured B2B customer support.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Crisp Aeonik Pro Bold",
    body: "Crisp Aeonik Pro Regular",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "sky-blue-cobalt-support-hub",
  ctaLabel: "Use Crisp for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8FC",
    elevated: "#FCFCFD",
    border: "#EAECF5",
    ink: "#19253B",
    muted: "#525D73",
    accent: "#0D66E9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#050C23",
    surface: "#0F1938",
    elevated: "#17254D",
    border: "#2A3B66",
    ink: "#FFFFFF",
    muted: "#B4C2DC",
    accent: "#69ABF8",
    accentFg: "#050C23"
  },
  rules: [
    "Anchor the top fold in sunlit sky blue (#71B9ED) before dropping into crisp #FFFFFF and #FCFCFD reading lanes.",
    "Use high-saturation cobalt (#0D66E9) sparingly for primary buttons and the flagship unified-inbox callout with pure #FFFFFF ink.",
    "Separate feature cards, workflow nodes, and pricing cells using clean 1px #EAECF5 mist borders rather than drop shadows.",
    "Bookend the page with a single midnight-navy (#050C23) conversion card right above the bright white 5-column sitemap."
  ],
  rulesZh: [
    "首屏采用明亮晴空蓝（#71B9ED）制造清爽第一印象，主体长卷回归 #FFFFFF 与 #FCFCFD 浅冷白阅读道。",
    "皇室蓝（#0D66E9）克制集中于主注册按钮与核心收件箱焦点模块，统一搭配纯白前景字确保高对比。",
    "功能卡、流程节点与定价对比表均以 1px #EAECF5 淡雾灰细框区分层级，避免厚重黑投影。",
    "页面底部以一块深墨海军蓝（#050C23）行动卡过渡至清爽白底五列目录与天空蓝插画收尾。"
  ],
  antiAiRulesEn: [
    "NEVER drown mid-page copy in heavy sky-blue gradients; reserve #71B9ED for hero and footer artwork.",
    "NEVER put dark text on #0D66E9 cobalt buttons or white text on #69ABF8 light azure dark-mode CTAs.",
    "NEVER replace crisp 1px #EAECF5 card outlines with loud glowing purple neon halos.",
    "NEVER clutter the unified inbox mockup with tiny illegible badges or rainbow gradients."
  ],
  antiAiRulesZh: [
    "严禁在长篇正文区铺设厚重天蓝渐变底色，#71B9ED 仅保留于首屏与页脚插画。",
    "严禁在皇室蓝（#0D66E9）主按钮用深字或在暗色浅蓝（#69ABF8）按钮上用白字。",
    "严禁用浮夸紫粉霓虹外发光替换克制的 1px #EAECF5 细线卡片。",
    "严禁在产品界面示意图中堆砌过密难以辨认的彩虹小徽章。"
  ],
  scraped: crispScrapedData
};
