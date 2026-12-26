import type { CatalogBrandSpec } from "@/core/design-md";
import { lumaScrapedData } from "./scraped";

export const lumaSpec: CatalogBrandSpec = {
  id: "luma",
  slug: "lu.ma",
  siteUrl: "https://lu.ma",
  name: "Luma",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/luma/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 2.5C12.8 8.2 15.8 11.2 21.5 12C15.8 12.8 12.8 15.8 12 21.5C11.2 15.8 8.2 12.8 2.5 12C8.2 11.2 11.2 8.2 12 2.5Z\" fill=\"currentColor\"/></svg>",
  platformLabel: "Web · Event Hosting & Discovery",
  category: "Consumer & Travel",
  tags: [
    "consumer",
    "light",
    "events",
    "poster-cards",
    "gradient-accent"
  ],
  shortTagsZh: [
    "明澈留白",
    "方图海报",
    "洋红渐标",
    "黑丸阴影"
  ],
  shortTagsEn: [
    "Airy White",
    "Square Posters",
    "Magenta Gradient",
    "Shadow Pill CTA"
  ],
  goodForZh: [
    "活动报名",
    "社区聚会",
    "城市发现",
    "轻量社交"
  ],
  goodForEn: [
    "Event Ticketing",
    "Community Meetups",
    "City Discovery",
    "Consumer Social"
  ],
  notForZh: [
    "重型财务后台",
    "深黑终端",
    "冷硬工业风"
  ],
  notForEn: [
    "Heavy Finance ERP",
    "Dark Terminals",
    "Brutalist Industrial"
  ],
  summaryZh: "通透明澈白底（#FFFFFF 占 84.9%）环绕悬浮活动海报方卡，中央 80px/500 系统无衬线标题配标志性紫红渐变高亮（start here）、深黑 100px 全圆角主钮（#151515）与清爽六列城市活动海报墙。",
  summaryEn: "Airy pure-white canvas (#FFFFFF at 84.9%) framed by floating square event posters around an 80px/500 headline with a signature magenta-to-amber gradient accent, layered-shadow #151515 pill CTA, and crisp 6-column city event poster grid.",
  openFontAlt: "Inter + Plus Jakarta Sans",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: [
    "10px",
    "14px",
    "16px",
    "100px"
  ],
  defaultRadius: "14px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    58,
    80
  ],
  archetype: "editorial-saas",
  ctaLabel: "Create Your First Event",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#F2F2F2",
    border: "#EBEBEB",
    ink: "#151515",
    muted: "#757575",
    accent: "#C82368",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#131517",
    surface: "#1D2024",
    elevated: "#262A30",
    border: "#32373F",
    ink: "#FFFFFF",
    muted: "#9DA3AE",
    accent: "#F25CA2",
    accentFg: "#131517"
  },
  rules: [
    "Keep 85% of the page crisp #FFFFFF with ultra-minimal 1px #EBEBEB borders so colorful square event posters become the visual heroes.",
    "Use system-native Inter/SF Pro at 80px/500 (0.92 line-height, -0.8px tracking) with a warm magenta-to-amber gradient strictly on the final two hero words.",
    "Anchor the primary CTA (Create Your First Event) in a #151515 full-pill button (100px radius) elevated by a multi-stop smooth ambient drop shadow.",
    "Arrange discovery feeds into crisp 1:1 square rounded-12px poster cards paired with compact two-line titles and light muted timestamps."
  ],
  rulesZh: [
    "页面 85% 面积保持通透纯白（#FFFFFF）配极轻 #EBEBEB 细边框，让色彩丰富的 1:1 活动方图自然成为视觉焦点。",
    "首屏 80px/500 紧行高（0.92）标题仅在末尾两词（start here）施以洋红至暖琥珀文字渐变，其余全黑保持克制。",
    "主行动钮采用 #151515 100px 全圆角胶囊配多层平滑弥散阴影，悬浮在留白中央极具轻盈触感。",
    "下方城市活动墙以 6 列 1:1 圆角方图海报 + 两行精炼标题 + 浅灰时间戳构成高扫描效率网格。"
  ],
  antiAiRulesEn: [
    "NEVER drown the entire page in purple/pink hero gradients—Luma's magic is pure white space letting poster art shine.",
    "NEVER crop square 1:1 event posters into narrow 16:9 strips or overlay loud text badges on top of poster artwork.",
    "NEVER bloat the 58px transparent top bar with multi-level menus; keep just the left sparkle icon and right Sign In pill.",
    "NEVER flatten the primary Create Your First Event pill shadow or tint card borders heavy gray."
  ],
  antiAiRulesZh: [
    "严禁把纯白页面改成大面积粉紫弥散底色，Luma 的高级感源于干净留白托举海报本身。",
    "严禁把 1:1 正方形活动海报硬裁成扁长条或在海报表面叠加杂乱标签。",
    "58px 极简顶栏严禁塞入复杂菜单，仅保留左侧星标与右侧浅灰 Sign In 胶囊。",
    "严禁去掉深黑主按钮的柔和多层弥散阴影，或用厚重边框包围轻盈卡片。"
  ],
  scraped: lumaScrapedData
};
