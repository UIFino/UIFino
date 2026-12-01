import type { UiStyleSpec } from "@/core/styles";
import { NeoBrutalismShowcase } from "./showcase";
import { neoBrutalismSpecimenUniverse } from "./specimen-data";

export const neoBrutalismStyle: UiStyleSpec = {
  id: "neo-brutalism",
  slug: "neo-brutalism",
  name: "Brutalist",
  nameZh: "新粗野",
  group: "expressive",
  primaryTone: "light",
  scenarios: ["landing", "commerce"],
  swatch: ["#FFFDF5", "#FF6B1A"],
  summaryEn:
    "Unapologetic 2px solid ink outlines, zero-blur 4px hard offset shadows, poster color-blocking, die-cut price stickers, and tactile press-down buttons.",
  summaryZh:
    "鲜明的 2px 纯黑实线描边、零模糊硬偏移色块阴影、高饱和丝网海报撞色与按压回弹实体按钮，自带强烈的独立品牌性格。",
  defaultRadius: 4,
  radiusLabelEn: "4px Poster Cut",
  radiusLabelZh: "4px 硬朗海报切角",
  borderSpec: "2px solid #111111",
  shadowSpec: "4px 4px 0px #111111",
  surfaceEffect: "brutalist-offset",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  light: {
    canvas: "#FFFDF5",
    surface: "#FFFFFF",
    elevated: "#FFF3B0",
    border: "#111111",
    ink: "#111111",
    muted: "#4A4740",
    accent: "#FF6B1A",
    accentFg: "#111111"
  },
  dark: {
    canvas: "#121210",
    surface: "#1C1B18",
    elevated: "#282621",
    border: "#F5F2E8",
    ink: "#FFFDF5",
    muted: "#B8B2A6",
    accent: "#FF7A1A",
    accentFg: "#111111"
  },
  goodForZh: ["独立硬件与潮品商店", "创作者数字商品平台", "设计大会与先锋活动页", "年轻化效率工具官网"],
  goodForEn: [
    "Indie Hardware & Merch Stores",
    "Creator Commerce Platforms",
    "Design Conference Sites",
    "Expressive Productivity Tools"
  ],
  notForZh: ["严肃医疗诊断系统", "传统私人银行账本", "高密度政企审批后台"],
  notForEn: ["Clinical Medical Systems", "Private Wealth Ledgers", "Dense Enterprise ERP Tables"],
  dosZh: [
    "统一使用 2px 实线描边与零模糊硬偏移投影，悬停或按下时让按钮向阴影方向位移回弹。",
    "用暖米白画布托底，把高饱和明黄、亮橙、天蓝集中在海报主窗与贴纸标签上。",
    "高明度亮橙与明黄色块上统一搭配纯黑粗体文字，确保一眼清晰可读。"
  ],
  dosEn: [
    "Use crisp 2px solid outlines and zero-blur offset shadows that physically snap down on hover or press.",
    "Anchor loud yellow, tangerine, and sky-blue poster blocks against generous warm cream canvas space.",
    "Pair saturated orange and yellow fills with solid black ink text for punchy contrast."
  ],
  dontsZh: [
    "禁止混用柔和发虚的高斯模糊阴影或若有若无的浅灰细线。",
    "禁止在密集数据行的每个单元格上堆满硬阴影，避免页面杂乱刺眼。"
  ],
  dontsEn: [
    "Never mix soft Gaussian blur shadows or faint low-contrast gray borders into brutalist frames.",
    "Avoid stacking heavy offset shadows on every single row of dense data tables."
  ],
  tags: ["neo-brutalism", "gumroad", "hard-shadow", "bold", "commerce", "poster"],
  references: ["gumroad.com", "posthog.com", "wise.com", "nothing.tech"],
  relatedBrandIds: ["posthog", "wise", "nothing", "lemon-squeezy"],
  covers: {
    dark: "/styles/neo-brutalism/cover-dark.jpg",
    light: "/styles/neo-brutalism/cover-light.jpg",
    enDark: "/styles/neo-brutalism/cover-en-dark.jpg",
    enLight: "/styles/neo-brutalism/cover-en-light.jpg"
  },
  specimenUniverse: neoBrutalismSpecimenUniverse,
  Showcase: NeoBrutalismShowcase
};
