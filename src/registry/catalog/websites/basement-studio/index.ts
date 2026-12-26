import type { CatalogBrandSpec } from "@/core/design-md";
import { basementStudioScrapedData } from "./scraped";

export const basementStudioSpec: CatalogBrandSpec = {
  id: "basement-studio",
  slug: "basement.studio",
  siteUrl: "https://basement.studio",
  name: "basement.studio",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/basement-studio/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 356 46" fill="currentColor"><path d="M0.870091 1.37606H44.6059C58.9235 1.37606 62.5029 3.66911 62.5029 12.7295C62.5029 19.329 58.4201 22.3491 48.8005 22.7965V23.1321C59.4828 23.7473 64.0689 26.8793 64.0689 33.5347C64.0689 42.7069 60.1539 45 44.6059 45H0.870091V1.37606ZM19.8857 35.4922H36.0489C42.8721 35.4922 44.6059 34.7092 44.6059 31.4654C44.6059 28.5571 42.0332 27.3267 36.0489 27.3267H19.8857V35.4922ZM19.8857 18.3782H34.9303C40.635 18.3782 43.0399 17.2596 43.0399 14.687C43.0399 11.6668 41.418 10.8838 34.9303 10.8838H19.8857V18.3782ZM101.407 36.1634C114.103 36.1634 115.501 35.8278 115.501 32.6399C115.501 29.7875 112.313 28.8368 99.5055 27.886C75.0089 26.0404 68.9128 23.244 68.9128 13.7921C68.9128 3.33354 75.4564 0.70492 101.743 0.70492C127.861 0.70492 134.796 3.89283 134.796 16.6444H115.501C115.501 10.8279 114.103 10.2127 101.743 10.2127C89.8299 10.2127 88.4876 10.6042 88.4876 13.904C88.4876 16.5326 91.1162 17.3156 101.519 17.9308C128.364 19.3849 135.076 22.461 135.076 33.2551C135.076 43.2103 128.42 45.6711 101.743 45.6711C75.0649 45.6711 67.962 42.5951 67.962 30.3468H87.2572C87.2572 35.6041 88.6554 36.1634 101.407 36.1634ZM157.727 45H139.27V1.37606L171.205 1.48791L182.223 30.962H182.671L193.577 1.37606H223.163V45H204.147V13.9599H203.811L192.402 45H169.583L158.23 14.631H157.727V45ZM228.734 45V1.37606H246.351L273.196 24.5303H273.532L273.476 1.37606H292.492V45H275.601L248.085 21.3424H247.749V45H228.734ZM316.05 45V11.4431H295.581V1.37606H355.648V11.4431H335.066V45H316.05Z"/></svg>',
  platformLabel: "Web · Digital Studio",
  category: "Design",
  tags: ["design", "studio", "agency", "monochrome", "dark"],
  shortTagsZh: ["桌面网站", "设计创意", "纯黑极简派", "创意工作室"],
  shortTagsEn: ["Website", "Design", "Pure Black", "Digital Studio"],
  goodForZh: ["创意机构站", "品牌作品集", "设计工程站", "3D交互官网"],
  goodForEn: ["Design Studios", "Portfolios", "Creative Dev", "3D Showcases"],
  notForZh: ["医疗问诊页", "少儿教育站", "传统政务网"],
  notForEn: ["Clinical Care", "Kids Learning", "Gov Portals"],
  summaryZh:
    "先锋数字创意工作室 basement.studio 的极致纯黑（#000000）作品集：99.8% 纯黑无干扰画布搭配细腻银灰字色（#E6E6E6）、紧凑 87px Geist 标题与锐利细线分割，让 3D 走廊首屏与高对比度案例大图成为绝对主角。",
  summaryEn:
    "Digital design and engineering powerhouse basement.studio strips the UI to 99.8% pure #000000 canvas, silver-white #E6E6E6 Geist typography, razor-thin hairline dividers, and monumental BSMNT.26 footer wordmarks.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "6px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "brutalist-black-studio",
  ctaLabel: "Menu",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F4",
    elevated: "#EAEAEA",
    border: "#D4D4D4",
    ink: "#0A0A0A",
    muted: "#525252",
    accent: "#0A0A0A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0F0F0F",
    elevated: "#1A1A1A",
    border: "#2E2E2E",
    ink: "#E6E6E6",
    muted: "#9A9A9A",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the entire experience on pure #000000 canvas with zero background gradients so vibrant case-study imagery pops naturally.",
    "Pair oversized tight-tracked Geist display headlines (87px, -0.04em, 0.9 line-height) with small crisp Geist Mono metadata labels.",
    "Divide projects and client logo matrices using single-pixel 30%-opacity hairline rules instead of nested floating card boxes.",
    "Close pages with a monumental edge-to-edge display wordmark (BSMNT.26) above a stark minimal link column."
  ],
  rulesZh: [
    "整站坚持纯黑 #000000 无渐变底板，让高饱和度精选案例图片自然跃出画面。",
    "采用紧排超大号 Geist 标题（87px、字距 -0.04em、行高 0.9）搭配克制小号 Geist Mono 元数据。",
    "客户徽标墙与精选案例统一采用 1px 低透明度细线分隔，杜绝层层套娃圆角阴影卡。",
    "页脚以满幅巨型品牌字标（BSMNT.26）配合极简导航列形成强力收尾印记。"
  ],
  antiAiRulesEn: [
    "NEVER introduce neon purple/blue glow blobs behind the monochrome studio typography.",
    "NEVER wrap portfolio case studies inside rounded white cards with thick drop shadows.",
    "NEVER inject colorful button pills that distract from the stark black-and-white editorial tone.",
    "NEVER loosen display headline leading beyond 1.05; tight vertical tension defines the studio voice."
  ],
  antiAiRulesZh: [
    "严禁在极简黑白工作室排印背后添加霓虹紫蓝光晕。",
    "严禁用带厚重阴影的圆角卡片包裹精选案例画幅。",
    "严禁随意插入花哨彩色胶囊按钮破坏冷峻单色编辑气质。",
    "严禁把大标题行高放宽至松散值，紧凑竖向张力是该品牌的核心特征。"
  ],
  scraped: basementStudioScrapedData
};
