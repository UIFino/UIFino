import type { CatalogBrandSpec } from "@/core/design-md";
import { folkScrapedData } from "./scraped";

export const folkSpec: CatalogBrandSpec = {
  id: "folk",
  slug: "folk.app",
  siteUrl: "https://www.folk.app",
  name: "folk",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/folk/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 81 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M24.2445 14C24.2445 8.30305 19.6405 3.69141 13.9693 3.69141C8.29818 3.69141 3.69418 8.30305 3.69418 14C3.69418 19.6969 8.29818 24.3086 13.9693 24.3086C19.6405 24.3086 24.2445 19.6969 24.2445 14ZM13.9693 2.625C20.2335 2.625 25.3117 7.71776 25.3117 14C25.3117 20.2822 20.2335 25.375 13.9693 25.375C7.7051 25.375 2.62695 20.2822 2.62695 14C2.62695 7.71776 7.7051 2.625 13.9693 2.625ZM30.9929 23.5102V12.1352H29.0305V10.1958H30.9929V9.0564C30.9929 6.29862 32.5453 4.48975 35.24 4.48975C37.4368 4.48975 38.667 5.49798 39.2528 7.45511L37.5832 8.04818C37.261 7.03996 36.5288 6.26897 35.3572 6.26897C34.0098 6.26897 33.3947 7.24754 33.3947 8.78952V10.1958H36.9974V12.1352H33.3947V23.5102H30.9929ZM45.2305 11.7674C42.6529 11.7674 41.0318 13.7839 41.0318 16.6899C41.0318 19.5663 42.6529 21.6124 45.2305 21.6124C47.8373 21.6124 49.4877 19.5663 49.4877 16.6899C49.4877 13.7839 47.8373 11.7674 45.2305 11.7674ZM45.2305 9.83994C49.0089 9.83994 51.9774 12.657 51.9774 16.6899C51.9774 20.7228 49.0089 23.5102 45.2305 23.5102C41.4813 23.5102 38.5421 20.7228 38.5421 16.6899C38.5421 12.657 41.4813 9.83994 45.2305 9.83994ZM54.4936 23.5102H56.9247V4.48975H54.4936V23.5102ZM64.2748 16.8678L62.4881 18.4691V23.5102H60.057V4.48975H62.4881V16.0672L68.9319 10.1958H71.9781L66.0908 15.5038L72.2417 23.5102H69.3713L64.2748 16.8678ZM74.632 23.5274H78.3047V19.8161H74.632V23.5274ZM14.1567 20.8996H13.7819C10.1515 20.8996 7.1827 18.0866 7.08964 14.3746C7.0845 14.1693 7.2458 14 7.44656 14H20.4921C20.6928 14 20.8542 14.1693 20.849 14.3746C20.7559 18.0866 17.7871 20.8996 14.1567 20.8996Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Enterprise",
  category: "Enterprise",
  tags: ["light", "enterprise", "crm", "warm-minimal", "pastel", "editorial-grid"],
  shortTagsZh: ["桌面网站", "企业服务", "温润人文感", "细线方格纸"],
  shortTagsEn: ["Website", "Enterprise", "Humanist CRM", "Graph-Paper Grid"],
  goodForZh: ["轻量化后台", "人脉管理工具", "销售协同站", "现代商务页"],
  goodForEn: ["Lightweight CRM", "Sales Productivity", "Agency Workspaces", "Humanist B2B SaaS"],
  notForZh: ["重工业监控", "电竞赛事站", "加密货币盘"],
  notForEn: ["Heavy Telemetry", "Esports Portals", "Crypto Trading Desks"],
  summaryZh:
    "以 #FFFFFF 纯白与 #F6F5F1 暖米纸张肌理为底，用 72px 紧字距无衬线大标、五色低饱和莫兰迪业务画框与严整的 1px 建筑坐标方格纸，化解传统销售后台的冰冷压迫感。",
  summaryEn:
    "Humanist B2B CRM pairing crisp #FFFFFF and #F6F5F1 paper-grained surfaces, tight 72px grotesque headlines, five muted pastel workflow stages, and 1px architectural graph-paper grids.",
  openFontAlt: "Plus Jakarta Sans + Inter + Geist Mono",
  fonts: {
    display: "Uxum Grotesque",
    body: "Founders Grotesk",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "100px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 88],
  archetype: "humanist-pastel-grid-crm",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F5F1",
    elevated: "#EDEBE4",
    border: "#E1E1DE",
    ink: "#202020",
    muted: "#62625E",
    accent: "#202020",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#161614",
    surface: "#21201C",
    elevated: "#2B2A25",
    border: "#383731",
    ink: "#F6F5F1",
    muted: "#A3A29B",
    accent: "#D8E5D3",
    accentFg: "#161614"
  },
  rules: [
    "Keep primary actions purely monochromatic (#202020 pill buttons with #FFFFFF text), letting soft natural pastel stages (mist blue, warm khaki, lavender, dusty rose, sage #D8E5D3) differentiate product modules without neon clutter.",
    "Contrast 0px-radius 1px solid #202020 architectural tables (customer logos, tool-consolidation diagrams, and graph-paper CTA banners) against soft 100px pill buttons and 12px UI cards.",
    "Set hero headlines at 72px / 500 weight with 1.00 line-height and -0.025em tracking (`Plus Jakarta Sans` fallback), crowned by bracketed `[ INTRODUCING ... ]` 13px `Geist Mono` eyebrows.",
    "Frame embedded CRM product screenshots inside textured stone or grained charcoal mats with generous 40px–56px padding so dense contact pipelines feel calm and editorial."
  ],
  rulesZh: [
    "全局主按钮保持纯粹的 #202020 温润炭黑胶囊配白字，依靠雾蓝、暖卡其、淡紫、藕粉、鼠尾草绿（#D8E5D3）五块低饱和柔和底板区分业务阶段。",
    "用 0px 直角 1px #202020 贯穿实线绘制客户徽标表、工具替代几何图与底部坐标方格纸横幅，与 100px 满圆角胶囊按钮形成方圆反差。",
    "首屏标题采用 72px / 500 字重、1.0 紧凑行高与 -0.025em 负字距（开源平替 Plus Jakarta Sans），顶部配 Geist Mono 方括号大写眉题。",
    "产品界面截图统一装入带细腻纸张噪点的宽幅衬卡（内留白 40px～56px），中和多列销售管道表格的视觉密度。"
  ],
  antiAiRulesEn: [
    "NEVER use cold corporate royal blue or electric purple gradients; folk's warmth comes from #202020 ink, #F6F5F1 warm stone paper, and desaturated botanical pastels.",
    "NEVER float isolated logo clouds without structure; lock social proof and tool-replacement icons inside crisp 0px-radius 1px solid #202020 grid cells.",
    "NEVER use generic 3D robot mascots for AI features; pair friendly minimalist line-drawn faces with numbered `001–004` monospace index cards.",
    "NEVER crowd headlines with heavy drop shadows; keep typography flat, razor-sharp, and high-contrast (#030200 on #FFFFFF)."
  ],
  antiAiRulesZh: [
    "严禁使用冰冷的传统企业宝蓝或电光紫渐变，整站必须维持 #202020 暖炭黑、#F6F5F1 纸感暖灰与低饱和植物粉彩的松弛调性。",
    "严禁让客户标志松散漂浮在半空，客户背书与工具对比图标必须锁入 0px 直角、1px #202020 实线方格矩阵。",
    "严禁给智能体功能配俗套的三维发光机器人，统一使用极简手绘微笑简笔表情配 001～004 等宽编号档案卡。",
    "严禁给大标题叠加投影或渐变字效，坚持扁平利落的 #030200 暖黑实字直接印在纯净纸白底板上。"
  ],
  scraped: folkScrapedData
};
