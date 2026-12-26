import type { CatalogBrandSpec } from "@/core/design-md";
import { speakAppScrapedData } from "./scraped";

export const speakAppSpec: CatalogBrandSpec = {
  id: "speak-app",
  slug: "speak.com",
  siteUrl: "https://www.speak.com",
  name: "Speak",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/speak-app/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 1693 374" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M302.885 104.294c.497 6.692-3.627 12.838-11.33 12.838H200.91c-7.206 0-12.871-4.61-15.455-9.765-5.666-10.261-16.996-15.416-31.955-15.416-18.536 0-27.829 5.155-27.829 15.912 0 9.765 6.709 16.457 53.572 29.295 89.104 23.645 127.22 54.972 127.22 122.783S248.27 374 155.588 374C62.905 374 10.874 336.476.04 266.633c-.497-6.147 3.628-13.334 10.834-13.334h93.229c6.709 0 13.368 1.537 16.499 8.228 6.162 15.416 18.039 21.067 35.035 21.067 19.034 0 31.408-6.146 31.408-19.53 0-14.375-10.287-19.53-61.821-32.864C40.741 208.538 6.252 177.21 6.252 115.595 6.252 39.556 61.365 0 153.55 0c86.023 0 142.13 28.75 149.335 104.294Z"/><path d="m338.318 353.915 2.037-101.221V91.942l-2.037-72.966c-.497-6.147 4.124-12.343 11.827-12.343h93.726c137.508 0 199.329 54.427 199.329 145.882 0 91.455-70.418 139.29-178.705 146.378-9.144.595-11.182 1.586-11.331 12.343l1.044 42.629c0 6.147-4.125 12.343-11.331 12.343h-92.185c-6.709 0-12.374-4.61-12.374-12.343v.05Zm126.177-151.038h7.951c30.911-1.586 54.367-14.92 54.367-50.362s-26.289-46.248-55.112-47.785l-7.703-.495c-9.293-.496-11.828 1.536-11.828 11.301l.497 76.535c0 9.27 2.038 11.302 11.828 10.806Z"/><path d="m669.452 353.929 2.037-106.326.497-162.339-1.54-66.274c0-6.147 4.622-12.343 11.827-12.343h193.664l38.117-.496c7.206 0 11.827 5.651 11.827 11.798v73.957c0 6.692-4.621 12.343-11.827 12.343l-32.451-1.041h-84.98c-9.293 0-11.828 2.578-11.828 10.806v20.026c0 8.724 2.585 11.302 11.828 11.302h82.892c7.206 0 11.828 5.651 11.828 11.797v61.119c0 6.692-4.622 12.343-12.374 12.343l-82.396-.496c-9.293 0-11.827 2.033-11.827 9.765v17.449c0 7.187 2.584 9.765 11.827 9.765h96.31l20.077-.496c6.709-.495 12.872 4.114 12.872 11.302v76.039c0 7.684-5.666 12.343-12.375 12.343H681.727c-6.162 0-12.374-4.61-12.374-12.343h.099Z"/><path d="m948.302 352.398 21.171-69.347 55.117-171.559 29.37-93.488c2.58-6.692 6.16-11.302 11.82-11.302h144.72c6.16 0 9.79 4.61 11.82 11.302l23.16 76.039 54.57 176.219 27.28 82.186c1.54 5.651-.5 13.879-7.21 13.879h-100.93c-6.16 0-10.28-4.114-11.82-10.806l-5.67-18.985c-2.04-8.229-4.12-10.261-12.87-10.261l-52.03-.496-52.53 1.041c-8.75 0-11.33 2.033-13.92 10.261l-6.7 21.067c-1.54 5.651-6.71 8.229-13.92 8.229h-96.309c-6.162 0-6.759-7.188-5.218-13.88l.099-.099Zm160.718-117.132 26.29 1.041 27.28-.496c8.75 0 10.29-2.577 8.25-10.806l-27.83-104.294c-2.58-8.228-10.29-9.765-12.87 1.041l-29.37 102.212c-2.04 8.724 0 11.302 8.25 11.302Z"/><path d="m1351.22 354.971.5-84.763V72.427l-.5-54.477c0-6.147 4.12-11.302 11.33-11.302h90.1c7.2 0 11.33 5.155 11.33 11.302l-2.04 127.889c0 8.228 6.16 10.26 10.84 3.073l86.02-134.085c3.08-5.155 7.7-8.228 12.87-8.228h108.14c6.16 0 13.91 5.155 7.2 15.416l-91.69 139.19c-6.16 10.261-4.62 16.953 0 25.677l95.82 164.372c3.08 6.691 1.54 14.92-4.62 14.92h-102.48c-11.82 0-14.95-2.032-22.16-14.375l-44.83-81.69c-5.66-9.765-12.87-10.806-20.07-1.041l-27.29 35.937c-6.16 9.27-6.7 16.457-6.7 26.173v23.645c0 6.146-4.13 11.301-11.34 11.301h-89.1c-7.21 0-11.33-5.155-11.33-11.301v.148Z"/></svg>',
  platformLabel: "Web · AI Spoken Language Tutor",
  category: "Education",
  tags: ["education", "light", "language", "klein-blue", "clean", "mobile-first"],
  shortTagsZh: ["口语对练", "克莱因蓝", "极简白底", "圆角卡片"],
  shortTagsEn: ["AI Speaking", "Klein Blue", "Clean White", "Rounded Cards"],
  goodForZh: ["语言学习站", "教育应用页", "口碑转化页", "口语陪练网"],
  goodForEn: ["Language Apps", "EdTech Landing", "Consumer Apps", "AI Voice Tutors"],
  notForZh: ["暗黑开发台", "传统报刊网", "重数据大屏"],
  notForEn: ["Dark DevTools", "Print Broadsheets", "Dense BI Dashboards"],
  summaryZh:
    "极净白底（#FFFFFF 占 67.3%）与高纯度克莱因蓝（#1C49FF）打造现代口语学习官网：56px Axiforma 紧字距深蓝标题搭配满幅蓝色宣言带、#F8F8F8 圆角手机跟读卡与 15M+ 真实评分口碑墙。",
  summaryEn:
    "Ultra-clean pure white (#FFFFFF at 67.3%) punctuated by electric Klein blue (#1C49FF) callout bands and pill CTAs, pairing tight 56px Axiforma deep-navy (#12205A) headlines with #F8F8F8 rounded mobile speaking-practice cards.",
  openFontAlt: "Plus Jakarta Sans + IBM Plex Mono",
  fonts: {
    display: "Axiforma",
    body: "Axiforma",
    mono: "IBM Plex Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "12px", "20px", "9999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "klein-blue-ai-language-app-landing",
  ctaLabel: "Try Speak free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#F0F2FA",
    border: "#E2E4EC",
    ink: "#12205A",
    muted: "#5A6282",
    accent: "#1C49FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A1026",
    surface: "#121B3D",
    elevated: "#1C2857",
    border: "#2B3A73",
    ink: "#F7F9FF",
    muted: "#9AA5CE",
    accent: "#5A7EFF",
    accentFg: "#0A1026"
  },
  rules: [
    "Keep >= 90% of the page on luminous pure white (#FFFFFF) and mist gray (#F8F8F8) so Klein-blue (#1C49FF) hero banners, buttons, and footer punch with immediate brand recall.",
    "Use deep navy (#12205A) instead of pure black for 56px/40px geometric headlines (Plus Jakarta Sans fallback) tightened to -0.04em tracking.",
    "Present core spoken-fluency flows inside generous 20px-radius #F8F8F8 cards pairing concise step copy with real mobile voice UI screenshots.",
    "Pair full-pill (#1C49FF, 9999px radius) conversion CTAs with restrained hairline FAQ rows and unboxed monochrome press laurels."
  ],
  rulesZh: [
    "全页保持 90% 以上纯净纯白（#FFFFFF）与浅雾灰（#F8F8F8）呼吸画布，将高饱和克莱因蓝（#1C49FF）集中用于核心宣言带、胶囊主按钮与通栏页脚。",
    "大标题（56px / 40px，Plus Jakarta Sans 平替 Axiforma）使用深海蓝（#12205A）而非纯黑，并收紧字距至 -0.04em 增强现代亲和力。",
    "用 20px 大圆角 #F8F8F8 浅灰卡片分步展示真实手机口语纠错与对话界面，拒绝厚重投影与杂乱装饰。",
    "全圆角克莱因蓝主按钮与极简细灰线 FAQ 手风琴、单色奖项桂冠形成松弛有度的消费级教育产品节奏。"
  ],
  antiAiRulesEn: [
    "NEVER swap Speak's flat electric #1C49FF Klein blue for muddy purple-pink SaaS mesh gradients.",
    "NEVER put heavy drop shadows or colored borders around the calm #F8F8F8 step cards.",
    "NEVER replace real conversational mobile screens and human tutor portraits with generic cartoon owl or robot mascots.",
    "NEVER dilute the white-plus-cobalt two-tone discipline by scattering green, orange, or yellow badges across cards."
  ],
  antiAiRulesZh: [
    "严禁把纯平高纯度克莱因蓝（#1C49FF）替换成发灰发暗的紫粉霓虹渐变背景。",
    "严禁给克制的 #F8F8F8 浅灰步骤卡片叠加厚重外投影或彩色描边。",
    "严禁用千篇一律的卡通机器人插画替代真实手机语音跟读界面与真人语言教研专家头像。",
    "严禁在白底深蓝双色克制体系里随意撒落红橙黄绿多色徽章破坏品牌纯净感。"
  ],
  scraped: speakAppScrapedData
};
