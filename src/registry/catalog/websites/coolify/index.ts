import type { CatalogBrandSpec } from "@/core/design-md";
import { coolifyScrapedData } from "./scraped";

export const coolifySpec: CatalogBrandSpec = {
  id: "coolify",
  slug: "coolify.io",
  siteUrl: "https://coolify.io",
  name: "Coolify",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/coolify/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 352 352" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M64 256v32H32v-32zm0 0V96h32v160ZM96 96V64h224V32h32v64Zm224 192h32v64H96v-32h224z" fill="#452E72"/><path d="M64 256H0V64h64Zm0-192V0h256v64Zm0 192h256v64H64Z" fill="#864FFC"/></svg>',
  platformLabel: "Web · Self-Hosted PaaS",
  category: "Infra",
  tags: ["infra", "dark", "self-hosted", "violet", "paas"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "黑曜电紫"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Obsidian Violet"],
  goodForZh: ["自托管云", "开源PaaS", "容器部署", "开发文档"],
  goodForEn: ["Self-Hosted Clouds", "Open-Source PaaS", "Container Deployment", "Developer Docs"],
  notForZh: ["浅色杂志", "轻奢画册", "促销电商"],
  notForEn: ["Light Editorial Magazines", "Luxury Lookbooks", "Flash-Sale E-Commerce"],
  summaryZh:
    "纯粹深黑曜石画布（#0A0A0A）占画面九成以上，搭配 56px 24px 模糊顶栏、60px Geist Sans 紧排主标、带 2px 深紫立沿的 6px 微圆角电紫（#6B16ED）触感按钮与实景控制台面板，尽显硬核开源自托管 PaaS 秩序。",
  summaryEn:
    "Over 90% pure obsidian #0A0A0A canvas paired with a 56px blur(24px) bar, tight 60px Geist Sans headlines, tactile 6px-radius #6B16ED violet CTAs with a 2px bottom bevel, and authentic self-hosted PaaS dashboard UI.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist Sans",
    body: "Geist Sans",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "self-hosted-paas",
  ctaLabel: "To Cloud",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F0F7",
    border: "#E4E2EB",
    ink: "#0A0A0A",
    muted: "#52525B",
    accent: "#6B16ED",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141416",
    elevated: "#1F1F23",
    border: "#2C2C32",
    ink: "#F2F2F2",
    muted: "#B4B4B4",
    accent: "#6B16ED",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Reserve >= 90% of viewport area for pure obsidian (#0A0A0A) and flat dark slate (#141416) panels framed by subtle 1px rgba(255,255,255,0.12) hairlines.",
    "Concentrate vibrant electric violet (#6B16ED) strictly on primary 6px-radius tactile buttons (with 2px dark-violet bottom bevel and 80ms transition).",
    "Set H1 (60px) and H2 (30px) in Geist Sans 600 weight with tight -0.025em negative tracking, paired with Geist Mono 14px tabular numerals for star counts and server stats.",
    "Keep the global navigation bar compact at 56px with backdrop-filter: blur(24px) and zero bottom border clutter so dashboard previews lead immediately."
  ],
  rulesZh: [
    "保持 90% 以上视口为纯粹深黑（#0A0A0A）与暗炭面板（#141416），模块之间仅用 1px rgba(255,255,255,0.12) 微透细线界定。",
    "高饱和电光紫（#6B16ED）集中用于带 2px 深紫底沿与 80ms 迅捷反馈的 6px 微圆角主按钮，避免全屏泛滥。",
    "主标题（60px）与章节标（30px）统一使用 Geist Sans 600 字重与 -0.025em 紧字距，仓库星标与部署数值严格采用 Geist Mono 14px 等宽数字。",
    "吸顶导航保持 56px 紧凑高度与 24px 背景毛玻璃模糊，取消生硬底边框，让控制台实景自然承接首屏焦点。"
  ],
  antiAiRulesEn: [
    "NEVER drown Coolify's #0A0A0A obsidian canvas in foggy multi-color purple-pink radial glows; keep #6B16ED sharp and tactile inside buttons and highlights.",
    "NEVER swap the 6px mechanical bevel buttons for soft pill-shaped consumer gradients.",
    "NEVER hide authentic server dashboards, Docker service lists, and Git deploy logs behind abstract 3D cloud-server clipart.",
    "NEVER dilute the Geist Sans + Geist Mono engineering typographic hierarchy with decorative cursive or serif marketing accents."
  ],
  antiAiRulesZh: [
    "严禁在 #0A0A0A 纯黑画布上大面积涂抹粉紫渐变霓虹雾气，#6B16ED 电紫只应干净锐利地落在实体按钮与关键状态上。",
    "严禁将标志性的 6px 带底沿实体按钮改成圆润渐变大胶囊。",
    "严禁用抽象 3D 服务器插画替代真实控制台截图、一键 Docker 服务目录与 Git 部署日志界面。",
    "严禁在 Geist Sans + Geist Mono 的硬核工程字阶中混入花哨衬线体或手写装饰字。"
  ],
  scraped: coolifyScrapedData
};
