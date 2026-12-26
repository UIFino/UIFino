import type { CatalogBrandSpec } from "@/core/design-md";
import { medusaScrapedData } from "./scraped";

export const medusaSpec: CatalogBrandSpec = {
  id: "medusa",
  slug: "medusajs.com",
  siteUrl: "https://medusajs.com",
  name: "Medusa",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/medusa/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="M51.98 12.55 38.94 5.05a13.8 13.8 0 0 0-13.76 0l-13.1 7.5A13.75 13.75 0 0 0 5.22 24.44v15.06c0 4.92 2.65 9.43 6.85 11.89l13.05 7.56a13.8 13.8 0 0 0 13.76 0l13.04-7.56a13.75 13.75 0 0 0 6.86-11.89V24.44c.12-4.87-2.53-9.43-6.8-11.89ZM32.03 45.39a13.39 13.39 0 1 1 0-26.78 13.39 13.39 0 0 1 0 26.78Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "headless", "swiss-grid", "zinc-monochrome", "developer-first"],
  shortTagsZh: ["桌面网站", "电商零售", "银灰细网格", "无头电商台"],
  shortTagsEn: ["Website", "Commerce", "Swiss Hairline", "Agentic Commerce"],
  goodForZh: ["无头电商站", "开发者底座", "企业管理台", "云基础设施"],
  goodForEn: ["Headless Commerce", "Developer Platforms", "Order Admin Consoles", "Cloud Infrastructure"],
  notForZh: ["母婴快消店", "节日礼品页", "娱乐社区网"],
  notForEn: ["Playful Toy Stores", "Holiday Gift Guides", "Consumer Social Apps"],
  summaryZh:
    "以手术刀般精准的 #E4E4E7 1px 银灰结构网格贯通 #FFFFFF 纯白画布，配 #27272A 内高光微投影炭黑小圆角按钮与高保真订单后台界面，定义开源代理式电商工程美学。",
  summaryEn:
    "Precision #FFFFFF Swiss commerce platform ruled by continuous 1px #E4E4E7 architectural hairlines, tactile 6px #27272A inset-bevel CTAs, and crisp Zinc-scale order management UIs.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "Roboto Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "6px", "8px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "swiss-hairline-headless-commerce-grid",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F4F4F5",
    border: "#E4E4E7",
    ink: "#18181B",
    muted: "#52525B",
    accent: "#27272A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#09090B",
    surface: "#121215",
    elevated: "#18181B",
    border: "#27272A",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#FAFAFA",
    accentFg: "#09090B"
  },
  rules: [
    "Frame every section, 5-column capability tab strip, customer logo cell, and pricing matrix inside continuous 1px #E4E4E7 vertical and horizontal structural hairlines over #FFFFFF.",
    "Set clean `Inter` 500 display headings (40px–48px, `-0.02em` tracking, #18181B ink) paired with 14px–16px #52525B Zinc-600 body copy and restrained semantic status dots (`Paid`, `Shipped`, `Connected`).",
    "Craft compact 28px–32px tactile buttons (`border-radius: 6px`, 13px medium): #27272A charcoal primary with a `0.75px` top white inset highlight, and #FFFFFF secondary with a `1px` `rgba(0,0,0,0.08)` ring shadow.",
    "Switch seamlessly to a #09090B/#121215 Zinc dark architectural grid on `/enterprise` for SLA uptime histograms and RBAC permission matrices."
  ],
  rulesZh: [
    "在 #FFFFFF 纯白底板上用连续贯通的 1px #E4E4E7 银灰细线切分五大模块选项卡、十格客户徽标墙与定价功能矩阵。",
    "主次标题统一采用干净克制的 Inter 500 字重（40px～48px，字距 -0.02em，#18181B 深锌黑），仅在订单已付、已发货等状态点缀极小翠绿圆点。",
    "主次按钮采用紧凑精致的 28px～32px 高度与 6px 小圆角：#27272A 炭黑主按钮带顶部 0.75px 内高光微投影，白底次按钮用 1px 极淡外环阴影。",
    "在企业版专页平滑切换至 #09090B 深黑锌色细线网格，突显 99.99% 可用性柱状图与权限矩阵的专业厚重感。"
  ],
  antiAiRulesEn: [
    "NEVER add loud shopping-cart illustrations, rainbow SaaS gradients, or oversized 999px pill buttons; Medusa looks like precision developer infrastructure.",
    "NEVER break the vertical 1px #E4E4E7 container rails; align headers, feature columns, and testimonials strictly to the shared structural grid.",
    "NEVER use heavy blurry drop shadows; elevate Admin UI previews with crisp 1px multi-ring borders over #FAFAFA wells.",
    "NEVER oversize body copy or buttons; 13px medium triggers and dense data tables give Medusa its signature Linear-grade craft."
  ],
  antiAiRulesZh: [
    "严禁堆砌花哨购物车卡通插画、彩虹渐变光晕或臃肿大胶囊按钮，整体气质必须像精密开发者底座般冷静克制。",
    "严禁打断贯穿全页的左右 1px #E4E4E7 纵向基准线，标题、选项卡、徽标格与口碑框必须严丝合缝对齐网格。",
    "严禁滥用大范围弥散阴影，后台订单预览窗统一置于 #FAFAFA 浅灰凹槽内并以 1px 细腻多层描边提亮。",
    "严禁把按钮和说明字号做得粗大松散，13px 紧凑按钮与真实高密度后台字段才是品牌精髓。"
  ],
  scraped: medusaScrapedData
};
