import type { CatalogBrandSpec } from "@/core/design-md";
import { shipbobScrapedData } from "./scraped";

export const shipbobSpec: CatalogBrandSpec = {
  id: "shipbob",
  slug: "shipbob.com",
  siteUrl: "https://www.shipbob.com",
  name: "ShipBob",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/shipbob/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ShipBob"><path d="M8.00375846,18.2497479 L8.00375846,27.4270113 L20.5000309,34.7689205 L33.0093962,27.4270113 L33.0093962,15.3653737 L22.3434071,21.6061195 C21.1714724,22.2876749 19.8283423,22.2876749 18.6564077,21.6061195 L4.14556369,13.0973756 C2.61814544,12.1927343 2.61814544,9.92449025 4.14556369,9.03313083 L18.6564077,0.511351059 C19.8283423,-0.170450353 21.1714724,-0.170450353 22.3434071,0.511351059 L33.0093962,6.77816858 L28.0978436,9.64926089 L20.5000309,5.20476179 L16.9447012,7.30255553 L10.5188232,11.091325 L13.9029575,13.0710579 L20.5000309,16.9781341 L33.9837027,9.08552033 C34.7475354,8.6528765 35.7878003,8.70526601 36.551386,9.09855621 C37.3809299,9.53120004 38,10.3834518 38,11.4324717 L38,28.2268736 C38,29.537841 37.3414043,30.678358 36.2089953,31.3471235 L22.3434071,39.4886489 C21.1848123,40.1704504 19.8283423,40.1704504 18.6564077,39.4886489 L4.79081947,31.3471235 C3.6584104,30.678358 3.01315462,29.5508768 3.01315462,28.2268736 L3.01315462,25.5653393 L3.01315462,15.339302 L8.00375846,18.2497479 Z" fill="#175CFF"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "logistics", "fulfillment", "royal-blue", "enterprise"],
  shortTagsZh: ["桌面网站", "电商零售", "宝蓝白底", "分仓履约"],
  shortTagsEn: ["Website", "Commerce", "Royal Blue", "Fulfillment"],
  goodForZh: ["物流官网", "供应链平台", "电商SaaS", "全球网络页"],
  goodForEn: ["3PL Logistics Sites", "Fulfillment SaaS", "Commerce Infra", "Global Warehouse Maps"],
  notForZh: ["暗黑游戏站", "时尚画报页", "个人极简博"],
  notForEn: ["Dark Gaming Sites", "Fashion Editorials", "Minimal Blogs"],
  summaryZh:
    "以纯净白画布（#FFFFFF）与清透冰蓝底面（#F3F6FF / #F2F4FD）承载高效可靠的全球电商履约叙事，用 #0A083B 午夜靛青大标题、#175CFF 皇家宝蓝主钮及等距立方体标志建立高信任度供应链官网典范。",
  summaryEn:
    "Clean #FFFFFF and #F3F6FF cool-sky canvases structured around #0A083B deep midnight-indigo Neurial Grotesk headings, #175CFF royal-blue pill CTAs, global warehouse distribution visuals, and an isometric parcel icon.",
  openFontAlt: "Plus Jakarta Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "Neurial Grotesk",
    body: "Inter",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "cool-sky-royal-blue-fulfillment-commerce",
  ctaLabel: "Get a Quote",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F6FF",
    elevated: "#F2F4FD",
    border: "#DCE3F7",
    ink: "#0A083B",
    muted: "#57586E",
    accent: "#175CFF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#070626",
    surface: "#0A083B",
    elevated: "#131059",
    border: "#252178",
    ink: "#FFFFFF",
    muted: "#B4B6D6",
    accent: "#5C8EFF",
    accentFg: "#070626"
  },
  rules: [
    "Keep the main reading journey bright and trustworthy on #FFFFFF and #F3F6FF soft-sky surfaces, anchored by a single solid #0A083B midnight-indigo global footer.",
    "Reserve high-clarity #175CFF royal blue decisively for primary pill CTAs (`Get a Quote`), active link highlights, and the isometric parcel brand mark.",
    "Balance warehouse photography with clean operational dashboards, 50+ app integration logo grids, and a step-by-step global fulfillment breakdown.",
    "Set section headings in bold geometric sans (Neurial Grotesk / Plus Jakarta Sans at 48–54px) in #0A083B ink rather than harsh pure black."
  ],
  rulesZh: [
    "主叙事区保持明亮可靠的 #FFFFFF 纯白与 #F3F6FF 冰蓝底面，仅在页脚沉稳落回满幅 #0A083B 午夜靛青压阵。",
    "高辨识度 #175CFF 皇家宝蓝集中于主按钮（Get a Quote）、重点链接与等距立方体物流标志。",
    "实景仓配摄影与清晰库存后台 UI、50+ 生态集成图标带及全球分仓步骤条均衡交织，消除传统物流沉闷感。",
    "大标题采用 48～54px 几何粗无衬线（开源平替 Plus Jakarta Sans）与 #0A083B 深靛墨色，温和且专业。"
  ],
  antiAiRulesEn: [
    "NEVER drown logistics pages in dark cyberpunk freight globes or neon purple glow effects.",
    "NEVER use generic yellow caution stripes or harsh factory grays; stay crisp with #F3F6FF cool sky and #175CFF royal blue.",
    "NEVER bury real merchant warehouse photography behind cartoon delivery truck clipart.",
    "NEVER pair white text over bright #5C8EFF sky accent in dark tokens; keep deep #070626 foreground ink."
  ],
  antiAiRulesZh: [
    "严禁将可靠的企业级履约官网做成赛博紫黑或霓虹发光航线球风格。",
    "严禁滥用沉闷工业黄灰警告条，全站坚守清爽冰蓝 #F3F6FF 与皇家宝蓝 #175CFF。",
    "严禁用廉价卡通货车剪贴画替代真实分仓运营界面与商户实物摄影。",
    "严禁在深色高亮底色 #5C8EFF 上误用低对比白字，保持高对比 #070626 前景墨色。"
  ],
  scraped: shipbobScrapedData
};
