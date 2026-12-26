import type { CatalogBrandSpec } from "@/core/design-md";
import { olipopScrapedData } from "./scraped";

export const olipopSpec: CatalogBrandSpec = {
  id: "olipop",
  slug: "drinkolipop.com",
  siteUrl: "https://drinkolipop.com",
  name: "OLIPOP",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/olipop/cover.webp",
  logoUrl: "/catalog/olipop/logo.png",
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "beverage", "playful", "retro", "dtc"],
  shortTagsZh: ["桌面网站", "电商零售", "新式饮品", "复古撞色"],
  shortTagsEn: ["Website", "Commerce", "Beverage", "Retro Bold"],
  goodForZh: ["饮品消费站", "零食快消店", "健康食品页", "活力品牌网"],
  goodForEn: ["Beverage DTC", "CPG Food Brands", "Wellness Drinks", "Playful Retail"],
  notForZh: ["律所政务站", "硬核云底座", "冷峻奢侈品"],
  notForEn: ["Law Firm Portals", "Cloud Infra Docs", "Quiet Luxury"],
  summaryZh:
    "以温润奶油白 #FFF6EA 为底盘，大胆串联樱桃红、#034638 复古墨绿、天青蓝与柠绿等饱满色块，搭配厚实复古衬线大标（Windsor / Fraunces）与孤立易拉罐棚拍货架，塑造极具辨识度的美式复古健康汽水 DTC 官网。",
  summaryEn:
    "Warm cream #FFF6EA storefront exploding with joyful cherry-red, #034638 forest-green, sky-blue, and lime color blocks, thick retro serif display type (Windsor / Fraunces), and crisp floating soda-can carousels.",
  openFontAlt: "Fraunces + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "WindsorEF",
    body: "Ano",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: ["8px", "16px", "24px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "retro-colorblock-beverage-dtc-storefront",
  ctaLabel: "Find Your Flavor",
  light: {
    canvas: "#FFF6EA",
    surface: "#FFFFFF",
    elevated: "#F6ECDC",
    border: "#D8CEBF",
    ink: "#034638",
    muted: "#3B5E54",
    accent: "#034638",
    accentFg: "#FFF6EA"
  },
  dark: {
    canvas: "#033026",
    surface: "#084235",
    elevated: "#0F5445",
    border: "#206959",
    ink: "#FFF6EA",
    muted: "#A6C8BE",
    accent: "#A8E05F",
    accentFg: "#033026"
  },
  rules: [
    "Anchor alternating high-energy color-blocked chapters (cherry red, sky blue, #034638 forest green, warm blush) back onto a creamy #FFF6EA canvas for readable retro CPG polish.",
    "Pair bubbly heavy-weight retro serif display headlines (`WindsorEF` / `Fraunces` at 48–60px) with crisp sans-serif product captions and clean pill category filters.",
    "Float high-resolution studio soda cans with crisp circular drop shadows directly on open cream shelves, letting colorful can labels replace box frames.",
    "Keep primary buttons strictly full-pill (`border-radius: 9999px`) in high-contrast #034638 forest green or zesty lime `#A8E05F` over dark green/red sections."
  ],
  rulesZh: [
    "以温润 #FFF6EA 奶油白贯穿商品货架与顶栏，大胆穿插樱桃红、天青蓝、#034638 墨绿与珊瑚粉整块撞色章节，打造美式复古饮品活力。",
    "标题选用饱满圆润复古粗衬线字（开源平替 Fraunces 48–60px），正文与品类筛选胶囊保持清爽几何无衬线。",
    "易拉罐单品直接悬浮于无边框奶油底面，依靠瓶身丰富色彩与真实棚拍光影自然分区。",
    "全站按钮统一保持高对比 9999px 圆角胶囊形态，主色锁定墨绿 #034638 与亮青柠绿点缀。"
  ],
  antiAiRulesEn: [
    "NEVER flatten OLIPOP's joyful #FFF6EA cream and botanical green palette into generic sterile #FFFFFF gray SaaS minimalism.",
    "NEVER box soda cans inside heavy gray cards with thick borders; keep them floating openly on warm cream.",
    "NEVER replace plump retro serif display headings with thin technical grotesques.",
    "NEVER put unreadable white text over bright lime green accent pills; keep dark #034638 ink."
  ],
  antiAiRulesZh: [
    "严禁把充满活力的 #FFF6EA 奶油底与墨绿撞色洗白成寡淡冷灰 SaaS 模板。",
    "严禁用厚重灰色边框卡片包裹易拉罐单品，让包装色彩自由呼吸于暖底之上。",
    "严禁用纤细冰冷的技术无衬线字替代饱满复古粗衬线展示标题。",
    "严禁在亮青柠绿按钮上误用白字，必须保持深墨绿高对比前景文字。"
  ],
  scraped: olipopScrapedData
};
