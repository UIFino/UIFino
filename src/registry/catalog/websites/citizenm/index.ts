import type { CatalogBrandSpec } from "@/core/design-md";
import { citizenmScrapedData } from "./scraped";

export const citizenmSpec: CatalogBrandSpec = {
  id: "citizenm",
  slug: "citizenm.com",
  siteUrl: "https://www.citizenm.com",
  name: "citizenM",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/citizenm/cover.webp",
  logoUrl: "/catalog/citizenm/logo.png",
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["light", "hotel", "boutique", "crimson", "swiss-modern", "booking"],
  shortTagsZh: ["桌面网站", "生活出行", "精品酒店", "波普猩红"],
  shortTagsEn: ["Website", "Hotels", "Pop Crimson", "Bold Minimal"],
  goodForZh: ["精品酒店网", "房型预订页", "艺术旅宿站", "城市门店墙"],
  goodForEn: ["Boutique Hotels", "Room Booking", "Art Hospitality", "City Directories"],
  notForZh: ["金融对账盘", "学术论文网", "柔和母婴站"],
  notForEn: ["Financial Ledgers", "Academic Sites", "Pastel Care UI"],
  summaryZh:
    "以纯净白（#FFFFFF）与深炭黑（#1C1C1C）构建高对比荷兰现代主义酒店画布，仅在标志性大 M 徽标、active 选项卡底线与 find hotels 胶囊主钮上精准爆发波普猩红（#EB0033），利落鲜活零废话。",
  summaryEn:
    "Crisp white (#FFFFFF) and charcoal (#1C1C1C) Dutch-modernist hospitality canvas punctuated sparingly by punchy pop crimson (#EB0033) on the iconic M mark, active tab rules, and primary booking pill.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "ChaletNewYorkNineteenSixty",
    body: "ChaletNewYorkNineteenSixty",
    mono: "Inter",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "52px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "dutch-pop-crimson-boutique-hotel-booking",
  ctaLabel: "find hotels",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F4",
    elevated: "#EAEAEA",
    border: "#E2E2E2",
    ink: "#1C1C1C",
    muted: "#595959",
    accent: "#C8002B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1C1C1C",
    elevated: "#292929",
    border: "#3B3B3B",
    ink: "#FFFFFF",
    muted: "#B8B8B8",
    accent: "#EB0033",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor layout contrast strictly in pure #FFFFFF white, matte #1C1C1C charcoal, and authentic art-filled hotel photography; reserve #EB0033 pop crimson exclusively for the booking pill, active tab bar, and brand mark.",
    "Set lowercase editorial headings in chunky geometric sans-serif (Plus Jakarta Sans 700 weight, -0.02em tracking) for unmistakable playful-modern attitude.",
    "Overlap the crisp white date/location booking bar smoothly onto the bottom edge of the full-bleed hero photograph for immediate conversion access.",
    "Keep city hotel cards tall, rounded (16px), and clean—displaying only country eyebrow, hotel name, and arrow over a subtle dark bottom scrim."
  ],
  rulesZh: [
    "整体视觉严守纯白（#FFFFFF）、哑光炭黑（#1C1C1C）与高质感艺术大堂实拍，仅在搜索主钮、激活下划线与 M 徽标上爆发波普猩红（#EB0033）。",
    "采用小写紧凑粗体几何无衬线标题（开源平替 Plus Jakarta Sans 700 字重，字距 -0.02em），塑造鲜明有趣的荷兰设计态度。",
    "将纯白日期与目的地搜索框轻盈跨叠在首屏大堂摄影底缘，实现首屏一秒即订的高效体验。",
    "城市门店画廊卡片保持 16px 圆角竖构图，底部暗角仅保留国别眉标、店名与右箭头，杜绝杂乱角标。"
  ],
  antiAiRulesEn: [
    "NEVER drown citizenM's sharp black-white-crimson polarity in beige pastel gradients or gold luxury borders.",
    "NEVER swap the punchy lowercase geometric sans headlines for formal cursive wedding serifs.",
    "NEVER slap glowing red neon box-shadows underneath the #EB0033 booking buttons.",
    "NEVER clutter hotel portrait cards with star-rating banners, strike-through discount tags, or multi-button stacks."
  ],
  antiAiRulesZh: [
    "严禁用米金奢华描边或粉彩渐变冲淡 citizenM 锐利的黑白猩红现代主义调性。",
    "严禁将利落的小写几何粗体标题替换为老派花体衬线字。",
    "严禁给 #EB0033 搜房主按钮附加霓虹红扩散外发光阴影。",
    "严禁在门店摄影卡片上堆叠星级挂件、划线原价或多余功能角标。"
  ],
  scraped: citizenmScrapedData
};
