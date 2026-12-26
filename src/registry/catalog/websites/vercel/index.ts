import type { CatalogBrandSpec } from "@/core/design-md";
import { vercelScrapedData } from "./scraped";

export const vercelSpec: CatalogBrandSpec = {
  id: "vercel",
  slug: "vercel.com",
  siteUrl: "https://vercel.com",
  name: "Vercel",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/vercel/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 115 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M57.5 0 115 100H0z" clip-rule="evenodd"/></svg>',
  platformLabel: "Web · Cloud Infra",
  category: "DevTools",
  tags: ["devtools", "monochrome", "grid", "sharp", "light"],
  shortTagsZh: ["桌面网站", "开发工具", "浅色主调", "1px 细框"],
  shortTagsEn: ["Website", "DevTools", "Light-First", "1px Hairline"],
  goodForZh: ["开发官网", "云定价页", "技术文档", "更新日志"],
  goodForEn: ["Developer Landing", "Cloud Pricing", "Technical Docs", "Release Changelog"],
  notForZh: ["促销电商", "重图门户", "节日活动"],
  notForEn: ["Flash-Sale E-Commerce", "Image-Heavy Portals", "Festive Campaigns"],
  summaryZh:
    "极致克制的浅灰纯白建筑画布（#FAFAFA / #FFFFFF）配 1px #EBEBEB 细环结构线、Geist 紧字距大标题（-0.06em）与高反差纯黑胶囊按钮，现代云基础设施与技术文档站标杆。",
  summaryEn:
    "Ultra-restrained #FAFAFA/#FFFFFF monochrome canvas, 1px #EBEBEB structural rings, tight-tracked Geist headlines (-0.06em), and solid #171717 pill CTAs.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "GeistSans",
    body: "GeistSans",
    mono: "Geist Mono",
    tracking: "-0.06em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "deploy-grid",
  ctaLabel: "Deploy now",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#EBEBEB",
    ink: "#171717",
    muted: "#4D4D4D",
    accent: "#171717",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0A0A0A",
    elevated: "#141414",
    border: "#242424",
    ink: "#EDEDED",
    muted: "#888888",
    accent: "#EDEDED",
    accentFg: "#000000"
  },
  rules: [
    "Keep >= 92% of the viewport in neutral #FAFAFA canvas and #FFFFFF cards; reserve #171717 solid fill strictly for primary CTAs and #0072F5 strictly for live status telemetry.",
    "Set Hero H1 (64px, 400 weight) and Section H2 (56px, 450 weight) in Geist with 1.00 line-height and aggressive -0.06em negative tracking.",
    "Define buttons and bento cards with crisp 1px #EBEBEB rings (box-shadow: 0 0 0 1px #EBEBEB) instead of blurred drop shadows.",
    "Render CLI commands, pricing quotas, and status readouts in Geist Mono with tabular-nums alignment."
  ],
  rulesZh: [
    "保持 92% 以上画面为 #FAFAFA 浅灰画布与 #FFFFFF 纯白卡片，仅在主行动按钮使用 #171717 纯黑，#0072F5 蓝仅用于系统状态遥测点。",
    "首屏主标题（64px / 400 字重）与章节标题（56px / 450 字重）使用 Geist，行高紧收至 1.00，字距压紧至 -0.06em。",
    "次按钮与便当格卡片优先采用 1px #EBEBEB 锐利外环（box-shadow: 0 0 0 1px #EBEBEB），零弥散大投影。",
    "终端指令、定价配额与系统状态栏统一采用 Geist Mono 等宽字体并开启等宽数字对齐。"
  ],
  antiAiRulesEn: [
    "NEVER introduce purple/pink gradient backgrounds or glowing neon borders around pricing tiers.",
    "NEVER apply heavy blurred drop-shadows to white cards on the #FAFAFA canvas; rely on 1px #EBEBEB hairlines.",
    "NEVER use loose positive letter-spacing on Geist display headlines; tight -0.06em tracking is essential to the silhouette.",
    "NEVER add decorative 3D illustrations or stock photos; pair clean monochrome chrome with real product UI and terminal blocks."
  ],
  antiAiRulesZh: [
    "严禁在背景或定价列中加入蓝紫粉渐变光晕与发散霓虹外描边。",
    "严禁给浅灰底板上的白卡片叠加重模糊大阴影，层次仅靠 1px #EBEBEB 细环界定。",
    "严禁放宽大标题字距或强行加粗到 800 字重，必须保持 400–450 字重配 -0.06em 紧凑字距。",
    "严禁堆砌 3D 装饰插画或摆拍配图，内容区直接呈现真实产品界面、终端代码与清晰数据表。"
  ],
  scraped: vercelScrapedData
};
