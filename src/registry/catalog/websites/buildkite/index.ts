import type { CatalogBrandSpec } from "@/core/design-md";
import { buildkiteScrapedData } from "./scraped";

export const buildkiteSpec: CatalogBrandSpec = {
  id: "buildkite",
  slug: "buildkite.com",
  siteUrl: "https://buildkite.com/docs/pipelines/configure/step-types/input-step",
  name: "Buildkite Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/buildkite/cover.jpg",
  logoSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 480 320\"><g clip-path=\"url(#a)\"><path fill=\"#14CC80\" d=\"M320 160v160l160-80V80l-160 80Z\"/><path fill=\"#30F2A2\" d=\"M320 0v160l160-80L320 0Z\"/><path fill=\"#14CC80\" d=\"M160 80v160l160-80V0L160 80Z\"/><path fill=\"#30F2A2\" d=\"M0 0v160l160 80V80L0 0Z\"/></g><defs><clipPath id=\"a\"><path fill=\"#fff\" d=\"M0 0h480v320H0z\"/></clipPath></defs></svg>",
  platformLabel: "Web · Developer documentation",
  category: "DevTools",
  tags: [
    "developer documentation",
    "pipeline steps",
    "attribute tables",
    "in-page outline",
    "code examples"
  ],
  shortTagsZh: [
    "文档样式",
    "三栏阅读",
    "代码示例",
    "属性表格"
  ],
  shortTagsEn: [
    "Documentation",
    "Reading rails",
    "Code examples",
    "Attribute tables"
  ],
  goodForZh: [
    "开发文档",
    "配置参考",
    "专题指南"
  ],
  goodForEn: [
    "Developer docs",
    "Configuration reference",
    "Topic guides"
  ],
  notForZh: [
    "促销落地",
    "实时监控",
    "商品墙面"
  ],
  notForEn: [
    "Sales pages",
    "Live dashboards",
    "Product grids"
  ],
  summaryZh: "收录 Buildkite 三篇流水线文档，避开含客户标志的首页。桌面采用章节树、正文、页内提纲三栏，手机折叠提纲。浅色实拍，深色为适配。来源与第三方遮蔽说明：/catalog/buildkite/ATTRIBUTION.txt。",
  summaryEn: "Three public pipeline documents avoid the client marks on the landing page. Chapter navigation and outline flank the desktop article, while mobile folds the outline. Light is captured; dark is adapted. Source and masking: /catalog/buildkite/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Aeonik",
    body: "ui-sans-serif",
    mono: "SFMono-Regular",
    tracking: "normal",
    serif: false
  },
  radiusScale: [
    "0px",
    "5px",
    "8px"
  ],
  defaultRadius: "5px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    32,
    40,
    48
  ],
  archetype: "nav-and-outline-documentation",
  ctaLabel: "Copy page",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F7FB",
    elevated: "#FFFFFF",
    border: "#DDDDDD",
    ink: "#140D30",
    muted: "#4F4A6A",
    accent: "#4B19D5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#171323",
    surface: "#231D36",
    elevated: "#2E2542",
    border: "#493956",
    ink: "#F5F1FF",
    muted: "#B8AECA",
    accent: "#C6AAFA",
    accentFg: "#211333"
  },
  rulesZh: [
    "桌面正文约 712px，左右两侧分别放章节树和页内提纲；手机将提纲折为按钮。",
    "正文 16px/24px，标题 24px/31.2px，代码与属性表统一贴齐阅读列。",
    "把文件名、等宽代码和复制动作放在一处，用细边线而不是大阴影框住示例。",
    "搜索与帮助留在顶栏，编辑与反馈统一收在文章末尾。"
  ],
  rules: [
    "Keep desktop prose around 712px between chapter and outline rails. Collapse the outline on mobile.",
    "Use 16px/24px prose and 24px/31.2px titles; align code and attribute tables to the same article column.",
    "Group filenames, monospace examples and copy actions with thin borders instead of large shadows.",
    "Keep search and help in the header, and put edit and feedback actions at the end."
  ],
  antiAiRulesZh: [
    "不要用营销卡拆碎文章，保持标题、代码和表格的阅读顺序。",
    "不要让导航和正文争抢字阶；主标题应立刻找到。",
    "不要把页面染成品牌色；强调色只用于选中项、链接与主要操作。",
    "不要用横缩桌面解决手机排版；让提纲和代码遵从真实响应式结构。"
  ],
  antiAiRulesEn: [
    "Do not break technical articles into promotional cards; preserve the reading sequence.",
    "Do not give the navigation and the article competing type hierarchy.",
    "Do not tint the whole page. Reserve accents for selections, links and key actions.",
    "Do not shrink desktop columns onto a phone. Keep the native outline and code behavior."
  ],
  scraped: buildkiteScrapedData
};
