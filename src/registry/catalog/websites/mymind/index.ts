import type { CatalogBrandSpec } from "@/core/design-md";
import { mymindScrapedData } from "./scraped";

export const mymindSpec: CatalogBrandSpec = {
  id: "mymind",
  slug: "mymind.com",
  siteUrl: "https://mymind.com",
  name: "mymind",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/mymind/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 156 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.0779 1.83247L11.0686 1.83116C10.872 1.80344 10.6111 1.8 10.1828 1.8C9.4392 1.8 8.68609 1.91452 7.91801 2.15202C5.53105 2.95668 3.55913 5.0594 2.50506 8.34963C1.49643 11.5549 1.5623 15.4146 2.75247 19.212C4.74922 25.4378 9.26094 29.6437 13.5631 30.1643L13.5672 30.1648C13.836 30.1979 14.1234 30.2 14.4839 30.2C15.2275 30.2 15.9806 30.0855 16.7487 29.848C19.157 29.0364 21.1574 26.967 22.1544 23.6736L22.1573 23.6639L22.1604 23.6543C23.1703 20.4482 23.1048 16.587 21.9142 12.788C19.9217 6.57563 15.4118 2.39725 11.0872 1.83369L11.0779 1.83247ZM23.63 12.2439C24.9154 16.3415 25.0143 20.5854 23.8772 24.1951C22.7401 27.9512 20.3671 30.5366 17.3019 31.561C16.3626 31.8537 15.4232 32 14.4839 32C14.1378 32 13.7423 32 13.3468 31.9512C8.10635 31.3171 3.16251 26.3902 1.03666 19.7561C-0.248739 15.6585 -0.347616 11.4146 0.789467 7.80488C1.97599 4.09756 4.29959 1.46341 7.36477 0.439024C8.3041 0.146341 9.24343 0 10.1828 0C10.5783 0 10.9738 0 11.3198 0.0487805C16.5603 0.731707 21.5042 5.60976 23.63 12.2439Z" fill="currentColor"/><path d="M9.97778 15.1096C10.9061 15.1096 11.6587 14.367 11.6587 13.451C11.6587 12.535 10.9061 11.7925 9.97778 11.7925C9.04944 11.7925 8.29688 12.535 8.29688 13.451C8.29688 14.367 9.04944 15.1096 9.97778 15.1096Z" fill="currentColor"/><path d="M18.0894 21.1098L12.75 7.5L21.1051 19.939L18.0894 21.1098Z" fill="currentColor"/><path d="M61.184 15.7931V24.6582H57.8038V16.2234C57.8038 13.9856 56.6474 12.6946 54.6015 12.6946C52.7335 12.6946 51.4882 13.9856 51.3103 15.707V24.6582H48.0191V16.2234C48.0191 13.9856 46.7738 12.6946 44.9947 12.6946C42.8599 12.6946 41.5256 14.2438 41.5256 16.2234V24.5721H38.2344V9.9404H41.3477V11.92C42.1483 10.6289 43.4825 9.68219 45.7063 9.68219C47.8412 9.68219 49.5313 10.6289 50.5097 12.3503C51.3993 10.8011 53.0893 9.68219 55.4021 9.68219C58.8712 9.76826 61.184 12.1782 61.184 15.7931Z" fill="currentColor"/><path d="M64.3831 31.8884L68.119 23.5397L62.0703 10.0269H65.8063L69.8981 20.0108L73.9899 10.0269H77.6369L67.9411 31.8884H64.3831Z" fill="currentColor"/><path d="M102.171 15.793V24.6581H98.791V16.2234C98.791 13.9856 97.635 12.6945 95.589 12.6945C93.7209 12.6945 92.4756 13.9856 92.2977 15.707V24.6581H88.9175V16.2234C88.9175 13.9856 87.6722 12.6945 85.8932 12.6945C83.7583 12.6945 82.424 14.2438 82.424 16.2234V24.572H79.1328V9.94034H82.2461V11.9199C83.0467 10.6289 84.381 9.68213 86.6048 9.68213C88.7396 9.68213 90.4297 10.6289 91.4082 12.3503C92.2977 10.801 93.9878 9.68213 96.301 9.68213C99.859 9.7682 102.171 12.1781 102.171 15.793Z" fill="currentColor"/><path d="M109.024 4.94889C109.024 6.06779 108.046 6.92848 106.89 6.92848C105.733 6.92848 104.844 6.06779 104.844 4.94889C104.844 3.83 105.822 2.96931 106.89 2.96931C108.135 2.88324 109.024 3.83 109.024 4.94889ZM105.289 24.6587V10.027H108.58V24.6587H105.289Z" fill="currentColor"/><path d="M125.393 15.793V24.6581H122.012V16.2234C122.012 13.9856 120.678 12.6945 118.721 12.6945C116.586 12.6945 115.252 14.2438 115.252 16.2234V24.572H111.961V9.94034H115.074V11.9199C115.875 10.6289 117.298 9.68213 119.522 9.68213C122.902 9.7682 125.393 12.006 125.393 15.793Z" fill="currentColor"/><path d="M139.885 24.6584V22.5928C139.084 23.9699 137.216 24.9166 134.903 24.9166C130.723 24.9166 127.609 21.9903 127.609 17.3426C127.609 12.6948 130.723 9.76849 134.903 9.76849C137.216 9.76849 138.906 10.6292 139.707 11.8341V2.45264H142.998V24.6584H139.885ZM130.99 17.3426C130.99 20.441 132.858 22.1624 135.437 22.1624C137.928 22.1624 139.707 20.6132 139.707 17.6868V16.9122C139.707 13.9859 137.928 12.4366 135.437 12.4366C132.858 12.4366 130.99 14.2441 130.99 17.3426Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Private Visual Bookmarking",
  category: "Content & Community",
  tags: ["light", "editorial", "warm-orange", "masonry", "privacy", "minimal"],
  shortTagsZh: ["桌面网站", "内容社区", "暖橙光晕", "杂志留白"],
  shortTagsEn: ["Website", "Community", "Warm Sunset", "Editorial Grid"],
  goodForZh: ["书签工具站", "灵感收藏库", "创意社区页", "杂志官网"],
  goodForEn: ["Bookmark Apps", "Moodboard Hubs", "Creative Sites", "Editorial Hubs"],
  notForZh: ["高频交易盘", "后台监控台", "代码命令行"],
  notForEn: ["Trading Desks", "Ops Monitors", "CLI Utilities"],
  summaryZh:
    "以日落桃橙光晕（#FF5924 / #FFF1F1）温润包裹纯净白纸画布（#FFFFFF），用 140px 紧字距巨幅标题、宣言式长留白与杂志级视觉书签瀑布流，打造毫无焦虑感的私密数字花园美学。",
  summaryEn:
    "Serene private visual library pairing pure #FFFFFF paper with warm #FF5924 / #FFF1F1 sunset auras, monumental 140px tight-tracked display type, manifesto breathing room, and curated masonry bookmark grids.",
  openFontAlt: "DM Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Avenir LT Book",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.06em",
    serif: false
  },
  radiusScale: ["8px", "16px", "20px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 16, 24, 32, 48, 87, 128],
  archetype: "sunset-editorial-visual-library",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F4F2",
    elevated: "#FFF1F1",
    border: "#E2E2E2",
    ink: "#141414",
    muted: "#4A5465",
    accent: "#FF5924",
    accentFg: "#140804"
  },
  dark: {
    canvas: "#141110",
    surface: "#1E1918",
    elevated: "#292220",
    border: "#3B322F",
    ink: "#FAF6F3",
    muted: "#B8AAA4",
    accent: "#FF7043",
    accentFg: "#140804"
  },
  rules: [
    "Anchor the calm editorial base on #FFFFFF, #F6F4F2 warm beige, and #FFF1F1 blush washes, introducing full-bleed #FF5924 tangerine only at high-impact statement dividers and primary CTAs.",
    "Pair monumental display type (140px hero, `DM Sans` fallback, `-0.06em` tight tracking, 0.85 line-height) with airy 20px body copy (`Inter`, 2.2 line-height) for effortless reflective reading.",
    "Present visual bookmarks in generous 16px–20px rounded masonry cards separated by clean soft elevation rather than rigid thick borders.",
    "Always pair vivid #FF5924 / #FF7043 orange button fills with deep #140804 obsidian ink so contrast comfortably clears WCAG AA readability."
  ],
  rulesZh: [
    "画布主体稳守 #FFFFFF 纯白、#F6F4F2 暖米与 #FFF1F1 桃粉淡洗，仅在高情绪节点与主转化按钮处使用高饱和 #FF5924 日落炽橙。",
    "巨幅标题（140px 首屏，开源平替 DM Sans，字距 -0.06em、行高 0.85）与松弛舒展的正文（20px Inter、2.2 倍行高）形成杂志级张弛对比。",
    "灵感书签瀑布流统一采用 16px～20px 柔和圆角卡片配轻微投影，摒弃生硬粗描边网格。",
    "高饱和橙色按钮与强调块必须搭配 #140804 深黑前景字，确保醒目且舒适的可读对比度。"
  ],
  antiAiRulesEn: [
    "NEVER swap mymind's warm sunset peach aura for cold neon blue-purple SaaS glows.",
    "NEVER crowd manifesto sections with dense bullet icons or multi-badge promo strips; preserve serene print-like margins.",
    "NEVER use white text on bright #FF5924 orange fills; use deep #140804 ink for sharp legibility.",
    "NEVER lock the bookmark gallery into uniform tiny thumbnail squares; let varied editorial aspect ratios breathe."
  ],
  antiAiRulesZh: [
    "严禁把标志性的日落暖桃橙光晕换成冷峻蓝紫科技渐变。",
    "严禁在人文宣言段落堆砌密集小图标与促销徽章，必须保留画册级留白节奏。",
    "严禁在亮橙 #FF5924 按钮表面叠印白字，必须使用 #140804 深墨黑前景字。",
    "严禁把灵感瀑布流压成呆板的等高小方格，保留参差有致的编辑杂志比例。"
  ],
  scraped: mymindScrapedData
};
