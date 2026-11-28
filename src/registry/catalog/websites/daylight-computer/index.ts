import type { CatalogBrandSpec } from "@/core/design-md";
import { daylightComputerScrapedData } from "./scraped";

export const daylightComputerSpec: CatalogBrandSpec = {
  id: "daylight-computer",
  slug: "daylight-computer",
  siteUrl: "https://daylightcomputer.com",
  name: "Daylight Computer",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/daylight-computer/cover.jpg",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"5\" fill=\"#FAF5F2\"/><circle cx=\"12\" cy=\"12\" r=\"6.2\" fill=\"#18190F\"/><path d=\"M12 5.8a6.2 6.2 0 0 1 0 12.4V5.8Z\" fill=\"#FF9D00\"/></svg>",
  platformLabel: "Calm Sunlight-Readable Hardware & Tablet",
  category: "Consumer & Travel",
  tags: [
    "Calm Tech",
    "Warm Amber",
    "Editorial Serif",
    "Organic Hardware",
    "Paper Tone"
  ],
  shortTagsZh: [
    "日光纸张暖米画布",
    "深苔森林摄影首屏",
    "ABC Arizona 人文衬线",
    "暖琥珀 #FF9D00 主钮"
  ],
  shortTagsEn: [
    "Sunlit Paper Cream",
    "Organic Moss Hero",
    "Arizona Flare Serif",
    "Warm Amber #FF9D00 CTA"
  ],
  goodForZh: [
    "专注健康、电子纸硬件与人文科技消费品官网",
    "反焦虑、自然光叙事的生活方式与阅读工具",
    "追求印刷纸感与有机温度的精品消费电子品牌"
  ],
  goodForEn: [
    "Calm-tech hardware, e-paper tablets, and mindful consumer devices",
    "Warm human-centered wellness, reading, and focus tools",
    "Editorial physical product launches rejecting cold sci-fi tropes"
  ],
  notForZh: [
    "赛博霓虹暗黑电竞装备或高频交易后台",
    "追求极致高密度参数表的硬核云基础设施"
  ],
  notForEn: [
    "Neon esports gear or high-frequency trading consoles",
    "Dense cloud infrastructure or DevOps telemetry suites"
  ],
  summaryZh: "Daylight Computer 官网以自然苔藓日光摄影承载 DC-1 暖纸屏幕，搭配 24.7% 暖纸米白画布 (#FAF5F2) 与 65.5% 深苔暗绿 (#18190F) 形成柔和有机对比，选用极细人文衬线体 `ABC Arizona Flare` (60px / 300 / -4.2px) 并仅以日光琥珀橙 (#FF9D00) 点亮订购主钮。",
  summaryEn: "Daylight Computer pairs sunlit moss-and-hardware photography with a tactile #FAF5F2 warm paper canvas (24.7%) and deep forest-olive ink (#18190F, 65.5%), setting headlines in light-weight `ABC Arizona Flare` serif (60px / 300 / -4.2px) and punctuating actions with sunlit amber (#FF9D00).",
  openFontAlt: "Instrument Serif / DM Sans",
  fonts: {
    display: "Instrument Serif",
    body: "DM Sans",
    mono: "IBM Plex Mono",
    tracking: "-0.05em",
    serif: true
  },
  radiusScale: [
    "16px",
    "8px",
    "9999px"
  ],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 20, 24, 36, 64],
  archetype: "organic-hardware",
  ctaLabel: "ORDER NOW",
  light: {
    canvas: "#FAF5F2",
    surface: "#F2EAE4",
    elevated: "#FFFFFF",
    border: "#E8DED8",
    ink: "#18190F",
    muted: "#5A5A4E",
    accent: "#FF9D00",
    accentFg: "#18190F"
  },
  dark: {
    canvas: "#18190F",
    surface: "#232518",
    elevated: "#2E3021",
    border: "#3D402C",
    ink: "#FAF5F2",
    muted: "#B5B2A6",
    accent: "#FF9D00",
    accentFg: "#18190F"
  },
  rules: [
    "Anchor body and narrative sections on warm sunlit paper cream (#FAF5F2) paired with deep forest-olive ink (#18190F) instead of harsh #FFFFFF/#000000.",
    "Set hero and section display headlines in light-weight flared editorial serif (ABC Arizona Flare / Instrument Serif, weight 300, tight negative tracking).",
    "Frame full-bleed natural-light hardware photography inside a generous 16px rounded hero card with floating translucent cream utility widgets.",
    "Use warm sunlit amber (#FF9D00) with dark #18190F uppercase labels exclusively for primary pre-order/order actions."
  ],
  rulesZh: [
    "正文与叙事区采用日光纸张暖米白 (#FAF5F2) 与深苔墨绿 (#18190F) 搭配，彻底避免刺眼冷白与纯黑。",
    "大标题选用轻字重微张衬线体（ABC Arizona Flare / Instrument Serif，字重 300 配紧凑负字距），流露印刷人文气息。",
    "首屏以 16px 大圆角画框承载自然光苔藓与实机摄影，右上角与右下角叠放轻质米白导航卡与订阅浮窗。",
    "高饱和暖琥珀橙 (#FF9D00) 搭配 #18190F 大写文字专用于 ORDER NOW 订购主钮，温暖且清晰聚焦。"
  ],
  antiAiRulesEn: [
    "Never use cold blue/cyan tech glows or dark sci-fi metallic renders—daylight warmth and organic shadow are the entire brand identity.",
    "Avoid heavy bold sans-serif headings that destroy the gentle literary cadence of the 300-weight serif display type.",
    "Do not stack multiple saturated accent colors; stick strictly to moss olive (#18190F), paper cream (#FAF5F2), and amber (#FF9D00)."
  ],
  antiAiRulesZh: [
    "禁止加入冰冷科技蓝发光效果或暗黑金属渲染图，自然日光与纸张温度才是品牌灵魂。",
    "不要将轻盈优雅的 300 字重衬线标题替换为笨重的粗体无衬线体。",
    "严格控制色板在深苔绿 (#18190F)、暖纸米白 (#FAF5F2) 与日光琥珀 (#FF9D00) 之间，避免多余跳色。"
  ],
  scraped: daylightComputerScrapedData
};
