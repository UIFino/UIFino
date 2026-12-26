import type { CatalogBrandSpec } from "@/core/design-md";
import { workLouderScrapedData } from "./scraped";

export const workLouderSpec: CatalogBrandSpec = {
  id: "work-louder",
  slug: "worklouder.cc",
  siteUrl: "https://worklouder.cc",
  name: "Work Louder",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/work-louder/cover.webp",
  logoUrl: "/catalog/work-louder/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["dark", "hardware", "creator-keyboard", "acid-yellow", "modular", "pop-industrial"],
  shortTagsZh: ["桌面网站", "智能硬件", "旋钮键盘", "黑底亮黄"],
  shortTagsEn: ["Website", "Hardware", "Acid Yellow", "Creator Pad"],
  goodForZh: ["潮流外设站", "创意硬件页", "模块化产品", "品牌发布页"],
  goodForEn: ["Creator Hardware", "Modular Keyboards", "Playful Industrial", "Drop Storefronts"],
  notForZh: ["严谨银行站", "长文百科网", "医疗门诊页"],
  notForEn: ["Banking Portals", "Encyclopedia Docs", "Medical Clinics"],
  summaryZh:
    "极具玩味的先锋工业美学：纯黑深空底板（#000000）承托一枚枚悬浮感圆角硬件海报卡（Nomad / Creator / XYZ / Work Mat），高饱和荧光黄（#EEFF00）配纯黑文字胶囊主钮与电光蓝（#065BFF）模块化符号点亮全站。",
  summaryEn:
    "Playful modular industrial design set on pure #000000 black, framing bold full-width hardware showcase cards (Nomad, Creator, XYZ, Work Mat) energized by #EEFF00 acid-yellow pill buttons and #065BFF electric-blue accents.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "HK Nova Medium",
    body: "HK Nova Regular",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "16px", "24px", "9999px"],
  defaultRadius: "24px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "obsidian-acid-yellow-modular-hardware",
  ctaLabel: "Buy now",
  light: {
    canvas: "#F5F5F0",
    surface: "#FFFFFF",
    elevated: "#EAEAE2",
    border: "#D5D5C8",
    ink: "#0E0E0E",
    muted: "#575752",
    accent: "#065BFF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#141414",
    elevated: "#1E1E1E",
    border: "#2E2E2E",
    ink: "#FFFFFF",
    muted: "#ADADAD",
    accent: "#EEFF00",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the vertical feed in pure #000000 obsidian surrounding oversized 24px-rounded studio hardware cards — one decisive poster per flagship device.",
    "Deploy electric #EEFF00 acid yellow (strictly paired with #000000 ink) for high-energy pill CTAs (`Buy now`, `Learn more`) and the configurator banner.",
    "Set headlines in tight, friendly geometric grotesque (HK Nova / Space Grotesk at 56px, -0.03em tracking) paired directly over bold sky, slate, and teal product photography.",
    "Celebrate modular hardware playfulness through geometric plus/circle/bracket brand marks in #065BFF electric blue and #EEFF00 yellow inside the compact dark footer."
  ],
  rulesZh: [
    "以纯黑 #000000 画布包裹一张张 24px 大圆角硬件海报卡，一卡一旗舰产品（Nomad / Creator / XYZ / Work Mat），浏览极具节奏感。",
    "全圆角高饱和荧光黄胶囊钮（#EEFF00 底配纯黑文字）统一担当购买与探索焦点，点亮暗黑背景。",
    "标题采用紧字距几何无衬线（开源平替 Space Grotesk，56px，字距 -0.03em），直叠于晴空蓝、石板灰与翡翠绿棚拍背景之上。",
    "页脚通过标志性的蓝黄几何积木符号（+ / o / r）强化模块化创作者外设的品牌记忆点。"
  ],
  antiAiRulesEn: [
    "NEVER pair white text directly on #EEFF00 acid yellow; always lock crisp pure #000000 foreground ink.",
    "NEVER swamp Work Louder's bold poster rhythm inside tiny dense spreadsheet spec tables.",
    "NEVER flatten the distinctive sky/emerald/obsidian card backdrops into uniform dull dark-gray rectangles.",
    "NEVER replace crisp angled macro renders of knobs and keycaps with generic flat icons."
  ],
  antiAiRulesZh: [
    "严禁在荧光黄 #EEFF00 按钮底色上搭配白字，必须始终锁牢纯黑 #000000 高对比墨色。",
    "严禁把张力十足的大卡海报流拆碎成密密麻麻的表格参数墙。",
    "严禁把晴空蓝、翡翠绿与炭灰海报底色统统抹平成单调暗灰。",
    "严禁用扁平通用图标替代旋钮、矮轴与键帽的高清微距棚拍大片。"
  ],
  scraped: workLouderScrapedData
};
