import type { CatalogBrandSpec } from "@/core/design-md";
import { remoteComScrapedData } from "./scraped";

export const remoteComSpec: CatalogBrandSpec = {
  id: "remote-com",
  slug: "remote.com",
  siteUrl: "https://remote.com",
  name: "Remote",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/remote-com/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 650.7 119.6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M591.6.5c-28,0-51.4,19.7-57.2,45.9v-20.5h-25.3V2h-57.3v41c-7.2-24.6-29.9-42.5-56.9-42.5s-52.6,20.3-58.1,47.3v-8.1c0-21.5-17.8-39.3-39.4-39.3s-22.9,5.5-30.2,14.1c-7.3-8.6-18.1-14.1-30.2-14.1-21.6,0-39.4,17.8-39.4,39.3v8.2C192.5,20.9,168.8.5,140.3.5s-51.4,19.7-57.2,46V2h-25.3C25.7,2,.5,27.8.5,59.8v57.8h57.3v-58.7h24s0,0,0,.1c0,32.3,26.2,58.6,58.6,58.6h19v-38.4h38.5v38.4h139.2v-45.9c5.5,27,29.4,47.3,58.1,47.3s52.6-20.3,58.1-47.4c5.5,26.3,28.7,45.9,56.6,45.9h24.8v-45.9c5.8,26.2,29.2,45.9,57.2,45.9h20.1v-38.4h38.5v-20.2c0-32.3-26.2-58.6-58.6-58.6Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Global HR & Payroll",
  category: "Enterprise",
  tags: ["enterprise", "hr", "editorial", "bold-color", "light"],
  shortTagsZh: ["企业服务", "全球发薪", "撞色编辑", "巨幅字标"],
  shortTagsEn: ["Enterprise", "Global HR", "Color-Block", "Bold Wordmark"],
  goodForZh: ["全球雇佣官网", "薪资税务平台", "品牌重构主页", "多币种定价页"],
  goodForEn: ["Global HR Platforms", "Payroll Infrastructure", "Bold Brand Redesigns", "Modular Pricing"],
  notForZh: ["暗黑极客终端", "古朴文学站", "复古摄影集"],
  notForEn: ["Dark Hacker Terminals", "Classic Literary Blogs", "Vintage Photo Zines"],
  summaryZh:
    "颠覆传统企业人力软件的沉闷蓝灰套路：以纯净白（#FFFFFF）与深墨黑（#14191E）强力定锚，大胆铺开巨幅几何字标、电光紫青首屏渐变与酸柠绿（#C4F24B）指标带，塑造极高辨识度的现代全球用工操作台美学。",
  summaryEn:
    "Breaks stodgy HR SaaS clichés by anchoring generous pure-white (#FFFFFF) and charcoal-ink (#14191E) structure around a monumental geometric wordmark, bold violet-aqua hero bands, and vibrant acid-lime (#C4F24B) metric strips.",
  openFontAlt: "Space Grotesk + Inter + IBM Plex Mono",
  fonts: {
    display: "Rotina",
    body: "Rotina",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "bold-editorial-global-hr",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#EFEFEF",
    elevated: "#F5F1FE",
    border: "#D9D9D9",
    ink: "#14191E",
    muted: "#595959",
    accent: "#6B33DB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14191E",
    surface: "#1E252D",
    elevated: "#272F3A",
    border: "#384350",
    ink: "#FAFAFA",
    muted: "#A6B0BB",
    accent: "#C4F24B",
    accentFg: "#14191E"
  },
  rules: [
    "Balance fearless full-bleed color blocks (violet-aqua hero, acid-lime stat band) against vast pure #FFFFFF breathing space so the page feels editorial rather than loud.",
    "Anchor every primary button and closing footer in crisp #14191E deep charcoal ink with sharp 4px corners instead of soft rounded rainbow pills.",
    "Set display titles in bold 700-weight tight-tracked geometric sans (56px / 28px, 1.00–1.07 line-height) and payroll figures in tabular monospace.",
    "Pair bright acid-lime (#C4F24B) accents strictly with #14191E charcoal ink (> 12:1 contrast) so metrics remain effortless to scan."
  ],
  rulesZh: [
    "大胆的整幅撞色块（紫青渐变首屏、酸柠绿指标带）必须穿插大片纯净 #FFFFFF 留白，保持杂志感而非廉价喧哗。",
    "主行动按钮与页脚统一收敛于 #14191E 深墨黑与利落 4px 小圆角，克制避免随处套用软圆彩色胶囊。",
    "展示标题选用 700 粗体紧凑几何无衬线（56px / 28px，行高 1.00～1.07），薪资与税率数据采用等宽数字对齐。",
    "高亮酸柠绿（#C4F24B）色块必须搭配 #14191E 深墨黑字（对比度超 12:1），确保关键指标一目了然。"
  ],
  antiAiRulesEn: [
    "NEVER put white text over acid-lime (#C4F24B) or ice-aqua (#8CE4FF) surfaces; keep text crisp #14191E ink.",
    "NEVER soften Remote's sharp 4px ink buttons and bold geometric blocks into washed-out glassmorphic blur cards.",
    "NEVER dilute the monumental edge-to-edge brand wordmark into a timid generic centered badge with stock handshake photos.",
    "NEVER muddy the stark #FFFFFF editorial rhythm with heavy dark drop-shadows beneath flat neutral cards."
  ],
  antiAiRulesZh: [
    "严禁在酸柠绿（#C4F24B）或冰青（#8CE4FF）色块上放白色文字，必须配 #14191E 深墨黑字。",
    "严禁把利落的 4px 深墨按钮与平面撞色块软化成模糊发光的玻璃拟态卡片。",
    "严禁用平庸握手图库照取代满幅几何品牌字标与现代编辑级撞色视觉语言。",
    "严禁给简洁的平面卡片叠加厚重发脏投影，靠边框与大面积留白维持高级秩序。"
  ],
  scraped: remoteComScrapedData
};
