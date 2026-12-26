import type { CatalogBrandSpec } from "@/core/design-md";
import { codecraftersScrapedData } from "./scraped";

export const codecraftersSpec: CatalogBrandSpec = {
  id: "codecrafters",
  slug: "codecrafters.io",
  siteUrl: "https://codecrafters.io",
  name: "CodeCrafters",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/codecrafters/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 27.321 18.701" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M27.315 10.961a.28.28 0 0 1-.131.293l-12.36 7.136a2.326 2.326 0 0 1-2.325 0L.137 11.253a.28.28 0 0 1-.131-.293c.11-.522.251-1.033.42-1.532a.28.28 0 0 1 .396-.15l12.497 7.215c.211.122.472.122.683 0l12.496-7.215a.28.28 0 0 1 .397.15c.168.499.309 1.01.42 1.532Z"/><path d="m25.567 7.131-9.717 5.61a.686.686 0 0 1-1.027-.592V.274c0-.163.142-.289.304-.272a13.4 13.4 0 0 1 1.535.246c.125.028.213.14.213.268V9.78l7.576-4.374a.28.28 0 0 1 .354.07c.31.409.596.835.86 1.277a.28.28 0 0 1-.098.379Z"/><path d="M10.447.531V9.78L2.87 5.405a.28.28 0 0 0-.354.07c-.31.41-.596.835-.86 1.277a.28.28 0 0 0 .098.379l9.718 5.61a.686.686 0 0 0 1.026-.592V.293c0-.169-.15-.297-.316-.27l-1.505.237a.28.28 0 0 0-.23.27Z"/></svg>',
  platformLabel: "Web · Systems Engineering Challenges",
  category: "Education",
  tags: ["education", "dark", "systems", "serif", "teal", "terminal"],
  shortTagsZh: ["硬核复刻", "青黑衬线", "终端绿灯", "细线网格"],
  shortTagsEn: ["Build Own X", "Teal Dark", "Serif Hero", "Terminal"],
  goodForZh: ["极客挑战台", "系统工程课", "开发者社区", "技术订阅页"],
  goodForEn: ["Dev Challenges", "Systems Ed", "Coding Platforms", "CLI Products"],
  notForZh: ["母婴零售网", "大众娱乐站", "暖橙快消页"],
  notForEn: ["Family Retail", "Pop Media", "Bright FMCG"],
  summaryZh:
    "资深系统工程师硬核闯关平台典范：曜石黑（#090A0C）与深海青黑（#001015）配 64px 温润 Source Serif 4 人文衬线大标、Geist 精致正文、JetBrains Mono 终端绿灯（#5EE9B5）状态徽标与 8% 冰青微透细线网格。",
  summaryEn:
    "Elevated systems-engineering challenge hub blending obsidian (#090A0C) and deep teal-black (#001015) with warm 64px Source Serif 4 display titles, crisp Geist UI copy, #5EE9B5 emerald terminal tags, and 8% #93E8FF hairlines.",
  openFontAlt: "Source Serif 4 + Geist + JetBrains Mono",
  fonts: {
    display: "Source Serif 4",
    body: "Geist",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["6px", "8px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "obsidian-teal-serif-systems-academy",
  ctaLabel: "Try a challenge",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F6F7",
    elevated: "#E4EEF0",
    border: "#CBD8DC",
    ink: "#09151A",
    muted: "#475A61",
    accent: "#0A6B54",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090A0C",
    surface: "#001015",
    elevated: "#122A32",
    border: "#223E47",
    ink: "#F4F4F5",
    muted: "#9D9FAE",
    accent: "#5EE9B5",
    accentFg: "#001015"
  },
  rules: [
    "Layer pure obsidian (#090A0C) and deep teal-black (#001015) surfaces separated strictly by 1px rgba(147,232,255,0.08) hairlines.",
    "Pair classical 400-weight Source Serif 4 headlines (64px H1, 36px H2) with ultra-clean 14px Geist body text for unmistakable literary engineering tone.",
    "Use #F4F4F5 silver-white for primary action buttons and reserve emerald (#5EE9B5 on #002C22) strictly for passing test badges and Popular markers.",
    "Showcase authentic git-push terminal logs and systems architecture challenges rather than generic cartoon coding illustrations."
  ],
  rulesZh: [
    "以曜石黑（#090A0C）与深海青黑（#001015）分级叠层，严格采用 1px rgba(147,232,255,0.08) 冰青细线切分卡片边界。",
    "标题大胆选用 400 细字重 Source Serif 4 人文衬线（64px / 36px），搭配 14px Geist 无衬线正文营造极客书卷质感。",
    "主行动按钮采用高反差 #F4F4F5 银白实心按钮，翡翠亮绿（#5EE9B5）严格保留给终端测试通过态与热门徽标。",
    "直接展示真实 git push 自动化测试终端窗口与底层复刻目录，杜绝浮夸卡通装饰。"
  ],
  antiAiRulesEn: [
    "NEVER replace the refined Source Serif 4 display titles with bulky generic bold sans headers.",
    "NEVER put white text over #5EE9B5 emerald tags; always pair mint highlights with deep #001015 ink.",
    "NEVER flood CodeCrafters' quiet obsidian-teal grid with glowing purple-magenta SaaS gradients.",
    "NEVER hide the authentic terminal git-push workflow behind stock photography."
  ],
  antiAiRulesZh: [
    "严禁将极具辨识度的 Source Serif 4 衬线大标退化成笨重常规粗黑体。",
    "严禁在 #5EE9B5 亮翡翠绿徽标上放白字，必须配深青黑 #001015 墨色。",
    "严禁在冷静青黑工程网格里掺杂廉价紫红霓虹渐变。",
    "严禁拿通用摆拍图库照掩盖真实的 git push 终端测试流。"
  ],
  scraped: codecraftersScrapedData
};
