import type { CatalogBrandSpec } from "@/core/design-md";
import { mintlifyScrapedData } from "./scraped";

export const mintlifySpec: CatalogBrandSpec = {
  id: "mintlify",
  slug: "mintlify.com",
  siteUrl: "https://mintlify.com",
  name: "Mintlify",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/mintlify/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.4725 9.60528V3.91396C18.4725 3.30323 17.977 2.81641 17.3754 2.81641H11.6867C10.7931 2.81641 9.90842 2.99342 9.08564 3.32977C8.26285 3.67497 7.51085 4.17064 6.88271 4.80793L6.83847 4.85219C6.00684 5.69305 5.41408 6.73749 5.11328 7.88815C5.65296 7.74653 6.2103 7.67572 6.76767 7.66687C8.25399 7.64916 9.71378 8.12713 10.8993 9.02111C11.9698 9.81771 12.7837 10.9153 13.2261 12.181C13.6861 13.4644 13.7392 14.8629 13.3942 16.1817C14.5354 15.8808 15.5883 15.2878 16.4288 14.4558L16.473 14.4115C17.1011 13.7831 17.6054 13.0307 17.9504 12.2075C18.2955 11.3844 18.4636 10.4993 18.4636 9.60528H18.4725Z" fill="#18E299"/><path d="M4.9434 9.50941C4.95221 7.76347 5.64849 6.08807 6.87361 4.83594L2.14058 9.57113C2.12296 9.58876 2.10532 9.59758 2.08769 9.61522C0.933084 10.7615 0.23681 12.2959 0.122231 13.9183C0.0164654 15.435 0.413078 16.934 1.2592 18.1862C1.33991 18.3056 1.5589 18.3449 1.68229 18.2303L4.58202 15.338C5.48985 14.4298 5.7719 13.0806 5.34002 11.8726C5.06679 11.1231 4.93459 10.3207 4.9434 9.50941Z" fill="#0C8C5E"/><path d="M16.4445 14.4121C15.5367 15.3027 14.3997 15.92 13.1658 16.1933C11.923 16.4667 10.6362 16.3873 9.43757 15.9641C9.43757 15.9641 9.42874 15.9641 9.41992 15.9641C8.21243 15.532 6.86394 15.8141 5.95612 16.7136L3.05634 19.6058C2.93295 19.7293 2.95057 19.9321 3.10041 20.0291C4.35197 20.8668 5.85035 21.2724 7.36632 21.1666C8.98806 21.052 10.5128 20.3553 11.6674 19.2002L11.7115 19.1561L16.4445 14.4209V14.4121Z" fill="#0C8C5E"/></svg>',
  platformLabel: "Web · AI-Native Docs Platform",
  category: "DevTools",
  tags: ["devtools", "light", "serif", "docs", "emerald"],
  shortTagsZh: ["纯白暖米", "刃口衬线", "翡翠流线", "三栏文档"],
  shortTagsEn: ["Ivory Light", "Flared Serif", "Emerald Wave", "3-Pane Docs"],
  goodForZh: ["技术文档", "知识平台", "接口门户", "浅色产品"],
  goodForEn: ["Tech Docs", "Knowledge Hubs", "API Portals", "Light SaaS"],
  notForZh: ["暗黑电竞", "重彩海报", "金融看板"],
  notForEn: ["Dark Gaming", "Loud Posters", "Trading Desks"],
  summaryZh:
    "纯白画布（#FFFFFF）与暖米白卡片（#F9F6F3）构筑极高阅读舒适度，以 50px 刃口衬线主标题、极简 4px 纯黑主按钮（#08090A）配细腻翡翠流线（#18E299 / #0C8C5E）与高保真三栏文档实景树立现代技术文档标杆。",
  summaryEn:
    "Airy pure-white (#FFFFFF) and warm-ivory (#F9F6F3) editorial system pairing 50px flared-serif headlines, crisp 4px #08090A CTAs, delicate emerald (#18E299/#0C8C5E) waves, and live 3-pane docs previews.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "arizonaFlare",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: true
  },
  radiusScale: ["4px", "8px", "10px", "14px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 36, 65, 96],
  archetype: "docs-portal",
  ctaLabel: "Get started >",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9F6F3",
    elevated: "#FAF8F5",
    border: "#F1F0EE",
    ink: "#08090A",
    muted: "#485450",
    accent: "#0A7B52",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0E0D",
    surface: "#121715",
    elevated: "#1A221F",
    border: "#25302C",
    ink: "#FFFFFF",
    muted: "#969E9B",
    accent: "#18E299",
    accentFg: "#08090A"
  },
  rules: [
    "Default to an ultra-clean #FFFFFF reading canvas with warm-ivory #F9F6F3 bento/pricing cards and whisper-quiet 1px #F1F0EE borders inside a 1088px centered container.",
    "Pair 50px regular-weight flared serif hero headlines (-0.04em tracking, Newsreader fallback) with crisp Inter 500 section headers and 18px editorial copy.",
    "Keep primary conversion buttons monochrome #08090A with sharp 4px corners, reserving emerald (#18E299 / #0C8C5E) for delicate sine-wave accents, telemetry badges, and active indicators.",
    "Showcase live 3-column documentation interfaces (sidebar tree, prose/cards, ask-assistant trigger) right in the hero to prove reading clarity immediately."
  ],
  rulesZh: [
    "默认以纯白 #FFFFFF 为阅读底板，在 1088px 居中容器内用 #F9F6F3 暖米白卡片与 1px #F1F0EE 极淡细线构筑轻盈层级。",
    "首屏主标题采用 50px 常规字重刃口衬线体（平替 Newsreader，-0.04em 紧字距），章节与正文切回 Inter 保持技术文档利落感。",
    "核心行动按钮坚持高反差纯墨黑 #08090A 配 4px 锐角，翡翠绿（#18E299 / #0C8C5E）仅用于丝带流线、实时数据眉标与增项图标。",
    "首屏直接嵌入真实三栏文档预览（左侧目录树 + 主区指南卡 + 浮动助手按钮），一屏验证知识平台气质。"
  ],
  antiAiRulesEn: [
    "NEVER swamp the white canvas with heavy gray drop shadows; rely on subtle #F9F6F3 warm-ivory fills and 7%-opacity hairlines.",
    "NEVER make primary buttons bright neon green on white; #08090A obsidian ink buttons anchor the editorial hierarchy with far superior contrast.",
    "NEVER stretch hero copy across the full 1440px viewport; constrain content cleanly around 1088px for book-like reading comfort.",
    "NEVER mix loud dark-mode neon gradients into light-mode documentation cards."
  ],
  antiAiRulesZh: [
    "严禁在纯白画布上堆砌深灰弥散大阴影，层级必须依靠 #F9F6F3 暖米白底色与 7% 透明细线自然分离。",
    "严禁把白底页面里的所有主按钮刷成亮荧光绿，#08090A 纯墨黑锐角按钮才具备出版物级的稳重反差。",
    "严禁把首屏文字铺满 1440px 全宽，收束在约 1088px 中心阅读栏内才能维持文档平台的精致呼吸感。",
    "严禁在浅白技术文档卡片中混入暗黑霓虹渐变或厚重玻璃拟态。"
  ],
  scraped: mintlifyScrapedData
};
