import type { CatalogBrandSpec } from "@/core/design-md";
import { ramotionScrapedData } from "./scraped";

export const ramotionSpec: CatalogBrandSpec = {
  id: "ramotion",
  slug: "ramotion.com",
  siteUrl: "https://www.ramotion.com",
  name: "Ramotion",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ramotion/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 117 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M63.5835 8.07595C63.5756 9.49825 63.1466 10.8863 62.3506 12.0651C61.5547 13.2438 60.4275 14.1605 59.1112 14.6993C57.7949 15.2381 56.3485 15.375 54.9545 15.0927C53.5604 14.8104 52.2813 14.1215 51.2783 13.113C50.2754 12.1045 49.5936 10.8215 49.319 9.42595C49.0445 8.03039 49.1893 6.58476 49.7355 5.27146C50.2816 3.95816 51.2044 2.83605 52.3876 2.04666C53.5707 1.25726 54.9611 0.835959 56.3835 0.835938C57.3323 0.835923 58.2719 1.02348 59.1481 1.38782C60.0242 1.75215 60.8197 2.28609 61.4888 2.95891C62.1579 3.63174 62.6875 4.43018 63.0469 5.30835C63.4064 6.18652 63.5887 7.12707 63.5835 8.07595ZM56.3835 2.97996C55.3749 2.97679 54.3881 3.27295 53.548 3.83098C52.7078 4.38901 52.0521 5.18378 51.664 6.11467C51.2758 7.04556 51.1726 8.0707 51.3674 9.06028C51.5623 10.0499 52.0464 10.9594 52.7584 11.6737C53.4705 12.388 54.3784 12.8749 55.3674 13.0728C56.3564 13.2708 57.3818 13.1708 58.3139 12.7855C59.246 12.4003 60.0429 11.7472 60.6035 10.9088C61.1642 10.0704 61.4635 9.08453 61.4635 8.07595C61.4645 7.40711 61.3337 6.74462 61.0785 6.12639C60.8232 5.50816 60.4487 4.94633 59.9761 4.47302C59.5035 3.99971 58.9422 3.62421 58.3244 3.36802C57.7066 3.11182 57.0443 2.97996 56.3755 2.97996H56.3835Z" fill="currentColor"></path><path d="M100.787 8.07595C100.779 9.49825 100.35 10.8863 99.5538 12.0651C98.7578 13.2438 97.6306 14.1605 96.3143 14.6993C94.998 15.2381 93.5516 15.375 92.1576 15.0927C90.7636 14.8104 89.4844 14.1215 88.4815 13.113C87.4785 12.1045 86.7968 10.8215 86.5222 9.42595C86.2476 8.03039 86.3925 6.58476 86.9386 5.27146C87.4847 3.95816 88.4075 2.83605 89.5907 2.04666C90.7738 1.25726 92.1643 0.835959 93.5866 0.835938C94.5355 0.835923 95.475 1.02348 96.3512 1.38782C97.2273 1.75215 98.0228 2.28609 98.692 2.95891C99.3611 3.63174 99.8906 4.43018 100.25 5.30835C100.61 6.18652 100.792 7.12707 100.787 8.07595ZM93.5866 2.97996C92.578 2.97679 91.5912 3.27295 90.7511 3.83098C89.9109 4.38901 89.2553 5.18378 88.8671 6.11467C88.4789 7.04556 88.3757 8.0707 88.5706 9.06028C88.7654 10.0499 89.2495 10.9594 89.9615 11.6737C90.6736 12.388 91.5816 12.8749 92.5705 13.0728C93.5595 13.2708 94.5849 13.1708 95.517 12.7855C96.4492 12.4003 97.246 11.7472 97.8066 10.9088C98.3673 10.0704 98.6666 9.08453 98.6666 8.07595C98.6687 7.40614 98.5383 6.74252 98.283 6.12329C98.0276 5.50406 97.6523 4.94145 97.1787 4.46782C96.7051 3.99419 96.1425 3.6189 95.5232 3.36355C94.904 3.1082 94.2404 2.97784 93.5706 2.97996H93.5866Z" fill="currentColor"></path><path d="M76.9557 1.22656H65.0117V3.36255H69.9157V14.9226H72.0517V3.36255H76.9557V1.22656Z" fill="currentColor"></path><path d="M82.6397 1.22656H80.5117V14.9226H82.6397V1.22656Z" fill="currentColor"></path><path d="M8.92451 9.86655C9.88 9.46447 10.6672 8.74457 11.1528 7.82871C11.6384 6.91285 11.7926 5.85731 11.5893 4.8408C11.386 3.82428 10.8377 2.90924 10.0372 2.25061C9.23664 1.59198 8.23312 1.23022 7.19649 1.22656H0.980469V14.9226H3.1165V10.2105H6.55649L9.46851 14.9226H12.0605L8.92451 9.86655ZM3.1165 8.07456V3.36255H7.19649C7.7976 3.39759 8.36258 3.66108 8.77578 4.09907C9.18898 4.53706 9.41914 5.11642 9.41914 5.71855C9.41914 6.32069 9.18898 6.90005 8.77578 7.33804C8.36258 7.77603 7.7976 8.03952 7.19649 8.07456H3.1165Z" fill="currentColor"></path><path d="M43.5916 1.22656L38.4556 10.1946L33.3196 1.22656H31.1836V14.9226H33.3196V5.51456L38.4556 14.4906L43.5916 5.51456V14.9226H45.7356V1.22656H43.5916Z" fill="currentColor"></path><path d="M114.864 1.22887V10.5089L104.168 0.796875V14.9249H106.312V5.66087L117.008 15.3489V1.22887H114.864Z" fill="currentColor"></path><path d="M21.2526 0.796875L13.9727 14.9249H16.3727L17.9167 11.9329H24.6046L26.1486 14.9249H28.5486L21.2526 0.796875ZM19.0046 9.78887L21.2287 5.46887L23.4606 9.78887H19.0046Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · Product & Brand Agency",
  category: "Design",
  tags: ["design", "agency", "minimal", "light", "typography", "portfolio"],
  shortTagsZh: ["产品设计局", "极净白灰底", "负字距巨标", "胶囊深墨钮"],
  shortTagsEn: ["Product Firm", "Crisp White", "Tight Display", "Ink Pill"],
  goodForZh: ["设计机构页", "案例展示站", "产品顾问网", "品牌官网"],
  goodForEn: ["Design Firms", "Case Studies", "UX Consults", "Brand Sites"],
  notForZh: ["暗黑游戏站", "新闻瀑布流", "金融行情台"],
  notForEn: ["Dark Gaming", "News Streams", "Tickers"],
  summaryZh:
    "硅谷标杆级产品与品牌设计机构：在极其干净的 #FAFAFA 纸灰底面上排布 92px 紧凑字距 Graphik 大标题与 1312px 宽幅案例画廊，仅凭深炭灰（#262626）胶囊按钮与 克制电光黄（#FDFF99）悬停点睛，烘托出科技巨头的成熟设计质感。",
  summaryEn:
    "San Francisco product-and-brand agency exemplifying airy #FAFAFA gallery clarity: tightly tracked 92px grotesque headings, expansive 1312px case-study plates, crisp #262626 pill CTAs, and subtle pale-yellow (#FDFF99) hover accents.",
  openFontAlt: "Plus Jakarta Sans + DM Sans + JetBrains Mono",
  fonts: {
    display: "Graphik Web",
    body: "Graphik Web",
    mono: "JetBrains Mono",
    tracking: "-0.035em",
    serif: false
  },
  radiusScale: ["4px", "8px", "20px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "crisp-offwhite-product-design-agency",
  ctaLabel: "Contact",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#CCCCCC",
    ink: "#262626",
    muted: "#5A636E",
    accent: "#262626",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1F1F1F",
    elevated: "#2A2A2A",
    border: "#404040",
    ink: "#FAFAFA",
    muted: "#A6AEB8",
    accent: "#FDFF99",
    accentFg: "#141414"
  },
  rules: [
    "Keep the canvas serene on #FAFAFA off-white so full-color product mockups and client photography dominate visual attention.",
    "Use #262626 charcoal pills (20px radius) as primary UI anchors and reserve pale neon yellow (#FDFF99) strictly for hover/dark-mode accents.",
    "Set hero statements in confident, tightly tracked (-0.035em) grotesque display scale (Plus Jakarta Sans fallback for Graphik Web).",
    "Avoid heavy card shadows and busy badges; separate sections through ample vertical whitespace and 1px #CCCCCC rules."
  ],
  rulesZh: [
    "主画布保持克制的 #FAFAFA 极净灰白，让丰富的产品界面与品牌摄影成为视觉绝对主角。",
    "深炭灰（#262626）20px 胶囊按钮充当主操作锚点，淡电光黄（#FDFF99）仅用于暗模式与悬停点睛。",
    "主标题选用负字距（-0.035em）自信粗体无衬线（Plus Jakarta Sans 平替 Graphik Web）。",
    "拒绝多余卡片阴影与花哨角标，靠宽裕纵向留白与 1px #CCCCCC 细线完成板块过渡。"
  ],
  antiAiRulesEn: [
    "NEVER place white text over bright #FDFF99 / #FFFF00 yellow surfaces; pair strictly with #141414 / #262626 ink.",
    "NEVER wrap clean editorial portfolio thumbnails in glowing gradient borders.",
    "NEVER crowd client logo rows; preserve generous horizontal breathing space.",
    "NEVER inflate subtle contact forms with noisy glassmorphism cards."
  ],
  antiAiRulesZh: [
    "严禁在明亮 #FDFF99 / #FFFF00 黄色底面上放置白字，必须配深黑墨色。",
    "严禁给清爽案例大图套上发光渐变边框。",
    "严禁把客户合作徽标排得过于拥挤，须留足呼吸空间。",
    "严禁给简约订阅与联络表单强加浑浊毛玻璃效果。"
  ],
  scraped: ramotionScrapedData
};
