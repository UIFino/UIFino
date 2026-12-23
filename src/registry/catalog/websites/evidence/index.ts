import type { CatalogBrandSpec } from "@/core/design-md";
import { evidenceScrapedData } from "./scraped";

export const evidenceSpec: CatalogBrandSpec = {
  id: "evidence",
  slug: "legacy-docs.evidence.dev",
  siteUrl: "https://legacy-docs.evidence.dev/components/charts/funnel-chart",
  name: "Evidence · Legacy Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/evidence/cover.jpg",
  logoSvg: "<svg width=\"1080\" height=\"1080\" viewBox=\"0 0 1080 1080\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"1080\" height=\"1080\" rx=\"540\" fill=\"#FFFFFF\"/>\n<path d=\"M292 356.248C386.446 356.248 461.173 366.53 539.834 324.682C618.494 282.835 694.999 293.116 787.667 293.116L787.667 401.342C694.999 401.342 618.063 391.286 539.834 432.908C461.604 474.53 386.446 464.474 292 464.474L292 356.248Z\" fill=\"black\"/>\n<path d=\"M787.668 723.42C693.222 723.42 618.495 713.139 539.835 754.986C461.175 796.834 384.669 786.552 292.001 786.552V678.326C384.669 678.326 461.606 688.382 539.835 646.76C618.064 605.138 693.222 615.194 787.668 615.194V723.42Z\" fill=\"black\"/>\n<path d=\"M683.317 453.141C633.317 454.167 587.137 460.44 539.835 485.608C474.653 520.288 410.368 519.09 337.133 517.726C322.474 517.453 307.456 517.174 292.001 517.174V625.4C307.642 625.4 322.822 625.693 337.629 625.978C410.556 627.385 474.451 628.618 539.835 593.834C587.359 568.551 633.448 562.296 683.317 561.306V453.141Z\" fill=\"black\"/>\n</svg>",
  platformLabel: "Web · Open-source data reporting documentation",
  category: "Infra",
  tags: [
    "data reporting",
    "funnel chart",
    "number formatting",
    "SQL",
    "documentation"
  ],
  shortTagsZh: [
    "数据漏斗",
    "参数列表",
    "格式对照"
  ],
  shortTagsEn: [
    "Data funnel",
    "Prop lists",
    "Format tables"
  ],
  goodForZh: [
    "分析组件",
    "报表文档",
    "查询参考"
  ],
  goodForEn: [
    "Analytics components",
    "Reporting docs",
    "Query references"
  ],
  notForZh: [
    "品牌首屏",
    "社区动态",
    "商品详情"
  ],
  notForEn: [
    "Brand heroes",
    "Social feeds",
    "Product listings"
  ],
  summaryZh: "Evidence 官方旧版文档：同一份转化数据的四个实时漏斗示例，以及数字日期格式对照表。双端实拍浅色，深色为图鉴适配；不含托管 Studio 或新版文档。来源与署名：/catalog/evidence/ATTRIBUTION.txt。",
  summaryEn: "Official legacy Evidence docs: four rendered views of conversion data and a number/date formatting reference. Light was captured at both sizes; dark is adapted. Neither Studio nor the new docs shell is included. Credits: /catalog/evidence/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "normal (H1: 0.6px)",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px"
  ],
  defaultRadius: "0px",
  spacingScale: [
    4,
    8,
    16,
    24,
    32,
    48
  ],
  archetype: "data-component-reference",
  ctaLabel: "Preview",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#FFFFFF",
    border: "#D6D6D6",
    ink: "#2C2C2C",
    muted: "#717171",
    accent: "#236AA4",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101923",
    surface: "#17232E",
    elevated: "#1F2F3F",
    border: "#3D566A",
    ink: "#EBF2F7",
    muted: "#A8BAC9",
    accent: "#A5CDEE",
    accentFg: "#101923"
  },
  rulesZh: [
    "顶栏保留 48px；桌面 800px 正文栏两侧各 32px 留白，390px 手机正文宽 342px。",
    "四次漏斗演示都保留 245px 图表高度，用顺序、对齐与标签比较同一份数据。",
    "主标题用 Inter 24/32px、700 字重；二级标题 20/28px、600 字重。",
    "日期、货币、数字和百分比各自成表，示例值始终紧随对应的格式代码。"
  ],
  rules: [
    "Keep the 48px top bar. Inset the 800px article by 32px on desktop; the phone article measures 342px at 390px.",
    "Keep the 245px charts comparable: change order, alignment or labels without changing the underlying dataset.",
    "Use Inter 24/32px at 700 for the title and 20/28px at 600 for second-level headings.",
    "Separate date, currency, number and percent lookup tables; keep formatted output next to its code."
  ],
  antiAiRulesZh: [
    "不要把漏斗做成图片背景；数据图例和数值是主角。",
    "不要在 390px 强塞三栏；折叠桌面侧栏，保留正文和图例。",
    "不要给每个属性加悬浮卡；用紧邻的属性名、描述和默认值表达关系。",
    "不要让浅色样本冒充实测深色页；图鉴深色令牌是阅读适配。"
  ],
  antiAiRulesEn: [
    "Do not turn the funnel into a decorative background: its labels and values are the content.",
    "Do not squeeze desktop navigation rails into 390px; collapse them around the article and legend.",
    "Do not give every property a hovering card; put its name, description and default beside each other.",
    "Do not present the companion dark tokens as a captured dark page; the references were recorded in light mode."
  ],
  scraped: evidenceScrapedData
};
