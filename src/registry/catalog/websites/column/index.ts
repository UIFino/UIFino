import type { CatalogBrandSpec } from "@/core/design-md";
import { columnScrapedData } from "./scraped";

export const columnSpec: CatalogBrandSpec = {
  id: "column",
  slug: "column.com",
  siteUrl: "https://column.com",
  name: "Column",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/column/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 80 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M9.302 13.23a3.2 3.2 0 0 1-1.19 1.131 3.4 3.4 0 0 1-1.677.416c-.63 0-1.215-.155-1.736-.462a3.25 3.25 0 0 1-1.225-1.271c-.292-.538-.44-1.155-.44-1.834 0-.662.152-1.275.452-1.821s.712-.982 1.227-1.297a3.3 3.3 0 0 1 1.745-.473c.552 0 1.07.124 1.538.37.468.245.87.588 1.192 1.019l.064.084 2.228-1.87-.063-.076A6.34 6.34 0 0 0 9.228 5.44a6.4 6.4 0 0 0-2.793-.617 6.4 6.4 0 0 0-3.241.847A6.3 6.3 0 0 0 .859 7.992 6.3 6.3 0 0 0 0 11.21c0 1.156.289 2.235.86 3.206a6.3 6.3 0 0 0 2.334 2.31c.979.562 2.07.847 3.24.847a6.46 6.46 0 0 0 5.273-2.66l.06-.083-2.41-1.691zM22.404 5.67a6.54 6.54 0 0 0-3.277-.847 6.4 6.4 0 0 0-3.24.847 6.3 6.3 0 0 0-2.335 2.322 6.3 6.3 0 0 0-.86 3.218c0 1.156.29 2.235.86 3.206a6.3 6.3 0 0 0 2.334 2.31c.98.562 2.07.847 3.241.847a6.54 6.54 0 0 0 3.277-.847 6.3 6.3 0 0 0 3.205-5.516 6.3 6.3 0 0 0-.859-3.218 6.27 6.27 0 0 0-2.346-2.322m-.28 7.373a3.34 3.34 0 0 1-1.238 1.272 3.4 3.4 0 0 1-1.759.462c-.63 0-1.214-.155-1.735-.462a3.25 3.25 0 0 1-1.225-1.271c-.292-.538-.44-1.155-.44-1.834 0-.662.152-1.275.452-1.821s.712-.982 1.226-1.297a3.3 3.3 0 0 1 1.746-.473c.644 0 1.232.159 1.746.473.514.315.927.751 1.227 1.297s.452 1.159.452 1.82c0 .68-.152 1.296-.452 1.834M41.65 11.52c0 .693-.136 1.294-.404 1.785s-.623.86-1.057 1.104c-.435.244-.92.368-1.44.368s-.975-.111-1.354-.332a2.37 2.37 0 0 1-.903-.949c-.221-.411-.333-.9-.333-1.453V5.11h-3.01v7.53c0 .934.204 1.783.607 2.524a4.5 4.5 0 0 0 1.717 1.765c.734.428 1.588.645 2.538.645.998 0 1.921-.253 2.743-.753q.572-.347 1.04-.835v1.302h2.866V5.11h-3.01zM63.47 5.431a4.94 4.94 0 0 0-2.43-.608c-.919 0-1.77.22-2.527.656a4.8 4.8 0 0 0-1.47 1.295 4.3 4.3 0 0 0-1.38-1.353 4.05 4.05 0 0 0-2.149-.598c-.841 0-1.613.226-2.293.671q-.585.384-1.036.94V5.109h-2.748v12.178h3.034v-7.125c0-.473.104-.91.31-1.299.205-.386.489-.694.845-.914.355-.22.75-.33 1.174-.33.438 0 .837.11 1.185.33s.63.527.834.914c.206.389.31.826.31 1.3v7.124h3.01v-7.125c0-.473.108-.91.321-1.297.213-.388.498-.696.847-.916.347-.22.746-.33 1.185-.33s.842.11 1.197.33q.536.332.833.913c.198.39.299.827.299 1.3v7.125h3.034V9.4a4.35 4.35 0 0 0-.646-2.315 4.7 4.7 0 0 0-1.74-1.654M79.393 7.257a4.57 4.57 0 0 0-1.729-1.777c-.742-.436-1.592-.657-2.527-.657-1.014 0-1.945.257-2.767.765a5.3 5.3 0 0 0-1.015.816V5.11h-2.89v12.178h3.033v-6.41c0-.68.133-1.273.393-1.763s.616-.864 1.057-1.115c.443-.252.931-.38 1.451-.38.503 0 .955.115 1.342.343s.695.551.916.961c.22.413.333.894.333 1.43v6.934H80V9.781c0-.933-.204-1.782-.607-2.524M26.06 0v2.022h.51c.555 0 1.006.45 1.006 1.006v14.26h3.034V0z"/></svg>',
  platformLabel: "Web · Banking API",
  category: "Fintech",
  tags: ["fintech", "light", "swiss", "navy", "banking-api", "coral"],
  shortTagsZh: ["桌面网站", "金融支付", "瑞士靛蓝", "银行接口"],
  shortTagsEn: ["Website", "Fintech", "Swiss Navy", "Banking API"],
  goodForZh: ["银行接口站", "清算平台页", "金融文档站", "机构官网页"],
  goodForEn: ["Banking API Platforms", "Clearing Infrastructure", "Fintech Docs", "Chartered Banks"],
  notForZh: ["娱乐社区", "儿童教育", "促销电商"],
  notForEn: ["Consumer Social", "Kids Learning", "Flash-Sale Retail"],
  summaryZh:
    "典型瑞士国际主义开发者银行美学：#FFFFFF 纯白与 #F6F6F8 铂灰画布搭配 #111A4A 特许深靛、精确点缀的 #F2936B 珊瑚暖橙与 #167E6C 森林绿矩阵，并以 Suisse Int'l + SF Mono 呈现银行级精密秩序。",
  summaryEn:
    "Swiss-internationalist developer banking craft uniting #FFFFFF and #F6F6F8 platinum canvases with #111A4A charter navy, surgical #F2936B coral and #167E6C emerald highlights, and crisp Suisse Int'l + SF Mono typography.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SuisseIntl",
    body: "SuisseIntl",
    mono: "SFMono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "swiss-navy-developer-bank",
  ctaLabel: "Contact us",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F8",
    elevated: "#ECEEF2",
    border: "#E3E4E8",
    ink: "#111A4A",
    muted: "#575A64",
    accent: "#111A4A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0F24",
    surface: "#111A4A",
    elevated: "#1B2866",
    border: "#2A3A82",
    ink: "#F6F6F8",
    muted: "#A6B0CE",
    accent: "#F2936B",
    accentFg: "#0A0F24"
  },
  rules: [
    "Anchor >= 84% of light pages in #FFFFFF and #F6F6F8 platinum neutrals, reserving #F2936B coral and #167E6C emerald strictly for case highlights and geometric accents.",
    "Set Suisse Int'l headlines (52px H1, 60px closing H2) in #111A4A charter navy with tight -0.03em tracking and high-contrast clarity.",
    "Contrast crisp white API documentation bands with one full-bleed #0A0F24 / #111A4A dark architectural stack showcasing core USD primitives.",
    "Use flat 1px #E3E4E8 borders and modest 6px–8px corners across ledger rows and payment-rail tabs without decorative shadows."
  ],
  rulesZh: [
    "全站 84% 以上浅色区域保持 #FFFFFF 与 #F6F6F8 铂灰中性色，仅在标杆案例与像素矩阵克制点缀 #F2936B 珊瑚橙与 #167E6C 森林绿。",
    "主标题采用 #111A4A 特许银行深靛蓝配 -0.03em 紧字距，传递严肃而现代的瑞士工程信赖感。",
    "在素净白底 API 演示区之间嵌入通栏深靛蓝暗段，以等轴测堆叠层表达美元清算核心原语。",
    "表格与通道切换标签坚持扁平 1px #E3E4E8 细线与 6px～8px 克制圆角，零夸张阴影。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Column's disciplined platinum-and-navy bank canvas with neon purple gradients or glassmorphic blurs.",
    "NEVER put white text on #F2936B coral accents in dark mode; use crisp #0A0F24 navy ink for 8.3:1 contrast.",
    "NEVER add playful 24px+ rounded bubbles or cartoonish piggy-bank icons to an institutional banking API site.",
    "NEVER omit concrete payment-rail selectors (ACH, Wire, RTP) and authentic cURL snippets in developer sections."
  ],
  antiAiRulesZh: [
    "严禁用赛博紫蓝渐变或毛玻璃特效破坏 Column 的瑞士铂灰与深靛银行秩序。",
    "严禁在深色模式的 #F2936B 珊瑚橙高亮色上配白字，须配 #0A0F24 深靛墨色（对比度 8.3:1）。",
    "严禁在机构级银行接口网站使用 24px 以上可爱大圆角气泡或卡通存钱罐插画。",
    "严禁抽离真实的 ACH/Wire 支付通道切换与 cURL 接口请求代码片段。"
  ],
  scraped: columnScrapedData
};
