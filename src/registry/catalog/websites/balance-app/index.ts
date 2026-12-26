import type { CatalogBrandSpec } from "@/core/design-md";
import { balanceAppScrapedData } from "./scraped";

export const balanceAppSpec: CatalogBrandSpec = {
  id: "balance-app",
  slug: "balanceapp.com",
  siteUrl: "https://balanceapp.com",
  name: "Balance",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/balance-app/cover.webp",
  logoSvg:
    '<svg viewBox="16 12 64 72" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M65.7083 47.9999C65.5602 48.2 57.222 56.282 46.8888 50.6726C36.8596 45.2232 30.5241 47.9999 30.4072 47.9919V80H51.6268C56.6036 80.0021 61.3773 77.974 64.8979 74.3619C68.4184 70.7498 70.3974 65.8495 70.3995 60.7391C70.4062 56.0517 68.7432 51.5235 65.7239 48.0079L65.7083 47.9999Z" fill="#73D4DA"/><path d="M70.3995 35.2768C70.4016 30.1637 68.4244 25.2593 64.9034 21.6437C61.3824 18.0281 56.6063 15.9979 51.6268 16H30.4072V42.7347V47.984C30.5787 47.768 39.3922 38.4937 49.7176 44.1111C59.5598 49.4484 65.3888 47.968 65.6927 47.992C68.7121 44.4765 70.3751 39.9483 70.3683 35.2608L70.3995 35.2768Z" fill="#2BA0FF"/><path d="M30.4004 47.992C30.4004 47.992 36.3462 48.3121 46.4456 53.7934C56.8723 59.4589 65.717 47.992 65.717 47.992C65.717 47.992 59.7556 47.6799 49.6718 42.2065C39.2451 36.5251 30.4004 47.992 30.4004 47.992Z" fill="#006A7A"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["dark", "health", "meditation", "pastel-cards", "wellness", "rounded"],
  shortTagsZh: ["桌面网站", "医疗健康", "深底粉卡", "正念冥想"],
  shortTagsEn: ["Website", "Health", "Dark + Pastel", "Meditation"],
  goodForZh: ["正念冥想页", "心理健康端", "睡眠音频站", "消费应用网"],
  goodForEn: ["Meditation Apps", "Mental Wellness", "Sleep Audio", "Consumer Health"],
  notForZh: ["硬核代码库", "量化金融盘", "工业控制台"],
  notForEn: ["Code IDEs", "Trading Terminals", "Industrial Dashboards"],
  summaryZh:
    "以深邃哑光夜黑（#0A0A0B）作全局护眼底板，交替嵌放纯白（#FEFEFD）、冰薄荷（#D4F2F4）与暖杏桃（#FAEEE7）巨圆角治愈内容卡片，搭配 88px Graphik 紧凑几何大标、水青临床进度条与 60px 高满圆胶囊按钮，重构温和舒缓的冥想官网体验。",
  summaryEn:
    "Matte obsidian canvas (#0A0A0B) framing generous rounded slabs in warm white (#FEFEFD), icy mint (#D4F2F4), and blush peach (#FAEEE7), anchored by tight 88px Graphik headlines, aqua clinical bars, and 60px full-pill CTAs.",
  openFontAlt: "DM Sans + IBM Plex Mono",
  fonts: {
    display: "Graphik",
    body: "Graphik",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["12px", "20px", "28px", "9999px"],
  defaultRadius: "28px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "obsidian-framed-pastel-wellness-cards",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FEFEFD",
    surface: "#F2F7F8",
    elevated: "#D4F2F4",
    border: "#D8E0E2",
    ink: "#0A0A0B",
    muted: "#525258",
    accent: "#1F72B5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0B",
    surface: "#1E1E22",
    elevated: "#2A2A30",
    border: "#3B3B3C",
    ink: "#FEFEFD",
    muted: "#A6A6AE",
    accent: "#73D4DA",
    accentFg: "#0A0A0B"
  },
  rules: [
    "Anchor the outer viewport in matte obsidian #0A0A0B (48% visual area) so generous 28px-radius pastel slabs (#FEFEFD, #D4F2F4, #FAEEE7) float with calm, tactile separation.",
    "Set hero and chapter titles in tight-tracked geometric sans (Graphik / DM Sans 600 weight, 88px H1, 64px H2, 1.08 line-height, -0.02em tracking).",
    "Visualize clinical wellness efficacy with minimal full-width horizontal #73D4DA aqua bars over #3B3B3C tracks rather than dense multi-axis medical charts.",
    "Shape primary actions as generous 60px-tall full-pill buttons (#0A0A0B on white cards, #1F72B5 ocean blue on dark bands) with zero outer drop shadows."
  ],
  rulesZh: [
    "全局底板采用护眼深黑 #0A0A0B，将纯白 #FEFEFD、冰薄荷 #D4F2F4 与暖杏桃 #FAEEE7 封装为 28px 大圆角独立章节卡，形成明暗呼吸节奏。",
    "标题层级采用紧凑几何无衬线体（开源平替 DM Sans 600 字重，H1 88px、H2 64px，行高 1.08，字距 -0.02em），兼顾亲和力与节奏感。",
    "用极简水青色 #73D4DA 横向满宽进度条（轨道 #3B3B3C）直观呈现 85%/82%/77%/69% 临床改善数据，避免复杂医疗图表造成压力。",
    "主操作统一使用 60px 高满圆胶囊按钮（白卡配纯黑底、暗场配 #1F72B5 海洋蓝），彻底摒弃浮夸外阴影。"
  ],
  antiAiRulesEn: [
    "NEVER flood dark backgrounds with neon purple gradients, glowing glass borders, or generic lotus-flower stock vectors.",
    "NEVER replace the bold 28px rounded pastel card rhythm with sharp 4px rectangular enterprise boxes.",
    "NEVER crowd meditation feature cards with dense bullet lists; pair one crisp headline and two lines of body copy with real human photography or tactile UI waveforms.",
    "NEVER use clinical hospital reds or warning badges on wellness metrics; stick to calm aqua #73D4DA and sky blue #2BA0FF."
  ],
  antiAiRulesZh: [
    "严禁在深黑画布上叠加霓虹紫光晕、赛博发光边框或廉价莲花剪影素材。",
    "严禁用生硬的 4px 商务方框破坏 28px 粉青白大圆角卡片的温润韵律。",
    "严禁在冥想特性卡中堆塞冗长清单，每张卡保持一句大标、两行正文配实拍人物或音频波形交互图。",
    "严禁在心理健康指标中使用刺眼红黄告警色，统一采用水青 #73D4DA 与天蓝 #2BA0FF 传递安定情绪。"
  ],
  scraped: balanceAppScrapedData
};
