import type { CatalogBrandSpec } from "@/core/design-md";
import { spacexScrapedData } from "./scraped";

export const spacexSpec: CatalogBrandSpec = {
  id: "spacex",
  slug: "spacex.com",
  siteUrl: "https://www.spacex.com",
  name: "SpaceX",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/spacex/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" width="147" height="19" viewBox="0 0 147 19" fill="currentColor"><path d="M33.4556 7.10059C35.9425 7.10059 37.5024 8.14389 37.5024 9.99707V11.2383C37.5024 13.2081 36.1594 14.0693 33.6704 14.0693H24.7524V18.4062H21.3345V7.10059H33.4556ZM146.805 0.544922V0.561523C141.398 1.00137 120.15 3.63015 105.414 18.4062H99.9458L100.557 17.7988C103.641 14.8268 117.282 2.23051 146.803 0.542969L146.805 0.544922ZM56.2397 18.4043H52.1655L50.3599 15.9287H39.8169L41.6274 14H48.9526L45.4292 9.17285L47.5093 6.62012L56.2397 18.4043ZM72.1841 7.09863C74.0086 7.09865 75.3021 7.72865 75.6343 9.07031H62.8081V16.2803H75.6343C75.2694 17.7734 74.4885 18.4042 72.2827 18.4043H62.5786C60.9037 18.4043 59.3268 17.7248 59.3267 15.9209V9.58203C59.3267 7.778 60.9037 7.09868 62.5786 7.09863H72.1841ZM90.7222 12.834H83.8247V16.2803H95.6489V18.4043H80.3481V10.8975H90.7222V12.834ZM120.998 18.4043H115.584L110.775 14.9082H110.777C111.663 14.2168 112.602 13.5232 113.51 12.9014L120.998 18.4043ZM12.9351 7.09863C14.8252 7.09865 15.9037 8.0272 16.2358 9.07031H3.59424V11.5049H13.3979V11.5029C15.3722 11.6154 16.5677 12.4597 16.5679 14.0488V15.8535C16.5677 17.6083 15.5242 18.4014 13.4331 18.4014H3.43018C1.52352 18.4014 0.428522 17.6897 0.112793 16.2783H13.4849V13.6934H3.54541C1.70432 13.7036 0.459473 12.8582 0.459473 11.3691V9.58203C0.459473 7.87612 1.66924 7.09863 3.77686 7.09863H12.9351ZM24.7524 12H33.0435C34.3863 12 34.5356 11.5512 34.5356 10.7412V10.2979C34.5356 9.50218 34.3371 9.07228 32.8774 9.07227H24.7729L24.7524 12ZM109.604 9.87891C108.627 10.4554 107.562 11.1202 106.646 11.7334L100.298 7.09863H105.705L109.604 9.87891ZM109.607 9.88086L109.604 9.87891L109.607 9.87793V9.88086ZM95.811 9.07031H80.3481V7.09863H95.811V9.07031Z"/></svg>',
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["dark", "hardware", "aerospace", "editorial", "full-bleed", "minimal"],
  shortTagsZh: ["桌面网站", "智能硬件", "航天工程", "满幅暗调"],
  shortTagsEn: ["Website", "Hardware", "Aerospace", "Full-Bleed"],
  goodForZh: ["航空航天站", "重型工程网", "发布会首页", "深空硬件展"],
  goodForEn: ["Aerospace Flagships", "Deep-Tech Hardware", "Launch Storyboards", "Orbital Platforms"],
  notForZh: ["母婴快消店", "高密表格台", "卡通社交网"],
  notForEn: ["Lifestyle Boutiques", "Dense Admin Grids", "Playful Social Apps"],
  summaryZh:
    "以 98.7% 纯粹 #000000 太空黑基调串联九屏全幅电影级火箭发射、火星地表与航天员实景章节，顶部半透明悬浮导航嵌入倒计时状态胶囊，配以 70px 工业硬朗无衬线大标（D-DIN / Space Grotesk）与极净高对比白底按钮，诠释现代航天工程极简美学。",
  summaryEn:
    "Pure #000000 orbital canvas stringing together nine full-bleed rocket launch, Mars, and astronaut photography chapters beneath a translucent countdown header, crisp 70px industrial display type (D-DIN / Space Grotesk), and stark high-contrast monochrome actions.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "D-DIN",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "0.02em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "full-bleed-aerospace-launch-monolith",
  ctaLabel: "Watch",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F6",
    elevated: "#FAFAFB",
    border: "#DCDCE0",
    ink: "#0A0A0C",
    muted: "#585862",
    accent: "#0A0A0C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0B0B0D",
    elevated: "#141418",
    border: "#2C2C32",
    ink: "#F0F0FA",
    muted: "#A0A0AD",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Stack 100%-bleed photographic mission chapters vertically on a #000000 background with zero gutters, zero drop shadows, and zero card borders.",
    "Float a lean 70px transparent header directly over the hero image, anchoring the horizontal SpaceX wordmark, crisp uppercase links, and a compact boxed `UPCOMING LAUNCHES` countdown readout.",
    "Anchor every chapter with a terse monospace eyebrow/date, a 52–70px industrial sans headline (`D-DIN` / `Space Grotesk`) in starlight white `#F0F0FA`, and a single compact white or 1px-bordered button.",
    "Reserve pure #000000 solid canvas exclusively for the ultra-minimal single-row legal/social footer so photography commands the entire scroll."
  ],
  rulesZh: [
    "全局以 #000000 纯黑为基底，纵向无缝衔接满幅高清发射、火星与宇航员章节，零边距、零阴影、零卡片边框。",
    "顶部悬浮 70px 全透明导航栏，仅保留 SpaceX 矢量字标、大写业务频道与右上角细框倒计时状态胶囊。",
    "每个任务章节统一采用精炼等宽日期小标、52–70px 硬朗工业标题（开源平替 Space Grotesk）与单一利落白底或细框按钮。",
    "仅在最底部保留单行极简纯黑版权页脚，将 95% 以上视口面积毫无保留让渡给航天实景影像。"
  ],
  antiAiRulesEn: [
    "NEVER inject purple-blue nebula SaaS gradients, glowing stars particles, or cartoon rockets.",
    "NEVER wrap mission photography inside rounded Bento boxes with puffy margins or drop shadows.",
    "NEVER clutter chapters with multi-button marketing walls, pricing toggles, or newsletter popups.",
    "NEVER substitute crisp industrial typography with playful rounded display fonts."
  ],
  antiAiRulesZh: [
    "严禁添加俗套蓝紫星云 SaaS 渐变、发光粒子背景或卡通火箭插画。",
    "严禁把航天实景大片塞进带内边距、大圆角和厚阴影的卡片盒子。",
    "严禁在发射章节塞入冗杂营销按钮组、价格切换器或弹窗订阅条。",
    "严禁使用圆润俏皮的装饰字体替代干脆硬朗的工业无衬线排印。"
  ],
  scraped: spacexScrapedData
};
