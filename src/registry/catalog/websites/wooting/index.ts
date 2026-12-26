import type { CatalogBrandSpec } from "@/core/design-md";
import { wootingScrapedData } from "./scraped";

export const wootingSpec: CatalogBrandSpec = {
  id: "wooting",
  slug: "wooting.io",
  siteUrl: "https://wooting.io",
  name: "Wooting",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/wooting/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 59 37" fill="currentColor"><path d="M0.247375 0V36.6077H59V0H0.247375ZM54.0048 31.8223H5.24254V4.78531H54.0048V31.8223Z"/><path d="M46.1458 26.5585L48.6529 10.5277H41.7548L40.5012 19.6198H33.439V10.5277H26.3031V19.6198H18.7461L17.4902 10.5277H10.5945L13.1016 26.5585H46.1458Z"/></svg>',
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "keyboards", "analog", "amber", "modern"],
  shortTagsZh: ["桌面网站", "智能硬件", "磁轴键盘", "暖黄点缀"],
  shortTagsEn: ["Website", "Hardware", "Analog Keys", "Amber Punch"],
  goodForZh: ["外设硬件站", "发烧键盘页", "软硬一体网", "社区驱动店"],
  goodForEn: ["Gaming Hardware", "Keyboard Flagships", "Driver Software", "Community Brands"],
  notForZh: ["高端奢侈品", "纯文字博客", "金融报表台"],
  notForEn: ["Quiet Luxury", "Text-Only Blogs", "Banking Portals"],
  summaryZh:
    "以现代感 #FFFFFF 纯白与 #F4F4F5 柔灰圆角卡片衬托深黑 #09090B 磁轴键盘微距与 Wootility 驱动界面，仅用极少量高识别度 #FFB900 琥珀黄作为主按钮、箭头徽标与分类锚点，塑造清爽务实的荷兰极客硬件美学。",
  summaryEn:
    "Crisp #FFFFFF and #F4F4F5 modern hardware showcase framing rounded #09090B analog keyboard stages and Wootility software UI, punctuated cleanly by high-visibility #FFB900 amber-gold action buttons and icon badges.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Figtree",
    body: "Figtree",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "20px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "modern-white-amber-analog-keyboard-hardware",
  ctaLabel: "Learn more",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F5",
    elevated: "#FAFAFA",
    border: "#E4E4E7",
    ink: "#09090B",
    muted: "#52525B",
    accent: "#FFB900",
    accentFg: "#09090B"
  },
  dark: {
    canvas: "#09090B",
    surface: "#18181B",
    elevated: "#27272A",
    border: "#3F3F46",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#FFB900",
    accentFg: "#09090B"
  },
  rules: [
    "Keep 75%+ of the canvas clean #FFFFFF and #F4F4F5 neutral zinc surfaces so black anodized keyboards and RGB switch demos stay sharp and legible.",
    "Anchor the hero inside a rounded 20px #09090B charcoal showcase container with a single high-contrast #FFB900 amber-gold `Learn more` button and dark ink.",
    "Use structured 3-column keyboard cards listing exact polling-rate and switch specs as crisp icon-bullet rows above uniform black rounded `Learn more` footers.",
    "Pair authentic hardware hardware specs with playful team avatar stickers, the dark `Wootility` software band, and an organized multi-column footer."
  ],
  rulesZh: [
    "主体画布保持 75% 以上 #FFFFFF 与 #F4F4F5 现代中性浅灰，让哑光黑金属键盘与驱动界面对比分明。",
    "首屏置于圆角 20px 的 #09090B 深黑展示框内，以唯一 #FFB900 琥珀黄按钮搭配深黑文字聚焦视线。",
    "三列主力键盘卡片规整罗列轴体、轮询率与延迟等硬核参数要点，底部配统一黑底圆角图标按钮。",
    "穿插拟真团队头像贴纸、深暗 Wootility 驱动专章与社区动态墙，平衡极客严谨感与亲和力。"
  ],
  antiAiRulesEn: [
    "NEVER drown clean white keyboard cards in cheesy rainbow neon gamer borders or purple fog.",
    "NEVER put unreadable white text over bright #FFB900 amber gold; always keep #09090B dark ink.",
    "NEVER replace crisp Wootility software UI previews with abstract floating circuit diagrams.",
    "NEVER add heavy drop shadows around rounded product cards; use #F4F4F5 subtle tint contrast."
  ],
  antiAiRulesZh: [
    "严禁在清爽浅灰键盘卡片上堆砌俗套彩虹霓虹电竞描边或紫红光晕。",
    "严禁在 #FFB900 亮琥珀黄按钮上误用白字，必须严格保持 #09090B 深黑前景。",
    "严禁用空洞抽象的悬浮电路插画替代真实的 Wootility 驱动软件界面。",
    "严禁给圆角商品卡片叠加厚重弥散阴影，应依靠 #F4F4F5 微灰底面区分层次。"
  ],
  scraped: wootingScrapedData
};
