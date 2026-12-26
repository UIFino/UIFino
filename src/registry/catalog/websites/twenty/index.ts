import type { CatalogBrandSpec } from "@/core/design-md";
import { twentyScrapedData } from "./scraped";

export const twentySpec: CatalogBrandSpec = {
  id: "twenty",
  slug: "twenty.com",
  siteUrl: "https://twenty.com",
  name: "Twenty",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/twenty/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M4 0H36C38.2091 0 40 1.79086 40 4V36C40 38.2091 38.2091 40 36 40H4C1.79086 40 0 38.2091 0 36V4C0 1.79086 1.79086 0 4 0ZM6.822 14.174C6.822 11.739 8.818 9.763 11.278 9.763H19.852C19.977 9.763 20.093 9.838 20.145 9.953C20.197 10.068 20.175 10.203 20.089 10.297L18.209 12.32C17.883 12.67 17.422 12.872 16.939 12.872H11.3C10.562 12.872 9.962 13.466 9.962 14.197V17.533C9.962 17.962 9.611 18.31 9.179 18.31H7.61C7.178 18.31 6.827 17.962 6.827 17.533V14.174H6.822ZM33.5 25.553C33.5 27.987 31.504 29.964 29.044 29.964H25.402C22.942 29.964 20.948 27.987 20.948 25.553V19.238C20.948 18.808 21.108 18.396 21.404 18.078L23.528 15.793C23.621 15.693 23.763 15.661 23.883 15.712C24.005 15.763 24.088 15.881 24.088 16.007V25.534C24.088 26.264 24.686 26.856 25.425 26.856H29.025C29.763 26.856 30.362 26.264 30.362 25.534V14.197C30.362 13.467 29.763 12.872 29.025 12.872H24.84C24.359 12.872 23.902 13.073 23.575 13.419L11.088 26.856H18.591C19.024 26.856 19.375 27.204 19.375 27.634V29.186C19.375 29.616 19.024 29.964 18.591 29.964H8.481C7.563 29.964 6.819 29.228 6.819 28.32V27.496C6.819 27.084 6.975 26.687 7.259 26.382L21.258 11.322C22.186 10.324 23.49 9.762 24.852 9.762H29.041C31.501 9.762 33.495 11.739 33.495 14.174V25.553H33.5Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Enterprise",
  category: "Enterprise",
  tags: ["light", "enterprise", "crm", "open-source", "halftone", "chamfered"],
  shortTagsZh: ["桌面网站", "企业服务", "开源客户表", "半调工程风"],
  shortTagsEn: ["Website", "Enterprise", "Open-Source CRM", "Halftone Grid"],
  goodForZh: ["客户关系台", "高密数据表", "开源企业站", "无代码后台"],
  goodForEn: ["B2B CRM Platforms", "Data-Dense Tables", "Open-Source Enterprise", "No-Code Builders"],
  notForZh: ["奢品时装站", "儿童绘本页", "短视频娱乐"],
  notForEn: ["Luxury Fashion", "Kids Storytelling", "Consumer Social Video"],
  summaryZh:
    "在 #F4F4F4 工程浅灰与 #FFFFFF 纯白工作台之上，将 300 字重细衬线标题、等宽大写导航、45° 斜切角按钮、十字准星网格与钴蓝半调点阵插画融为一体的开源 CRM 标杆。",
  summaryEn:
    "Architectural #F4F4F4 and #FFFFFF open-source CRM pairing 300-weight slab-serif headlines, uppercase monospace chrome, 45-degree chamfered buttons, crosshair grids, and #3E63DD halftone art.",
  openFontAlt: "Newsreader + Space Grotesk + Space Mono",
  fonts: {
    display: "Aleo",
    body: "Host Grotesk",
    mono: "Azeret Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["4px", "6px", "10px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "halftone-industrial-crm",
  ctaLabel: "Get started",
  light: {
    canvas: "#F4F4F4",
    surface: "#FFFFFF",
    elevated: "#EBEBEB",
    border: "#D6D6D6",
    ink: "#1C1C1C",
    muted: "#575757",
    accent: "#3E63DD",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1C1C1C",
    elevated: "#262626",
    border: "#333333",
    ink: "#F4F4F4",
    muted: "#9E9E9E",
    accent: "#3E63DD",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Alternate #F4F4F4 architectural light-grey bands with crisp #FFFFFF table surfaces and #171717 dark comparison/FAQ wells, pinning grid intersections with tiny #3E63DD crosshair '+' markers.",
    "Mix 300-weight editorial slab-serif phrases (`Newsreader` fallback) with medium geometric sans (`Space Grotesk` fallback) inside the same 48px–60px headline for instant intellectual contrast.",
    "Cut a crisp 8px 45-degree chamfer on the bottom-right corner of primary #1C1C1C and secondary #FFFFFF action buttons, setting labels in 12px uppercase monospace (`Space Mono` fallback).",
    "Keep CRM specimen rows ultra-compact (28px–32px row height, 4px cell pills, 1px rgba(0,0,0,0.06) dividers) and pair conceptual sections with dithered #3E63DD or monochrome horizontal-line halftone art."
  ],
  rulesZh: [
    "背景在 #F4F4F4 工程浅灰、#FFFFFF 纯白表格面与 #171717 炭黑问答矩阵间利落切换，网格交点点缀微小的 #3E63DD 钴蓝十字准星「+」锚点。",
    "同一行 48px～60px 大标题内混排 300 字重轻盈衬线词组（开源平替 Newsreader）与无衬线实词（Space Grotesk），建立鲜明的工程编辑气质。",
    "主次按钮（#1C1C1C 实心黑与 #FFFFFF 白底黑框）统一在右下角裁出 8px 45° 机械斜切口，按钮文案采用 12px 全大写等宽字（Space Mono）。",
    "内嵌 CRM 表格保持 28px～32px 紧凑行高与 4px 小圆角字段胶囊，概念配图统一使用水平扫描线构成的黑白或 #3E63DD 钴蓝半调像素画。"
  ],
  antiAiRulesEn: [
    "NEVER use generic rounded pill buttons or soft drop-shadowed SaaS blobs; Twenty's tactile signature is 4px industrial corners with 45-degree chamfer cuts.",
    "NEVER pad CRM table previews with oversized 56px toy rows; show real multi-column company records, avatars, URLs, and relation pills at dense 30px height.",
    "NEVER decorate cards with 3D glossy gradients; use flat 1px #D6D6D6 hairline borders, folder-tabbed top edges, and crisp halftone line dithering.",
    "NEVER set navigation links in casual lowercase sans; use tracked-out 12px uppercase monospace with pipe `|` separators."
  ],
  antiAiRulesZh: [
    "严禁把操作按钮做成常规大圆角胶囊或弥散发光块，必须保留 4px 硬朗圆角与右下角 45° 斜切机械切口。",
    "严禁用稀疏空洞的假卡片冒充企业后台，首屏与产品页必须展示 30px 紧凑行高、带真实域名与关联人员胶囊的多列数据表。",
    "严禁堆砌廉价三维塑料渐变插画，统一采用文件夹顶边折角白卡、1px #D6D6D6 细线网格与水平扫描半调点阵图形。",
    "严禁导航栏使用松散的小写无衬线字，顶栏菜单与星标数字一律采用 12px 大写等宽字体并以竖线分隔。"
  ],
  scraped: twentyScrapedData
};
