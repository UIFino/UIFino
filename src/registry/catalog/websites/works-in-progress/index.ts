import type { CatalogBrandSpec } from "@/core/design-md";
import { worksInProgressScrapedData } from "./scraped";

export const worksInProgressSpec: CatalogBrandSpec = {
  id: "works-in-progress",
  slug: "worksinprogress.co",
  siteUrl: "https://worksinprogress.co",
  name: "Works in Progress",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/works-in-progress/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none"><rect x="3" y="4" width="30" height="28" stroke="currentColor" stroke-width="1.8"/><path d="M9 12h18M9 18h18M9 24h11" stroke="currentColor" stroke-width="1.8"/><circle cx="25.5" cy="24" r="2.5" fill="currentColor"/></svg>',
  platformLabel: "Web · Media",
  category: "Media",
  tags: ["light", "media", "magazine", "editorial-serif", "sidenotes", "hairline-grid"],
  shortTagsZh: ["桌面网站", "媒体出版", "博物志风", "细线报刊格"],
  shortTagsEn: ["Website", "Media", "Editorial Print", "Ruled Sidenotes"],
  goodForZh: ["思想长文刊", "学术文化站", "研究智库页", "数字博物志"],
  goodForEn: ["Longform Magazines", "Research Journals", "Policy Think Tanks", "Digital Anthologies"],
  notForZh: ["短视频门户", "高频交易端", "促销秒杀站"],
  notForEn: ["Short-Video Feeds", "Crypto Orderbooks", "Flash-Sale Malls"],
  summaryZh:
    "在 #FFF7F4 温暖书纸米底上，以 1px 纯黑墨线严谨切分博物志拼贴画幅、#E20A39 绯红与 #F4D06F 芥末黄期号色块，搭配古典衬线标题与等宽索引，重塑数字思想期刊质感。",
  summaryEn:
    "Warm #FFF7F4 newsprint-cream magazine pairing 1px #000000 ruled grids, archival collage plates, #C90832/#F4D06F issue color-blocking, editorial serifs, and crisp monospace metadata.",
  openFontAlt: "Newsreader + Source Serif 4 + IBM Plex Mono",
  fonts: {
    display: "Signifier",
    body: "Untitled Serif",
    mono: "GT America Mono",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: ["0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "ruled-newsprint-longform-anthology",
  ctaLabel: "Subscribe",
  light: {
    canvas: "#FFF7F4",
    surface: "#FFFFFF",
    elevated: "#F6ECE7",
    border: "#141414",
    ink: "#000000",
    muted: "#4A4644",
    accent: "#C90832",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141211",
    surface: "#1D1A19",
    elevated: "#272321",
    border: "#403A37",
    ink: "#FFF7F4",
    muted: "#B5ABA6",
    accent: "#F4D06F",
    accentFg: "#141211"
  },
  rules: [
    "Anchor the entire publication on warm #FFF7F4 paper cream, dividing navigation cells, issue spotlights, and article cards with razor-sharp 1px #000000 hairline rules (`border-radius: 0px`).",
    "Pair authoritative editorial serifs (`Newsreader` / `Source Serif 4`, 36px–48px) for essay headlines and body columns with 12px–14px `IBM Plex Mono` for bylines, reading times, and bordered navbar tabs.",
    "Give each featured essay and print issue a bold archival pigment block—crimson (#E20A39), cobalt (#363B8F), mustard (#F4D06F), or celadon (#CEE0DC)—overlaid cleanly on botanical or architectural artwork.",
    "Use sharp `0px`-radius action buttons: solid #000000 `Subscribe` in the top rule bar and `1px solid #000000` #F4D06F mustard `Sign up` triggers in newsletter bands."
  ],
  rulesZh: [
    "全站铺设 #FFF7F4 温暖书纸浅米色底，用利落的 1px #000000 纯黑细实线切分顶栏格、期号导览与文章卡片，全站坚守 0px 直角。",
    "文章主标题与长文正文采用沉稳古典衬线体（开源平替 Newsreader 与 Source Serif 4），作者署名、阅读时长与导航标签统一用 12px～14px 等宽字体。",
    "每篇重磅长文与季刊分期配备高辨识度博物志色块（绯红 #E20A39、群青 #363B8F、芥末黄 #F4D06F、青瓷绿 #CEE0DC），与雕版拼贴插画形成张力。",
    "所有操作按钮均为 0px 直角：顶栏嵌入 #000000 纯黑实心订阅块，邮件订阅栏采用 1px 黑框配 #F4D06F 芥末黄提交钮。"
  ],
  antiAiRulesEn: [
    "NEVER round card corners (`8px`, `16px`, `999px`) or add soft SaaS drop shadows; Works in Progress relies 100% on crisp 0px print-ruled geometry.",
    "NEVER use generic purple/cyan AI gradients or stock 3D renders; pair real historical photography, architectural plates, and tactile paper collages.",
    "NEVER stretch essay prose wider than ~660px; preserve generous left/right paper margins for sidenotes and effortless longform reading.",
    "NEVER use sterile #FFFFFF as the main page background; keep the signature #FFF7F4 warm pinkish-cream paper tone."
  ],
  antiAiRulesZh: [
    "严禁给任何卡片或按钮加上圆角与柔和悬浮投影，必须依靠 0px 直角与 1px 黑墨分割线建立纸媒秩序。",
    "严禁混入科技蓝紫渐变或发光三维图标，配图必须采用历史档案摄影、建筑测绘图与复古纸本拼贴。",
    "严禁让长文段落撑满宽屏，正文栏宽须严格控制在约 660px 舒适阅读尺度，两侧留出充沛书页余白。",
    "严禁将大画布改成刺眼纯白，必须保留标志性的 #FFF7F4 暖米书纸底色。"
  ],
  scraped: worksInProgressScrapedData
};
