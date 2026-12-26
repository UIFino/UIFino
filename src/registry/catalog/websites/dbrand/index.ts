import type { CatalogBrandSpec } from "@/core/design-md";
import { dbrandScrapedData } from "./scraped";

export const dbrandSpec: CatalogBrandSpec = {
  id: "dbrand",
  slug: "dbrand.com",
  siteUrl: "https://dbrand.com",
  name: "dbrand",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/dbrand/cover.webp",
  logoUrl: "/catalog/dbrand/logo.png",
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["dark", "commerce", "accessories", "bold", "amber", "dtc"],
  shortTagsZh: ["桌面网站", "电商零售", "数码壳膜", "黑黄撞色"],
  shortTagsEn: ["Website", "Commerce", "Tech Gear", "Dark & Yellow"],
  goodForZh: ["配件潮牌店", "硬核外设站", "暗黑零售页", "极客消费品"],
  goodForEn: ["Tech Accessories", "Dark DTC Stores", "Hardware Skins", "Bold Retail Brands"],
  notForZh: ["温润母婴店", "政务医疗网", "素雅书刊站"],
  notForEn: ["Gentle Wellness", "Gov Medical Sites", "Print Editorial"],
  summaryZh:
    "以 97% 极致 #000000 / #0A0A0A 暗黑画布强力托举纯白 #FFFFFF 孤立数码壳膜方卡，搭配高饱和 #FFBB00 机器人琥珀黄主按钮、等宽冷幽默标语（Replica Mono / JetBrains Mono）与犀利紧凑的多列导航页脚，构建极具辨识度的黑黄极客电商美学。",
  summaryEn:
    "Unapologetic 97% #000000 and #0A0A0A obsidian canvas punctuated by stark white #FFFFFF isolated hardware cards, razor-sharp #FFBB00 robot-yellow buttons, deadpan monospace eyebrows (Replica Mono / JetBrains Mono), and a dense yellow-accented footer.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Replica",
    body: "Replica",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["4px", "6px", "10px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-white-tile-yellow-accent-accessory-store",
  ctaLabel: "SHOP DUO",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F5",
    elevated: "#FAFAFA",
    border: "#DCDCE0",
    ink: "#0A0A0A",
    muted: "#57575E",
    accent: "#0A0A0A",
    accentFg: "#FFBB00"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141414",
    elevated: "#1C1C1C",
    border: "#292929",
    ink: "#FFFFFF",
    muted: "#9A9A9A",
    accent: "#FFBB00",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the entire storefront in pure #000000 and #0A0A0A dark neutral surfaces so bright #FFFFFF square product tiles pop cleanly like lit showroom vitrines.",
    "Reserve punchy #FFBB00 industrial yellow strictly for uppercase primary CTAs (`SHOP DUO`, `SIGN UP`), monospace category eyebrows, carousel indicators, and footer directory headers.",
    "Pair stark neo-grotesque product titles (`Replica` / `Space Grotesk`) with crisp deadpan technical copy and generous negative space around every device cutout.",
    "Keep borders razor-thin (`1px solid #141414` or `#292929`) and corner radii tight (`6–12px`) with zero soft shadows or blurred glassmorphism."
  ],
  rulesZh: [
    "全局坚守 #000000 与 #0A0A0A 极黑中性画布，让纯白 #FFFFFF 商品方卡如暗室橱窗般瞬间跳出视觉焦点。",
    "高饱和 #FFBB00 工业琥珀黄严格克制用于主行动按钮、等宽副标、轮播指示点与页脚栏目头，形成极强品牌记忆。",
    "标题采用干脆新无衬线体（开源平替 Space Grotesk），辅以等宽副标与冷幽默直白文案增强极客辨识度。",
    "卡片描边极细（1px solid #292929），圆角紧致利落（6–12px），全站零弥散阴影与毛玻璃。"
  ],
  antiAiRulesEn: [
    "NEVER muddy the crisp #000000 / #FFBB00 industrial contrast with purple-cyan AI cyber gradients.",
    "NEVER put unreadable white text on bright #FFBB00 yellow buttons; always keep #000000 black ink.",
    "NEVER tint the stark #FFFFFF isolated device cutouts into murky translucent glass boxes.",
    "NEVER replace irreverent crisp studio photography with generic glowing tech wireframes."
  ],
  antiAiRulesZh: [
    "严禁在极黑与琥珀黄工业对比体系中混入紫青赛博 AI 渐变光雾。",
    "严禁在 #FFBB00 亮黄按钮上误用白字，必须严格保持 #000000 纯黑前景。",
    "严禁把纯白孤立硬件商品方卡改为发灰浑浊的半透明毛玻璃卡片。",
    "严禁用泛化发光线框插画替代高清晰度实拍保护壳与配件。"
  ],
  scraped: dbrandScrapedData
};
