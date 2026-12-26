import type { CatalogBrandSpec } from "@/core/design-md";
import { fiberyScrapedData } from "./scraped";

export const fiberySpec: CatalogBrandSpec = {
  id: "fibery",
  slug: "fibery.io",
  siteUrl: "https://fibery.io",
  name: "Fibery",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/fibery/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M25.3329 3.55556H6.66623C3.96934 3.55556 1.77734 5.74756 1.77734 8.44445V23.5556C1.77734 26.2524 3.96934 28.4444 6.66623 28.4444H13.2689C14.0049 28.4444 14.6022 27.8471 14.6022 27.1111C14.6022 26.3751 14.0049 25.7778 13.2689 25.7778H6.66623C5.44134 25.7778 4.44401 24.7804 4.44401 23.5556V14.2222H27.5551V17.4862C27.5551 18.2222 28.1525 18.8196 28.8885 18.8196C29.6245 18.8196 30.2218 18.2222 30.2218 17.4862V8.44445C30.2218 5.74756 28.0298 3.55556 25.3329 3.55556ZM7.11068 10.6667C6.12934 10.6667 5.3329 9.87022 5.3329 8.88889C5.3329 7.90756 6.12934 7.11111 7.11068 7.11111C8.09201 7.11111 8.88845 7.90756 8.88845 8.88889C8.88845 9.87022 8.09201 10.6667 7.11068 10.6667ZM12.444 10.6667C11.4627 10.6667 10.6662 9.87022 10.6662 8.88889C10.6662 7.90756 11.4627 7.11111 12.444 7.11111C13.4253 7.11111 14.2218 7.90756 14.2218 8.88889C14.2218 9.87022 13.4253 10.6667 12.444 10.6667Z" fill="currentColor"/><path d="M26.6659 30.6667C26.3246 30.6667 25.9832 30.5369 25.7237 30.2756C25.2028 29.7547 25.2028 28.9102 25.7237 28.3894L28.7815 25.3316L25.7237 22.2738C25.2028 21.7529 25.2028 20.9085 25.7237 20.3876C26.2446 19.8667 27.089 19.8667 27.6099 20.3876L31.6099 24.3876C32.1308 24.9085 32.1308 25.7529 31.6099 26.2738L27.6099 30.2738C27.3503 30.5334 27.009 30.6649 26.6677 30.6649L26.6659 30.6667Z" fill="currentColor"/><path d="M21.3329 30.6667C20.9916 30.6667 20.6502 30.5369 20.3907 30.2755L16.3907 26.2755C15.8698 25.7547 15.8698 24.9102 16.3907 24.3893L20.3907 20.3893C20.9116 19.8684 21.756 19.8684 22.2769 20.3893C22.7978 20.9102 22.7978 21.7547 22.2769 22.2755L19.2191 25.3333L22.2769 28.3911C22.7978 28.912 22.7978 29.7564 22.2769 30.2773C22.0173 30.5369 21.676 30.6684 21.3347 30.6684L21.3329 30.6667Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Connected Workspace",
  category: "Productivity",
  tags: ["productivity", "parchment", "illustrated", "slate-teal", "burnt-orange"],
  shortTagsZh: ["桌面网站", "效率办公", "羊皮纸手绘", "焦橙石板青"],
  shortTagsEn: ["Website", "Productivity", "Parchment", "Teal & Orange"],
  goodForZh: ["知识管理", "产品研发", "连接型库", "团队空间"],
  goodForEn: ["Connected Workspaces", "Product Discovery", "Linked Databases", "Team Hubs"],
  notForZh: ["暗黑金融", "奢侈时尚", "冷峻硬件"],
  notForEn: ["Dark Finance", "Luxury Fashion", "Sterile Hardware"],
  summaryZh:
    "极具个性辨识度的羊皮纸暖米（#FAEBD6 / #FDF7EF）与浓咖啡墨色（#251D1A）基底，搭配手绘等距模块岛屿插画、石板青绿（#3B758C）模板章节与焦橙（#CB5800）行动钮，散发真诚幽默的极客工匠味。",
  summaryEn:
    "Distinctive #FAEBD6 / #FDF7EF parchment surfaces paired with espresso #251D1A type, hand-illustrated isometric workspace maps, a #3B758C slate-teal template band, and burnt-orange #CB5800 buttons.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Suisse Intl",
    body: "Suisse Intl",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "10px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "parchment-illustrated-os",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FAEBD6",
    surface: "#FDF7EF",
    elevated: "#F6D3A0",
    border: "#D9B8A3",
    ink: "#251D1A",
    muted: "#5C4B42",
    accent: "#A84700",
    accentFg: "#FDF7EF"
  },
  dark: {
    canvas: "#1E1815",
    surface: "#29211D",
    elevated: "#372C26",
    border: "#524239",
    ink: "#FAEBD6",
    muted: "#CBB5A5",
    accent: "#F6A86E",
    accentFg: "#1E1815"
  },
  rules: [
    "Build the entire experience on warm parchment (#FAEBD6) and soft cream (#FDF7EF) paired with espresso ink (#251D1A) rather than sterile white.",
    "Reserve slate teal (#3B758C) for bold full-bleed template and storytelling dividers while anchoring CTAs in burnt orange (#A84700 / #CB5800).",
    "Use crisp 800-weight grotesque display titles (64px / 48px Inter alt) with playful, candid microcopy instead of stiff corporate jargon.",
    "Pair warm peach-tinted borders (#EED0BF) with real relational database mockups and bespoke editorial illustrations."
  ],
  rulesZh: [
    "以温润羊皮纸（#FAEBD6）与浅奶白（#FDF7EF）配浓咖啡墨色（#251D1A）贯穿全站，告别冷感标准白底。",
    "用石板青绿（#3B758C）打造模板专题反差带，用焦橙（#A84700 / #CB5800）凝聚所有主行动按钮。",
    "大标题采用紧凑 800 粗重无衬线（64px / 48px Inter 平替），文案保持坦率鲜活的极客个性。",
    "柔和桃粉细框（#EED0BF）搭配真实关联数据库界面与手绘插画形成独特品牌气质。"
  ],
  antiAiRulesEn: [
    "NEVER bleach Fibery's signature #FAEBD6 warm parchment down into generic #FFFFFF SaaS templates.",
    "NEVER add cool electric-blue or purple AI glow gradients over the earthy teal-and-orange palette.",
    "NEVER swap bespoke isometric illustrations and real linked-entity mockups for generic stock photos.",
    "NEVER replace the candid tight 800-weight grotesque headings with fluffy marketing boilerplate."
  ],
  antiAiRulesZh: [
    "严禁把标志性的 #FAEBD6 暖羊皮纸底色洗白成普通纯白 SaaS 模板。",
    "严禁在温暖大地青橙配色上叠加冷电蓝或霓虹紫 AI 发光渐变。",
    "严禁用通用办公摄影图替代手工等距插画与真实关联数据库视图。",
    "严禁用浮夸套话式文案覆盖干练坦率的 800 粗黑标题风格。"
  ],
  scraped: fiberyScrapedData
};
