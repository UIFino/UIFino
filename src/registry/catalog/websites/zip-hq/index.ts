import type { CatalogBrandSpec } from "@/core/design-md";
import { zipHqScrapedData } from "./scraped";

export const zipHqSpec: CatalogBrandSpec = {
  id: "zip-hq",
  slug: "ziphq.com",
  siteUrl: "https://ziphq.com",
  name: "Zip",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/zip-hq/cover.webp",
  logoSvg:
    "<svg viewBox=\"0 0 37 25\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"> <path d=\"M25.8 11.907C25.8 9.35391 27.0631 7.71453 28.9981 7.71453C30.9331 7.71453 32.1962 9.35391 32.1962 11.907C32.1962 14.4602 30.9331 16.1264 28.9981 16.1264C27.0631 16.1264 25.8 14.4333 25.8 11.907ZM20.855 4.94641C18.2213 4.94641 16.6356 6.90828 16.6356 10.402V18.8945H20.8819V4.94641H20.855ZM15.5069 4.94641C11.2069 4.94641 8.815 6.15578 3.84312 11.2352L0 15.1589V18.8945H15.8025V14.702H6.36937L15.8025 4.94641H15.5069ZM21.715 24.2695H25.9613V16.0995C26.6331 18.142 28.4337 19.2977 30.6375 19.2977C34.1044 19.2977 36.6037 16.2877 36.6037 11.907C36.6037 7.52641 34.1044 4.51641 30.6375 4.51641C28.4337 4.51641 26.6331 5.69891 25.9613 7.71453V4.94641H21.715V24.2695ZM20.8819 0.0820312H16.6356V4.27453H20.8819V0.0820312ZM15.8025 0.0820312H0.3225V4.27453H15.8025V0.0820312Z\" fill=\"currentColor\"/> </svg>",
  platformLabel: "Web · AI Procurement",
  category: "Enterprise",
  tags: ["enterprise", "procurement", "indigo", "white", "orchestration"],
  shortTagsZh: ["企业服务", "采购编排", "电紫主色", "极简白底"],
  shortTagsEn: ["Enterprise", "Procurement", "Indigo", "Workflow"],
  goodForZh: ["采购编排官网", "企业协同平台", "百亿指标展示", "金融合规方案"],
  goodForEn: ["Procurement SaaS", "Workflow Suites", "KPI Showcases", "Enterprise Ops"],
  notForZh: ["温暖手绘博客", "潮牌电商门店", "娱乐游戏社区"],
  notForEn: ["Craft Blogs", "Streetwear Shops", "Gaming Forums"],
  summaryZh:
    "以皇室电紫（#2F15C9）全幅首屏确立强力品牌记忆点，主体回归纯净白（#FFFFFF）与暖石浅灰（#F4F3F2）分层呈现从申请到支付全链路、OpenAI 实证与 386% ROI 大号统计，末尾以纯黑五列目录稳固收束。",
  summaryEn:
    "Commands instant recognition with a saturated electric-indigo (#2F15C9) hero before grounding intake-to-pay orchestration, OpenAI customer proof, and 386% ROI figures across crisp #FFFFFF and warm stone (#F4F3F2) surfaces ending in a stark black footer.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Riformall",
    body: "Riformall",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "5px", "8px", "12px"],
  defaultRadius: "5px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "electric-indigo-procurement-grid",
  ctaLabel: "Read the report",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F3F2",
    elevated: "#E2ECFF",
    border: "#DDDAD6",
    ink: "#272326",
    muted: "#595857",
    accent: "#2F15C9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#09080E",
    surface: "#141122",
    elevated: "#1E1933",
    border: "#342E4F",
    ink: "#FFFFFF",
    muted: "#B9B4CC",
    accent: "#9C8BFF",
    accentFg: "#09080E"
  },
  rules: [
    "Anchor the top fold with saturated electric indigo (#2F15C9) and crisp #FFFFFF tight-tracked (-0.03em) display typography.",
    "Shift immediately to expansive #FFFFFF and warm stone (#F4F3F2) reading lanes so complex procurement workflows feel calm.",
    "Keep buttons structured and tight at 5px radius with crisp solid indigo fills on light and high-contrast #9C8BFF on dark.",
    "Close the entire narrative with a stark pitch-black 5-column directory footer featuring the bold white Zip wordmark."
  ],
  rulesZh: [
    "首屏铺设高饱和皇室电紫（#2F15C9），搭配 -0.03em 负字距纯净白大标题制造锐利开场。",
    "正文即刻切换至大面积纯白（#FFFFFF）与暖石浅灰（#F4F3F2），化解企业级采购流程的厚重感。",
    "按钮维持克制利落的 5px 微圆角，亮底配深靛紫实心填充与白字，暗底配 #9C8BFF 与深墨字。",
    "全页底部以纯黑五列目录与醒目白色品牌标收束，建立强节奏对比。"
  ],
  antiAiRulesEn: [
    "NEVER bleed #2F15C9 electric indigo across long multi-column body copy; preserve the #FFFFFF reading stage.",
    "NEVER use dark text on #2F15C9 primary fills or white text on pale #E2ECFF ice-blue bands.",
    "NEVER round crisp 5px enterprise buttons into bubbly full-pill shapes.",
    "NEVER replace verified Gartner and OpenAI proof panels with vague floating 3D cubes."
  ],
  antiAiRulesZh: [
    "严禁把高饱和电紫铺满正文长卷，必须保留充足 #FFFFFF 与暖石浅灰透气画布。",
    "严禁在电紫（#2F15C9）按钮上放深字，或在冰蓝（#E2ECFF）横带上放白字。",
    "严禁将克制利落的 5px 企业级按钮改成过度圆润的大胶囊。",
    "严禁用无意义的漂浮 3D 几何装饰取代真实 ROI 数据与权威证言模块。"
  ],
  scraped: zipHqScrapedData
};
