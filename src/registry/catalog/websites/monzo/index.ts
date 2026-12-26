import type { CatalogBrandSpec } from "@/core/design-md";
import { monzoScrapedData } from "./scraped";

export const monzoSpec: CatalogBrandSpec = {
  id: "monzo",
  slug: "monzo.com",
  siteUrl: "https://monzo.com",
  name: "Monzo",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/monzo/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 138 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M0.0789831 23.3769V0.626117H6.24562V3.66757C7.66062 1.33063 9.73947 0.196533 12.5345 0.196533C15.3296 0.196533 17.4434 1.38218 18.9457 3.8394C21.3565 1.34782 23.2082 0.196533 26.0906 0.196533C31.2965 0.196533 34.2313 3.08334 34.2313 8.37581V23.3769H27.593V11.0564C27.593 7.87749 26.9117 6.43409 24.3612 6.43409C21.8107 6.43409 20.3957 7.99778 20.3957 11.0564V23.3769H13.7224V11.0564C13.7224 7.87749 13.0412 6.43409 10.4906 6.43409C7.94014 6.43409 6.52513 7.99778 6.52513 11.0564V23.3769H0.0615234H0.0789831Z"/><path d="M42.0932 3.59852C44.4166 1.31313 47.4737 0.0415649 50.6182 0.0415649C53.9723 0.0415649 56.8547 1.19285 59.1956 3.34077C61.6587 5.62616 62.9864 8.77071 62.9864 11.8465C62.9864 15.2832 61.816 18.1185 59.4926 20.4038C57.1167 22.7408 54.1994 23.9608 50.7056 23.9608C47.2117 23.9608 44.3293 22.7751 41.9709 20.3179C39.7349 18.0325 38.5645 15.1114 38.5645 11.9324C38.5645 8.75353 39.8048 5.83236 42.0932 3.58134V3.59852ZM50.7405 17.6201C53.7627 17.6201 56.2084 15.1286 56.2084 12.0355C56.2084 8.94254 53.7452 6.39941 50.7405 6.39941C47.7358 6.39941 45.2726 8.89099 45.2726 12.0355C45.2726 15.1801 47.7707 17.6201 50.7405 17.6201Z"/><path d="M67.3008 23.3768V0.625995H73.7644L73.6771 3.66745C75.0921 1.38206 77.2582 0.196411 80.3153 0.196411C85.1019 0.196411 88.194 3.16913 88.194 8.37569V23.3768H81.3985V11.0563C81.3985 7.87737 80.7171 6.43397 78.0793 6.43397C75.4414 6.43397 73.9915 7.99765 73.9915 11.0563V23.3768H67.3183H67.3008Z"/><path d="M117.053 3.59852C119.377 1.31313 122.434 0.0415649 125.578 0.0415649C128.932 0.0415649 131.815 1.19285 134.156 3.34077C136.619 5.62616 137.946 8.77071 137.946 11.8465C137.946 15.2832 136.776 18.1185 134.453 20.4038C132.077 22.7408 129.159 23.9608 125.666 23.9608C122.172 23.9608 119.289 22.7751 116.931 20.3179C114.695 18.0325 113.524 15.1114 113.524 11.9324C113.524 8.75353 114.765 5.83236 117.053 3.58134V3.59852ZM125.7 17.6201C128.723 17.6201 131.168 15.1286 131.168 12.0355C131.168 8.94254 128.705 6.39941 125.7 6.39941C122.696 6.39941 120.233 8.89099 120.233 12.0355C120.233 15.1801 122.731 17.6201 125.7 17.6201Z"/><path d="M93.1387 23.3768V18.6342L102.659 6.51993H93.1387V0.626038H110.328V6.00443L101.926 17.4829H110.503V23.3768H93.1561H93.1387Z"/></svg>',
  platformLabel: "Web · Digital Bank",
  category: "Fintech",
  tags: ["fintech", "light", "hot-coral", "consumer-bank", "mint-mist", "pill-cta"],
  shortTagsZh: ["桌面网站", "金融支付", "珊瑚红风", "数字银行"],
  shortTagsEn: ["Website", "Fintech", "Hot Coral", "Digital Bank"],
  goodForZh: ["消费银行站", "个人理财页", "支付卡官网", "口碑排行页"],
  goodForEn: ["Consumer Digital Banks", "Personal Finance", "Debit Card Sites", "Trust Benchmarks"],
  notForZh: ["重工业控制", "极客代码端", "暗黑游戏"],
  notForEn: ["Industrial SCADA", "Developer Terminals", "Dark Gaming"],
  summaryZh:
    "以温暖明快的 #FFFFFF 纯白与 #F2F8F3 薄荷雾白画布为基调，搭配招牌 #FF4D3F Hot Coral 珊瑚红实体卡视觉、800 字重圆润粗标题、#091723 午夜蓝满圆角胶囊按钮与文末满幅巨型珊瑚红字标，成就英国大众数字银行标杆。",
  summaryEn:
    "Blends friendly #FFFFFF and #F2F8F3 mint-mist canvases with iconic #FF4D3F Hot Coral card art, friendly 800-weight rounded headlines, #091723 full-pill CTAs, and an edge-to-edge Hot Coral footer wordmark.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "MonzoSansDisplay",
    body: "MonzoSansText",
    mono: "MonzoSansText",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "16px", "20px", "500px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "hot-coral-consumer-bank",
  ctaLabel: "Open a free account",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F8F3",
    elevated: "#E5F1E7",
    border: "#D6DDD8",
    ink: "#091723",
    muted: "#4D5B66",
    accent: "#091723",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#091723",
    surface: "#112231",
    elevated: "#1B3246",
    border: "#28435B",
    ink: "#FFFFFF",
    muted: "#A4B7C7",
    accent: "#FF4D3F",
    accentFg: "#091723"
  },
  rules: [
    "Balance generous #FFFFFF and #F2F8F3 mint-mist backdrops with disciplined bursts of #FF4D3F Hot Coral strictly on the brand mark, card hardware, and ranking bars.",
    "Pair warm, sunlit lifestyle photography with crisp 800-weight rounded display headlines (49px H1, 39px H2) in #091723 midnight navy.",
    "Use generous full-pill primary buttons (`border-radius: 500px`, height 51px) in solid #091723 navy with white labels across light bands.",
    "Anchor the dark #112231 footer with regulatory disclosures and a monumental edge-to-edge Hot Coral Monzo wordmark."
  ],
  rulesZh: [
    "大面积采用 #FFFFFF 纯白与 #F2F8F3 薄荷雾白画布，将高识别 #FF4D3F Hot Coral 珊瑚红克制收敛于标志、银行卡与排行进度条。",
    "以自然阳光生活感人像摄影搭配 800 字重圆润粗体大标题与 #091723 午夜蓝墨色，传递零距离金融亲和力。",
    "全站主行动按钮统一采用 500px 全圆角饱满胶囊（高 51px），以实心 #091723 海军蓝配纯白文字保障醒目度。",
    "文末 #112231 深蓝页脚完整陈列监管保障与超大满幅珊瑚红字标，强化强烈品牌印记。"
  ],
  antiAiRulesEn: [
    "NEVER drown consumer banking pages in intimidating dark-mode candlestick charts or pitch-black neon grids.",
    "NEVER place low-contrast pale text on #FF4D3F Hot Coral fills; use deep #091723 navy ink (5.5:1 contrast).",
    "NEVER replace warm human card photography with generic glossy 3D isometric piggy-banks or stock coins.",
    "NEVER shrink Monzo's tactile 16px–20px card radii and 500px pill CTAs down to rigid 0px enterprise boxes."
  ],
  antiAiRulesZh: [
    "严禁把大众消费数字银行做成压抑的暗黑 K 线盘口或霓虹网格模板。",
    "严禁在 #FF4D3F 珊瑚红底色上叠加低对比浅灰文字，深色模式下必须搭配 #091723 深蓝墨色（对比度 5.5:1）。",
    "严禁用廉价 3D 存钱罐或漂浮硬币替代温暖真实的 Hot Coral 手持银行卡摄影。",
    "严禁把 16px～20px 亲和圆角与 500px 全圆角胶囊按钮压缩成冰冷的 0px 直角方框。"
  ],
  scraped: monzoScrapedData
};
