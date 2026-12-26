import type { CatalogBrandSpec } from "@/core/design-md";
import { spendeskScrapedData } from "./scraped";

export const spendeskSpec: CatalogBrandSpec = {
  id: "spendesk",
  slug: "spendesk.com",
  siteUrl: "https://www.spendesk.com",
  name: "Spendesk",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/spendesk/cover.webp",
  logoSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="143" height="22" viewBox="0 0 143 22" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.238 13.5572C12.4308 13.3644 12.4308 13.0396 12.238 12.8468C12.238 12.8468 8.55441 9.15312 8.53411 9.15312C8.43264 9.05164 8.3819 8.92987 8.3819 8.79795C8.39205 8.66603 8.44279 8.54426 8.53411 8.44279L16.1042 0.872693C16.2057 0.771217 16.2666 0.649446 16.2666 0.497232C16.2666 0.223248 16.0433 0 15.7693 0H8.4022C8.27028 0 8.13836 0.0608855 8.04703 0.152214L0.416051 7.78319C0.162362 8.04703 0 8.4022 0 8.79795C0 9.19371 0.152214 9.53872 0.405903 9.80256L7.84408 17.2407C8.03688 17.4335 8.36161 17.4335 8.55441 17.2407L12.238 13.5572ZM17.3118 8.44283C17.119 8.63563 17.119 8.96036 17.3118 9.15316L21.0156 12.8469C21.107 12.9484 21.1577 13.0701 21.1577 13.202C21.1577 13.334 21.1171 13.4659 21.0156 13.5572L13.4456 21.1273C13.3441 21.2186 13.2832 21.3506 13.2832 21.5028C13.2832 21.7768 13.5064 22 13.7804 22H21.1476C21.2795 22 21.4114 21.9391 21.5027 21.8478L29.1337 14.2168C29.3874 13.953 29.5498 13.5978 29.5498 13.202C29.5498 12.8063 29.3874 12.4613 29.1439 12.1974L21.7057 4.75926C21.5129 4.56645 21.1882 4.56645 20.9954 4.75926L17.3118 8.44283ZM47.1051 5.60147C45.8569 5.16512 43.9187 4.78966 42.2647 4.78966C39.2711 4.78966 37.3837 6.21033 37.3837 8.57471C37.3837 10.6651 38.6318 11.5378 41.3108 12.0959C41.4648 12.128 41.6172 12.1584 41.7667 12.1883L41.7668 12.1883L41.767 12.1884C43.0858 12.4519 44.1826 12.6711 44.1826 13.5369C44.1826 14.2269 43.5128 14.5719 42.2444 14.5618C41.189 14.5415 39.6162 14.2574 37.6983 13.5369L37.0285 16.1651C38.8957 16.8653 40.8339 17.2002 42.3662 17.2002C45.38 17.2002 47.3689 15.9013 47.3689 13.3441C47.3689 11.0406 45.7352 10.2592 43.2693 9.73154C43.1557 9.70772 43.0453 9.68487 42.9383 9.6627C41.4497 9.35435 40.6106 9.18055 40.6106 8.43264C40.6106 7.69187 41.2398 7.3773 42.285 7.3773C43.3099 7.3773 44.8016 7.66143 46.4759 8.16881L47.1051 5.60147ZM50.8292 5.12453C52.2397 5.0535 53.8126 4.98246 55.4463 4.98246C58.6124 4.98246 60.6521 6.44371 60.6521 9.24445C60.6521 11.9741 58.6022 13.6992 55.4362 13.6992H53.7821V16.8957H50.8292V5.12453ZM53.7923 7.44833V11.1116H55.6189C56.8366 11.1116 57.6991 10.4317 57.6991 9.26474C57.6991 8.06733 56.8366 7.41788 55.6189 7.41788C55.01 7.41788 54.391 7.42803 53.7923 7.44833ZM84.4177 5.12457V11.9336L78.867 5.12457H76.1373V16.8958H79.0902V10.1476L84.6511 16.8958H87.3605V5.12457H84.4177ZM91.2877 5.11435C92.5865 5.04331 94.0884 4.97228 95.7424 4.97228C99.6391 4.97228 102.257 7.18445 102.247 10.9391C102.247 14.7241 99.629 17.0479 96.0367 17.0479C94.2609 17.0479 92.5865 16.9769 91.2877 16.9058V5.11435ZM94.2507 14.3385C94.8698 14.3689 95.5192 14.3689 96.1179 14.3689C97.8227 14.3689 99.1926 13.0498 99.2028 10.9086C99.2028 8.81821 97.8328 7.6208 95.8744 7.6208C95.3568 7.6208 94.7987 7.6208 94.2507 7.65124V14.3385ZM127.799 5.60147C126.55 5.16512 124.612 4.78966 122.958 4.78966C119.965 4.78966 118.077 6.21033 118.077 8.57471C118.077 10.6651 119.325 11.5378 122.004 12.0959C122.158 12.128 122.311 12.1584 122.46 12.1883L122.461 12.1884C123.779 12.4519 124.876 12.6711 124.876 13.5369C124.876 14.2269 124.206 14.5719 122.938 14.5618C121.883 14.5415 120.31 14.2574 118.392 13.5369L117.722 16.1651C119.589 16.8653 121.527 17.2002 123.06 17.2002C126.074 17.2002 128.062 15.9013 128.062 13.3441C128.062 11.0406 126.429 10.2592 123.963 9.73154L123.753 9.68784L123.632 9.6627C122.143 9.35435 121.304 9.18055 121.304 8.43264C121.304 7.69187 121.933 7.3773 122.979 7.3773C124.003 7.3773 125.495 7.66143 127.169 8.16881L127.799 5.60147ZM136.333 12.9078H134.486V16.8958H131.533V5.12457H134.496V10.0157H135.074L138.981 5.12457H142.574L138.22 10.5434L142.848 16.8958H139.225L136.333 12.9078ZM66.5174 9.75183V7.62084H72.6059V5.11439H63.5543V16.8856H72.6059V14.3791H66.5174V12.2481H71.6013V9.75183H66.5174ZM108.589 7.62084V9.75183H113.673V12.2481H108.589V14.3791H114.678V16.8856H105.626V5.11439H114.678V7.62084H108.589Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · Spend Management",
  category: "Fintech",
  tags: ["fintech", "light", "violet", "pastel", "expense", "saas"],
  shortTagsZh: ["桌面网站", "金融支付", "淡紫粉彩", "支出管理"],
  shortTagsEn: ["Website", "Fintech", "Pastel Violet", "Spend SaaS"],
  goodForZh: ["企业支出站", "报销平台页", "预算定价页", "企业财务站"],
  goodForEn: ["Spend Management", "Procurement SaaS", "Pricing Pages", "Finance Ops"],
  notForZh: ["硬核量化端", "暗黑游戏站", "复古印刷风"],
  notForEn: ["Quant Terminals", "Dark Gaming", "Vintage Print"],
  summaryZh:
    "以纯净白（#FFFFFF）与浅灰为呼吸基底，巧妙穿插薰衣草（#F4F0FF）、淡薄荷（#C7EACE）、冰雾蓝（#DAE0FF）与柔米黄等粉彩模块，搭配 #7136ED 品牌电光紫按钮，构建明快友好的欧洲企业支出平台。",
  summaryEn:
    "Layers gentle pastel feature chapters (#F4F0FF lavender, #C7EACE mint, #DAE0FF periwinkle) across a crisp #FFFFFF canvas with confident #7136ED royal-violet primary actions.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Plus Jakarta Sans",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "pastel-violet-spend-management",
  ctaLabel: "Explore now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F0FF",
    elevated: "#EDD8F8",
    border: "#E1D9F0",
    ink: "#191B1B",
    muted: "#515656",
    accent: "#652AE0",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111018",
    surface: "#1B1926",
    elevated: "#262336",
    border: "#35314D",
    ink: "#F8F7FC",
    muted: "#ABA6C2",
    accent: "#B79BFF",
    accentFg: "#140D2B"
  },
  rules: [
    "Keep >= 65% of the page on crisp #FFFFFF and #F7F7F7 neutrals so pastel lavender, mint, and periwinkle modules feel curated.",
    "Anchor primary buttons in bold 8px-radius #652AE0/#7136ED violet in light mode and pair #B79BFF strictly with #140D2B ink in dark mode.",
    "Present real spend-control, invoice, and analytics UI cards cleanly inside rounded 16px tinted containers.",
    "Use subtle 1px hairline borders rather than heavy drop shadows to separate comparison tiers and FAQ items."
  ],
  rulesZh: [
    "保持 65% 以上纯白与浅灰基底，让薰衣草紫、薄荷绿与冰蓝粉彩区块显得克制而有秩序。",
    "浅色模式主按钮采用 8px 圆角品牌紫（#652AE0）；深色模式亮紫 #B79BFF 必须配 #140D2B 深墨字。",
    "真实支出控制、发票与报表界面嵌套于 16px 圆角浅色粉彩容器中，层次清晰易读。",
    "方案对比与折叠问答统一使用轻盈 1px 细线分隔，摒弃厚重投影。"
  ],
  antiAiRulesEn: [
    "NEVER stack multiple clashing neon gradients inside one band; limit each chapter to one quiet pastel tint.",
    "NEVER pair white text on light #B79BFF dark-mode violet highlights.",
    "NEVER hide transparent product modules behind vague corporate buzzwords.",
    "NEVER bloat 8px crisp action buttons into oversized glowing pills."
  ],
  antiAiRulesZh: [
    "严禁在单区块内堆叠多种刺眼高饱和渐变，每段只用一种柔和粉彩底色。",
    "严禁在深色模式亮紫 #B79BFF 上使用纯白文字。",
    "严禁用空泛口号替代真实的预算审批、对账与发票界面截图。",
    "严禁把 8px 利落矩形按钮改成臃肿发光大胶囊。"
  ],
  scraped: spendeskScrapedData
};
