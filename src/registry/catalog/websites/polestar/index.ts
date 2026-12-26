import type { CatalogBrandSpec } from "@/core/design-md";
import { polestarScrapedData } from "./scraped";

export const polestarSpec: CatalogBrandSpec = {
  id: "polestar",
  slug: "polestar.com",
  siteUrl: "https://www.polestar.com/us",
  name: "Polestar",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/polestar/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 101 24" fill="none" role="img" aria-label="Polestar"><path fill="currentColor" d="M0 .22h6.6c.92 0 1.88.04 2.88.12 1.02.08 2 .36 2.94.84.96.5 1.68 1.25 2.16 2.25.5 1 .75 2.12.75 3.36 0 1.32-.27 2.45-.81 3.39a5.61 5.61 0 0 1-2.13 2.19c-.62.38-1.43.65-2.43.81-1 .16-2.18.24-3.54.24H2.94V22H0V.22Zm6.72 10.8c.76 0 1.45-.03 2.07-.09.62-.08 1.1-.2 1.44-.36.68-.34 1.19-.85 1.53-1.53.36-.68.54-1.43.54-2.25 0-.82-.18-1.56-.54-2.22-.34-.68-.85-1.19-1.53-1.53-.34-.18-.82-.29-1.44-.33-.62-.06-1.31-.09-2.07-.09H2.94v8.4h3.78ZM23.111 22.45c-1.14 0-2.17-.2-3.09-.6-.92-.4-1.71-.96-2.37-1.68-.64-.72-1.13-1.58-1.47-2.58-.34-1.02-.51-2.13-.51-3.33 0-1.2.17-2.3.51-3.3.36-1 .86-1.86 1.5-2.58a6.45 6.45 0 0 1 2.34-1.71c.94-.4 1.98-.6 3.12-.6 1.16 0 2.2.2 3.12.6.94.4 1.73.97 2.37 1.71.66.72 1.16 1.58 1.5 2.58.36 1 .54 2.1.54 3.3 0 1.2-.18 2.31-.54 3.33-.34 1-.84 1.86-1.5 2.58-.64.72-1.43 1.28-2.37 1.68-.94.4-1.99.6-3.15.6Zm0-2.19c.72 0 1.37-.14 1.95-.42.6-.3 1.1-.71 1.5-1.23.4-.52.71-1.14.93-1.86.22-.74.33-1.56.33-2.46 0-.9-.11-1.71-.33-2.43-.22-.74-.54-1.37-.96-1.89-.4-.54-.89-.95-1.47-1.23-.56-.3-1.2-.45-1.92-.45-.7 0-1.34.14-1.92.42-.56.28-1.04.68-1.44 1.2-.4.52-.71 1.15-.93 1.89-.22.72-.33 1.53-.33 2.43 0 .9.1 1.72.3 2.46.22.74.53 1.38.93 1.92.4.52.88.93 1.44 1.23.58.28 1.22.42 1.92.42ZM32.924.22h2.76V22h-2.76V.22ZM45.29 22.45c-2.38 0-4.2-.72-5.46-2.16-1.26-1.46-1.89-3.47-1.89-6.03 0-1.16.17-2.24.51-3.24.34-1 .83-1.87 1.47-2.61.66-.74 1.44-1.31 2.34-1.71.92-.42 1.95-.63 3.09-.63 2.42 0 4.19.79 5.31 2.37 1.14 1.58 1.71 3.81 1.71 6.69H40.82c.04.76.18 1.46.42 2.1.24.62.56 1.16.96 1.62.42.44.89.79 1.41 1.05.54.24 1.13.36 1.77.36 1 0 1.86-.24 2.58-.72.74-.48 1.25-1.28 1.53-2.4h2.88c-.14.88-.42 1.66-.84 2.34-.42.66-.95 1.21-1.59 1.65-.62.44-1.33.77-2.13.99-.78.22-1.62.33-2.52.33Zm4.14-9.57c-.16-1.56-.62-2.71-1.38-3.45-.76-.76-1.7-1.14-2.82-1.14-1.18 0-2.15.38-2.91 1.14-.76.74-1.24 1.89-1.44 3.45h8.55ZM56.195 17.14c.04 1.06.4 1.86 1.08 2.4.7.52 1.68.78 2.94.78 1.06 0 1.87-.19 2.43-.57.58-.4.87-.98.87-1.74 0-.48-.11-.87-.33-1.17-.22-.3-.52-.54-.9-.72-.36-.2-.78-.35-1.26-.45-.48-.12-.98-.23-1.5-.33-.68-.12-1.36-.26-2.04-.42-.68-.16-1.3-.4-1.86-.72-.54-.34-.99-.79-1.35-1.35-.34-.58-.51-1.34-.51-2.28 0-.66.14-1.26.42-1.8.3-.56.71-1.04 1.23-1.44.54-.4 1.18-.71 1.92-.93.76-.22 1.6-.33 2.52-.33 1.9 0 3.4.44 4.5 1.32 1.1.86 1.65 2.19 1.65 3.99h-2.73c0-1.12-.3-1.92-.9-2.4-.58-.5-1.45-.75-2.61-.75-.96 0-1.72.2-2.28.6-.56.38-.84.9-.84 1.56 0 .44.1.8.3 1.08.22.28.5.51.84.69.34.18.74.33 1.2.45.46.1.95.2 1.47.3.68.14 1.38.3 2.1.48.72.16 1.36.41 1.92.75.58.34 1.05.8 1.41 1.38.38.58.57 1.35.57 2.31 0 .7-.16 1.34-.48 1.92-.32.56-.76 1.04-1.32 1.44-.56.4-1.23.71-2.01.93-.76.22-1.59.33-2.49.33-2.12 0-3.77-.46-4.95-1.38-1.16-.92-1.76-2.23-1.8-3.93h2.79ZM73.356 22.27c-.6 0-1.15-.08-1.65-.24-.48-.14-.89-.38-1.23-.72-.32-.34-.57-.8-.75-1.38-.18-.58-.27-1.29-.27-2.13v-9h-2.85V6.52h2.85V2.77h2.76v3.75h3.36V8.8h-3.36v7.71c0 .54.01 1.03.03 1.47.04.42.12.78.24 1.08.12.28.3.5.54.66.26.14.61.21 1.05.21h.69c.26-.02.55-.07.87-.15V22c-.82.18-1.58.27-2.28.27ZM81.575 22.33c-1.72 0-3.05-.43-3.99-1.29-.92-.88-1.38-2.01-1.38-3.39 0-.84.16-1.54.48-2.1.34-.58.78-1.05 1.32-1.41.56-.38 1.2-.67 1.92-.87.72-.22 1.46-.38 2.22-.48a29.5 29.5 0 0 1 2.28-.27c.76-.06 1.46-.13 2.1-.21v-.54c0-1.16-.27-2.05-.81-2.67-.54-.64-1.41-.96-2.61-.96-1.08 0-1.95.26-2.61.78-.66.52-.99 1.34-.99 2.46h-2.73c0-.84.15-1.59.45-2.25.32-.66.76-1.21 1.32-1.65.56-.46 1.23-.81 2.01-1.05.78-.24 1.63-.36 2.55-.36 1.46 0 2.6.22 3.42.66.82.44 1.43 1 1.83 1.68.4.68.64 1.44.72 2.28.1.82.15 1.62.15 2.4v4.23c0 .9.02 1.73.06 2.49.06.76.17 1.49.33 2.19h-2.58c-.04-.22-.08-.49-.12-.81-.04-.34-.07-.77-.09-1.29-.66.88-1.42 1.51-2.28 1.89-.86.36-1.85.54-2.97.54Zm.63-2.01c.56 0 1.1-.07 1.62-.21.52-.14.98-.39 1.38-.75.4-.38.72-.89.96-1.53.24-.66.36-1.5.36-2.52v-.87c-.58.08-1.3.15-2.16.21-.86.04-1.69.16-2.49.36-.8.2-1.48.51-2.04.93-.56.4-.84.99-.84 1.77 0 .76.28 1.39.84 1.89.58.48 1.37.72 2.37.72ZM92.256 6.52h2.61V8.8c.6-.94 1.26-1.58 1.98-1.92.72-.36 1.51-.54 2.37-.54.58 0 1.16.06 1.74.18v2.43c-.34-.06-.66-.11-.96-.15-.3-.04-.59-.06-.87-.06-.84 0-1.53.15-2.07.45-.52.28-.93.69-1.23 1.23-.3.52-.51 1.16-.63 1.92s-.18 1.61-.18 2.55V22h-2.76V6.52Z"/></svg>',
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "ev", "swiss-grid", "nordic", "monochrome"],
  shortTagsZh: ["桌面网站", "智能硬件", "瑞士网格", "极简纯电"],
  shortTagsEn: ["Website", "Hardware", "Swiss Grid", "Nordic EV"],
  goodForZh: ["智能汽车站", "工业设计品", "极简硬件页", "品牌展厅网"],
  goodForEn: ["EV Brand Flagships", "Industrial Hardware", "Swiss Editorial Sites", "Product Showrooms"],
  notForZh: ["促销电商城", "重彩游戏站", "高密监控台"],
  notForEn: ["Flash-Sale Stores", "Neon Gaming Portals", "Dense Telemetry UIs"],
  summaryZh:
    "以建筑感冷白画布（#FFFFFF）与浅石膏灰展厅（#F0F0F0）构建纯正北欧瑞士排版美学，用零圆角直角按钮、Polestar Unica 紧字距无衬线、全宽细线行动目录与克制安全橙箭头（#FF7500）树立电动出行硬件官网标杆。",
  summaryEn:
    "Architectural #FFFFFF and #F0F0F0 studio surfaces shaped by Swiss-Nordic grid discipline, zero-radius sharp rectangular controls, tight-tracked Polestar Unica neo-grotesk type, full-width ruled action lists, and surgical #FF7500 safety-orange directional arrows.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Polestar Unica",
    body: "Polestar Unica",
    mono: "IBM Plex Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 16, 24, 32, 48, 64, 96],
  archetype: "swiss-nordic-ev-showroom",
  ctaLabel: "View available cars",
  light: {
    canvas: "#FFFFFF",
    surface: "#F0F0F0",
    elevated: "#E6E6E6",
    border: "#D4D4D4",
    ink: "#101820",
    muted: "#53565A",
    accent: "#FF7500",
    accentFg: "#101820"
  },
  dark: {
    canvas: "#101820",
    surface: "#1B2128",
    elevated: "#262E37",
    border: "#38414C",
    ink: "#FFFFFF",
    muted: "#A6ADB5",
    accent: "#FF7500",
    accentFg: "#101820"
  },
  rules: [
    "Anchor >= 90% of the page in pure #FFFFFF and #F0F0F0 architectural studio grays, punctuated only by a single dark slate vehicle-promise band and sharp #101820 monochrome ink.",
    "Enforce strict 0px corner radius on every button, vehicle card, input, and accordion row; replace rounded pills with crisp 1px rectangular outlines and full-width horizontal rules.",
    "Set all headings and navigation in tight-tracked neo-grotesk type (Polestar Unica / Inter at 400 regular weight, -0.04em tracking) rather than heavy 800-weight display fonts.",
    "Restrict chromatic accent strictly to Polestar's surgical #FF7500 safety-orange directional arrows (->) and hover cues while keeping vehicle photography crisp and uncropped on neutral backdrops."
  ],
  rulesZh: [
    "全站 90% 以上保持 #FFFFFF 纯白与 #F0F0F0 浅石膏灰建筑展厅底色，仅在中段穿插一幅深灰石板车队承诺大片制造明暗节奏。",
    "所有按钮、车型展卡、FAQ 折叠项与页脚表单严守 0px 纯直角边界，拒绝胖圆角胶囊，以 1px 贯穿细横线划分瑞士网格秩序。",
    "大标题与行动目录全部使用 400 常规字重紧字距无衬线（Polestar Unica，开源平替 Inter，字距 -0.04em），靠字号落差与留白而非粗黑体建立层级。",
    "高饱和 #FF7500 瑞典安全橙极度克制，仅用于关键链接箭头与交互点缀，让侧视棚拍车型本身成为画面绝对主角。"
  ],
  antiAiRulesEn: [
    "NEVER apply 16px–9999px pill radii or drop shadows to Polestar buttons, vehicle cards, or FAQ panels; everything stays razor-sharp at 0px.",
    "NEVER overlay glowing neon headlights, dark cyberpunk fog, or multi-stop gradients onto clean studio EV photography.",
    "NEVER use heavy 700–900 bold marketing slogans or centered hero clutter; keep headlines left-aligned in calm 400-weight Swiss typography.",
    "NEVER crowd vehicle specs into colorful SaaS badge grids; rely on generous white negative space, hairline borders, and single-line directional links."
  ],
  antiAiRulesZh: [
    "严禁给任何按钮、车型卡或 FAQ 面板施加圆角或弥散投影，全站坚持 0px 刀切建筑直角。",
    "严禁在冷峻棚拍电车图上叠加霓虹车灯炫光、赛博迷雾或多彩科技渐变背景。",
    "严禁使用 800 粗重咆哮体居中营销标语，标题一律保持左对齐 400 轻盈瑞士排版气韵。",
    "严禁用彩色标签徽章墙堆砌车辆卖点，必须依靠大面积纯白负空间、1px 细横线与利落箭头链接导流。"
  ],
  scraped: polestarScrapedData
};
