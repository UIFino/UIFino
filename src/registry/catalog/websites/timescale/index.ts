import type { CatalogBrandSpec } from "@/core/design-md";
import { timescaleScrapedData } from "./scraped";

export const timescaleSpec: CatalogBrandSpec = {
  id: "timescale",
  slug: "timescale.com",
  siteUrl: "https://www.timescale.com",
  name: "Timescale (Tiger Data)",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/timescale/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="11" stroke="currentColor" stroke-width="2.2"/><path d="M9 11L14 14L19 10M9 16L14 19L19 15" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · Time-Series & Sensor Postgres Cloud",
  category: "Infra",
  tags: ["infra", "light", "yellow", "carbon", "postgres"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "黑白虎黄"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Monochrome & Tiger Yellow"],
  goodForZh: ["时序数据库官网", "工业遥测数据平台", "硬核基准展示站", "企业云数据库站"],
  goodForEn: ["Time-Series Database Sites", "Industrial Telemetry Clouds", "Benchmark Showcases", "Enterprise Postgres Clouds"],
  notForZh: ["柔粉消费级美妆", "复古文艺杂志站", "高圆角卡通社区"],
  notForEn: ["Pastel Lifestyle Stores", "Soft Editorial Blogs", "Playful Cartoon Apps"],
  summaryZh:
    "以极净纯白 #FFFFFF 画布与 80px GeistSans 700 紧密负字距（-0.03em）重黑标题建立强悍工业秩序，用 #F1FF5C 荧光虎黄精准点亮徽标与 #101013 碳黑点阵遥测条中的 PB 级数字，配合 4px 锐利黑按钮与 0px 直角网格展现传感与机器数据底座气质。",
  summaryEn:
    "Crisp #FFFFFF industrial canvas led by tight-tracked (-0.03em) 80px GeistSans 700 headlines, surgically punctuated by #F1FF5C tiger neon-yellow badges and #101013 carbon-halftone telemetry bands.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "GeistSans",
    body: "GeistSans",
    mono: "GeistMono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 80],
  archetype: "timeseries-industrial-light",
  ctaLabel: "Start a free trial",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F2F2F6",
    border: "#CCCCD5",
    ink: "#0A0A0C",
    muted: "#52525B",
    accent: "#0A0A0C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#101013",
    surface: "#1A1A1D",
    elevated: "#27272A",
    border: "#3F3F46",
    ink: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#F1FF5C",
    accentFg: "#0A0A0C"
  },
  rules: [
    "Build a stark light-dark rhythm alternating #FFFFFF engineering canvases with #101013 carbon-black halftone telemetry bands.",
    "Confine #F1FF5C tiger neon-yellow strictly to small monospace eyebrow pills and dark-surface metric counters; never use yellow as a large white-text button background.",
    "Maintain tight negative tracking (-0.03em) on 80px H1 and 52px H2 GeistSans headings paired with crisp 4px radius #0A0A0C primary buttons.",
    "Keep structural containers razor-sharp (0px–4px corners) framed by 1px #CCCCD5 mechanical borders with zero soft drop shadows."
  ],
  rulesZh: [
    "以纯白 #FFFFFF 主画布与 #101013 碳黑点阵遥测条形成冷峻明暗交替，凸显机器数据的硬核工程质感。",
    "严格将 #F1FF5C 荧光虎黄克制在顶部小徽章与暗底关键数字上，严禁在浅底上用黄底白字导致对比度崩坏。",
    "保持 80px 首屏与 52px 章节 GeistSans 标题的 -0.03em 紧凑负字距，并搭配 4px 圆角纯黑 #0A0A0C 主按钮。",
    "卡片与分隔容器维持 0px 至 4px 机械硬角与 1px #CCCCD5 冷灰描边，不堆叠柔和弥散投影。"
  ],
  antiAiRulesEn: [
    "NEVER paint entire white-mode cards in #F1FF5C yellow; it functions solely as an industrial safety highlighter on small pills and dark telemetry.",
    "NEVER soften the 0px–4px industrial corners into 24px bubbly SaaS cards or floating glassmorphism boxes.",
    "NEVER loosen the -0.03em display tracking on the 80px hero headline, which would erase Tiger Data's dense typographic authority.",
    "NEVER swap the #101013 carbon halftone telemetry band for generic purple-blue AI gradients."
  ],
  antiAiRulesZh: [
    "严禁把 #F1FF5C 荧光黄大面积铺满浅色卡片，它只能作为工业警示高亮用于眉标小牌和黑底指标数字。",
    "严禁把 0px–4px 机械硬角软化成 24px 大圆角气泡卡片或毛玻璃浮层。",
    "严禁放宽 80px 主标的 -0.03em 紧凑负字距，否则会丢失工业级数据库的压缩力量感。",
    "严禁把 #101013 碳黑点阵遥测段替换成泛滥的紫蓝弥散渐变。"
  ],
  scraped: timescaleScrapedData
};
