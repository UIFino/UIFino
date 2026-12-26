import type { CatalogBrandSpec } from "@/core/design-md";
import { hypefuryScrapedData } from "./scraped";

export const hypefurySpec: CatalogBrandSpec = {
  id: "hypefury",
  slug: "hypefury.com",
  siteUrl: "https://hypefury.com",
  name: "Hypefury",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/hypefury/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.9112 11.6306L12.8988 9.45139L11.4278 5.74659L0.593811 1.71619L5.20121 5.24319L8.38881 13.114L3.32941 14.1046L6.84721 14.7528L5.73761 16.8076L11.2806 14.5826L14.4394 17.4634L15.814 17.6362L15.9646 18.2662L17.0168 17.9124L16.2832 17.8688L16.216 17.524L16.2164 17.523L16.8842 17.7074L16.3578 17.1812L16.5684 16.8634L17.2996 17.1324L16.5312 16.3314L15.9294 16.9572L15.6538 16.8516L14.0608 14.8436L16.3856 13.0472L18.5134 13.973L18.8918 15.39L19.4062 13.685L17.9112 11.6306Z"/><path d="M13.4426 8.9248L15.5772 9.853L18.8918 6.4126H12.4478L12.4702 6.4762L13.4426 8.9248Z"/></svg>',
  platformLabel: "Web · Creator SaaS",
  category: "Content & Community",
  tags: ["light", "social", "blue", "saas", "clean"],
  shortTagsZh: ["桌面网站", "内容社区", "浅雾蓝白", "社媒工具"],
  shortTagsEn: ["Website", "Social", "Crisp Light", "Royal Blue"],
  goodForZh: ["社媒排期页", "工具对比页", "三档定价页", "创作者官网"],
  goodForEn: ["Social Tools", "Stack Compare", "3-Tier Pricing", "Creator SaaS"],
  notForZh: ["奢品杂志", "复古出版", "重型图表"],
  notForEn: ["Luxury Print", "Vintage Blogs", "Dense BI Apps"],
  summaryZh:
    "浅雾白底板（#F6F7FB）叠加纯白细框功能卡、Sora 800 紧凑大标题与高辨识皇家蓝（#3B5BFF）主行动色，兼顾排期界面实景与透明对比定价的社媒运营工具官网。",
  summaryEn:
    "Crisp off-white canvas (#F6F7FB), pure-white #E6E8F2-bordered cards, tight 800-weight Sora headings, and focused royal-blue (#3B5BFF) primary actions for social publishing SaaS.",
  openFontAlt: "Sora + Manrope + JetBrains Mono",
  fonts: {
    display: "Sora",
    body: "Manrope",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "kanban-saas",
  ctaLabel: "Start your 7-day free trial",
  light: {
    canvas: "#F6F7FB",
    surface: "#FFFFFF",
    elevated: "#EEF1FF",
    border: "#E6E8F2",
    ink: "#0E1330",
    muted: "#545B7F",
    accent: "#3B5BFF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D1230",
    surface: "#161D40",
    elevated: "#1F2754",
    border: "#2B356B",
    ink: "#F6F7FB",
    muted: "#9EA6CD",
    accent: "#6B85FF",
    accentFg: "#0A0E26"
  },
  rules: [
    "Keep 90%+ of sections in #F6F7FB cool fog and #FFFFFF pure white, reserving #3B5BFF royal blue strictly for primary CTAs, eyebrows, and key callouts.",
    "Set H1 (64px) and H2 (38.4px) in extra-bold Sora (800 weight) with -0.02em tracking and 1.1 line-height over calm Manrope body text.",
    "Separate feature mockups, replaced-tool matrices, and pricing tiers with crisp 1px #E6E8F2 hairlines and 12px rounded buttons.",
    "Anchor long light-mode feature runs with occasional #0D1230 midnight-navy proof banners to re-establish visual rhythm."
  ],
  rulesZh: [
    "保持 90% 以上页面为浅雾白（#F6F7FB）与纯白（#FFFFFF），皇家蓝（#3B5BFF）严格克制用于主按钮与眉标高亮。",
    "主标题（64px / 38.4px）使用 Sora 800 粗体配 -0.02em 紧凑字距与 1.1 行高，正文搭配清晰耐读的 Manrope。",
    "界面卡片、订阅替代对比表与三档定价列统一采用 1px #E6E8F2 细框与 12px 圆角按钮。",
    "在长浅色功能段落之间穿插少量深午夜蓝（#0D1230）证明横幅，建立明快滚动节奏。"
  ],
  antiAiRulesEn: [
    "NEVER flood secondary sections with neon violet-to-pink glow gradients.",
    "NEVER drop live scheduling queue previews in favor of abstract 3D glass spheres.",
    "NEVER pair bubbly pill-heavy body cards with unaligned pricing rows.",
    "NEVER lower secondary body ink contrast below WCAG 4.5:1 on the #F6F7FB canvas."
  ],
  antiAiRulesZh: [
    "严禁在次级板块滥用霓虹紫粉发光渐变。",
    "严禁删除真实排期队列演示而用空洞 3D 玻璃球替代。",
    "严禁把定价对比行做成参差不齐的气泡卡片。",
    "严禁在浅雾白底板上使用对比度低于 4.5:1 的浅灰正文。"
  ],
  scraped: hypefuryScrapedData
};
