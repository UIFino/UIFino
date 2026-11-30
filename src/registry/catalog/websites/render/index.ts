import type { CatalogBrandSpec } from "@/core/design-md";
import { renderScrapedData } from "./scraped";

export const renderSpec: CatalogBrandSpec = {
  id: "render",
  slug: "render.com",
  siteUrl: "https://render.com",
  name: "Render",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/render/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M18.2 2.5a5.3 5.3 0 0 0-5.16 4.1 6.1 6.1 0 0 1-5.94 4.74A5.1 5.1 0 0 0 2 16.44V21.5h6.2v-5.06a1.1 1.1 0 0 1 1.1-1.1h3.8a8.9 8.9 0 0 0 8.9-8.9c0-2.18-1.72-3.94-3.8-3.94Z"/></svg>',
  platformLabel: "Web · Cloud PaaS",
  category: "Infra",
  tags: ["infra", "light", "sharp-grid", "violet", "brutalist-clean"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "直角网格"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Sharp Grid"],
  goodForZh: ["云部署台", "算力定价", "开发者站", "架构拓扑"],
  goodForEn: ["Cloud PaaS", "Compute Pricing", "Developer Landing", "Topology Diagrams"],
  notForZh: ["柔和母婴", "重图门户", "促销电商"],
  notForEn: ["Soft Lifestyle", "Image-Heavy Portals", "Flash-Sale E-Commerce"],
  summaryZh:
    "94% 纯白工程网格画布（#FFFFFF）配 2px 锐利直角纯黑按钮（#0D0D0D）、80px PP Neue Montreal 紧字距标题与电光紫（#6C35F5）弥散颗粒拓扑舞台，现代硬朗云平台视觉标杆。",
  summaryEn:
    "94% crisp white architectural grid canvas (#FFFFFF) paired with sharp 2px-radius #0D0D0D buttons, 80px tight-tracked PP Neue Montreal headlines, and a grainy #6C35F5 violet topology showcase.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "PPNeueMontreal",
    body: "PPNeueMontreal",
    mono: "PPNeueMontrealMono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "2px", "6px", "8px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "cloud-grid",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EFEFFF",
    border: "#E3E3E3",
    ink: "#0D0D0D",
    muted: "#6B6B6B",
    accent: "#6C35F5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D0D0D",
    surface: "#141414",
    elevated: "#1E1B2E",
    border: "#2A2A2A",
    ink: "#FFFFFF",
    muted: "#A0A0A0",
    accent: "#8A5CF6",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Keep >= 94% of the layout in crisp #FFFFFF and #F5F5F5 with 1px #E3E3E3 graph-paper structural hairlines.",
    "Enforce razor-sharp 2px border-radius on primary (#0D0D0D solid) and secondary (#FFFFFF 1px black outline) buttons.",
    "Set H1 (80px) and H2 (64px) in PP Neue Montreal (DM Sans fallback) at 500 medium weight with 1.00–1.06 line-height and -0.03em tracking.",
    "Confine #6C35F5 / #581CCB electric violet strictly to active topology nodes, hover accents, and grainy product-stage backdrops."
  ],
  rulesZh: [
    "保持 94% 以上页面为纯白 #FFFFFF 与浅灰 #F5F5F5，辅以极淡坐标方格与 1px #E3E3E3 建筑细线。",
    "主按钮（#0D0D0D 实心黑）与次按钮（#FFFFFF 配 1px 纯黑框）严格守住 2px 锐利直角，绝不圆润化。",
    "大标题（80px / 64px）采用 PP Neue Montreal（开源平替 DM Sans）500 字重，1.00–1.06 紧行高与 -0.03em 字距。",
    "电光紫（#6C35F5 / #581CCB）克制用于服务拓扑焦点边框、悬浮反馈与产品舞台颗粒底色。"
  ],
  antiAiRulesEn: [
    "NEVER round Render's signature 2px rectangular buttons into bubbly 9999px pills.",
    "NEVER flood text headlines with purple-to-pink gradients; keep all display type solid #0D0D0D.",
    "NEVER add soft drop-shadows to every marketing block; rely on crisp 1px #E3E3E3 grid seams.",
    "NEVER substitute abstract 3D orbs for clear service topology cards (API, Postgres, Workers, Cache) and live deploy logs."
  ],
  antiAiRulesZh: [
    "严禁把标志性的 2px 锐利直角按钮改成圆滚滚的 9999px 全圆角胶囊。",
    "严禁给大标题套用紫粉文字渐变，全站展示级标题一律保持纯粹 #0D0D0D 实黑。",
    "严禁给每个营销模块都加模糊大阴影，层次依靠 1px #E3E3E3 直角网格线分割。",
    "严禁使用空洞抽象 3D 球体替代清晰的服务拓扑连线（API / Postgres / Cache / Agents）与真实部署日志终端。"
  ],
  scraped: renderScrapedData
};
