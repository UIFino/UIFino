import type { CatalogBrandSpec } from "@/core/design-md";
import { rechargeScrapedData } from "./scraped";

export const rechargeSpec: CatalogBrandSpec = {
  id: "recharge",
  slug: "getrecharge.com",
  siteUrl: "https://getrecharge.com",
  name: "Recharge",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/recharge/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Recharge"><path fill-rule="evenodd" clip-rule="evenodd" d="M29.9466 14.9889C29.9466 23.2585 23.2428 29.9622 14.9733 29.9622C6.70377 29.9622 0 23.2585 0 14.9889C0 6.7194 6.70377 0.015625 14.9733 0.015625C23.2428 0.015625 29.9466 6.7194 29.9466 14.9889ZM8.98127 20.9129H16.4024C16.5163 20.9129 16.5733 20.7708 16.5163 20.6714L10.5196 13.2422C10.4341 13.1428 10.2917 13.1854 10.2632 13.299L8.82457 20.7282C8.81032 20.8277 8.88155 20.9129 8.98127 20.9129ZM8.84177 9.69873H16.2629C16.3626 9.69873 16.4338 9.78396 16.4196 9.8834L14.9809 17.3126C14.9524 17.4263 14.81 17.4689 14.7245 17.3695L8.72781 9.92601C8.65658 9.84078 8.71356 9.69873 8.84177 9.69873ZM17.0174 9.81237C17.0316 9.75555 17.0886 9.69873 17.1598 9.69873H22.5013C22.5868 9.69873 22.6723 9.78396 22.658 9.86919L21.6609 14.6989C21.6467 14.7699 21.5897 14.8125 21.5185 14.8125H21.3619C18.7267 14.8125 16.6328 12.3834 17.0174 9.81237Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["dark", "commerce", "subscriptions", "cobalt-blue", "editorial-serif", "dtc"],
  shortTagsZh: ["桌面网站", "电商零售", "订阅平台", "黑曜钴蓝"],
  shortTagsEn: ["Website", "Commerce", "Subscriptions", "Obsidian Cobalt"],
  goodForZh: ["周期购平台", "SaaS官网", "会员留存页", "B2B方案站"],
  goodForEn: ["Subscription SaaS", "Retention Platforms", "Editorial B2B Sites", "Enterprise Commerce"],
  notForZh: ["儿童玩具站", "纯工具表格", "极简纸媒网"],
  notForEn: ["Playful Toy Shops", "Dense Spreadsheets", "Plain Text Blogs"],
  summaryZh:
    "以深邃纯黑画布（#000000）与暖米白（#FCFAF9 / #F7F3F0）大块交替推进，搭配 80px P22 Mackinac Pro 复古人文衬线标题、#0129F1 高饱和电光钴蓝全圆角胶囊主钮及克制的 #DCEC5A 酸柠高光数字，重塑企业级订阅电商质感。",
  summaryEn:
    "Deep #000000 obsidian bands alternating with warm #FCFAF9 / #F7F3F0 editorial ivory, anchored by 80px P22 Mackinac Pro serif display titles, crisp #0129F1 cobalt pill CTAs, and restrained #DCEC5A lime KPI callouts.",
  openFontAlt: "Fraunces + Inter + IBM Plex Mono",
  fonts: {
    display: "p22-mackinac-pro",
    body: "Inter",
    mono: "IBM Plex Mono",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: ["0px", "8px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "obsidian-serif-cobalt-subscription-saas",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FCFAF9",
    surface: "#F7F3F0",
    elevated: "#FFFFFF",
    border: "#E3DCD6",
    ink: "#0B0B0B",
    muted: "#5C5855",
    accent: "#0129F1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#131313",
    elevated: "#1A1A1A",
    border: "#2E2E2E",
    ink: "#FFFFFF",
    muted: "#B0AAA4",
    accent: "#0129F1",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Alternate heavy #000000 / #131313 editorial dark bands with crisp #FCFAF9 warm-ivory sections so complex subscription workflows read like a premium business journal.",
    "Set monumental display titles in warm serif (P22 Mackinac Pro / Fraunces at 56–80px, -0.015em tracking) while anchoring UI menus, badges, and buttons in clean Inter sans.",
    "Focus primary conversion CTAs strictly on solid #0129F1 electric-cobalt full-pill buttons (48px height, #FFFFFF text) framed beneath a 140px announcement + transparent header.",
    "Highlight headline subscription ROI metrics ($1B+, 95%+, 11%, 3x) with crisp tabular serif numerals and subtle #DCEC5A chart-lime accents exclusively on dark panels."
  ],
  rulesZh: [
    "全站以 #000000 / #131313 纯黑章节与 #FCFAF9 暖米白画布大幅交替，让复杂的订阅留存产品呈现出高级商业画报韵律。",
    "主标题选用温润复古衬线（开源平替 Fraunces，56～80px，字距 -0.015em），界面按钮、表单与后台预览落回利落的 Inter 无衬线体。",
    "全站转化主钮锁定 #0129F1 电光钴蓝实心全圆角胶囊（48px 高，纯白文字），在黑底与暖白底上均具极强点击召唤力。",
    "仅在暗底数据面板上用克制的 #DCEC5A 酸柠色点缀核心指标（$1B+ / 95%+ / 11% / 3x），拒绝廉价霓虹泛滥。"
  ],
  antiAiRulesEn: [
    "NEVER swap Recharge's signature #0129F1 royal cobalt + warm serif pairing for generic indigo SaaS sans templates.",
    "NEVER flood dark obsidian panels with purple-pink aurora gradients; let sharp photography and subtle #DCEC5A ticks carry contrast.",
    "NEVER wrap pillars or metrics in glowing neon-blue outer drop shadows.",
    "NEVER bury Shopify merchant integration proof deep inside collapsed tabs; feature Made-for-Shopify and ecosystem badges cleanly above the footer."
  ],
  antiAiRulesZh: [
    "严禁将标志性的 #0129F1 皇家钴蓝配暖衬线气质替换成千篇一律的无衬线靛紫 SaaS 模板。",
    "严禁在纯黑底板上堆满紫粉极光弥散光晕，保持冷峻黑、暖米白与酸柠点的克制秩序。",
    "严禁给功能卡片或指标区加发散霓虹外发光阴影。",
    "严禁隐藏生态合作背书，中后段必须清晰展示 Made for Shopify 与垂直行业品牌徽标矩阵。"
  ],
  scraped: rechargeScrapedData
};
