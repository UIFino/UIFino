import type { CatalogBrandSpec } from "@/core/design-md";
import { tiaHealthScrapedData } from "./scraped";

export const tiaHealthSpec: CatalogBrandSpec = {
  id: "tia-health",
  slug: "asktia.com",
  siteUrl: "https://asktia.com",
  name: "Tia",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tia-health/cover.webp",
  logoUrl: "/catalog/tia-health/logo.png",
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["light", "health", "womens-care", "plum", "warm-cream", "editorial-serif"],
  shortTagsZh: ["桌面网站", "医疗健康", "梅子紫调", "暖杏衬线"],
  shortTagsEn: ["Website", "Women's Care", "Plum & Cream", "Editorial Serif"],
  goodForZh: ["女性健康网", "诊所预约页", "医疗品牌站", "专科介绍页"],
  goodForEn: ["Women's Clinics", "Care Booking", "Health Brands", "Service Guides"],
  notForZh: ["暗黑控制台", "证券行情盘", "复古像素站"],
  notForEn: ["Dark Dev Consoles", "Trading Desks", "Pixel Retro UI"],
  summaryZh:
    "以温润暖杏白（#FCF4E9）与柔沙米（#ECDCCD）铺陈逾九成画布，大胆穿插深梅子紫（#831A4A）成效数据带与珊瑚红（#F95647）全圆角按钮，配 60px Inferi 人文衬线塑造极具辨识度的现代精品女性诊所美学。",
  summaryEn:
    "Spreads warm apricot-cream (#FCF4E9) and soft sand (#ECDCCD) across 90%+ of surfaces, punctuated by deep plum (#831A4A) proof bands, coral (#F95647) pill CTAs, and 60px Inferi editorial serifs.",
  openFontAlt: "Newsreader + DM Sans",
  fonts: {
    display: "inferi-normal",
    body: "basis-grotesque-regular",
    mono: "DM Sans",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: ["0px", "8px", "12px", "32px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-apricot-plum-boutique-womens-clinic",
  ctaLabel: "Join Tia",
  light: {
    canvas: "#FCF4E9",
    surface: "#ECDCCD",
    elevated: "#FFFFFF",
    border: "#D8C6B5",
    ink: "#282725",
    muted: "#5C544B",
    accent: "#831A4A",
    accentFg: "#FCF4E9"
  },
  dark: {
    canvas: "#1F0D15",
    surface: "#2E1320",
    elevated: "#421B2D",
    border: "#5E2A42",
    ink: "#FCF4E9",
    muted: "#D4B9C4",
    accent: "#F97A6E",
    accentFg: "#1F0D15"
  },
  rules: [
    "Anchor clinical storytelling in warm #FCF4E9 cream and #ECDCCD sand surfaces rather than sterile hospital white, adding full-bleed #831A4A plum bands for high-impact proof metrics.",
    "Set hero (60px) and specialty card overlays (30px) in graceful 400-weight serif type (Newsreader fallback) paired with generous 1.70 line-height DM Sans body copy.",
    "Pair warm coral (#F95647) full-pill CTAs with dark charcoal ink (#282725) or deepen hover state to #831A4A plum with #FCF4E9 cream text for unmistakable contrast.",
    "Showcase boutique clinic interiors and diverse clinician portraits with warm natural lighting to replace sterile clinical imagery."
  ],
  rulesZh: [
    "以暖杏白（#FCF4E9）与柔沙米（#ECDCCD）全面替代冰冷医院白墙，用全幅深梅子紫（#831A4A）数据带强力拉升页面节奏。",
    "主标题（60px）与专科图卡字层（30px）选用 400 字重人文衬线（开源平替 Newsreader），正文保持 1.70 宽松行高提升阅读抚慰感。",
    "珊瑚红（#F95647）全圆角按钮配深炭墨字（#282725），悬停切换至深梅子紫（#831A4A）配暖白字，层次高级且对比充裕。",
    "主视觉大量引入暖光精品诊室空间与真实医护团队肖像，营造像杂志空间一样的就医信任体验。"
  ],
  antiAiRulesEn: [
    "NEVER swap Tia's rich plum (#831A4A) and warm cream (#FCF4E9) palette for generic sterile teal-and-white hospital templates.",
    "NEVER put pure white small text over bright #F95647 coral buttons when contrast falls below WCAG AA.",
    "NEVER wrap care-service cards in heavy gray drop shadows or glossy glassmorphic blur frames.",
    "NEVER replace sunlit boutique clinic photography with clip-art stethoscopes or synthetic 3D medical icons."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的冷青白医院模板替代极具辨识度的梅子紫 #831A4A 加暖杏白 #FCF4E9。",
    "严禁在明亮珊瑚红 #F95647 按钮上铺低对比度小号白字。",
    "严禁给医疗专科卡片添加厚重黑灰投影或毛玻璃发光框。",
    "严禁用听诊器剪贴画或合成 3D 医疗图标替代暖光精品诊室实拍。"
  ],
  scraped: tiaHealthScrapedData
};
