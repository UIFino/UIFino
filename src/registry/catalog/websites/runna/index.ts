import type { CatalogBrandSpec } from "@/core/design-md";
import { runnaScrapedData } from "./scraped";

export const runnaSpec: CatalogBrandSpec = {
  id: "runna",
  slug: "runna.com",
  siteUrl: "https://www.runna.com",
  name: "Runna",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/runna/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 704 221" fill="none"><path d="M265.15 96.4619V167.32C265.15 198.233 241.399 220.666 205.326 220.666C169.254 220.666 146.77 198.228 146.77 168.056V96.4619H186.765V164.266C186.765 176.314 194.766 184.3 205.296 184.3C217.251 184.3 225.124 176.443 225.124 164.266V96.4619H265.15Z" fill="currentColor"/><path d="M368.924 218.137V150.456C368.924 136.895 358.117 130.423 348.478 130.423C338.839 130.423 328.156 136.895 328.156 150.456V218.137H288.16V96.4611H324.855L326.122 109.251C334.772 98.3407 349.503 93.9023 363.837 93.9023C386.816 93.9023 408.929 109.992 408.929 139.021V218.106H368.934V218.137H368.924Z" fill="currentColor"/><path d="M512.977 218.137V150.456C512.977 136.895 502.165 130.423 492.533 130.423C482.897 130.423 472.209 136.895 472.209 150.456V218.137H432.213V96.4611H468.905L470.169 109.251C478.821 98.3407 493.553 93.9023 507.885 93.9023C530.865 93.9023 552.977 109.992 552.977 139.021V218.106H512.981L512.977 218.137Z" fill="currentColor"/><path d="M664.661 218.143L663.393 205.353C656.413 213.982 644.585 220.701 627.441 220.701C594.921 220.701 571.045 193.825 571.045 157.459C571.045 121.093 594.921 93.9697 627.441 93.9697C644.581 93.9697 656.413 100.812 663.393 109.318L664.661 96.5285H703.389V218.204H664.661V218.143ZM610.669 157.428C610.669 173.915 621.477 185.443 636.957 185.443C652.433 185.443 663.241 173.915 663.241 157.428C663.241 140.942 652.433 129.537 636.957 129.414C621.453 129.414 610.669 140.942 610.669 157.428Z" fill="currentColor"/><path d="M119.835 53.8099C134.725 53.8099 146.799 41.7615 146.799 26.9024C146.799 12.043 134.725 0 119.835 0C104.945 0 92.8711 12.0481 92.8711 26.9075C92.8711 41.7667 104.945 53.8151 119.835 53.8151V53.8099Z" fill="currentColor"/><path d="M89.2264 160.718C107.51 149.932 120.083 129.929 120.083 107.614C120.083 71.2483 91.636 46.0039 54.4204 46.0039H0.739472L27.8272 81.1083H51.5168C66.896 81.1083 77.3068 91.6167 77.3068 107.583C77.3068 117.232 73.1056 125.614 65.7892 130.269L48.278 107.583H-0.00195312L83.264 217.978H133.423L89.2264 160.682V160.714V160.718Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["dark", "running", "fitness-app", "coral-accent", "manrope", "mobile-showcase"],
  shortTagsZh: ["跑步训练", "暗底珊瑚", "紧致大字", "多端展示"],
  shortTagsEn: ["Running Coach", "Coral Accent", "Tight Type", "App Showcase"],
  goodForZh: ["运动健身站", "健康应用页", "教练订阅页", "体育赛事站"],
  goodForEn: ["Fitness Apps", "Running Sites", "Coaching SaaS", "Race Platforms"],
  notForZh: ["政务文档网", "法律合同站", "学术论文库"],
  notForEn: ["Gov Portals", "Legal Sites", "Academic Papers"],
  summaryZh:
    "以强烈 #161616 炭黑与 #FFFFFF 纯白交替幕布承载 Strava 生态跑步教练应用，凭借 96px 超紧 -0.05em 字距 Manrope 大标题与高辨识度 #F07561 珊瑚红主按钮引爆运动张力。",
  summaryEn:
    "Drives energetic running-coaching storytelling across bold #161616 charcoal and #FFFFFF alternating bands, powered by `96px` tight-tracked `Manrope` headlines and unmistakable #F07561 coral CTAs.",
  openFontAlt: "Manrope + Inter",
  fonts: {
    display: "Manrope",
    body: "sans-serif",
    mono: "Inter",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "charcoal-coral-athletic-coaching-app",
  ctaLabel: "Start Free Trial",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F5",
    elevated: "#EAEAEF",
    border: "#E5E5E7",
    ink: "#161616",
    muted: "#5A5A60",
    accent: "#F07561",
    accentFg: "#161616"
  },
  dark: {
    canvas: "#161616",
    surface: "#202023",
    elevated: "#2A2A2E",
    border: "#38383E",
    ink: "#FFFFFF",
    muted: "#A6A6AE",
    accent: "#F07561",
    accentFg: "#161616"
  },
  rules: [
    "Set hero and section titles in ultra-tight bold `Manrope` (`96px` hero at `-0.05em` tracking, `0.95` line-height) to deliver athletic momentum.",
    "Always pair #F07561 coral primary CTAs with dark #161616 ink (`>6.8:1` contrast) so buttons pop cleanly against both obsidian and white bands.",
    "Alternate stark #161616 dark hero/conversion stages with crisp #FFFFFF feature rows and real multi-device smartwatch/phone mockups.",
    "Frame distance plans (5K, 10K, 13.1, 26.2) inside bold `16px`-radius full-bleed photography cards rather than generic bullet tables."
  ],
  rulesZh: [
    "首屏与章节标题采用超紧字距粗体 Manrope（96px 首屏配 -0.05em 负字距、0.95 行高），拉满运动爆发力。",
    "所有 #F07561 珊瑚红主按钮必须搭配 #161616 深炭黑字（对比度超 6.8:1），确保深浅底均锋利醒目。",
    "以纯炭黑首屏/转化带与纯白功能展示区强力交替，穿插真实手机与运动手表训练界面。",
    "5K、10K、半马与全马计划入口采用 16px 圆角全幅摄影卡片矩阵，比纯文字表格更具召唤力。"
  ],
  antiAiRulesEn: [
    "NEVER pair white text over #F07561 coral buttons where dark #161616 ink is part of the brand's punchy contrast.",
    "NEVER drown athletic photography in neon purple-blue gym gradients or sci-fi HUD overlays.",
    "NEVER loosen display headline tracking into bland default SaaS headings.",
    "NEVER replace energetic race photo cards with flat gray feature checkboxes."
  ],
  antiAiRulesZh: [
    "严禁在 #F07561 珊瑚红按钮上排白字，必须使用 #161616 深黑字保留利落反差。",
    "严禁给真实户外跑步摄影叠加廉价紫蓝健身房霓虹渐变。",
    "严禁将大标题字距放宽成平庸 SaaS 默认排版。",
    "严禁用枯燥灰框复选框替代极具感染力的赛事摄影卡片。"
  ],
  scraped: runnaScrapedData
};
