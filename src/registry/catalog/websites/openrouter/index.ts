import type { CatalogBrandSpec } from "@/core/design-md";
import { openrouterScrapedData } from "./scraped";

export const openrouterSpec: CatalogBrandSpec = {
  id: "openrouter",
  slug: "openrouter.ai",
  siteUrl: "https://openrouter.ai",
  name: "OpenRouter",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/openrouter/cover.webp",
  logoSvg:
    '<svg viewBox="19.82 17.199 365.556 258.298" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M303.9475,17.19926c42.79734,0,77.48933,34.69327,77.48933,77.48933s-34.69199,77.48933-77.48933,77.48933l76.86166,76.86244c9.76367,9.76313,2.84903,26.45667-10.95697,26.45667h-220.88335c-71.32686,0-129.14889-57.82202-129.14889-129.14889S77.64197,17.19926,148.96884,17.19926h154.97866ZM148.96884,68.85881c-42.79607,0-77.48933,34.69327-77.48933,77.48933s34.69327,77.48933,77.48933,77.48933,77.48933-34.69327,77.48933-77.48933-34.69327-77.48933-77.48933-77.48933Z"/></svg>',
  platformLabel: "Web · Unified LLM Router",
  category: "AI & LLM",
  tags: ["ai", "light", "api-hub", "purple", "telemetry"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "电光紫标"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Router Purple"],
  goodForZh: ["模型路由站", "API控制台", "用量看板页", "开发者文档"],
  goodForEn: ["LLM Routers", "API Hubs", "Telemetry Dashboards", "Developer Docs"],
  notForZh: ["复古纸媒风", "重图电商站", "时尚画册页"],
  notForEn: ["Vintage Print Blogs", "Photo-Heavy Retail", "Fashion Lookbooks"],
  summaryZh:
    "微冷白工程画布（#FCFCFE / #FFFFFF）配 8% 黑半透 1px 细线、72px 紧字距加粗标题与 #7624F4 电光紫 6px 锐利主钮，并借 #0088FE / #00C49F / #FFBB28 三色堆叠图表呈现清晰高密度的多模型路由遥测体验。",
  summaryEn:
    "Cool #FCFCFE/#FFFFFF engineering canvas ruled by 8%-black 1px hairlines, bold 72px tight-tracked display copy, sharp 6px #7624F4 primary CTAs, and clean azure/emerald/amber stacked telemetry charts.",
  openFontAlt: "Plus Jakarta Sans + Geist Mono",
  fonts: {
    display: "gordita",
    body: "Plus Jakarta Sans",
    mono: "geistMono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["6px", "8px", "10px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "llm-router-hub-light",
  ctaLabel: "Get API key",
  light: {
    canvas: "#FCFCFE",
    surface: "#FFFFFF",
    elevated: "#F3F3F8",
    border: "#E6E7EC",
    ink: "#03080A",
    muted: "#505456",
    accent: "#7624F4",
    accentFg: "#FCFCFE"
  },
  dark: {
    canvas: "#0C0D12",
    surface: "#14161E",
    elevated: "#1D202B",
    border: "#2B2F3E",
    ink: "#FCFCFE",
    muted: "#A0A6B2",
    accent: "#9C6BFF",
    accentFg: "#0C0D12"
  },
  rules: [
    "Keep >= 95% of marketing pages in cool #FCFCFE off-white and #FFFFFF surfaces ruled by 1px rgba(3,8,10,0.08) borders.",
    "Reserve #7624F4 electric purple strictly for primary 6px-radius CTAs (Get API key) and the recommended pricing badge.",
    "Use clean flat categorical colors (#0088FE azure, #00C49F emerald, #FFBB28 amber) exclusively inside stacked token-volume bar charts.",
    "Pair bold 72px tight-tracked hero display copy (-0.04em) with Plus Jakarta Sans 14px UI prose and Geist Mono shortcut/code labels."
  ],
  rulesZh: [
    "保持 95% 以上页面为微冷白 #FCFCFE 与纯白 #FFFFFF 卡片，用 1px rgba(3,8,10,0.08) 极淡细边区分层级。",
    "电光紫（#7624F4）严格限定于 6px 微圆角主按钮（Get API key）与定价主推档顶部提示条。",
    "蔚蓝（#0088FE）、翡翠绿（#00C49F）与琥珀金（#FFBB28）三色仅在多模型调用量堆叠柱状图中出现，保持图表与界面克制分离。",
    "72px 紧字距粗体首屏标题（-0.04em）搭配 14px Plus Jakarta Sans 正文与 Geist Mono 快捷键/代码标识。"
  ],
  antiAiRulesEn: [
    "NEVER bleed #7624F4 purple into glowing outer card shadows or full-width neon hero gradients.",
    "NEVER replace the crisp token-volume stacked bar charts with abstract decorative 3D spheres.",
    "NEVER inflate OpenRouter's sharp 6px developer buttons into bulky 24px+ consumer pills.",
    "NEVER scatter the chart categorical palette (#0088FE / #00C49F / #FFBB28) across regular marketing buttons."
  ],
  antiAiRulesZh: [
    "严禁把 #7624F4 电光紫扩散成浮夸霓虹外发光阴影或满屏紫蓝渐变背景。",
    "严禁用抽象装饰 3D 球体替代真实的 Token 吞吐量堆叠柱状图与代码接口示例。",
    "严禁把 6px 利落开发者主按钮膨胀成臃肿的大圆角消费级胶囊。",
    "严禁把图表专属的三色序列（蓝/绿/琥珀）滥用至常规导航或营销按钮。"
  ],
  scraped: openrouterScrapedData
};
