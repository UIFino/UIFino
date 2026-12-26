import type { CatalogBrandSpec } from "@/core/design-md";
import { ultrahumanScrapedData } from "./scraped";

export const ultrahumanSpec: CatalogBrandSpec = {
  id: "ultrahuman",
  slug: "ultrahuman.com",
  siteUrl: "https://www.ultrahuman.com",
  name: "Ultrahuman",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ultrahuman/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 32 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path transform="translate(0,-4)" d="M28.5836299,4.22641509 L28.5836299,13.3454483 L23.474,13.3454151 L32,21.0242679 L25.8058042,27.7735849 L15.9998561,18.9433764 L6.19419577,27.7735849 L0,21.0242679 L8.526,13.3454151 L3.40498221,13.3454483 L3.40498221,4.22641509 L28.5836299,4.22641509 Z"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["light", "health", "wearable", "smart-ring", "geist", "biometrics"],
  shortTagsZh: ["桌面网站", "医疗健康", "智能指环", "极简黑白"],
  shortTagsEn: ["Website", "Health", "Smart Ring", "Minimal Hardware"],
  goodForZh: ["穿戴硬件站", "睡眠监测页", "代谢健康网", "长寿科技馆"],
  goodForEn: ["Wearable Hardware", "Sleep & Recovery", "Metabolic Health", "Longevity Tech"],
  notForZh: ["二次元社区", "政务表单网", "低价清仓店"],
  notForEn: ["Anime Communities", "Government Portals", "Discount Clearance"],
  summaryZh:
    "以纯白展厅（#FFFFFF）与亚麻砂岩肌理（#C4BEB1）交替切换至纯黑（#000000）黑金硬件章节，借紧凑 -0.04em Geist 无衬线大标、Geist Mono 遥测指令条与锐利 #112BAF 钴蓝圆胶囊主按钮，打造精密穿戴健康硬件旗舰感。",
  summaryEn:
    "Alternates pure gallery white (#FFFFFF) and sandstone linen (#C4BEB1) with obsidian (#000000) hardware chapters, pairing tight -0.04em Geist headlines, Geist Mono telemetry cues, and sharp #112BAF cobalt pill CTAs.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "12px", "20px", "50px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 88],
  archetype: "biometric-ring-hardware-monolith",
  ctaLabel: "Buy now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F2F2",
    elevated: "#E5E5E5",
    border: "#D9D9D9",
    ink: "#0B0B0B",
    muted: "#575757",
    accent: "#112BAF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0B0B",
    surface: "#1A1A1A",
    elevated: "#262626",
    border: "#333333",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#3B5BFF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Alternate stark #FFFFFF gallery chapters and #C4BEB1 linen textures with full-bleed #000000 obsidian hardware sections to separate Ring AIR and Ring PRO tiers.",
    "Set section display titles in Geist Medium (50px, weight 500, -0.04em tight tracking) paired with Geist Mono tabular telemetry labels and CLI commands.",
    "Reserve deep cobalt #112BAF strictly for 50px full-pill Buy now CTAs (37px height, 0 27px padding, zero drop shadow) while secondary controls remain monochrome.",
    "Present hardware specs in flat 12px-radius bento tiles (#1A1A1A on dark chapters, #F2F2F2 on light chapters) highlighting single hero figures like 45 Days and 2.4 grams."
  ],
  rulesZh: [
    "以纯白 #FFFFFF 展厅、#C4BEB1 亚麻砂岩与全幅 #000000 纯黑章节交替排版，明确区分 Ring AIR 轻量版与 Ring PRO 黑金旗舰。",
    "章节大标题统一采用 Geist 500 字重并紧收 -0.04em 字距，搭配 Geist Mono 等宽遥测数值与 MCP 命令行引导条。",
    "将高饱和钴蓝 #112BAF 严格限定在 37px 高满圆胶囊购买按钮（零阴影），其余次级入口收敛为纯黑或浅灰单色。",
    "硬件参数采用扁平 12px 圆角便当格（暗场 #1A1A1A、亮场 #F2F2F2），每格仅聚焦 45 Days、2.4 grams 等单一核心指标。"
  ],
  antiAiRulesEn: [
    "NEVER scatter neon-cyan or rainbow glow rings across white clinical sections; restrict luminous accents to physical ring macro photography.",
    "NEVER inflate 12px hardware spec bento tiles with bulky drop shadows or decorative gradient borders.",
    "NEVER crowd whitespace manifesto chapters with multi-column icon lists or noisy sales countdown timers.",
    "NEVER mix ornamental serifs into the Geist + Geist Mono industrial wearable type hierarchy."
  ],
  antiAiRulesZh: [
    "严禁在纯白循证章节滥用荧光青蓝或彩虹发光环，发光元素仅允许出现在真实指环微距摄影中。",
    "严禁给 12px 硬件参数便当格套用厚重投影或炫彩渐变描边。",
    "严禁在大留白宣言章节堆塞多列卖点图标或喧闹促销倒计时条。",
    "严禁在 Geist 与 Geist Mono 工业穿戴字体体系中混入花哨衬线或手写装饰字。"
  ],
  scraped: ultrahumanScrapedData
};
