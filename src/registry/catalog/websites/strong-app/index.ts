import type { CatalogBrandSpec } from "@/core/design-md";
import { strongAppScrapedData } from "./scraped";

export const strongAppSpec: CatalogBrandSpec = {
  id: "strong-app",
  slug: "strong.app",
  siteUrl: "https://www.strong.app",
  name: "Strong",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/strong-app/cover.webp",
  logoUrl: "/catalog/strong-app/logo.png",
  platformLabel: "Web · Minimalist Gym Log & Strength Planner",
  category: "Health",
  tags: ["strength", "dark-hero", "yellow-band", "inter", "minimal", "fitness"],
  shortTagsZh: ["力量日志", "暗炭明黄", "紧凑网格", "极简工具"],
  shortTagsEn: ["Gym Notebook", "Slate Yellow", "Compact Grid", "Minimal Tool"],
  goodForZh: ["健身记录页", "移动端产品", "效率工具站", "口碑背书页"],
  goodForEn: ["Gym Trackers", "Mobile Apps", "Utility SaaS", "Proof Landings"],
  notForZh: ["花哨潮玩站", "复古纸媒风", "低龄教育页"],
  notForEn: ["Toy Stores", "Print Zines", "Kids Apps"],
  summaryZh:
    "以深板岩灰（#1F2629 / #202A35）首尾呼应奠定硬朗可靠的健身房质感，中段在纯白（#FFFFFF）与浅灰（#F3F3F3）之间穿插两道高饱和力量明黄（#FCCB26）通栏展示评分与媒体背书，搭配 940px 紧凑版心和克制 Inter 排版，传递零干扰记录力量。",
  summaryEn:
    "Deep slate-navy (#1F2629 / #202A35) bookends frame alternating white (#FFFFFF) and light gray (#F3F3F3) product chapters punctuated by two high-energy yellow (#FCCB26) metric and press banners in a tight 940px Inter grid.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "slate-yellow-strength-notebook",
  ctaLabel: "Download Strong",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F3F3",
    elevated: "#FCCB26",
    border: "#DCDCDC",
    ink: "#161616",
    muted: "#575757",
    accent: "#1B6FB8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1F2629",
    surface: "#202A35",
    elevated: "#2A3644",
    border: "#3D4C5E",
    ink: "#FFFFFF",
    muted: "#B4C0CC",
    accent: "#FCCB26",
    accentFg: "#161616"
  },
  rules: [
    "Bookend the page in deep slate (#1F2629 hero and #202A35 footer) so the minimalist white workout-log chapters feel grounded.",
    "Deploy signature gym yellow (#FCCB26) strictly as two full-bleed pacing bands—one for usage metrics and one for press quotes.",
    "Constrain body copy and device showcases inside a disciplined 940px container for effortless scanning.",
    "Pair #161616 near-black typography strictly over #FCCB26 yellow and #FFFFFF white panels to guarantee high gym-floor readability."
  ],
  rulesZh: [
    "首尾以深板岩灰（#1F2629 首屏与 #202A35 页脚）呼应包夹，让中间极简白底训练记录区更稳重可靠。",
    "高饱和力量明黄（#FCCB26）严格克制为两道全宽节奏带，分别承载核心数据里程碑与媒体证言。",
    "主体内容与手机样机收敛于 940px 紧凑版心内，保持干净直接的单轴阅读动线。",
    "明黄与纯白画布统一配近黑（#161616）正文与数字，确保强光环境下的清晰对比度。"
  ],
  antiAiRulesEn: [
    "NEVER paint buttons in white text over #FCCB26 yellow; always invert to crisp #161616 ink.",
    "NEVER stretch the disciplined 940px layout into sprawling clutter packed with marketing cards.",
    "NEVER replace the moody dark-slate gym photography with generic neon purple-cyan gradients.",
    "NEVER add heavy drop shadows around the clean flat-band yellow metric strips."
  ],
  antiAiRulesZh: [
    "严禁在明黄（#FCCB26）底色上排白字，必须反转为高对比近黑（#161616）文字。",
    "严禁把克制的 940px 版心撑散成堆满营销卡片的冗杂瀑布流。",
    "严禁将沉稳暗调健身摄影替换成泛滥的紫青赛博霓虹渐变。",
    "严禁给干脆利落的明黄通栏添加浑浊厚重的外阴影。"
  ],
  scraped: strongAppScrapedData
};
