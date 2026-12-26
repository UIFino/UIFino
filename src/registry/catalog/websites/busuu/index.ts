import type { CatalogBrandSpec } from "@/core/design-md";
import { busuuScrapedData } from "./scraped";

export const busuuSpec: CatalogBrandSpec = {
  id: "busuu",
  slug: "busuu.com",
  siteUrl: "https://www.busuu.com",
  name: "Busuu",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/busuu/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 100 117" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M67.115 117H23.532C8.659 117.029.015 108.621 0 93.91V27.94c0-.059 16.068 24.448 67.115 24.448C85.247 52.373 100 62.866 100 83.821S85.261 116.985 67.115 117z" fill="#87B6F6"/><path d="M52.632 0H26.867C12.09-.03.015 11.485 0 26.194v64.989c0 .059 1.912-28.317 52.632-28.317 17.544 0 33.303-13.97 33.333-31.433C85.98 13.97 70.175 0 52.632 0z" fill="#116EEE"/></svg>',
  platformLabel: "Web · Social Language Learning",
  category: "Education",
  tags: ["education", "light", "language", "sky-blue", "mint", "friendly"],
  shortTagsZh: ["外语社区", "天蓝薄荷", "冰雾浅底", "圆润胶囊"],
  shortTagsEn: ["Language Hub", "Sky & Mint", "Ice Canvas", "Friendly"],
  goodForZh: ["语言学习站", "互助社区网", "移动教育页", "多语种门户"],
  goodForEn: ["Language Platforms", "Community Ed", "Consumer Apps", "Global Courses"],
  notForZh: ["暗黑极客站", "银行对账台", "高奢艺术刊"],
  notForEn: ["Dark DevTools", "Banking Admin", "Luxury Lookbooks"],
  summaryZh:
    "社交化语言学习产品官网标杆：以大面积清爽冰雾蓝（#F2F7FD）承接明亮天海蓝（#116EEE）对话首屏、圆润 800 字重几何标题、高对比薄荷荧光绿（#11EE92）全胶囊按钮与零阻力圆形国旗快选横带。",
  summaryEn:
    "Approachable social language-learning portal anchored on luminous ice-mist #F2F7FD surfaces, pairing vibrant #116EEE sky-blue hero stages and 800-weight rounded titles with accessible #11EE92 mint pill CTAs and circular flag pickers.",
  openFontAlt: "Plus Jakarta Sans + DM Sans",
  fonts: {
    display: "Nista",
    body: "Nista",
    mono: "DM Sans",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "12px", "45px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "sky-blue-mint-social-language-hub",
  ctaLabel: "Learn for free",
  light: {
    canvas: "#F2F7FD",
    surface: "#FFFFFF",
    elevated: "#E6EFFB",
    border: "#D6DEE6",
    ink: "#252B2F",
    muted: "#576170",
    accent: "#11EE92",
    accentFg: "#252B2F"
  },
  dark: {
    canvas: "#0C1829",
    surface: "#14243B",
    elevated: "#1E3352",
    border: "#2D476E",
    ink: "#F4F8FF",
    muted: "#9FB4D1",
    accent: "#11EE92",
    accentFg: "#0C1829"
  },
  rules: [
    "Pair expansive ice-mist (#F2F7FD) alternating bands with crisp #FFFFFF panels so the bright #116EEE hero and #11EE92 mint CTAs radiate effortlessly.",
    "Always pair #11EE92 mint-green pill buttons with deep #252B2F charcoal ink (never white) to sustain joyful yet razor-sharp contrast.",
    "Use friendly 800-weight geometric headings (Plus Jakarta Sans fallback) paired with relaxed 1.7 line-height DM Sans body prose.",
    "Put circular country flag pickers directly beneath the hero fold to turn passive browsing into instant course selection."
  ],
  rulesZh: [
    "以大面积柔和冰雾浅蓝（#F2F7FD）与纯白面板交替铺陈，衬托明亮天海蓝（#116EEE）首屏与薄荷绿按钮的活力。",
    "薄荷荧光绿（#11EE92）全胶囊主按钮必须搭配深炭灰 #252B2F 墨色文字，严禁使用发糊的白色文字。",
    "主标题采用饱满 800 字重几何无衬线（Plus Jakarta Sans 平替），正文配宽松 1.7 行高 DM Sans 降低阅读压力。",
    "在首屏正下方直接铺设圆形国旗语种选择横带，将浏览兴趣一步转化为课程开练。"
  ],
  antiAiRulesEn: [
    "NEVER place white text over #11EE92 neon mint buttons; always anchor mint fills with dark #252B2F ink.",
    "NEVER swap Busuu's cheerful sky-blue and mint palette for dark cyberpunk purple-indigo gradients.",
    "NEVER replace real native-speaker portraits and speech bubbles with generic flat robot icons.",
    "NEVER crowd the calm #F2F7FD onboarding strip with dense pricing tables above the fold."
  ],
  antiAiRulesZh: [
    "严禁在 #11EE92 薄荷绿按钮上放置白色文字，必须严格配深炭灰 #252B2F。",
    "严禁把阳光明快的天蓝薄荷体系改成沉重暗黑霓虹紫渐变。",
    "严禁用生硬通用机器人图标取代温暖的真人母语者头像与气泡互动。",
    "严禁在首屏下方紧邻的国旗快选区堆砌复杂高密定价表格。"
  ],
  scraped: busuuScrapedData
};
