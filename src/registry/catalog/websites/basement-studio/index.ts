import type { CatalogBrandSpec } from "@/core/design-md";
import { basementStudioScrapedData } from "./scraped";

export const basementStudioSpec: CatalogBrandSpec = {
  id: "basement-studio",
  slug: "lab.basement.studio",
  siteUrl: "https://lab.basement.studio/",
  name: "basement laboratory",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/basement-studio/cover.jpg",
  logoSvg: "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M40 0H0V40H40V0Z\" fill=\"black\"/>\n<path d=\"M13.4416 21.0371C13.4416 20.0265 14.2607 19.2074 15.2713 19.2074H18.1707C19.1813 19.2074 20.0003 20.0265 20.0003 21.0371V25.4308C20.0003 26.4414 19.1813 27.2604 18.1707 27.2604H15.2713C14.2607 27.2604 13.4416 26.4414 13.4416 25.4308V21.0371ZM13.2568 27.7569C13.2568 30.4105 15.4079 32.5 18.0615 32.5H20.9762C23.6707 32.5 25.8553 30.3154 25.8553 27.6209V18.783C25.8553 16.0885 23.6707 13.9038 20.9762 13.9038H17.3168C15.1718 13.9038 13.4288 15.6957 13.4135 17.8401V7.5H7.55859V32.378H13.2568V27.7569Z\" fill=\"#FFFFFF\"/>\n<path d=\"M32.4434 27.2605H27.3203V32.3836H32.4434V27.2605Z\" fill=\"#FFFFFF\"/>\n</svg>",
  platformLabel: "Web · Creative coding laboratory",
  category: "Design",
  tags: [
    "experimental index",
    "2D canvas",
    "creative coding",
    "numbered list",
    "wireframe"
  ],
  shortTagsZh: [
    "数字索引",
    "实验画布",
    "黑白界面"
  ],
  shortTagsEn: [
    "Number index",
    "Canvas study",
    "Monochrome UI"
  ],
  goodForZh: [
    "实验档案",
    "资源目录",
    "图形演示"
  ],
  goodForEn: [
    "Experiment archives",
    "Resource directories",
    "Graphics demos"
  ],
  notForZh: [
    "商城首页",
    "报名表单",
    "新闻门户"
  ],
  notForEn: [
    "Storefronts",
    "Registration flows",
    "News portals"
  ],
  summaryZh: "basement 工作室的公开实验室：77 项倒序目录与二维画布线框实验。深色为双端实拍，浅色是图鉴适配。独立观察，非官方合作。署名：/catalog/basement-studio/ATTRIBUTION.txt。",
  summaryEn: "The studio’s public lab: its 77-entry index and a 2D wireframe experiment. Dark is captured; light is a catalog adaptation. Independent, not affiliated. Credits: /catalog/basement-studio/ATTRIBUTION.txt.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "monospace (catalog fallback)",
    tracking: "normal",
    serif: false
  },
  radiusScale: [
    "0px",
    "8px",
    "10px",
    "50%"
  ],
  defaultRadius: "8px",
  spacingScale: [
    8,
    10,
    16,
    20,
    28,
    32,
    72
  ],
  archetype: "creative-lab-index",
  ctaLabel: "Back to examples",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F1F1F1",
    border: "#D8D8D8",
    ink: "#101010",
    muted: "#555555",
    accent: "#202020",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0F0F0F",
    elevated: "#262626",
    border: "#262626",
    ink: "#FFFFFF",
    muted: "#B9B9B9",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rulesZh: [
    "目录外框限宽 900px，左右各留 28px；390px 手机的可见内容宽 334px。",
    "实验行以 32px 圆形数字作为锚点，标题左留 16px，不用缩略图替代编号。",
    "导语用 Inter 16px/24px，目录小标题采用 18px/27px、600 字重。",
    "实验详情让画布占满视窗，24px 标题与返回位于左上，源码入口留在左下。"
  ],
  rules: [
    "Cap the directory at 900px; 28px side insets leave 334px on a 390px phone.",
    "Lead rows with 32px number discs and a 16px title gap instead of thumbnails.",
    "Set the introduction in Inter 16/24px and index headings at 18/27px, weight 600.",
    "Give the experiment the full viewport. Keep its 24px title and return at upper left; source stays lower left."
  ],
  antiAiRulesZh: [
    "不要给每个实验加作品图：这页是按编号倒序的文字索引。",
    "不要把第一个方标伪装成导航条；黑色上边距是开场的一部分。",
    "不要把红绿蓝坐标轴当成全站按钮色；目录只有低对比灰色层次。",
    "不要把手机端压成桌面缩图；保留自然换行，不在动图旁新增参数侧栏。"
  ],
  antiAiRulesEn: [
    "Do not insert project thumbnails: this is a descending numbered text index.",
    "Do not fabricate a navigation bar around the square mark; the top inset belongs to the opening.",
    "Do not spread the RGB axis colors onto directory buttons; the index uses quiet gray levels.",
    "Do not scale a desktop image to simulate mobile or invent a side inspector for the wireframe."
  ],
  scraped: basementStudioScrapedData
};
