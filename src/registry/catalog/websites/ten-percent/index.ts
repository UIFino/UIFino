import type { CatalogBrandSpec } from "@/core/design-md";
import { tenPercentScrapedData } from "./scraped";

export const tenPercentSpec: CatalogBrandSpec = {
  id: "ten-percent",
  slug: "happierapp.com",
  siteUrl: "https://www.happierapp.com",
  name: "Happier Meditation",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ten-percent/cover.webp",
  logoUrl: "/catalog/ten-percent/logo.png",
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["light", "meditation", "mindfulness", "sunlit-gold", "warm-cream", "editorial"],
  shortTagsZh: ["正念冥想", "阳光金黄", "燕麦米白", "宁静排版"],
  shortTagsEn: ["Mindfulness", "Sunlit Gold", "Warm Cream", "Calm Type"],
  goodForZh: ["心理健康站", "冥想应用页", "生活方式站", "播客专栏页"],
  goodForEn: ["Mental Health", "Meditation Apps", "Wellness Sites", "Podcast Hubs"],
  notForZh: ["量化交易台", "工业后台端", "硬核游戏站"],
  notForEn: ["Trading Desks", "Heavy ERPs", "Hardcore Games"],
  summaryZh:
    "由原 Ten Percent Happier 升级的 Happier Meditation 官网：在纯净 #FFFFFF 与温润 #EEEEDA 米白画布上点染 #F3C802 阳光金晕与静谧靛蓝夜幕，以 90px 轻盈无衬线大字传递真实不浮夸的正念美学。",
  summaryEn:
    "Evolved from Ten Percent Happier, this sunlit mindfulness landing page blends pure #FFFFFF and #EEEEDA cream canvases with #F3C802 golden halos, calm twilight-blue proof cards, and airy `90px` display type.",
  openFontAlt: "DM Sans + Inter",
  fonts: {
    display: "Modern Gothic",
    body: "Modern Gothic",
    mono: "Inter",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "999px"],
  defaultRadius: "999px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "sunlit-gold-mindfulness-editorial",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#EEEEDA",
    elevated: "#FEFEF0",
    border: "#DCDCC8",
    ink: "#212121",
    muted: "#575750",
    accent: "#F3C802",
    accentFg: "#212121"
  },
  dark: {
    canvas: "#14151A",
    surface: "#1E2028",
    elevated: "#282B36",
    border: "#3B3F4E",
    ink: "#F6F5EE",
    muted: "#ABAAB3",
    accent: "#F3C802",
    accentFg: "#14151A"
  },
  rules: [
    "Keep the canvas bright and grounded in #FFFFFF and soft #EEEEDA oatmeal cream, using sunlit #F3C802 golden washes gently around hero and conversion bands.",
    "Always pair #F3C802 gold accents with crisp #212121 charcoal ink (`>12:1` contrast) — never place white text on sunny yellow.",
    "Set editorial headings in regular-weight `DM Sans` (`50px–90px`, `-0.02em`) so mindfulness feels approachable, warm, and unforced.",
    "Ground testimonial cards inside a single calm twilight-indigo band to create emotional pacing between white lifestyle and article rows."
  ],
  rulesZh: [
    "全站以纯净 #FFFFFF 与柔和 #EEEEDA 燕麦米白铺底，仅在首屏与收尾处柔化晕染 #F3C802 阳光金黄光带。",
    "所有 #F3C802 亮黄主色必须搭配 #212121 深炭黑文字（对比度超 12:1），严禁在明黄底色上放白字。",
    "标题选用 400 常规字重现代无衬线（开源平替 DM Sans，50px～90px，-0.02em），营造松弛真诚的呼吸感。",
    "在中段插入唯一一条静谧暮色靛蓝证言带，在明快白底模块之间拉出柔和情绪节奏。"
  ],
  antiAiRulesEn: [
    "NEVER pair white foreground text with bright #F3C802 yellow backgrounds; dark charcoal ink is mandatory.",
    "NEVER drown practical mindfulness in mystical purple lotus clichés, glowing chakras, or hazy glass blobs.",
    "NEVER force heavy bold corporate headlines where relaxed regular-weight display type carries warmth.",
    "NEVER clutter the serene FAQ or article grid with flashing promo timers."
  ],
  antiAiRulesZh: [
    "严禁在 #F3C802 阳光金底色上排白字，必须使用 #212121 深黑字。",
    "严禁把务实正念应用包装成神秘紫莲花、脉轮光效或夸张毛玻璃。",
    "严禁使用笨重粗黑体破坏松弛真诚的现代编辑气质。",
    "严禁在清爽问答与文章列表中插入倒计时促销条。"
  ],
  scraped: tenPercentScrapedData
};
