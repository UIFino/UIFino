import type { CatalogBrandSpec } from "@/core/design-md";
import { levelsHealthScrapedData } from "./scraped";

export const levelsHealthSpec: CatalogBrandSpec = {
  id: "levels-health",
  slug: "levels.com",
  siteUrl: "https://www.levels.com",
  name: "Levels",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/levels-health/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 208 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M117.587 24.6754L110.238 5.55664H105.248C105.228 5.5826 105.222 5.59188 105.202 5.61766L114.966 29.962H120.333L129.925 5.61747C129.906 5.59169 129.899 5.58242 129.88 5.55664L125.028 5.55683L117.679 24.6754H117.587Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M204.788 18.321L196.753 13.7133C196.04 13.3046 195.543 12.595 195.554 11.8163C195.57 10.6635 196.583 9.73013 197.827 9.73013H206.299V5.55664H198.03C194.237 5.55664 190.994 8.444 191.068 11.9717C191.114 14.1204 192.308 16.0666 194.28 17.1977L202.434 21.8732C203.098 22.2547 203.5 22.9119 203.513 23.6365C203.535 24.8203 202.405 25.7885 201.132 25.7885H193.249L190.575 29.8932C190.594 29.924 190.598 29.9312 190.617 29.962H201.037C204.829 29.962 208.072 27.0754 207.999 23.5486C207.954 21.3992 206.761 19.4519 204.788 18.321" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M173.083 25.7884V5.55664H168.597V29.9622H182.006L184.681 25.8572C184.662 25.8264 184.658 25.8192 184.639 25.7884H173.083Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M58.4494 25.7942V5.5625H53.9629V29.9681H67.3724L70.0468 25.863C70.0283 25.8322 70.024 25.825 70.0053 25.7942H58.4494Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M80.6016 5.44727V30.1127V30.1128H95.8273V30.1127V25.8945H84.7002V19.8891H94.3085V15.6708H84.7002V9.66556H95.8273V5.44727H80.6016Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M139.601 5.44727V30.1127V30.1128H154.826V30.1127V25.8947H143.699V19.889H153.307V15.6709H143.699V9.66541H154.826V5.44727H139.601Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M11.2497 0.984375L0.000976562 4.48385V33.9577C0.0256754 33.977 0.0356681 33.9845 0.0603669 34.0039L11.3091 30.504V1.03059C11.2842 1.01123 11.2744 1.00373 11.2497 0.984375" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M14.7129 20.3319V33.9564C14.7376 33.9755 14.7474 33.9832 14.7723 34.0026L26.0208 30.5031V16.8782C25.9961 16.8589 25.9863 16.8512 25.9616 16.832L14.7129 20.3319Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["dark", "health", "metabolic", "biomarkers", "clinical-teal", "minimal"],
  shortTagsZh: ["桌面网站", "代谢健康", "冷暗高反差", "医学青绿"],
  shortTagsEn: ["Website", "Metabolic Care", "Dark Hero", "Clinical Teal"],
  goodForZh: ["生物传感站", "数字医疗页", "健康科技网", "登录认证页"],
  goodForEn: ["Biosensor Apps", "Health Tech", "Wearable Data", "Auth Screens"],
  notForZh: ["可爱童趣风", "高饱和潮牌", "重电商大促"],
  notForEn: ["Playful Kids UI", "Loud Streetwear", "Flash Sales"],
  summaryZh:
    "以深炭暗调人像首屏（102.4px 超紧字距 ttHoves）开篇，正文无缝切换至冷雾灰白（#F5F7F7 / #FFFFFF）医疗展陈画布，仅用医学青绿（#1D7D6C）曲线与深黑页脚收束冷静精准的生物科技美学。",
  summaryEn:
    "Opens with a moody obsidian portrait hero set in tight-tracked 102.4px ttHoves type before transitioning cleanly into crisp mist-gray (#F5F7F7 / #FFFFFF) clinical sections accented by precise teal (#1D7D6C) glucose curves.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "ttHoves",
    body: "ttHoves",
    mono: "Inter",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "moody-obsidian-clinical-teal-metabolic-health",
  ctaLabel: "Buy now",
  light: {
    canvas: "#F5F7F7",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#C9D0CE",
    ink: "#131413",
    muted: "#585A59",
    accent: "#186A5B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0D0C",
    surface: "#131413",
    elevated: "#1D201F",
    border: "#2D3130",
    ink: "#FFFFFF",
    muted: "#A2AAA7",
    accent: "#4FD1B8",
    accentFg: "#0B0D0C"
  },
  rules: [
    "Open with an atmospheric dark #131413 hero anchored by oversized tight-tracked (-0.05em) display type before pivoting into bright clinical mist (#F5F7F7).",
    "Use clinical teal (#186A5B / #1D7D6C) sparingly for glucose waveforms, active states, and login CTAs rather than flooding full sections with green.",
    "Maintain disciplined 8px–12px corners and whisper-thin #C9D0CE hairline borders so data visualizations remain crisp and trustworthy.",
    "Display mobile biosensor UI mockups inside calm dark frames to mirror the precision aesthetic of scientific instruments."
  ],
  rulesZh: [
    "以深炭暗调人像首屏与超大负字距标题（-0.05em）拉开序幕，随后干净利落切入冷雾灰白（#F5F7F7）临床论证区。",
    "医学青绿（#186A5B / #1D7D6C）严格克制用于血糖波形、高亮态与登录主钮，避免大面积铺绿显得廉价。",
    "全局坚持 8px–12px 理性圆角与 1px #C9D0CE 细灰边线，保障医学图表具备仪器级可读性。",
    "深色模式 App 样机统一嵌入冷静留白展台，强化数据科学品牌的严谨信任感。"
  ],
  antiAiRulesEn: [
    "NEVER drown Levels' restrained monochrome-and-teal palette in generic purple-pink AI wellness gradients.",
    "NEVER wrap metabolic data charts in heavy drop shadows, neon glows, or cluttered 3D cards.",
    "NEVER loosen hero display tracking into wide airy spacing — keep ttHoves headlines tight and authoritative.",
    "NEVER substitute calm real-life editorial portraits with synthetic glowing DNA spirals or cartoon icons."
  ],
  antiAiRulesZh: [
    "严禁用泛滥的紫粉 AI 渐变破坏冷暗与医学青绿的严谨科研质感。",
    "严禁给血糖曲线与数据卡片堆叠厚重投影、霓虹外发光或浮夸 3D 边框。",
    "严禁将主标题负字距拉松失去力量感，须保持紧凑克制的字距节奏。",
    "严禁用廉价发光 DNA 螺旋素材或卡通图标替代真实冷静的生活运动人像。"
  ],
  scraped: levelsHealthScrapedData
};
