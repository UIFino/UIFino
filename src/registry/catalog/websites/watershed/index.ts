import type { CatalogBrandSpec } from "@/core/design-md";
import { watershedScrapedData } from "./scraped";

export const watershedSpec: CatalogBrandSpec = {
  id: "watershed",
  slug: "watershed.com",
  siteUrl: "https://watershed.com",
  name: "Watershed",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/watershed/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 131 28" fill="none" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor"><path d="M53.2404 20.5495C51.186 20.5495 49.5811 19.3778 49.5811 17.163C49.5811 14.7395 51.507 13.8086 53.6095 13.8086H55.3268C56.3861 13.8086 56.8676 13.3913 56.8676 12.6531C56.8676 11.6901 55.9848 11.2247 54.8453 11.2247C53.4811 11.2247 52.6144 11.8827 52.5342 13.0543H49.9983C50.1588 10.7753 51.6354 9.29871 54.8132 9.29871C57.991 9.29871 59.291 10.8395 59.291 12.9741V17.5161C59.291 18.0297 59.4836 18.2223 59.9972 18.2223H60.3985V20.2124H58.7454C57.5898 20.2124 56.9478 19.6346 56.9478 18.6396V18.2383H56.9157C56.2416 19.8112 54.8774 20.5495 53.2404 20.5495ZM53.9947 18.5914C55.4391 18.5914 56.8676 17.6926 56.8676 15.4938V14.5148H56.8355C56.5145 15.1728 55.8885 15.4938 54.7972 15.542L54.0107 15.5741C52.7428 15.6062 52.1971 16.2482 52.1971 17.0827C52.1971 17.9173 52.7428 18.6075 54.0107 18.6075L53.9947 18.5914Z"/><path d="M62.051 17.3556V11.6259H60.0127V9.63575H62.051V6.74683H64.4905V9.63575H67.6844V11.6259H64.4905V17.0025C64.4905 17.9013 64.956 18.2544 65.7584 18.2544H67.7325V20.2445H64.9239C63.03 20.2445 62.0349 19.2976 62.0349 17.3716L62.051 17.3556Z"/><path d="M68.3262 14.932C68.3262 11.4172 70.5089 9.3147 73.5583 9.3147C76.6078 9.3147 78.646 11.1283 78.646 14.5308V15.6222H70.9102C70.9904 17.4358 72.0015 18.6235 73.6225 18.6235C74.7942 18.6235 75.6769 17.9815 76.0139 16.9703H78.5177C78.0522 19.0889 76.2065 20.5494 73.5904 20.5494C70.4608 20.5494 68.3422 18.4309 68.3422 14.932H68.3262ZM76.2065 13.8728C76.2065 12.332 75.2756 11.2406 73.6225 11.2406C71.9694 11.2406 71.0867 12.3962 70.9262 13.8728H76.2065Z"/><path d="M80.3154 9.6355H82.7068V11.3047H82.7389C83.2365 10.2454 83.9105 9.6355 85.3229 9.6355H86.3501V11.6256H84.8896C83.4291 11.6256 82.755 12.4121 82.755 14.1454V20.2282H80.3315V9.6355H80.3154Z"/><path d="M86.9272 16.7136H89.4309C89.4951 18.0457 90.3297 18.6234 91.5816 18.6234C92.8334 18.6234 93.6038 18.0136 93.6038 17.0666C93.6038 16.2321 93.0902 15.7345 91.7742 15.7345H90.6186C88.4037 15.7345 87.1198 14.5148 87.1198 12.7333C87.1198 10.711 88.7568 9.3147 91.5334 9.3147C94.31 9.3147 95.947 10.8234 96.0112 13.0703H93.5236C93.4594 11.8826 92.8174 11.2406 91.5174 11.2406C90.3618 11.2406 89.6556 11.7863 89.6556 12.653C89.6556 13.4394 90.2494 13.8246 91.2285 13.8246H92.4964C95.0322 13.8246 96.1878 15.253 96.1878 16.9864C96.1878 19.0889 94.5347 20.5654 91.5816 20.5654C88.6284 20.5654 86.9753 19.0568 86.9111 16.7296L86.9272 16.7136Z"/><path d="M97.873 6.77881H100.297V9.50724C100.297 9.98872 100.297 10.3579 100.264 11.2566H100.297C100.858 10.1011 101.95 9.31464 103.474 9.31464C105.641 9.31464 107.134 10.8233 107.134 13.3912V20.2284H104.71V13.8727C104.71 11.9789 103.908 11.2566 102.704 11.2566C101.5 11.2566 100.297 12.0431 100.297 14.1616V20.2284H97.873V6.77881Z"/><path d="M108.787 14.932C108.787 11.4172 110.954 9.3147 114.019 9.3147C117.085 9.3147 119.107 11.1283 119.107 14.5308V15.6222H111.371C111.451 17.4358 112.462 18.6235 114.083 18.6235C115.255 18.6235 116.138 17.9815 116.475 16.9703H118.979C118.513 19.0889 116.667 20.5494 114.051 20.5494C110.906 20.5494 108.803 18.4309 108.803 14.932H108.787ZM116.667 13.8728C116.667 12.332 115.737 11.2406 114.083 11.2406C112.43 11.2406 111.548 12.3962 111.387 13.8728H116.667Z"/><path d="M120.311 14.932C120.311 11.2566 122.557 9.31464 125.029 9.31464C126.65 9.31464 127.934 10.1492 128.576 11.4974H128.608C128.576 11.1282 128.576 10.8073 128.576 10.4221V6.77881H131V20.2283H128.592V19.5222C128.592 19.137 128.592 18.7839 128.608 18.3826H128.576C127.934 19.7308 126.65 20.5654 125.029 20.5654C122.557 20.5654 120.311 18.6234 120.311 14.948V14.932ZM125.751 18.6234C127.517 18.6234 128.576 17.1629 128.576 14.932C128.576 12.7011 127.517 11.2406 125.751 11.2406C123.986 11.2406 122.911 12.7011 122.911 14.932C122.911 17.1629 123.97 18.6234 125.751 18.6234Z"/><path d="M48.3637 6.6665L44.1105 16.6975H44.0624L39.8413 6.6665H37.0166L43.0994 20.1321H45.0895L51.1563 6.6665H48.3637Z"/><path d="M39.9861 11.7703L37.6589 17.2432H37.6268L33.3897 6.6665H30.5811L36.6638 20.1321H38.6379L41.3664 14.0654L39.9861 11.7863V11.7703Z"/></g><g stroke="currentColor"><path d="M1.57812 11.7096C2.76167 10.4704 4.04899 8.34795 8.7383 9.45263C14.241 10.748 14.0811 16.734 18.7171 18.548C24.4077 20.7742 25.4847 16.3442 25.4847 16.3442" stroke-width="2.30806" stroke-miterlimit="10"/><path d="M13.5393 25.833C20.3334 25.833 25.8412 20.327 25.8412 13.5349C25.8412 6.74278 20.3334 1.23669 13.5393 1.23669C6.74508 1.23669 1.2373 6.74278 1.2373 13.5349C1.2373 20.327 6.74508 25.833 13.5393 25.833Z" stroke-width="2.3349" stroke-miterlimit="10"/><path d="M13.6278 25.8331C16.9981 25.8331 19.7303 20.3382 19.7303 13.5598C19.7303 6.78153 16.9981 1.28662 13.6278 1.28662C10.2575 1.28662 7.52539 6.78153 7.52539 13.5598C7.52539 20.3382 10.2575 25.8331 13.6278 25.8331Z" stroke-width="2.32112" stroke-miterlimit="10"/><path d="M13.5391 1.23401V25.8331" stroke-width="2.32112" stroke-miterlimit="10"/></g></svg>',
  platformLabel: "Web · Climate Finance & ESG",
  category: "Fintech",
  tags: ["fintech", "light", "cobalt", "enterprise", "esg"],
  shortTagsZh: ["桌面网站", "气候金融", "钴蓝白底", "企业披露"],
  shortTagsEn: ["Website", "Climate Fintech", "Cobalt White", "ESG Audit"],
  goodForZh: ["碳账核算", "合规披露", "企业官网", "气候指南"],
  goodForEn: ["Carbon Accounting", "ESG Disclosure", "Enterprise SaaS", "Policy Guides"],
  notForZh: ["娱乐社区", "促销电商", "暗黑游戏"],
  notForEn: ["Consumer Social", "Promo E-Commerce", "Dark Gaming"],
  summaryZh:
    "以高信任感纯净白（#FFFFFF）搭配深海蓝暗段（#041330）与高饱和钴蓝按钮（#265CFF），结合 72px 紧字距 Messina Sans 几何无衬线标题、2px 锐利微圆角按钮、Geist Mono 钴蓝眉标及底部柔和粉蓝转化带，树立企业级气候金融与合规审计视觉标杆。",
  summaryEn:
    "Balances crisp white enterprise surfaces (#FFFFFF) with deep navy bands (#041330) and decisive cobalt CTAs (#265CFF), pairing tightly tracked 72px Messina Sans headlines, sharp 2px-radius controls, Geist Mono eyebrows, and a blush-gradient closing band.",
  openFontAlt: "Inter + Geist Mono",
  fonts: {
    display: "messinaSans",
    body: "messinaSans",
    mono: "GeistMono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["2px", "4px", "8px", "9999px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "enterprise-climate-fintech",
  ctaLabel: "Request a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F8FF",
    elevated: "#E6EBF5",
    border: "#D1D8E5",
    ink: "#242633",
    muted: "#666C80",
    accent: "#265CFF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#041330",
    surface: "#0C1E42",
    elevated: "#182D57",
    border: "#233A68",
    ink: "#F5F7FA",
    muted: "#95A4C2",
    accent: "#265CFF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Keep primary buttons razor-crisp with 2px corners, zero drop-shadow, and solid #265CFF cobalt fill paired with pure #FFFFFF labels.",
    "Alternate clean white sections (#FFFFFF) with full-bleed #041330 deep navy audit bands and finish with a soft white-to-blush conversion gradient rather than heavy dark CTA boxes.",
    "Set Messina Sans display headlines at 500 medium weight with tight -0.04em tracking (72px/1.00) and introduce sections with 14px cobalt Geist Mono eyebrows.",
    "Frame compliance reports and ESG telemetry cards with 1px #E6EBF5 or #C0D0F0 cool-slate hairlines and restrained 4px radius to signal audit-grade rigor."
  ],
  rulesZh: [
    "主行动按钮统一保持 2px 锐利微圆角、无阴影及实心 #265CFF 钴蓝底配纯白字，强化审计级金融工具的克制决断力。",
    "节奏上以洁白主画布（#FFFFFF）与通栏 #041330 深海蓝暗段交替，文末用淡粉白渐变转化带温和收尾，避免突兀的沉重黑块。",
    "大标题采用 500 中粗字重与 -0.04em 紧负字距（72px / 1.00 行高），并以 14px 钴蓝 Geist Mono 等宽眉标区分数据与章节层次。",
    "合规披露选择器与碳核算卡片采用 1px #E6EBF5 / #C0D0F0 冷蓝细边与 4px 轻圆角，传递可验证的财务审计精度。"
  ],
  antiAiRulesEn: [
    "NEVER replace Watershed's decisive #265CFF cobalt enterprise palette with cliché eco-green leaf gradients or soft pastel mint cards.",
    "NEVER turn sharp 2px-radius Request a demo buttons into bubbly 9999px pill buttons with glowing blue shadows.",
    "NEVER use generic cartoon Earth illustrations instead of real CDP/CSRD/ISSB disclosure UI and editorial energy photography.",
    "NEVER lose the 500-weight tight-tracked sans hierarchy by switching to puffy 800-weight headings or decorative script fonts."
  ],
  antiAiRulesZh: [
    "严禁用俗套的环保浅绿树叶渐变替换 Watershed 标志性的 #265CFF 审计钴蓝与 #041330 深海蓝金融配色。",
    "严禁把 2px 锐角主按钮改成臃肿的 9999px 全圆角胶囊按钮或添加发散蓝色发光阴影。",
    "严禁用廉价卡通地球插画替代真实的 CDP/CSRD/ISSB 合规披露表单界面与高质感光伏能源纪实摄影。",
    "严禁将 500 中粗紧字距无衬线标题改成笨重 800 超粗黑体或装饰手写体，破坏专业财务披露的冷静秩序。"
  ],
  scraped: watershedScrapedData
};
