import type { CatalogBrandSpec } from "@/core/design-md";
import { shiftnudgeScrapedData } from "./scraped";

export const shiftnudgeSpec: CatalogBrandSpec = {
  id: "shiftnudge",
  slug: "shiftnudge.com",
  siteUrl: "https://shiftnudge.com",
  name: "Shift Nudge",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/shiftnudge/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.667 1V12H4L14.667 1Z" fill="currentColor"/><path d="M9.333 23V12H20L9.333 23Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Interface Design Training",
  category: "Education",
  tags: ["education", "dark", "design", "swiss", "minimal", "bauhaus"],
  shortTagsZh: ["界面精修", "曜石极简", "包豪斯色", "细线排印"],
  shortTagsEn: ["UI Training", "Obsidian", "Bauhaus", "Swiss Grid"],
  goodForZh: ["设计学院站", "大师课程页", "作品集官网", "审美训练营"],
  goodForEn: ["Design Schools", "Masterclasses", "Portfolio Sites", "Craft Workshops"],
  notForZh: ["高密数据表", "少儿启蒙网", "促销零售站"],
  notForEn: ["Dense BI Tables", "Kids Learning", "Flash-Sale Stores"],
  summaryZh:
    "职业界面设计师审美精修课官网典范：99.4% 深曜石炭黑（#0E0E0E）配 400 细字重 Söhne（Inter 平替）银灰排印与 1px #1A1A1A 极细网格线，以一整幅高饱和包豪斯几何海报与克制珊瑚粉微点缀制造震撼反差。",
  summaryEn:
    "Masterclass-grade interface design training framed on 99.4% pure obsidian (#0E0E0E) with understated 400-weight silver Söhne typography and 1px #1A1A1A hairlines, punctuated by a singular Bauhaus geometric poster and subtle pink highlights.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "soehne",
    body: "soehne",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 64, 96],
  archetype: "obsidian-swiss-interface-design-school",
  ctaLabel: "Apply",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EBEBEB",
    border: "#DEDEDE",
    ink: "#0E0E0E",
    muted: "#575757",
    accent: "#C92A6B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0E0E",
    surface: "#151515",
    elevated: "#1E1E1E",
    border: "#2B2B2B",
    ink: "#C9C9C9",
    muted: "#848484",
    accent: "#F766A0",
    accentFg: "#0E0E0E"
  },
  rules: [
    "Hold >= 95% of UI chrome strictly to #0E0E0E carbon black, #1A1A1A hairlines, and calm #C9C9C9 silver text so the modular Bauhaus hero art commands undivided focus.",
    "Set headlines modestly (36px / 24px, regular 400 weight, -0.02em tracking) rather than screaming 80px bold marketing banners.",
    "Keep buttons compact and razor-sharp (4px radius, 31px utility height) with soft tinted #F766A0 coral-pink highlights paired with dark #0E0E0E ink on hover.",
    "Structure reviews, curriculum details, and FAQ rows strictly with 1px horizontal dividers rather than floating boxed cards."
  ],
  rulesZh: [
    "全站界面框架保持 95% 以上 #0E0E0E 纯暗曜石底色与 #C9C9C9 银灰正文，让首屏撞色包豪斯几何海报成为唯一视觉爆点。",
    "刻意克制字号与字重（36px / 24px 常规 400 字重、-0.02em 紧距），摒弃浮夸嘶吼式 80px 粗体营销标语。",
    "功能按钮严守 4px 微圆角与 31px 精致高度，珊瑚粉（#F766A0）仅作极小面积交互高亮，悬停配深墨字。",
    "评价墙、大纲与常见问答一律采用 1px #1A1A1A 细横线编排，零悬浮阴影卡片嵌套。"
  ],
  antiAiRulesEn: [
    "NEVER drown Shift Nudge's quiet #0E0E0E typographic discipline in glowing purple-cyan SaaS cards.",
    "NEVER inflate the restrained 36px 400-weight hero statement into bulky gradient 96px display text.",
    "NEVER add drop shadows or thick rounded borders around testimonial rows or FAQ entries.",
    "NEVER place white text over #F766A0 coral pink; pair bright pink accents strictly with dark #0E0E0E ink."
  ],
  antiAiRulesZh: [
    "严禁在克制的 #0E0E0E 瑞士暗场里塞入发光蓝紫渐变浮卡。",
    "严禁把精炼的 36px 细字重主标题膨胀成喧哗的 96px 彩虹大标。",
    "严禁给评价条目或问答列表套用厚重圆角边框与弥散阴影。",
    "严禁在珊瑚粉（#F766A0）底色上配白字，必须严格搭配纯暗 #0E0E0E 墨色。"
  ],
  scraped: shiftnudgeScrapedData
};
