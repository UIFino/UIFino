import type { CatalogBrandSpec } from "@/core/design-md";
import { depotScrapedData } from "./scraped";

export const depotSpec: CatalogBrandSpec = {
  id: "depot",
  slug: "depot.dev",
  siteUrl: "https://depot.dev",
  name: "Depot",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/depot/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M512 438.857H365.714C347.94 438.858 332.142 447.317 322.109 460.422C322.085 460.483 322.048 460.532 321.999 460.581C321.828 460.8 321.657 461.02 321.499 461.239L321.438 461.275C301.763 487.204 272.457 505.429 238.812 510.537C232.497 511.5 226.024 512 219.429 512H0V438.857H182.857C189.452 438.857 195.926 438.358 202.24 437.395C235.886 432.287 265.192 414.062 284.867 388.133L284.928 388.096C285.086 387.876 285.257 387.657 285.428 387.438C285.476 387.389 285.513 387.34 285.537 387.279C295.57 374.175 311.369 365.714 329.143 365.714H512V438.857ZM170.667 292.571C197.742 292.571 221.379 307.285 234.021 329.143C221.379 351 197.742 365.714 170.667 365.714H0V292.571H170.667ZM219.429 146.286C226.024 146.286 232.497 146.786 238.812 147.749C272.457 152.857 301.763 171.082 321.438 197.011L321.499 197.047C321.657 197.266 321.828 197.486 321.999 197.705C322.048 197.754 322.085 197.802 322.109 197.863C332.142 210.968 347.94 219.429 365.714 219.429H512V292.571H329.143C311.369 292.571 295.57 284.112 285.537 271.007C285.513 270.946 285.477 270.896 285.428 270.848C285.257 270.628 285.086 270.409 284.928 270.189L284.867 270.153C265.192 244.224 235.886 225.999 202.24 220.892C195.926 219.929 189.452 219.429 182.857 219.429H0V146.286H219.429ZM292.571 0C299.166 0 305.639 0.499861 311.954 1.46289C345.6 6.57069 374.906 24.7955 394.581 50.7246L394.643 50.7607C394.801 50.9801 394.972 51.1995 395.143 51.4189C395.191 51.4677 395.228 51.5172 395.252 51.5781C405.285 64.6828 421.084 73.1426 438.857 73.1426H512V146.286H402.286C384.512 146.286 368.713 137.825 358.681 124.721C358.656 124.66 358.619 124.611 358.57 124.562C358.4 124.343 358.23 124.124 358.071 123.904L358.01 123.867C338.334 97.9382 309.028 79.7133 275.383 74.6055C269.068 73.6424 262.595 73.1426 256 73.1426H0V0H292.571Z" fill="currentColor"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "industrial", "ci", "devtools", "periwinkle"],
  shortTagsZh: ["桌面网站", "开发工具", "银灰紫晕", "构建基建"],
  shortTagsEn: ["Website", "DevTools", "Silver Mist", "CI Delivery"],
  goodForZh: ["构建工具", "研发平台", "定价方案", "技术文档"],
  goodForEn: ["CI Runners", "Dev Delivery", "SaaS Pricing", "Developer Docs"],
  notForZh: ["美妆护肤", "餐饮预约", "儿童教育"],
  notForEn: ["Skincare Retail", "Dining Booking", "Kids Learning"],
  summaryZh:
    "工业银灰雾感画布（#EAECF0）搭配 92px 紧凑负字距 Neue Montreal 巨字、斜向紫蓝氛围光带与 1px #C6CED1 钢灰细线格，机器级软件构建与 CI 交付基础设施官网。",
  summaryEn:
    "Industrial silver-mist canvas (#EAECF0) anchored by towering 92px tightly tracked Neue Montreal headlines, diagonal periwinkle-violet light washes, and crisp 1px #C6CED1 architectural hairlines.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Neue Montreal",
    body: "Neue Montreal Text",
    mono: "ui-monospace",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "devtools-platform",
  ctaLabel: "Get started",
  light: {
    canvas: "#EAECF0",
    surface: "#F4F6F9",
    elevated: "#DBE0E2",
    border: "#C6CED1",
    ink: "#080808",
    muted: "#595D62",
    accent: "#3852D6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#04040B",
    surface: "#0F111A",
    elevated: "#1A1D2B",
    border: "#2A2F42",
    ink: "#EEEEF0",
    muted: "#9CA3AF",
    accent: "#7C92FF",
    accentFg: "#04040B"
  },
  rules: [
    "Ground marketing and docs layouts on industrial silver-mist (#EAECF0) with soft #F4F6F9 surfaces and crisp 1px #C6CED1 steel-gray grid lines.",
    "Deploy diagonal periwinkle-violet atmospheric washes strictly across the hero and closing footer bands to anchor visual identity.",
    "Set hero H1 at commanding 92px Neue Montreal (DM Sans fallback) with tight 0.90 line-height and -0.03em tracking in #080808 obsidian ink.",
    "Keep buttons machined at 6px radius with zero drop shadows and reserve #3852D6 cobalt strictly for high-signal focus states and CTAs."
  ],
  rulesZh: [
    "全页基底采用工业银灰雾色（#EAECF0），辅以 #F4F6F9 卡片面与 1px #C6CED1 冷钢灰细线构建秩序。",
    "紫蓝色斜向氛围光带严格收束于首屏与页脚锚点，中段内容保持纯净冷静灰白。",
    "首屏 H1 放大至 92px 紧凑负字距（-0.03em）与 0.90 超紧行高（开源平替 DM Sans），以 #080808 纯墨黑直击视线。",
    "按钮保持 6px 利落圆角与零弥散投影，#3852D6 钴蓝仅克制用于重点状态与主行动点。"
  ],
  antiAiRulesEn: [
    "NEVER flood middle pricing tables or docs cards in neon purple glow; preserve the calm #EAECF0 steel-mist discipline.",
    "NEVER add bubbly 24px+ rounded corners or heavy floating shadows to Depot's machined 6px–8px frames.",
    "NEVER wash out secondary gray copy below WCAG AA (#595D62 on #EAECF0).",
    "NEVER substitute generic cartoon rockets for clean architectural build-stack diagrams."
  ],
  antiAiRulesZh: [
    "严禁把定价矩阵或文档列表浸没在霓虹蓝紫光晕中，保持银灰雾面的工业克制感。",
    "严禁将 6px–8px 利落机械倒角改成 24px 以上气泡大圆角或厚重投影。",
    "严禁把次级冷灰文案调得过浅破坏对比度（基准 #595D62 配 #EAECF0）。",
    "严禁用卡通火箭插画替代干净的软件交付流水线与构建架构图。"
  ],
  scraped: depotScrapedData
};
