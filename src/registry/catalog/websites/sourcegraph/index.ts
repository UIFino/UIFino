import type { CatalogBrandSpec } from "@/core/design-md";
import { sourcegraphScrapedData } from "./scraped";

export const sourcegraphSpec: CatalogBrandSpec = {
  id: "sourcegraph",
  slug: "sourcegraph.com",
  siteUrl: "https://sourcegraph.com",
  name: "Sourcegraph",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/sourcegraph/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.47342 6.0069L11.022 6.68678L9.28629 0.19873L6.34692 0.98989L7.39321 4.92397C7.53298 5.45186 7.94688 5.86712 8.47342 6.0069Z" fill="#F34E3F"/><path d="M4.16478 19.2218L9.72461 13.6728L11.748 21.2329L14.6873 20.4418L11.7588 9.46461L0.78166 6.53882L0 9.49447L7.55333 11.5138L2.01657 17.0546L4.16478 19.2218Z" fill="#F34E3F"/><path d="M14.5312 10.1987L15.2138 12.7581C15.355 13.286 15.7689 13.6999 16.2941 13.8397L20.2512 14.8914L21.0329 11.9358L14.5312 10.1987Z" fill="#F34E3F"/><path d="M16.8681 2.2085L14.3386 4.73532C14.059 5.01487 13.9003 5.38535 13.8894 5.7816L13.8487 7.38428L15.3306 7.43585C15.7363 7.43585 16.1177 7.27707 16.404 6.99073L19.0163 4.3757L16.8681 2.2085Z" fill="#F34E3F"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "contrast", "devtools", "code-search", "vermilion"],
  shortTagsZh: ["桌面网站", "开发工具", "黑白反转", "朱红点缀"],
  shortTagsEn: ["Website", "DevTools", "High Contrast", "Vermilion"],
  goodForZh: ["代码搜索", "工程平台", "更新日志", "技术文档"],
  goodForEn: ["Code Search", "Dev Platform", "Release Notes", "Developer Docs"],
  notForZh: ["糖果插画", "餐饮外卖", "婚庆摄影"],
  notForEn: ["Candy Illustrations", "Food Delivery", "Wedding Photography"],
  summaryZh:
    "纯黑透视网格（#020202）与浅灰白内容区（#EDEDED）强烈黑白反转，通过半色调像素过渡带无缝衔接，搭配 Poly Sans 紧字距大字与克制朱红（#F34E3F）行动点，大型代码库检索平台典范。",
  summaryEn:
    "Stark alternating obsidian (#020202) and architectural light gray (#EDEDED) bands bridged by pixel halftone transitions, tight Poly Sans display type, and disciplined #F34E3F vermilion actions.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Poly Sans",
    body: "Helvetica",
    mono: "ui-monospace",
    tracking: "-0.031em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "devtools-platform",
  ctaLabel: "Schedule a demo",
  light: {
    canvas: "#EDEDED",
    surface: "#FFFFFF",
    elevated: "#F7F7F7",
    border: "#D4D4D4",
    ink: "#111111",
    muted: "#525252",
    accent: "#D93829",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#020202",
    surface: "#090808",
    elevated: "#202020",
    border: "#2E2E2E",
    ink: "#EFECEC",
    muted: "#A9A9A9",
    accent: "#F34E3F",
    accentFg: "#090808"
  },
  rules: [
    "Alternate stark obsidian sections (#020202 / #090808) with crisp #EDEDED light capability bands, joining them using geometric halftone dither gradients.",
    "Reserve #F34E3F vermilion exclusively for the brand asterisk, primary demo CTA, and subtle top announcement accent.",
    "Set H1 (64px) and H2 (42px) in Poly Sans (Space Grotesk fallback) at 500 weight with tight -0.031em letter-spacing and 1.10 line-height.",
    "Use crisp 6px button corners and 1px #202020 hairline dividers across pricing rows, changelog archives, and docs cards with zero drop shadows."
  ],
  rulesZh: [
    "通过纯黑区块（#020202 / #090808）与浅灰白区（#EDEDED）高反差交替排版，并用像素半色调过渡带自然衔接节奏。",
    "品牌朱红（#F34E3F）严格克制在星形徽标、顶栏公告条与预约演示主按钮上，绝不大面积铺底。",
    "H1（64px）与 H2（42px）采用 Poly Sans（开源平替 Space Grotesk）500 中粗字重，字距紧收至 -0.031em，行高 1.10。",
    "按钮保持 6px 利落圆角，定价行、更新归档与文档卡片统一使用 1px #202020 细线分隔，零弥散投影。"
  ],
  antiAiRulesEn: [
    "NEVER swap Sourcegraph's crisp vermilion (#F34E3F) and stark monochrome rhythm for generic blue-purple AI SaaS gradients.",
    "NEVER apply heavy glowing borders or glassmorphic blurs around the perspective-grid hero or Big Code metrics.",
    "NEVER place white text carelessly on low-contrast light vermilion; use #090808 dark ink on #F34E3F or deepen light-mode accent to #D93829.",
    "NEVER bloat changelog rows or docs cards with decorative stock photography when terse technical typography suffices."
  ],
  antiAiRulesZh: [
    "严禁用泛滥的蓝紫粉 AI 渐变替换 Sourcegraph 标志性的纯黑灰白与朱红高反差体系。",
    "严禁在透视网格首屏与 Big Code 大数字指标外添加霓虹发光描边或厚重毛玻璃虚化。",
    "严禁在亮朱红（#F34E3F）上强配低对比白字；深色模式配 #090808 深黑字，浅色模式主色加深至 #D93829。",
    "严禁在更新日志归档与文档卡片内塞入无关装饰配图，保持工程师克制纯粹的信息密度。"
  ],
  scraped: sourcegraphScrapedData
};
