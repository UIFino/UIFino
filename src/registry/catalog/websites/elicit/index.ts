import type { CatalogBrandSpec } from "@/core/design-md";
import { elicitScrapedData } from "./scraped";

export const elicitSpec: CatalogBrandSpec = {
  id: "elicit",
  slug: "elicit.com",
  siteUrl: "https://elicit.com",
  name: "Elicit",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/elicit/cover.webp",
  logoUrl: "/catalog/elicit/logo.png",
  platformLabel: "Web · AI Scientific Literature & Evidence Engine",
  category: "Education",
  tags: ["education", "light", "research", "pine-teal", "editorial-serif", "science"],
  shortTagsZh: ["科研引擎", "象牙松青", "图灵点阵", "人文衬线"],
  shortTagsEn: ["Science AI", "Ivory & Teal", "Turing Pattern", "Book Serif"],
  goodForZh: ["科研文献台", "学术期刊网", "证据提取页", "高校知识库"],
  goodForEn: ["Research Tools", "Academic SaaS", "Evidence Tables", "Science Portals"],
  notForZh: ["潮流电商站", "赛博游戏网", "高饱和促销"],
  notForEn: ["Hype Retail", "Cyber Gaming", "Flash Sales"],
  summaryZh:
    "温润象牙论文纸画布（#FCFCF8）搭配深松青（#083D44）学术主色与淡鼠尾草绿（#F3F6E4）模块容器，以 Martina Plantijn 典雅衬线、生物图灵反应扩散纹饰及荧光黄绿（#D5F97A）点睛按钮，呈现理性诗意的现代科研软件美学。",
  summaryEn:
    "Warm ivory parchment canvas (#FCFCF8) paired with deep pine-teal (#083D44) academic ink and soft sage (#F3F6E4) workflow frames, uniting Martina Plantijn book serifs, biological Turing-pattern textures, and chartreuse (#D5F97A) highlights.",
  openFontAlt: "Newsreader + Inter + IBM Plex Mono",
  fonts: {
    display: "Martina Plantijn",
    body: "Special Gothic",
    mono: "DM Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 84],
  archetype: "parchment-pine-scientific-editorial",
  ctaLabel: "Try now",
  light: {
    canvas: "#FCFCF8",
    surface: "#F3F6E4",
    elevated: "#FFFFFF",
    border: "#D4DFDD",
    ink: "#083D44",
    muted: "#446064",
    accent: "#083D44",
    accentFg: "#FCFCF8"
  },
  dark: {
    canvas: "#062529",
    surface: "#083D44",
    elevated: "#0E525B",
    border: "#1C6B75",
    ink: "#FCFCF8",
    muted: "#A6C8CC",
    accent: "#D5F97A",
    accentFg: "#062529"
  },
  rules: [
    "Anchor typography in deep pine-teal (#083D44) rather than harsh pure black on warm ivory parchment (#FCFCF8) to evoke scholarly journals.",
    "Use organic biological Turing reaction-diffusion textures in mint (#BDF2E2) and emerald strictly as subtle visual stage backdrops behind structured citation tables.",
    "Reserve electric chartreuse (#D5F97A with #062529 dark ink) sparingly for eyebrow dots and closing dark-section CTAs to provide scientific vitality.",
    "Illustrate AI capabilities with authentic structured literature matrices, PRISMA workflows, and verifiable journal citations rather than abstract sparkles."
  ],
  rulesZh: [
    "在温润象牙论文纸（#FCFCF8）上以深松青（#083D44）替代生硬纯黑作主文字墨色，营造沉静学术期刊观感。",
    "薄荷与深松青生物图灵反应扩散纹饰克制作为论文提取表与宣言横幅的底纹背景，严禁干扰正文可读性。",
    "荧光黄绿（#D5F97A 配深松青黑字）仅点缀在分类眉标胶囊与暗底页脚主按钮，为严谨科研注入克制活力。",
    "所有 AI 能力均以真实文献提取表、NEJM 论文引文浮泡与七步科研流程图直白呈现，拒绝空洞星光动画。"
  ],
  antiAiRulesEn: [
    "NEVER use glowing purple AI chat bubbles or floating robotic brains; Elicit earns trust through verifiable academic tables.",
    "NEVER put white text on #D5F97A chartreuse pills; always pair chartreuse strictly with deep #062529 ink.",
    "NEVER trade Martina Plantijn editorial serifs for generic geometric sans on primary research headlines.",
    "NEVER clutter the cool-mist scientific vertical cards with drop-shadow boxes or loud promotional badges."
  ],
  antiAiRulesZh: [
    "严禁使用紫光发光 AI 对话气泡或抽象发光大脑插画，必须通过真实文献对比表建立学术公信力。",
    "严禁在荧光黄绿（#D5F97A）按钮上放白字，必须配深松青黑字（#062529）确保清晰对比。",
    "严禁把 Martina Plantijn 典雅学术衬线主标替换成千篇一律的无衬线体。",
    "严禁给冷雾灰六大科学垂类能力卡叠加厚重投影框或浮夸营销角标。"
  ],
  scraped: elicitScrapedData
};
