import type { CatalogBrandSpec } from "@/core/design-md";
import { prismaScrapedData } from "./scraped";

export const prismaSpec: CatalogBrandSpec = {
  id: "prisma",
  slug: "prisma.io",
  siteUrl: "https://www.prisma.io",
  name: "Prisma",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/prisma/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 4L22.5 20.5L12.5 24L5.5 19L13.5 4Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M13.5 4L12.5 24" stroke="currentColor" stroke-width="1.8"/></svg>',
  platformLabel: "Web · TypeScript ORM & Postgres Platform",
  category: "Infra",
  tags: ["infra", "light", "prismatic", "paper", "typescript"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "纸白棱彩"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Paper White & Prism"],
  goodForZh: ["开发者全栈官网", "ORM 框架产品站", "明亮控制台落地页", "现代技术品牌站"],
  goodForEn: ["TypeScript Stack Sites", "ORM Product Portals", "Bright Console Landings", "Modern DevTool Brands"],
  notForZh: ["深渊暗黑终端站", "纯黑白严肃政务", "高密度金融大屏"],
  notForEn: ["Dark Terminal Sites", "Stark Monochrome Gov", "Dense Trading Screens"],
  summaryZh:
    "在微颗粒纸感 #FFFFFF 白底上以极柔青（#01D7E4）、奶油黄（#FCEDC2）与珊瑚粉（#FFDFDF）三色棱镜微光及斜切彩带提亮，配合 62px Sora 500 居中大标题、纯黑 #151515 胶囊按钮与高透控制台实景窗，刷新了传统开发工具冷冰冰的刻板印象。",
  summaryEn:
    "Subtle paper-grain #FFFFFF canvas kissed by prismatic cyan (#01D7E4), butter (#FCEDC2), and coral (#FFDFDF) light, pairing 62px Sora 500 headlines with #151515 pill CTAs and a bright live console preview.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Sora",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "prismatic-paper-devstack-light",
  ctaLabel: "Get started free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAF5",
    elevated: "#DCFDFF",
    border: "#E4E5E8",
    ink: "#151515",
    muted: "#646567",
    accent: "#009AAA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121316",
    surface: "#1B1D22",
    elevated: "#24272F",
    border: "#323642",
    ink: "#F9FAF5",
    muted: "#A4A7B2",
    accent: "#01D7E4",
    accentFg: "#121316"
  },
  rules: [
    "Keep the core page crisp paper-textured #FFFFFF and anchor all primary actions in pure #151515 obsidian pills rather than saturated colored buttons.",
    "Distribute Prisma's signature tri-color spectrum (#01D7E4 cyan, #FCEDC2 yellow, #FFC2C4 coral) as soft ambient halos, tiny check icons, and geometric diagonal stripes—never loud button fills.",
    "Pair geometric Sora 500 display headings (62px H1, 48px H2) with clean Inter body text and crisp 16px-rounded light console screenshots.",
    "Maintain generous vertical whitespace around centered hero milestones and proof counters (500,000+ developers, 46,500+ GitHub stars)."
  ],
  rulesZh: [
    "主画布保持轻盈纸感 #FFFFFF 白底，所有主行动键回归稳重的 #151515 纯黑全胶囊，避免与彩带抢戏。",
    "将青（#01D7E4）、暖黄（#FCEDC2）、珊瑚粉（#FFC2C4）三色棱镜色谱精准用作微弱背景光晕、小对勾与斜切几何饰带，绝不做成刺眼大色块。",
    "采用几何感 Sora 500 标题（62px / 48px）搭配 Inter 正文与 16px 圆角明亮产品实景窗。",
    "围绕居中首屏主标与开发者规模证言保留充裕留白，塑造高级而亲和的现代工程审美。"
  ],
  antiAiRulesEn: [
    "NEVER oversaturate Prisma's delicate pastel paper glow into a blinding neon rainbow background.",
    "NEVER paint primary CTAs bright cyan or pink when #151515 pure black pills provide crisp authority against the prismatic halo.",
    "NEVER swap the soft light-mode console preview for a heavy dark-purple SaaS mockup.",
    "NEVER mix sharp 0px brutalist boxes with Prisma's 9999px pill buttons and 16px rounded product frames."
  ],
  antiAiRulesZh: [
    "严禁把精致的纸感粉彩光晕拉高成刺眼的高饱和彩虹背景。",
    "严禁将 #151515 纯黑胶囊主按钮改成亮青或亮粉底色，避免丢失视觉重心。",
    "严禁把明亮清爽的控制台实景窗替换成暗紫黑模式假图。",
    "严禁在 9999px 胶囊按钮与 16px 圆角实景框体系里混入生硬的 0px 粗野方框。"
  ],
  scraped: prismaScrapedData
};
