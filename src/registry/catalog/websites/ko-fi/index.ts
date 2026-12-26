import type { CatalogBrandSpec } from "@/core/design-md";
import { koFiScrapedData } from "./scraped";

export const koFiSpec: CatalogBrandSpec = {
  id: "ko-fi",
  slug: "ko-fi.com",
  siteUrl: "https://ko-fi.com",
  name: "Ko-fi",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ko-fi/cover.webp",
  logoUrl: "/catalog/ko-fi/logo.png",
  platformLabel: "Web · Creator",
  category: "Content & Community",
  tags: ["light", "warm", "creator", "pastel", "community"],
  shortTagsZh: ["桌面网站", "内容社区", "暖色纸感", "柔和蓝调"],
  shortTagsEn: ["Website", "Creator", "Warm Cream", "Soft Blue"],
  goodForZh: ["创作者主页", "赞赏赞助页", "独立商店", "粉丝社区"],
  goodForEn: ["Creator Pages", "Tip Jar Apps", "Indie Shops", "Fan Communities"],
  notForZh: ["高频交易", "重型后台", "冷峻极客"],
  notForEn: ["Trading Desks", "Enterprise ERP", "Terminal Tools"],
  summaryZh:
    "暖奶油纸感底色（#F4EFE7）结合晴空蓝块面（#C7DBFA / #AAC9F7）、厚重圆润展示标题与手绘咖啡杯吉祥物，极具亲和力的创作者变现官网范本。",
  summaryEn:
    "Warm cream paper canvas (#F4EFE7) paired with sky-blue bands (#C7DBFA / #AAC9F7), chunky rounded display headings, and friendly hand-drawn cup mascots.",
  openFontAlt: "Bricolage Grotesque + DM Sans",
  fonts: {
    display: "bogue-black",
    body: "DM Sans",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["12px", "20px", "28px", "9999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Sign up free",
  light: {
    canvas: "#F4EFE7",
    surface: "#FFFFFF",
    elevated: "#EDE6DD",
    border: "#E9DFD2",
    ink: "#202020",
    muted: "#59534B",
    accent: "#0C63CE",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#161412",
    surface: "#201D1A",
    elevated: "#2A2622",
    border: "#3A342E",
    ink: "#F5F1EB",
    muted: "#B0A89E",
    accent: "#72A4F2",
    accentFg: "#0D1522"
  },
  rules: [
    "Anchor primary canvases in warm cream (#F4EFE7 / #EDE6DD) and break long scrolls with sky-blue (#C7DBFA / #AAC9F7) storytelling bands.",
    "Pair oversized chunky display headings (60–72px, 1.0 line-height) with clean DM Sans body copy in deep charcoal (#202020).",
    "Use generous 20–28px card radii and full-pill #202020 CTAs framed by subtle 1–2px dark ink borders for approachable tactile clarity.",
    "Keep creator portraits, fee breakdowns, and FAQ accordions uncluttered inside single-color cards so spot illustrations stay joyful."
  ],
  rulesZh: [
    "主画布采用暖奶油色（#F4EFE7 / #EDE6DD），并在长滚动中穿插晴空蓝（#C7DBFA / #AAC9F7）过渡区块。",
    "大标题（60–72px、行高 1.0）采用厚重圆润展示字体，正文搭配 DM Sans 并统一使用深炭黑文字（#202020）。",
    "卡片统一采用 20–28px 亲和圆角，主按钮使用炭黑实心胶囊并可辅以克制细描边增强触感。",
    "人像墙、费用表与常见问答保持单色底板留白，让手绘小插画成为轻松的情绪点缀。"
  ],
  antiAiRulesEn: [
    "NEVER swap the warm cream paper backdrop for sterile #0A0A0A dark neon themes.",
    "NEVER apply glossy SaaS gradients or glowing drop-shadows behind creator tip cards.",
    "NEVER compress display headlines below 1.0 line-height or use thin hairline body weights that reduce readability.",
    "NEVER clutter feature bento grids with stock corporate handshakes instead of playful indie-creator spot art."
  ],
  antiAiRulesZh: [
    "严禁把暖奶油纸感底色替换成冰冷深黑霓虹主题。",
    "严禁给赞赏卡或功能卡叠加炫彩玻璃渐变与霓虹发光阴影。",
    "严禁使用过细低对比正文字重，确保暖底深炭文字阅读清晰。",
    "严禁堆砌僵硬商务握手库存图，保持独立创作者手绘插画气质。"
  ],
  scraped: koFiScrapedData
};
