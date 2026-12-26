import type { CatalogBrandSpec } from "@/core/design-md";
import { eggheadScrapedData } from "./scraped";

export const eggheadSpec: CatalogBrandSpec = {
  id: "egghead",
  slug: "egghead.io",
  siteUrl: "https://egghead.io",
  name: "egghead",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/egghead/cover.webp",
  logoUrl: "/catalog/egghead/logo.png",
  platformLabel: "Web · Bite-Sized Developer Video Platform",
  category: "Education",
  tags: ["education", "developer", "video", "clean", "minimal", "blue"],
  shortTagsZh: ["短时开发课", "雾白卡片流", "宝蓝主按钮", "眼镜蛋徽标"],
  shortTagsEn: ["Dev Courses", "Mist Canvas", "Cobalt CTA", "Egg Icon"],
  goodForZh: ["编程课程网", "视频教学台", "技术训练营", "开发者学院"],
  goodForEn: ["Coding LMS", "Video Courses", "Dev Bootcamps", "Tech Academies"],
  notForZh: ["奢侈品电商", "摄影画廊站", "重娱乐直播"],
  notForEn: ["Luxury Shops", "Photo Galleries", "Live Gaming"],
  summaryZh:
    "老牌工程师短课平台 egghead 以极致实用著称：全站采用 #F9FAFB 雾白底板配纯白细边（#D1D5DB）课程卡，经典眼镜蛋徽标带来亲切极客记忆点，交互色高度克制在单一宝蓝（#2563EB），覆盖首页、定价与登录三套统一范式。",
  summaryEn:
    "Pragmatic developer screencast platform grounded in a calm #F9FAFB mist-gray canvas, crisp #FFFFFF hairline course cards, a playful bespectacled egg emblem, and disciplined #2563EB cobalt actions across Home, Pricing, and Login.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "ui-sans-serif",
    body: "ui-sans-serif",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "10px", "999px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "pragmatic-mist-gray-developer-academy",
  ctaLabel: "Start Learning",
  light: {
    canvas: "#F9FAFB",
    surface: "#FFFFFF",
    elevated: "#F3F4F6",
    border: "#D1D5DB",
    ink: "#0A0F19",
    muted: "#4B5563",
    accent: "#2563EB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0F19",
    surface: "#111827",
    elevated: "#1F2937",
    border: "#374151",
    ink: "#F9FAFB",
    muted: "#9CA3AF",
    accent: "#60A5FA",
    accentFg: "#0A0F19"
  },
  rules: [
    "Build around a quiet #F9FAFB canvas and pure #FFFFFF 1px #D1D5DB bordered cards so course thumbnails read immediately.",
    "Reserve #2563EB cobalt strictly for primary CTAs and active tab indicators; let bespoke lesson art provide color.",
    "Keep course titles concise, bold, and scannable in Inter with compact JetBrains Mono duration badges.",
    "Maintain effortless parity across catalog, pricing tiers, and minimal SSO login views."
  ],
  rulesZh: [
    "坚持 #F9FAFB 雾白底板与纯白 1px #D1D5DB 细边卡片，让每套课程封面一眼可读。",
    "宝蓝（#2563EB）高度克制地留给主行动按钮与选中态，色彩惊喜交由定制课程插画呈现。",
    "课程标题使用清晰紧凑的 Inter 黑字，搭配等宽（JetBrains Mono）时长与技术标签。",
    "首页目录、会员定价与极简登录三页保持严丝合缝的圆角、边框与排版规范。"
  ],
  antiAiRulesEn: [
    "NEVER drown clean educational cards in heavy shadows or multi-stop purple SaaS gradients.",
    "NEVER clutter course thumbnails with more than one short category badge or duration pill.",
    "NEVER use vague marketing slogans where concrete framework titles and runtimes belong.",
    "NEVER put white text on bright #60A5FA dark-mode accents; always pair with #0A0F19 ink."
  ],
  antiAiRulesZh: [
    "严禁在实用教育卡片上叠加厚重投影或泛滥紫青 SaaS 渐变。",
    "严禁在单张课程封面角落堆砌多个冗余徽章与角标。",
    "严禁用空洞营销口号替代清晰的技术栈标题与课程时长。",
    "严禁在暗模式亮蓝 #60A5FA 按钮上放白字，必须配深墨蓝黑 #0A0F19。"
  ],
  scraped: eggheadScrapedData
};
