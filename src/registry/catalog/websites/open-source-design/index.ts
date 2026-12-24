import type { CatalogBrandSpec } from "@/core/design-md";
import { openSourceDesignScrapedData } from "./scraped";
export const openSourceDesignSpec: CatalogBrandSpec = {
  id: "open-source-design",
  slug: "opensourcedesign.net",
  siteUrl: "https://opensourcedesign.net/brand/",
  name: "Open Source Design",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/open-source-design/cover.jpg",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-497 263.9 800 800" class="osd-source-mark"><style>.osd-source-mark .osd-dark{display:none}@media(prefers-color-scheme:dark){.osd-source-mark .osd-dark{display:inline}.osd-source-mark .osd-light{display:none}}html[data-theme=light] .osd-source-mark .osd-light,html[data-theme=dark] .osd-source-mark .osd-dark{display:inline}html[data-theme=dark] .osd-source-mark .osd-light,html[data-theme=light] .osd-source-mark .osd-dark{display:none}</style><g class="osd-light"><path stroke-width="1.875" d="m159 407.9-512 2e-5v512h164.48l0.18754-0.3751s51.95-140.1 58.889-150.41c0 0-59.827-13.503-58.139-111.21 1.6879-97.711 76.519-147.41 76.519-147.41s-13.128 75.018 46.324 102.78c0 0 57.201 16.316 56.264 73.893-1.1253 57.577-36.947 74.831-55.326 82.708 6.7516 9.9399 55.138 140.47 58.702 149.85l164.1 0.1875z"/></g><g class="osd-dark"><path stroke-width="1.875" d="m159 407.9-512 2e-5v512h164.48l0.18754-0.3751s51.95-140.1 58.889-150.41c0 0-59.827-13.503-58.139-111.21 1.6879-97.711 76.519-147.41 76.519-147.41s-13.128 75.018 46.324 102.78c0 0 57.201 16.316 56.264 73.893-1.1253 57.577-36.947 74.831-55.326 82.708 6.7516 9.9399 55.138 140.47 58.702 149.85l164.1 0.1875z" fill="#fff"/></g></svg>',
  category: "Design",
  platformLabel: "Web · Community & identity resources",
  tags: ["Open design", "Brand publication", "Resource directory", "Opportunity board"],
  shortTagsZh: ["品牌指南", "资源索引", "职位筛选", "社区门户"],
  shortTagsEn: ["Brand guide", "Resource index", "Job filters", "Community hub"],
  goodForZh: ["标志手册", "社区职位板", "资源目录"],
  goodForEn: ["Identity manuals", "Community job boards", "Resource indexes"],
  notForZh: ["客户作品集", "招聘申请表", "素材商城"],
  notForEn: ["Client portfolios", "Application forms", "Stock shops"],
  summaryZh:
    "品牌指南把原版黑白标志、字标、窄版、安全区与推广品按用途分组；设计社区另外提供可分享筛选的职位列表和工具目录。实拍筛选 UX & research 的五项公开职位与 Design tools 的十八项链接，不含申请人或个人联系方式。来源和许可：https://uifino.com/catalog/open-source-design/ATTRIBUTION.txt",
  summaryEn:
    "The identity guide pairs original mark variations, the wordmark, compact lockup, safe area and promotional materials. Two linkable filters show five public UX & research job summaries and eighteen design-tool references, without applicants or personal contact details. Credits and licenses: https://uifino.com/catalog/open-source-design/ATTRIBUTION.txt",
  fonts: {
    display: "InterVariable",
    body: "InterVariable",
    mono: "monospace",
    tracking: "tight titles",
    serif: false
  },
  openFontAlt: "Inter + IBM Plex Mono",
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 40, 56, 80],
  archetype: "community-reference-and-filtered-list",
  ctaLabel: "Resources directory",
  light: {
    canvas: "#F8FAFC",
    surface: "#FFFFFF",
    elevated: "#F1F5F9",
    border: "#E2E8F0",
    ink: "#0F172B",
    muted: "#45556C",
    accent: "#0F172B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101827",
    surface: "#172338",
    elevated: "#27364B",
    border: "#47566C",
    ink: "#F8FAFC",
    muted: "#C6D0DF",
    accent: "#D6E0EB",
    accentFg: "#0F172A"
  },
  rulesZh: [
    "阅读容器在 1440px 中宽 864px、左右各 288px；390px 手机两侧各 16px，放弃固定宽度。",
    "四类标志各有浅色和反色两张样卡；小屏改为纵向对照，保留项目发布的黑白图与安全留白，不重新着色。",
    "职位页把补偿筛选、搜索框、工作分类和结果数按读序分开。职位状态采用紫色 Volunteer 与琥珀色 May be inactive 标签，保持各自含义。",
    "资源目录筛到 Design tools 后为 18 条文字链接；桌面两列（实测每列 412px），手机一列。分类按钮自然换行而非把整页缩小。"
  ],
  rules: [
    "The 1440px view has an 864px reading container with 288px side margins. At 390px the margins are 16px, not a fixed desktop measure.",
    "Pair each of four identity variations with light and inverted samples. Stack the exact light/dark pair on a phone, preserving the original shapes, color choices and clear area.",
    "Separate compensation filter, search, job category and result count in reading order. Violet Volunteer and amber May be inactive badges describe different properties.",
    "The Design tools filter yields eighteen textual links. The desktop list has two 412px columns, and the phone has one column. Filters wrap naturally rather than shrinking the whole document."
  ],
  antiAiRulesZh: [
    "不要把网站内容误说成所有外链资源均以相同开放协议发布；外链仅为目录原文。",
    "不要重新绘制、拉长、改变原版标志或把品牌名称冒充自己所属组织。按官方优先使用安全区版本，深色用反色。",
    "不要把公开职位摘要写成已成功申请、有效招聘保证、个人档案或申请记录，过期提示必须保留。",
    "不要将简洁单栏资源目录拆成营销卡片墙或孤立第三方作品。原图为真实公开文字与官方品牌展示。"
  ],
  antiAiRulesEn: [
    "Do not claim every linked resource carries the same open license as this directory; links only reproduce the original references.",
    "Do not redraw, stretch or recolor the original mark or suggest affiliation. Preserve the official safe area and select the authentic inverted mark on dark.",
    "Do not imply an application, confirmation of vacancy, applicant records or personal contacts. Keep the source stale-post indicators.",
    "Do not replace the plain resource index with a marketing card gallery or harvest third-party works. The source is real public editorial text and first-party identity samples."
  ],
  scraped: openSourceDesignScrapedData
};
