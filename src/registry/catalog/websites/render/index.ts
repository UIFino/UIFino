import type { CatalogBrandSpec } from "@/core/design-md";
import { renderScrapedData } from "./scraped";

export const renderSpec: CatalogBrandSpec = {
  id: "render",
  slug: "render.com",
  siteUrl: "https://render.com",
  name: "Render",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/render/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 21 21" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M15.6491 0.00582604C12.9679 -0.120371 10.7133 1.81847 10.3286 4.373C10.3134 4.49154 10.2905 4.60627 10.2715 4.72099C9.67356 7.90268 6.88955 10.3119 3.5457 10.3119C2.35364 10.3119 1.23395 10.006 0.258977 9.47058C0.140914 9.40557 0 9.4897 0 9.62354V10.3081V20.6218H10.2677V12.8894C10.2677 11.4668 11.4178 10.3119 12.8346 10.3119H15.4015C18.3074 10.3119 20.6458 7.89121 20.5315 4.94662C20.4287 2.29649 18.2884 0.132023 15.6491 0.00582604Z"/></svg>',
  platformLabel: "Web · Cloud Application Platform",
  category: "Infra",
  tags: ["infra", "light", "swiss-grid", "sharp", "violet"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "瑞士锐角格"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Swiss Sharp Grid"],
  goodForZh: ["云托管官网", "算力定价页", "技术文档站", "更新日志页"],
  goodForEn: ["Cloud PaaS Sites", "Compute Pricing", "Developer Docs", "Release Changelogs"],
  notForZh: ["柔和手绘站", "高饱和促销", "娱乐游戏页"],
  notForEn: ["Playful Illustrated Apps", "Flash-Sale Retail", "Gaming Portals"],
  summaryZh:
    "94% 以上极致纯白瑞士网格画布（#FFFFFF）配 1px #E3E3E3 严密分割线、80px PP Neue Montreal 紧字距大标题与 2px 锐角纯黑主钮（#0D0D0D），仅在交互焦点与尾屏云雾中释放品牌电光紫（#6C35F5 / #581CCB），呈现锋利克制的工程建筑美学。",
  summaryEn:
    "94%+ stark white Swiss grid (#FFFFFF) partitioned by 1px #E3E3E3 hairlines, 80px tight-tracked PP Neue Montreal headlines, 2px-sharp obsidian CTAs (#0D0D0D), and restrained #6C35F5/#581CCB electric-violet accents.",
  openFontAlt: "DM Sans + Geist Mono",
  fonts: {
    display: "PPNeueMontreal",
    body: "PPNeueMontreal",
    mono: "Geist Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "8px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "swiss-grid-paas-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EFEFFF",
    border: "#E3E3E3",
    ink: "#0D0D0D",
    muted: "#6B6B6B",
    accent: "#581CCB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D0D0D",
    surface: "#141414",
    elevated: "#1E1E24",
    border: "#2B2B30",
    ink: "#FFFFFF",
    muted: "#9E9EA8",
    accent: "#9D7AFF",
    accentFg: "#0D0D0D"
  },
  rules: [
    "Keep >= 94% of the viewport in stark #FFFFFF white and #F5F5F5 neutral blocks, separated strictly by 1px #E3E3E3/#D5D5D5 Swiss grid hairlines with zero drop shadows.",
    "Maintain razor-sharp 0px–2px corner radii across buttons, pricing tiers, and doc cards to preserve Render's architectural engineering discipline.",
    "Set H1 (80px) and H2 (64px) in 500-weight PP Neue Montreal (DM Sans fallback) at 1.00–1.06 line-height and -0.03em tight tracking in #0D0D0D obsidian ink.",
    "Use #0D0D0D solid black for resting primary actions and reserve #581CCB / #6C35F5 violet strictly for hover shifts, active service badges, and the closing CTA glow."
  ],
  rulesZh: [
    "保持 94% 以上面积为纯白 #FFFFFF 与极淡中性灰 #F5F5F5，靠 1px #E3E3E3 / #D5D5D5 瑞士网格细线构建结构秩序，全程零外发光阴影。",
    "按钮、定价卡与文档卡片严守 0px–2px 锐利微圆角，强化 Render 独有的精密工程建筑气质。",
    "大标题（80px H1 / 64px H2）统一采用 500 字重 PP Neue Montreal（开源平替 DM Sans），行高紧收至 1.00–1.06，字距 -0.03em，字色纯黑 #0D0D0D。",
    "默认主按钮使用纯黑实心 #0D0D0D，将品牌电光紫（#581CCB / #6C35F5）节制于悬停态、文档服务小图标与底部唯一一处柔紫转化区。"
  ],
  antiAiRulesEn: [
    "NEVER round Render's crisp 2px sharp buttons into bubbly 9999px pills or chunky 20px SaaS cards.",
    "NEVER wash every section background in purple-blue AI gradients; reserve violet mist solely for the final CTA band and changelog banner.",
    "NEVER add soft floating card drop-shadows over the 1px #E3E3E3 Swiss wireframe grid.",
    "NEVER shrink the monumental 80px hero typography into timid 36px generic headings; Render's scale contrast is its core signature."
  ],
  antiAiRulesZh: [
    "严禁把 Render 标志性的 2px 锐角直角按钮改成圆滚滚的 9999px 全胶囊或 20px 臃肿气泡卡。",
    "严禁给每个页面区块都铺满蓝紫渐变光晕，淡紫雾背景全页仅保留在收尾 CTA 与更新日志页头。",
    "严禁在 1px #E3E3E3 瑞士网格卡片上叠加柔和悬浮阴影，破坏平面印刷般的利落切边。",
    "严禁削弱 80px 首屏大标题与 12px 眉标之间的巨幅字号反差，字级落差是其视觉灵魂。"
  ],
  scraped: renderScrapedData
};
