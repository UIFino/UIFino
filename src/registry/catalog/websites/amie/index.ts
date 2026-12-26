import type { CatalogBrandSpec } from "@/core/design-md";
import { amieScrapedData } from "./scraped";

export const amieSpec: CatalogBrandSpec = {
  id: "amie",
  slug: "amie.so",
  siteUrl: "https://amie.so",
  name: "Amie",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/amie/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 1.49945C10.7465 0.557917 9.18841 0 7.5 0C3.35786 0 0 3.35786 0 7.5C0 9.18841 0.557917 10.7465 1.49945 12C0.557917 13.2535 0 14.8116 0 16.5C0 20.6421 3.35786 24 7.5 24C9.18841 24 10.7465 23.4421 12 22.5006C13.2535 23.4421 14.8116 24 16.5 24C20.6421 24 24 20.6421 24 16.5C24 14.8116 23.4421 13.2535 22.5006 12C23.4421 10.7465 24 9.18841 24 7.5C24 3.35786 20.6421 0 16.5 0C14.8116 0 13.2535 0.557917 12 1.49945ZM12 6.6C10.8071 6.6 9.84 7.56707 9.84 8.76V15.24C9.84 16.4329 10.8071 17.4 12 17.4C13.1929 17.4 14.16 16.4329 14.16 15.24V8.76C14.16 7.56707 13.1929 6.6 12 6.6Z" fill="currentColor"/></svg>',
  platformLabel: "Web · SaaS",
  category: "Productivity",
  tags: ["light", "editorial", "calendar", "sky-blue", "minimal"],
  shortTagsZh: ["桌面网站", "效率办公", "浅色主调", "手记叙事"],
  shortTagsEn: ["Website", "Productivity", "Light-First", "Editorial SaaS"],
  goodForZh: ["会议助手", "日程应用", "极简官网", "双档定价"],
  goodForEn: ["AI Meeting Assistants", "Calendar & Todo Apps", "Editorial Product Pages", "Simple 2-Tier Pricing"],
  notForZh: ["暗黑终端", "重金融表", "电商大促"],
  notForEn: ["Dark CLI Terminals", "Enterprise Trading Tables", "Flash-Sale Retail"],
  summaryZh:
    "通透柔白底板（#FAFAFA）配纯黑紧字距 Inter 大标题、清澈天蓝（#11A8FF）主按钮与杂志专栏式单栏叙事，穿插真实应用窗与轻巧手写批注。",
  summaryEn:
    "Airy #FAFAFA canvas paired with tight-tracked pure-black Inter headlines, crisp sky-blue (#11A8FF) actions, editorial single-column storytelling, and playful handwritten annotations.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Get started",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F0F0F2",
    border: "#E5E5E7",
    ink: "#000000",
    muted: "#5C5C5C",
    accent: "#11A8FF",
    accentFg: "#061624"
  },
  dark: {
    canvas: "#0B0C0E",
    surface: "#141518",
    elevated: "#1E2024",
    border: "#2B2E34",
    ink: "#FAFAFA",
    muted: "#9E9EA4",
    accent: "#11A8FF",
    accentFg: "#061624"
  },
  rules: [
    "Keep > 95% of the page in ultra-clean neutral whites (#FAFAFA canvas, #FFFFFF elevated app windows) and confine saturated color to #11A8FF CTAs and tiny semantic category pills.",
    "Structure long-form feature storytelling in a focused 680px editorial reading column interspersed with wider 1100px framed desktop app screenshots.",
    "Set hero and section headlines in bold 700 Inter with tight -0.025em to -0.03em tracking, using gray (#EBEBEB) or pale cyan highlight marks sparingly on key phrases.",
    "Accentuate human warmth with subtle italic handwritten callouts, green discount badges (#CCF4DA), and crisp 1px rgba(0,0,0,0.06) card hairlines."
  ],
  rulesZh: [
    "保持 95% 以上页面为纯净浅白灰（#FAFAFA 画布与 #FFFFFF 应用窗），仅在 #11A8FF 主按钮、微缩徽章与产品内插图中使用高纯度色彩。",
    "特性叙述采用约 680px 居中杂志专栏宽度，交替穿插 1100px 宽屏真实软件界面窗与五星用户评语，避免满屏塞满三栏卡片。",
    "主标题采用 700 粗体 Inter 配 -0.025em 至 -0.03em 紧凑字距，核心短语可用浅灰或浅青色块底衬强化扫读焦点。",
    "适度加入手写体小字批注、薄荷绿（#CCF4DA）年付优惠标与 6% 透明度 1px 细边框，兼顾现代软件锐度与亲和手感。"
  ],
  antiAiRulesEn: [
    "NEVER drown the light editorial canvas in dark hero banners or full-width neon mesh backgrounds.",
    "NEVER break the calm reading rhythm with 4-column icon-box walls or glowing gradient borders.",
    "NEVER pair bright sky-blue (#11A8FF) surfaces with low-contrast pale text; ensure crisp readable ink hierarchy.",
    "NEVER substitute generic isometric vector art for real meeting-note, calendar, and notch-recorder UI frames."
  ],
  antiAiRulesZh: [
    "严禁在通透浅白叙事页中强行塞入深黑渐变首屏或炫彩弥散光斑背景。",
    "严禁堆砌密集的四列功能图标小方块或发光边框，破坏单栏专栏的松弛阅读节奏。",
    "严禁在明亮天蓝（#11A8FF）色块上搭配低对比度浅字，确保按钮与状态胶囊清晰可读。",
    "严禁用千篇一律的等距矢量插画取代真实的会议纪要、日历排期与刘海录屏界面实拍。"
  ],
  scraped: amieScrapedData
};
