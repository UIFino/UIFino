import type { CatalogBrandSpec } from "@/core/design-md";
import { fivetranScrapedData } from "./scraped";

export const fivetranSpec: CatalogBrandSpec = {
  id: "fivetran",
  slug: "fivetran.com",
  siteUrl: "https://www.fivetran.com",
  name: "Fivetran",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/fivetran/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 21L10.5 7H13.5L9 21H6ZM12.5 21L17 7H20L15.5 21H12.5ZM19 21L21.5 13H24.5L22 21H19Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Automated Enterprise Data Movement",
  category: "Infra",
  tags: ["infra", "light", "cobalt", "enterprise", "connectors"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "稳重宝蓝白"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Enterprise Cobalt & White"],
  goodForZh: ["企业级数据集成平台", "稳重宝蓝白 B2B 站", "多连接器生态展示", "高信任 SaaS 官网"],
  goodForEn: ["Enterprise Data Integration", "Trustworthy Cobalt B2B", "Connector Ecosystem Hubs", "High-Trust Cloud SaaS"],
  notForZh: ["前卫实验艺术站", "暗黑赛博极客工具", "潮牌电商页"],
  notForEn: ["Experimental Art Sites", "Dark Cyberpunk DevTools", "Streetwear Stores"],
  summaryZh:
    "以稳重高信任的 #FFFFFF 纯白画布搭配 #306BEA 标志宝蓝 6px 行动按钮与 #001525 深海蓝企业公告带，首屏居中 60px Inter 600 清晰主标题，左右两侧轻盈环绕悬浮白卡数据源节点与淡蓝连接微粒，展现成熟企业级数据同步管线的秩序与可靠感。",
  summaryEn:
    "Trustworthy #FFFFFF enterprise canvas pairing #306BEA cobalt 6px CTAs, an #001525 deep navy Gartner strip, centered 60px Inter 600 headlines, and symmetrical floating connector tiles communicating effortless automated data flow.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "12px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "enterprise-cobalt-pipeline-light",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F8FC",
    elevated: "#EDF2FA",
    border: "#E2E8F0",
    ink: "#222222",
    muted: "#5A6577",
    accent: "#306BEA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#001525",
    surface: "#062138",
    elevated: "#0D2E4A",
    border: "#1C4061",
    ink: "#FFFFFF",
    muted: "#9FB3C8",
    accent: "#4D85F7",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Project calm enterprise dependability through #FFFFFF clean canvases, #306BEA cobalt 6px CTAs, and deep #001525 navy authority bands.",
    "Use centered 60px Inter 600 headlines flanked by crisp 12px white connector tiles to visually demonstrate 700+ source integrations at a glance.",
    "Keep borders hairline-thin (#E2E8F0) and shadows whisper-soft so floating brand icons read cleanly without visual clutter.",
    "Pair executive proof (Gartner Leader banner, enterprise customer strips) with straightforward pipeline diagrams."
  ],
  rulesZh: [
    "通过纯净 #FFFFFF 画布、#306BEA 宝蓝 6px 行动按钮与 #001525 深海蓝权威条传递稳健企业级数据基建信任感。",
    "首屏以居中 60px Inter 600 主标配合左右对称悬浮 12px 白色数据源图标卡，一眼传达数百连接器自动接入能力。",
    "所有卡片统一采用极细 #E2E8F0 描边与轻柔阴影，让多品牌彩色图标和谐共处而不杂乱。",
    "顶部行业领导者公告与简洁架构图解相呼应，克制炫技、聚焦稳定交付。"
  ],
  antiAiRulesEn: [
    "NEVER invert Fivetran's calm #FFFFFF / #306BEA enterprise light aesthetic into a neon dark hacker page.",
    "NEVER replace the crisp 6px cobalt CTA with multi-stop rainbow purple-pink gradients.",
    "NEVER overcrowd the floating connector constellation with heavy black borders or giant glowing lines.",
    "NEVER abandon #001525 deep navy for muddy generic gray footers and banners."
  ],
  antiAiRulesZh: [
    "严禁把稳重大气的蓝白企业官网强行倒置成霓虹暗黑极客风。",
    "严禁把干练的 #306BEA 宝蓝 6px 主按钮替换成浮夸的紫粉渐变按钮。",
    "严禁给悬浮数据源白卡加上厚重黑边框或发光连线，破坏首屏通透感。",
    "严禁把深邃厚重的 #001525 深海蓝权威区块替换成发灰无力的一般灰底。"
  ],
  scraped: fivetranScrapedData
};
