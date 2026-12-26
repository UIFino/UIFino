import type { CatalogBrandSpec } from "@/core/design-md";
import { gongScrapedData } from "./scraped";

export const gongSpec: CatalogBrandSpec = {
  id: "gong",
  slug: "gong.io",
  siteUrl: "https://www.gong.io",
  name: "Gong",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/gong/cover.webp",
  logoSvg:
    "<svg viewBox=\"0 0 13 13\" fill=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\"> <path d=\"M5.77186 12.6455L6.68545 10.798C6.75435 10.6591 6.91817 10.5961 7.06224 10.6523L8.75065 11.3145C8.96122 11.3972 9.18383 11.225 9.15636 11.001L8.94821 9.30161C8.92894 9.14533 9.03494 9.00155 9.1901 8.9727L12.0677 8.43751C12.3438 8.38606 12.4026 8.01772 12.1564 7.88308L10.002 6.70545C9.84973 6.62227 9.8006 6.42703 9.89504 6.28181L10.6482 5.12679C10.7518 4.96763 10.6824 4.75365 10.5046 4.68585L9.1313 4.16122C9.00361 4.11265 8.92556 3.98378 8.94146 3.84818L9.25948 1.14527C9.29128 0.876471 8.97616 0.708174 8.76945 0.883687L7.04008 2.35223C6.91239 2.46091 6.72013 2.44263 6.6146 2.3128L5.73669 1.22894C5.61719 1.08132 5.39168 1.08132 5.27218 1.22894L4.34798 2.37002C4.26221 2.47629 4.11476 2.51043 3.99092 2.45321L2.03124 1.55111C1.80718 1.44821 1.56193 1.64489 1.61445 1.88532L2.03943 3.82847C2.07075 3.97225 1.99222 4.11747 1.85441 4.17037L0.503796 4.68633C0.326475 4.75413 0.256608 4.96811 0.360205 5.12727L1.18271 6.38905C1.24728 6.48762 1.24728 6.61505 1.18271 6.71411L0.360205 7.97588C0.256608 8.13505 0.325993 8.34902 0.503796 8.41683L1.87464 8.94049C2.0033 8.98954 2.08137 9.12032 2.06402 9.2564L1.87321 10.7514C1.84622 10.9615 2.04184 11.1318 2.24711 11.0769L3.96492 10.6158C4.10273 10.5788 4.24728 10.6442 4.31041 10.7716L5.23651 12.6455C5.34589 12.8672 5.66248 12.8672 5.77186 12.6455Z\" fill=\"#8039DF\"/> </svg>",
  platformLabel: "Web · Revenue AI Platform",
  category: "Enterprise",
  tags: ["enterprise", "revenue-ai", "sales", "plum", "magenta"],
  shortTagsZh: ["企业服务", "营收智能", "深梅紫底", "电洋红标"],
  shortTagsEn: ["Enterprise", "Revenue AI", "Deep Plum", "Magenta"],
  goodForZh: ["营收智能官网", "企业销售平台", "定制报价页", "客户证言长页"],
  goodForEn: ["Revenue AI", "Sales Suites", "Quote Pages", "Enterprise Proof"],
  notForZh: ["极简黑白日志", "温润手工艺站", "母婴生活博客"],
  notForEn: ["Minimal Blogs", "Craft Shops", "Lifestyle Zines"],
  summaryZh:
    "以深梅紫（#1D0254）品牌字色、浅薰衣草（#FCFBFD）留白画布与高反差电洋红（#FD63FE）全圆角主按钮塑造醒目的营收 AI 气场，正文结合皇室紫（#5F1DAA）模块矩阵与高管证言强化采购决策说服力。",
  summaryEn:
    "Commands attention with deep-plum (#1D0254) headings, airy lilac-white (#FCFBFD) reading lanes, and signature electric-magenta (#FD63FE) pill CTAs, pairing royal-purple (#5F1DAA) product blocks with executive video proof.",
  openFontAlt: "Plus Jakarta Sans + DM Sans + Inter",
  fonts: {
    display: "Grotesk",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "0.01em",
    serif: false
  },
  radiusScale: ["0px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "plum-magenta-revenue-ai",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#FCFBFD",
    elevated: "#F6F5F8",
    border: "#E3DCF0",
    ink: "#1D0254",
    muted: "#5A536A",
    accent: "#5F1DAA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14013B",
    surface: "#1D0254",
    elevated: "#2E0165",
    border: "#4F2B8A",
    ink: "#FFFFFF",
    muted: "#CABFE0",
    accent: "#FD63FE",
    accentFg: "#1D0254"
  },
  rules: [
    "Pair 84px bold deep-plum (#1D0254) headlines against spacious #FFFFFF and #FCFBFD lavender-white surfaces.",
    "Reserve electric magenta (#FD63FE) strictly for primary pill CTAs, always anchored with #1D0254 dark plum ink (> 7:1 contrast).",
    "Outline product module cards with subtle purple-tinted hairlines (rgba(130, 55, 225, 0.20)) instead of muddy gray shadows.",
    "Alternate bright capability sections with full-bleed #1D0254 dark-plum customer proof and footer bands."
  ],
  rulesZh: [
    "84px 深梅紫（#1D0254）超粗标题配充沛纯白与浅薰衣草（#FCFBFD）呼吸留白。",
    "电洋红（#FD63FE）仅用于高权重主胶囊按钮，并始终配深梅紫（#1D0254）前景字保障 7:1 以上对比度。",
    "能力模块卡片统一使用带紫调的极细边框，避免浑浊灰黑阴影。",
    "明快白底功能区与全幅深梅紫证言及页脚交替排布，形成强有力叙事节奏。"
  ],
  antiAiRulesEn: [
    "NEVER set white text on electric-magenta (#FD63FE) buttons; always pair it with #1D0254 ink.",
    "NEVER flatten bold 9999px pill CTAs into stiff square rectangles.",
    "NEVER wash entire pricing forms in bright neon purple; keep quote inputs crisp white.",
    "NEVER scatter ungrounded stock cyber locks over Gong's revenue-team stories."
  ],
  antiAiRulesZh: [
    "严禁在电洋红（#FD63FE）按钮上放白字，必须使用 #1D0254 深梅紫字色。",
    "严禁把标志性全圆角胶囊主按钮改成死板直角矩形。",
    "严禁将报价表单铺满刺眼荧光紫，表单输入区保持纯净白底。",
    "严禁在真实客户故事与数据区堆砌浮夸无意义的 3D 霓虹装饰。"
  ],
  scraped: gongScrapedData
};
