import type { CatalogBrandSpec } from "@/core/design-md";
import { svixScrapedData } from "./scraped";

export const svixSpec: CatalogBrandSpec = {
  id: "svix",
  slug: "svix.com",
  siteUrl: "https://www.svix.com",
  name: "Svix",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/svix/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 52 46" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.918 13.7012C22.0729 10.4565 26.3065 9.67585 28.542 12.2959L30.375 14.4453C33.9791 18.6693 39.9676 19.9555 44.9883 17.584L48.1826 16.0742L51.9863 22.6621L38.9893 45.1729H12.9961L7.35254 35.3984L11.3789 33.4971C13.8326 32.3383 16.7592 32.9709 18.5146 35.04L20.2373 37.0713C25.5481 43.3315 35.6453 41.486 38.3984 33.752C40.9503 26.5825 35.38 19.1266 27.7812 19.541L25.3799 19.6719C22.1869 19.8462 19.8462 16.7138 20.918 13.7012ZM45.0762 10.6953L42.3438 11.9863C39.8497 13.1642 36.8753 12.5259 35.085 10.4277L33.251 8.27735C27.9244 2.03482 17.8381 3.89315 15.0859 11.624C12.5307 18.8027 18.1092 26.2678 25.7178 25.8525L28.1182 25.7227C31.3016 25.5492 33.6356 28.6731 32.5664 31.6768C31.4127 34.9165 27.1819 35.6899 24.957 33.0674L23.2344 31.0361C19.6671 26.8312 13.7215 25.5455 8.73535 27.9004L4.24707 30.0195L0 22.6621L12.9961 0.151374H38.9893L45.0762 10.6953Z" fill="#2C70FF"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "blueprint", "devtools", "webhooks", "cobalt"],
  shortTagsZh: ["桌面网站", "开发工具", "冰灰蓝图", "钴蓝细框"],
  shortTagsEn: ["Website", "DevTools", "Ice Blueprint", "Cobalt Grid"],
  goodForZh: ["回调基建", "基建官网", "定价矩阵", "开发指南"],
  goodForEn: ["Webhook API", "Infra Landing", "Pricing Matrix", "Dev Guides"],
  notForZh: ["美妆时尚", "游戏娱乐", "餐饮门店"],
  notForEn: ["Beauty & Fashion", "Gaming Portals", "Restaurants"],
  summaryZh:
    "瑞士国际主义冰灰蓝图画布（#E5EBEB / #F6F9F9）叠加 1px #ACB3B3 精密网格、80px 紧凑负字距 Neue Haas 大字与高纯度皇家钴蓝（#245CC4 / #2C70FF）锚点，企业级 Webhook 基础设施典范。",
  summaryEn:
    "Swiss-inspired ice-slate blueprint canvas (#E5EBEB / #F6F9F9) ruled by 1px #ACB3B3 hairlines, tight 80px Neue Haas display typography, and high-authority cobalt (#245CC4 / #2C70FF) accents.",
  openFontAlt: "Inter + Geist Mono",
  fonts: {
    display: "neueHaas",
    body: "neueHaas",
    mono: "GeistMono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "devtools-platform",
  ctaLabel: "Start building",
  light: {
    canvas: "#E5EBEB",
    surface: "#F6F9F9",
    elevated: "#FFFFFF",
    border: "#ACB3B3",
    ink: "#1D2222",
    muted: "#565B5B",
    accent: "#245CC4",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141717",
    surface: "#1E2222",
    elevated: "#262929",
    border: "#3C4141",
    ink: "#F6F9F9",
    muted: "#A4ACAC",
    accent: "#5D94FF",
    accentFg: "#0F1726"
  },
  rules: [
    "Build the global canvas on cool industrial ice-slate (#E5EBEB) paired with crisp #F6F9F9 card faces and 1px #ACB3B3 blueprint hairlines.",
    "Reserve royal cobalt (#245CC4) and electric blue (#2C70FF) strictly for the hero action bar, primary buttons, brand hexagon, and closing giant wordmark.",
    "Set H1 at tight 80px Neue Haas (Inter open fallback) with 0.95 line-height and -0.04em tracking to anchor architectural hierarchy.",
    "Contrast crisp daylight blueprints with a restrained #262929 charcoal code stage and footer set in Geist Mono."
  ],
  rulesZh: [
    "主画布采用冷峻理性的冰灰雾色（#E5EBEB），叠加 #F6F9F9 卡片面与 1px #ACB3B3 蓝图结构细线。",
    "皇家钴蓝（#245CC4 / #2C70FF）仅克制用于首屏行动横条、主按钮、六边徽标与底部巨幅 SVIX 品牌横幅。",
    "首屏 H1 采用 80px 紧凑负字距（-0.04em）与 0.95 紧行高（开源平替 Inter），建立强工业排版张力。",
    "局部引入 #262929 深炭灰代码演示窗与多栏页脚形成强烈明暗对照，代码与指标统一用 Geist Mono。"
  ],
  antiAiRulesEn: [
    "NEVER swap Svix's crisp #E5EBEB Swiss blueprint grid for generic bright-white rounded SaaS templates.",
    "NEVER add soft purple gradients or drop shadows beneath hairline blueprint cards; keep 0px–4px machined corners.",
    "NEVER use bright #2C70FF with low-contrast gray labels; pair #245CC4 with #FFFFFF or #5D94FF dark-mode accent with #0F1726 ink.",
    "NEVER replace technical isometric webhook diagrams with abstract floating 3D blobs."
  ],
  antiAiRulesZh: [
    "严禁用泛滥的纯白大圆角 SaaS 模板抹杀 Svix 的 #E5EBEB 瑞士冰灰蓝图网格特征。",
    "严禁在蓝图细框卡片上添加蓝紫渐变或厚重弥散投影，保持 0px–4px 机械利落倒角。",
    "严禁在亮蓝底上配低对比灰字，浅色模式用深钴蓝 #245CC4 配白字，深色模式用 #5D94FF 配深墨字。",
    "严禁用无意义 3D 飘浮色块替代真实的等距 Webhook 投递架构图。"
  ],
  scraped: svixScrapedData
};
