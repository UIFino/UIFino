import type { CatalogBrandSpec } from "@/core/design-md";
import { raindropIoScrapedData } from "./scraped";

export const raindropIoSpec: CatalogBrandSpec = {
  id: "raindrop-io",
  slug: "raindrop.io",
  siteUrl: "https://raindrop.io",
  name: "Raindrop.io",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/raindrop-io/cover.webp",
  logoUrl: "/catalog/raindrop-io/logo.png",
  platformLabel: "Web · Bookmarks",
  category: "Content & Community",
  tags: ["light", "pastel", "minimal", "bento", "utility"],
  shortTagsZh: ["桌面网站", "内容社区", "粉彩便当", "清爽轻量"],
  shortTagsEn: ["Website", "Pastel Bento", "Clean Light", "Bookmarks"],
  goodForZh: ["书签收藏站", "效率工具页", "多端下载页", "知识库官网"],
  goodForEn: ["Bookmark Apps", "Indie Utility", "Download Hub", "Knowledge Hub"],
  notForZh: ["暗黑赛博", "金融行情", "奢侈大片"],
  notForEn: ["Dark Cyber", "Market Desks", "Luxury Print"],
  summaryZh:
    "纯白画布上错落排布浅樱粉、暖奶油、薄荷绿与淡薰衣草四色圆角无框便当格，搭配原生多端应用截图与晴空蓝（#086BB2）操作色，极致清爽轻盈的独立工具官网典范。",
  summaryEn:
    "Pure white backdrop structuring borderless blush, butter, mint, and lilac pastel bento tiles around crisp native app screenshots and sky-blue (#086BB2) utility actions.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "-apple-system",
    body: "-apple-system",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "20px", "24px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Try free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#EFFAF7",
    border: "#E6E8EC",
    ink: "#1A1A1A",
    muted: "#595959",
    accent: "#086BB2",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141518",
    surface: "#1C1E23",
    elevated: "#252830",
    border: "#323640",
    ink: "#F5F6F8",
    muted: "#A6ACB8",
    accent: "#5BB4F5",
    accentFg: "#0A1826"
  },
  rules: [
    "Separate feature modules with soft flat pastel surface fills (#FEF1F0 blush, #FFF5E1 butter, #EFFAF7 mint, #F6F1FC lilac) and zero heavy outer borders.",
    "Use calm native-feeling sans-serif headings (Inter 600 weight, 50px/36px) paired with crisp dark ink (#1A1A1A) across every pastel block.",
    "Reserve sky-blue (#086BB2) strictly for download CTAs, active tabs, and inline links so the rainbow stays hushed and restful.",
    "Showcase authentic desktop, browser extension, and mobile UI mockups with generous 12px framing and soft neutral elevation."
  ],
  rulesZh: [
    "用柔和低饱和扁平粉彩底色（浅樱粉 #FEF1F0、暖奶油 #FFF5E1、薄荷绿 #EFFAF7、淡薰衣草 #F6F1FC）区分功能卡，摒弃厚重黑框。",
    "标题选用亲和自然的系统无衬线体（开源平替 Inter 600，50px/36px），在所有浅粉彩底板上统一使用深炭文字（#1A1A1A）。",
    "晴空蓝（#086BB2）仅用于下载按钮、激活态与正文链接，保持界面克制清澈。",
    "真实展示桌面端、插件与移动端原生截图，搭配克制圆角与极轻中性阴影。"
  ],
  antiAiRulesEn: [
    "NEVER turn soft pastel bento backgrounds into loud neon gradients.",
    "NEVER add heavy dark drop-shadows beneath borderless pastel tiles.",
    "NEVER clutter the 64px frosted navbar with mega-menus or promotional banners.",
    "NEVER replace real multi-platform app screenshots with generic stock illustrations."
  ],
  antiAiRulesZh: [
    "严禁把柔和扁平粉彩块替换成高饱和荧光渐变。",
    "严禁给无框粉彩便当格叠加厚重发黑阴影。",
    "严禁在 64px 轻量毛玻璃导航栏塞入臃肿弹窗菜单。",
    "严禁用空洞矢量小图标取代真实多端产品界面截图。"
  ],
  scraped: raindropIoScrapedData
};
