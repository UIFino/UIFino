import type { CatalogBrandSpec } from "@/core/design-md";
import { aikidoSecScrapedData } from "./scraped";

export const aikidoSecSpec: CatalogBrandSpec = {
  id: "aikido-sec",
  slug: "aikido.dev",
  siteUrl: "https://www.aikido.dev",
  name: "Aikido Security",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/aikido-sec/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 100 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.9951 0H0V6.90785H19.9951V0Z" fill="#6551F3"/><path d="M0 13.387C5.68837 8.35223 14.3067 8.35223 19.9951 13.387V21.9961L19.9912 22L9.99754 12.0821L0.00392008 22L0 21.9961V13.387Z" fill="#6551F3"/><path d="M43.7113 16.7779H43.2827C42.8779 16.7779 42.5683 16.7077 42.354 16.544C42.1397 16.3802 42.0206 16.0527 42.0206 15.5381V11.3507C42.0206 9.90033 41.5682 8.73067 40.6871 7.81834C39.806 6.906 38.3534 6.46153 36.3532 6.46153C34.5434 6.46153 33.1384 6.85921 32.1621 7.63119C31.1858 8.42656 30.5904 9.50264 30.4237 10.8828H33.5909C33.8052 9.50264 34.7101 8.82424 36.2579 8.82424C37.1866 8.82424 37.8534 9.05817 38.2106 9.52604C38.5678 9.9939 38.7583 10.6489 38.7583 11.4911V11.842H36.1865C34.1624 11.842 32.6145 12.1929 31.5668 12.918C30.519 13.6432 29.9951 14.6258 29.9951 15.8656C29.9951 17.1288 30.4714 18.0646 31.4239 18.6728C32.3764 19.3044 33.4956 19.6085 34.8053 19.6085C36.8294 19.6085 38.3296 18.9067 39.2583 17.4797C39.4726 18.1581 39.8298 18.6494 40.3299 18.9067C40.83 19.1874 41.5682 19.3278 42.5921 19.3278H43.7113V16.7779ZM35.5435 17.2458C34.8291 17.2458 34.2814 17.082 33.9004 16.7779C33.4956 16.4738 33.3051 16.0761 33.3051 15.5849C33.3051 14.4386 34.4005 13.8538 36.6151 13.8538H38.8059C38.8059 15.0234 38.4963 15.889 37.8534 16.427C37.2104 16.9651 36.4484 17.2458 35.5435 17.2458Z" fill="currentColor"/><path d="M45.757 2.39111V5.40884H49.0194V2.39111H45.757ZM45.757 6.74225V19.3278H49.0194V6.74225H45.757Z" fill="currentColor"/><path d="M51.7982 2.39111V19.3278H55.0606V15.7018L56.7275 14.0175L60.4185 19.3278H64.2762L58.9421 11.7016L63.7999 6.74225H59.7756L55.0606 11.608V2.39111H51.7982Z" fill="currentColor"/><path d="M65.8259 2.39111V5.40884H69.0883V2.39111H65.8259ZM65.8259 6.74225V19.3278H69.0883V6.74225H65.8259Z" fill="currentColor"/><path d="M84.3417 2.39111H81.0793V8.59031C80.1983 7.16332 78.8409 6.46153 77.055 6.46153C75.3643 6.46153 73.9831 7.04636 72.9591 8.23941C71.9352 9.43247 71.4113 11.0466 71.4113 13.035C71.4113 15.0234 71.9352 16.6142 72.9591 17.8072C73.9831 19.0003 75.3643 19.6085 77.055 19.6085C78.8409 19.6085 80.1983 18.9067 81.0793 17.4797V19.3278H84.3417V2.39111ZM77.936 17.0586C76.8645 17.0586 76.0786 16.6844 75.5309 15.9124C74.9832 15.1638 74.7213 14.2047 74.7213 13.035C74.7213 11.8654 74.9832 10.9062 75.5309 10.1343C76.0786 9.36228 76.8645 8.98799 77.936 8.98799C78.9838 8.98799 79.7934 9.36229 80.3888 10.0875C80.9603 10.8361 81.246 11.8186 81.246 13.035C81.246 14.2515 80.9603 15.234 80.3888 15.9592C79.7934 16.6844 78.9838 17.0586 77.936 17.0586Z" fill="currentColor"/><path d="M92.7931 19.6085C94.7933 19.6085 96.365 19.0237 97.5318 17.8306C98.6748 16.6376 99.2464 15.0468 99.2464 13.035C99.2464 11.0232 98.6748 9.43247 97.5318 8.23941C96.365 7.04636 94.7933 6.46153 92.7931 6.46153C90.769 6.46153 89.1973 7.04636 88.0543 8.23941C86.9113 9.43247 86.3398 11.0232 86.3398 13.035C86.3398 15.0468 86.9113 16.6376 88.0543 17.8306C89.1973 19.0237 90.769 19.6085 92.7931 19.6085ZM92.7931 17.0586C91.7691 17.0586 91.0071 16.7077 90.4594 16.006C89.9117 15.3276 89.6498 14.3216 89.6498 13.035C89.6498 11.7484 89.9117 10.7425 90.4594 10.0407C91.0071 9.33889 91.7691 8.98799 92.7931 8.98799C93.817 8.98799 94.579 9.33889 95.1267 10.0407C95.6744 10.7425 95.9364 11.7484 95.9364 13.035C95.9364 14.3216 95.6744 15.3276 95.1267 16.006C94.579 16.7077 93.817 17.0586 92.7931 17.0586Z" fill="currentColor"/></svg>',
  platformLabel: "Web · AppSec Platform",
  category: "Security",
  tags: ["security", "appsec", "light", "dark-contrast", "violet"],
  shortTagsZh: ["安全合规", "研发安全", "黑白交替", "电紫胶囊"],
  shortTagsEn: ["Security", "AppSec", "White & Black", "Violet Pill"],
  goodForZh: ["代码安全官网", "漏洞扫描平台", "研发定价矩阵", "自治修复工具"],
  goodForEn: ["AppSec Landing Pages", "Vulnerability Scanners", "DevSecOps Pricing", "Auto-Fix Tools"],
  notForZh: ["温暖食谱站", "婚庆摄影集", "儿童绘本页"],
  notForEn: ["Recipe Blogs", "Wedding Portfolios", "Kids Storybooks"],
  summaryZh:
    "以纯净白（#FFFFFF）主画布和锋利曜黑（#111111）叙事带强烈对切，辅以极具辨识度的内高光电紫（#6551F3）全胶囊按钮与 -0.05em 极紧字距 83px 大标题，完美融合开发者亲和力与企业级应用安全锐度。",
  summaryEn:
    "Crisp pure-white (#FFFFFF) stages slamming cleanly against obsidian (#111111) narrative bands, united by inset-lit electric-violet (#6551F3) pill CTAs and ultra-tight -0.05em 83px display headlines for modern developer AppSec.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Newgrotesk",
    body: "Newgrotesk",
    mono: "JetBrains Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "monochrome-violet-appsec",
  ctaLabel: "Start for Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F6",
    elevated: "#EFEDF9",
    border: "#D8D8E0",
    ink: "#141031",
    muted: "#575569",
    accent: "#6551F3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111111",
    surface: "#1A1A1F",
    elevated: "#242230",
    border: "#323040",
    ink: "#FFFFFF",
    muted: "#A5A3B5",
    accent: "#6551F3",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Create dramatic pacing by alternating pure #FFFFFF product sections with full-bleed #111111 obsidian narrative bands and comparison matrices.",
    "Set hero H1 at 83px with ultra-tight 0.95 line-height and -0.05em negative tracking in deep indigo-black (#141031) for architectural precision.",
    "Style primary CTAs as 9999px full-pills in electric violet (#6551F3) with a subtle white inner-top sheen (inset 0 6px 12px rgba(255,255,255,0.25)).",
    "Reserve crimson (#D33D3D) strictly for critical CVE alerts and high-risk badges, keeping 96%+ of chrome strictly monochrome."
  ],
  rulesZh: [
    "用纯净白（#FFFFFF）产品展示段与整幅曜黑（#111111）叙事及对比表强烈交替，避免整页单调平铺。",
    "首屏主标题放大至 83px，行高紧压至 0.95、字距收紧至 -0.05em，采用深靛墨色（#141031）增强现代工程锋利感。",
    "主行动按钮统一做成 #6551F3 电紫全圆角胶囊，并叠加顶部柔白内高光阴影（inset 0 6px 12px rgba(255,255,255,0.25)）。",
    "警示绯红（#D33D3D）严格限定用于高危漏洞状态标识，确保 96% 以上界面保持极简黑白灰秩序。"
  ],
  antiAiRulesEn: [
    "NEVER smear purple-to-pink rainbow gradients across the hero headline; keep H1 solid #141031 on white or crisp #FFFFFF on dark.",
    "NEVER fill dark bands with cheesy glowing matrix rain or 3D floating shields; lean on restrained hairline arcs and authentic security dashboards.",
    "NEVER soften the crisp 1px rgba(191,191,200,0.35) card borders with heavy muddy outer drop-shadows.",
    "NEVER scatter warning red (#D33D3D) across decorative icons or marketing CTAs; reserve it purely for real vulnerability severities."
  ],
  antiAiRulesZh: [
    "严禁给主标题叠加粉紫彩虹渐变字效，浅底固定使用 #141031 深靛墨、暗底固定使用 #FFFFFF 纯白。",
    "严禁在暗色区块堆砌廉价绿色代码雨或 3D 发光盾牌，靠克制的细光弧与真实漏洞控制台建立专业感。",
    "严禁给细线卡片叠加厚重发脏的黑色外阴影，坚持 1px 淡灰紫透明边框表达层级。",
    "严禁滥用 #D33D3D 警示绯红做营销装饰按钮，严格保留给真实高危安全状态标签。"
  ],
  scraped: aikidoSecScrapedData
};
