import type { CatalogBrandSpec } from "@/core/design-md";
import { veedScrapedData } from "./scraped";

export const veedSpec: CatalogBrandSpec = {
  id: "veed",
  slug: "veed.io",
  siteUrl: "https://www.veed.io",
  name: "VEED",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/veed/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 115 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="m32.626.367-8.802 21.589a3.28 3.28 0 0 1-3.041 2.043h-8.895a3.28 3.28 0 0 1-3.04-2.04L.02.367A.266.266 0 0 1 .266 0h8.91c.222 0 .421.138.5.346l6.672 17.795L22.967.348a.53.53 0 0 1 .5-.348h8.912c.189 0 .318.192.247.367m.813-.1v23.466c0 .147.12.267.267.267h24.463c.146 0 .266-.12.266-.267v-5.851a.267.267 0 0 0-.266-.267h-15.92a.267.267 0 0 1-.266-.267v-1.927c0-.146.12-.266.267-.266h15.557c.147 0 .267-.12.267-.267V9.082a.267.267 0 0 0-.267-.267H42.25a.267.267 0 0 1-.267-.267V6.652c0-.147.12-.267.267-.267h15.919c.146 0 .266-.12.266-.267V.267A.267.267 0 0 0 58.17 0H33.706a.267.267 0 0 0-.267.267m26.12 0v23.466c0 .147.12.267.268.267H84.29c.146 0 .266-.12.266-.267v-5.851a.27.27 0 0 0-.266-.267H68.37a.267.267 0 0 1-.266-.267v-1.927c0-.146.12-.266.267-.266h15.557c.147 0 .267-.12.267-.267V9.082a.267.267 0 0 0-.267-.267H68.37a.267.267 0 0 1-.267-.267V6.652c0-.147.12-.267.267-.267H84.29c.146 0 .266-.12.266-.267V.267A.27.27 0 0 0 84.29 0H59.826a.267.267 0 0 0-.266.267m26.123 23.466c0 .147.12.267.266.267h16.76c3.668 0 6.627-.951 8.891-2.868q3.396-2.852 3.396-9.147 0-6.294-3.396-9.148C109.335.95 106.377 0 102.708 0h-16.76a.267.267 0 0 0-.266.267zm8.81-6.163a.267.267 0 0 1-.267-.267V6.697c0-.147.12-.267.266-.267h6.255q2.898 0 4.302 1.268c.936.845 1.403 2.279 1.403 4.287s-.467 3.472-1.403 4.317q-1.404 1.268-4.302 1.268z"/></svg>',
  platformLabel: "Web · Video AI",
  category: "Design",
  tags: ["light", "lime", "video", "bold", "minimal"],
  shortTagsZh: ["桌面网站", "设计创意", "黑白青柠", "视频剪辑"],
  shortTagsEn: ["Website", "Video AI", "Acid Lime", "Minimal"],
  goodForZh: ["AI 视频站", "创意工具页", "播客剪辑站", "工具导航页"],
  goodForEn: ["AI Video Apps", "Creative Tools", "Caption Studio", "Tool Hub"],
  notForZh: ["银行账本", "法律政务", "复古书刊"],
  notForEn: ["Bank Ledgers", "Gov Portals", "Vintage Print"],
  summaryZh:
    "纯白底板（#FFFFFF）搭配锐利 SwissNow 紧凑标题、全胶囊黑按钮与鲜活青柠色（#D6FFA6 / #96FF1A）评价卡片，穿插纯黑视频演示舞台与高密度工具索引页脚。",
  summaryEn:
    "Crisp white canvas (#FFFFFF) paired with tight-tracked geometric headlines, solid black pill CTAs, vibrant acid-lime (#D6FFA6 / #96FF1A) review blocks, and a high-contrast #121212 video stage.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "SwissNow",
    body: "SwissNow",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Sign Up",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAF9",
    elevated: "#E6FFC8",
    border: "#E6E6E7",
    ink: "#121212",
    muted: "#595959",
    accent: "#121212",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#1A1A1A",
    elevated: "#262527",
    border: "#323232",
    ink: "#FFFFFF",
    muted: "#A8A8A8",
    accent: "#96FF1A",
    accentFg: "#121212"
  },
  rules: [
    "Anchor editorial copy on crisp #FFFFFF canvases and reserve #121212 charcoal stages exclusively for high-impact video showcases.",
    "Use punchy tight-tracked grotesque headlines (0.88–1.0 line-height, -0.04em tracking) over neutral Inter body text.",
    "Pair vibrant acid-lime fills (#D6FFA6 cards / #96FF1A CTAs) strictly with #121212 ink for bold yet accessible contrast.",
    "Group secondary AI tools inside a clean scannable multi-column white directory footer with zero heavy shadows."
  ],
  rulesZh: [
    "文案板块保持干净纯白（#FFFFFF），仅在核心视频成片演示章切换至深炭黑（#121212）舞台。",
    "大标题采用紧凑负字距无衬线体（行高 0.88–1.0、字距 -0.04em），正文搭配清晰利落的 Inter。",
    "青柠色（#D6FFA6 评价卡 / #96FF1A 按钮）必须搭配深炭黑文字（#121212）保证醒目且高对比。",
    "底部多列白底工具目录保持简洁平铺，杜绝臃肿阴影与浮夸渐变。"
  ],
  antiAiRulesEn: [
    "NEVER render white text on #96FF1A or #D6FFA6 lime fills.",
    "NEVER add neon purple-to-cyan halos around vertical video cards.",
    "NEVER clutter the 64px white header with heavy borders or promotional ribbons.",
    "NEVER swap authentic creator video thumbnails for generic abstract icons."
  ],
  antiAiRulesZh: [
    "严禁在 #96FF1A 或 #D6FFA6 亮青柠色底上放置白字。",
    "严禁在竖版视频成片卡片周围叠加紫青发光霓虹阴影。",
    "严禁在 64px 纯白顶栏堆满边框或浮夸促销条幅。",
    "严禁用空洞抽象图标取代真实创作者视频封面图。"
  ],
  scraped: veedScrapedData
};
