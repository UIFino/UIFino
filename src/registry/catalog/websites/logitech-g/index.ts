import type { CatalogBrandSpec } from "@/core/design-md";
import { logitechGScrapedData } from "./scraped";

export const logitechGSpec: CatalogBrandSpec = {
  id: "logitech-g",
  slug: "logitech.com",
  siteUrl: "https://www.logitech.com",
  name: "Logitech (Logicool)",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/logitech-g/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 944 368" fill="currentColor"><path d="M0 51.666h32.994v190.633H0zm361.103 190.633h32.994v-133.81h-32.994zM377.6 48c-11.915 0-21.996 10.082-21.996 21.996 0 11.915 10.081 21.996 21.996 21.996 12.831 0 22.913-10.081 22.913-21.996C399.596 58.082 390.431 48 377.6 48M274.951 289.957c-21.079 0-38.493-16.497-38.493-38.493h-33.91c0 40.326 32.077 71.487 72.403 71.487s72.404-31.161 72.404-71.487h-33.91c0 21.996-17.414 38.493-38.494 38.493m204.381-153.056c13.748 0 25.662 7.332 34.827 17.414l22.913-22.913c-12.831-16.497-33.911-26.579-56.823-26.579-40.327 0-72.404 31.161-72.404 71.488s32.077 71.487 72.404 71.487c23.829 0 43.992-10.081 56.823-26.579l-23.829-24.745c-8.249 10.081-20.163 17.413-34.827 17.413-21.08 0-37.577-16.497-37.577-38.493s16.497-38.493 38.493-38.493m-131.977 38.493c0 40.326-32.077 71.488-72.404 71.488s-72.403-31.162-72.403-71.488 32.077-71.487 72.403-71.487c8.249 0 16.498 1.833 23.83 4.582h46.741v26.579l-10.081 3.666c8.248 10.082 11.914 22.913 11.914 36.66m-33.91 0c0-21.996-17.414-38.493-38.494-38.493s-38.493 16.497-38.493 38.493 17.414 38.493 38.493 38.493c21.997 0 38.494-16.497 38.494-38.493m-121.895 0c0 40.326-32.078 71.488-72.404 71.488-40.327 0-72.404-31.162-72.404-71.488s32.077-71.487 72.404-71.487c40.326.916 72.404 31.161 72.404 71.487m-33.911 0c0-21.996-17.414-38.493-38.493-38.493s-38.494 16.497-38.494 38.493 17.414 38.493 38.494 38.493 38.493-16.497 38.493-38.493m525.157 0c0 40.326-32.078 71.488-72.404 71.488s-72.404-31.162-72.404-71.488 32.078-71.487 72.404-71.487c40.326.916 72.404 31.161 72.404 71.487m-33.911 0c0-21.996-17.413-38.493-38.493-38.493-21.079 0-38.493 16.497-38.493 38.493s17.414 38.493 38.493 38.493 38.493-16.497 38.493-38.493m189.717 0c0 40.326-32.078 71.488-72.404 71.488s-72.404-31.162-72.404-71.488 32.078-71.487 72.404-71.487c40.326.916 72.404 31.161 72.404 71.487m-33.911 0c0-21.996-17.413-38.493-38.493-38.493s-38.493 16.497-38.493 38.493 17.413 38.493 38.493 38.493c21.996 0 38.493-16.497 38.493-38.493m46.742 66.905h32.994V51.666h-32.994zm63.239-19.247h4.582l5.499 9.165h3.666l-6.415-9.165c3.666-.916 5.499-2.749 5.499-6.415 0-4.583-3.666-7.332-8.249-7.332h-8.248v22.912h2.749v-9.165zm0-10.998h4.582c3.666 0 5.499 1.833 5.499 3.666 0 2.75-1.833 3.666-5.499 3.666h-4.582zm5.499 30.245c11.914 0 21.996-10.082 21.996-21.996 0-11.915-10.082-21.996-21.996-21.996-12.831 0-21.996 10.081-21.996 21.996-.917 11.914 9.165 21.996 21.996 21.996m0-41.243c10.081 0 19.246 8.249 19.246 19.247s-8.248 19.247-19.246 19.247-19.247-8.249-19.247-19.247c-.916-10.998 8.249-19.247 19.247-19.247"/></svg>',
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "peripherals", "deep-teal", "mint-accent", "editorial-grid"],
  shortTagsZh: ["外设硬件", "深森林青", "薄荷绿点", "巨标页脚"],
  shortTagsEn: ["Peripherals", "Deep Teal", "Mint Accent", "Giant Footer"],
  goodForZh: ["硬件品牌站", "外设电商网", "可持续专题", "产品目录页"],
  goodForEn: ["Hardware Brand", "Gear Store", "Impact Band", "Catalog Grid"],
  notForZh: ["金融对账单", "极简纯文本", "复古博客站"],
  notForEn: ["Bank Ledger", "Plain Text", "Retro Blog"],
  summaryZh:
    "以 Logitech 日本官方站（logicool）实测呈现极具辨识度的 #0D3A38 深森林青与 #00FDCF 荧光薄荷绿视觉系统，借白底六列棚拍方块矩阵与纯黑巨型字标页脚平衡工业精密感与零售效率。",
  summaryEn:
    "Captured from Logitech's official Japan storefront (`logicool`), balancing crisp #FFFFFF retail grids against #0D3A38 forest-teal feature bands, electric #00FDCF mint pill CTAs, and an oversized #000000 wordmark footer.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Brown",
    body: "Brown",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "60px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "teal-mint-industrial-peripheral-retail",
  ctaLabel: "Shop Now",
  light: {
    canvas: "#FFFFFF",
    surface: "#EAEBED",
    elevated: "#D6F5F0",
    border: "#D5D8DE",
    ink: "#1B1B1B",
    muted: "#5A5D64",
    accent: "#0D3A38",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101414",
    surface: "#0D3A38",
    elevated: "#184E4B",
    border: "#254C49",
    ink: "#F4F8F7",
    muted: "#A6C2BE",
    accent: "#00FDCF",
    accentFg: "#0D3A38"
  },
  rules: [
    "Alternate stark #FFFFFF retail grids with full-bleed #0D3A38 forest-teal narrative bands to maintain sharp visual pacing.",
    "Pair `#00FDCF` electric mint pill buttons (`60px` radius) strictly with deep `#0D3A38` text so contrast stays comfortably above WCAG AAA.",
    "Present hardware silhouettes on flat, borderless `#EAEBED` square tiles with tight macro crops inside three-column category showcases.",
    "Anchor the page bottom with a pure `#000000` footer housing an oversized crisp brand wordmark."
  ],
  rulesZh: [
    "在纯净 #FFFFFF 零售网格与满幅 #0D3A38 深森林青叙事区之间交替切换，建立强烈的视觉节奏。",
    "所有 60px 全圆角 #00FDCF 荧光薄荷绿胶囊按钮必须搭配深青 #0D3A38 文字，保证极致对比度与清晰度。",
    "产品线图标统一置于无边框 #EAEBED 浅灰方块中，热门分类卡片则采用大幅微距产品特写。",
    "页脚采用纯黑 #000000 底色配合超宽品牌字标作为极具气势的硬件官网收尾。"
  ],
  antiAiRulesEn: [
    "NEVER pair electric `#00FDCF` mint buttons with unreadable white text.",
    "NEVER add heavy drop shadows or glossy borders to clean `#EAEBED` category tiles.",
    "NEVER bury industrial hardware photography under busy translucent gradient overlays.",
    "NEVER shrink the iconic bold footer wordmark into a timid tiny copyright link."
  ],
  antiAiRulesZh: [
    "严禁在 #00FDCF 荧光薄荷绿按钮上搭配发虚难读的白字。",
    "严禁给干净扁平的 #EAEBED 浅灰品类方块添加多余投影或厚边框。",
    "严禁用花哨的半透明霓虹渐变遮挡工业级硬件微距实拍。",
    "严禁将收尾巨幅品牌字标缩成毫不起眼的小号文字。"
  ],
  scraped: logitechGScrapedData
};
