import type { CatalogBrandSpec } from "@/core/design-md";
import { coolifyScrapedData } from "./scraped";

export const coolifySpec: CatalogBrandSpec = {
  id: "coolify",
  slug: "coolify.io",
  siteUrl: "https://coolify.io",
  name: "Coolify",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/coolify/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="22" height="22" rx="5.5" stroke="currentColor" stroke-width="2.4"/><path d="M18.5 10.2C17.4 9.1 15.8 8.5 14 8.5C10.9 8.5 8.5 10.9 8.5 14C8.5 17.1 10.9 19.5 14 19.5C15.8 19.5 17.4 18.9 18.5 17.8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="19.5" cy="14" r="1.8" fill="currentColor"/></svg>',
  platformLabel: "Web · Self-Hosted PaaS",
  category: "Infra",
  tags: ["infra", "dark", "self-hosted", "electric-violet", "geist"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "黑曜电光紫"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Obsidian Violet"],
  goodForZh: ["自托管 PaaS", "开源开发者面板", "容器部署控制台", "透明赞助门户"],
  goodForEn: ["Self-Hosted PaaS", "Open-Source Dashboards", "Container Consoles", "Sponsor Portals"],
  notForZh: ["浅色杂志风", "奢侈品电商", "柔和插画消费品"],
  notForEn: ["Light Editorial Magazines", "Luxury Retail", "Pastel Consumer Apps"],
  summaryZh:
    "极暗黑曜石画布（#0B0B0B）配 8% 白环线微透明面板、Geist Sans 60px 紧排大字配琥珀金（#FCD452）句点、电光紫（#6B16ED）8px 圆角主按钮及真实生产容器状态控制台。",
  summaryEn:
    "Obsidian #0B0B0B canvas pairing 8% hairline-ring dark panels, tight 60px Geist Sans headlines punctuated in #FCD452 gold, #6B16ED electric violet CTAs, and an authentic production PaaS table.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist Sans",
    body: "Geist Sans",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "selfhost-console",
  ctaLabel: "Start with Cloud",
  light: {
    canvas: "#FAFAFB",
    surface: "#FFFFFF",
    elevated: "#F3F2F7",
    border: "#E4E3EC",
    ink: "#0B0B0B",
    muted: "#5A5A66",
    accent: "#6B16ED",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0B0B",
    surface: "#141414",
    elevated: "#1D1D1F",
    border: "#262626",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#6B16ED",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor >= 90% of the canvas in #0B0B0B obsidian with subtle #141414 console chrome outlined by 1px 8% white rings (box-shadow: 0 0 0 1px rgba(255,255,255,0.08)).",
    "Pair high-contrast electric violet (#6B16ED) primary CTAs with a single tiny amber gold (#FCD452) punctuation accent on display headlines.",
    "Set H1 (60px) and H2 (30px) in Geist Sans 600 with -0.025em tracking and pair tabular instance metrics with Geist Mono.",
    "Lead the hero fold with an authentic operational resource table featuring semantic Running (emerald), Restarting (amber), and Exited (rose) status dots."
  ],
  rulesZh: [
    "保持 90% 以上页面为 #0B0B0B 深黑曜石与 #141414 控制台灰底，卡片以 1px 8% 极细白环线而非粗阴影定义边界。",
    "主行动键采用高饱和电光紫（#6B16ED），仅在主标题句点与开源徽章圆点处用 #FCD452 琥珀金形成极轻点睛。",
    "标题采用 Geist Sans 600 配合 -0.025em 紧字距，云客户数与自托管实例数严格采用 Geist Mono 等宽数字对齐。",
    "首屏主体直接呈现真实多资源运行状态列表，并用语义绿/黄/红微圆点清晰标示 Running / Restarting / Exited。"
  ],
  antiAiRulesEn: [
    "NEVER drown the dark canvas in bright neon purple fog; keep the violet glow whisper-faint and concentrate #6B16ED strictly inside crisp 8px buttons.",
    "NEVER replace the real Coolify production resource table with generic fake revenue pie charts or abstract cloud icons.",
    "NEVER over-round cards into 24px bubbles; maintain disciplined 8px structural corners across buttons, badges, and console containers.",
    "NEVER hide self-hosted free positioning behind vague enterprise sales funnels; keep both Cloud and Self-host actions balanced side by side."
  ],
  antiAiRulesZh: [
    "严禁用浓重亮紫迷雾铺满整屏背景，背景仅留极克制深紫暗角，高饱和 #6B16ED 集中在 8px 圆角主按钮内。",
    "严禁用虚假营收饼图替代真实的生产容器/数据库资源状态表，必须呈现贴近运维日常的实例管理表格。",
    "严禁把面板与按钮做成 24px 大圆角气泡，统一维持利落的 8px 工程控制台圆角规范。",
    "严禁隐藏开源免费自托管入口，双行动按钮需并排清晰呈现云托管与免费自托管路径。"
  ],
  scraped: coolifyScrapedData
};
