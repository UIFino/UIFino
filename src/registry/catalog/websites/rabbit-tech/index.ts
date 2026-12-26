import type { CatalogBrandSpec } from "@/core/design-md";
import { rabbitTechScrapedData } from "./scraped";

export const rabbitTechSpec: CatalogBrandSpec = {
  id: "rabbit-tech",
  slug: "rabbit.tech",
  siteUrl: "https://www.rabbit.tech",
  name: "rabbit",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/rabbit-tech/cover.webp",
  logoUrl: "/catalog/rabbit-tech/logo.png",
  platformLabel: "Web · AI Hardware & Ambient OS",
  category: "Hardware",
  tags: ["hardware", "light", "industrial", "orange", "swiss", "lowercase"],
  shortTagsZh: ["智能硬件", "工业冷灰", "国际亮橙", "纤细小写"],
  shortTagsEn: ["AI Hardware", "Industrial Gray", "Signal Orange", "Ultra-Light"],
  goodForZh: ["消费硬件站", "工业设计页", "系统发布页", "极简定价页"],
  goodForEn: ["Consumer Hardware", "Industrial Tech", "OS Launches", "Minimal Pricing"],
  notForZh: ["重数据后台", "传统政务站", "繁复商城页"],
  notForEn: ["Dense BI Dashboards", "Government Portals", "Cluttered Stores"],
  summaryZh:
    "哑光工业铝灰主画布（#D5D8DC 占 86%+）配满幅国际亮橙顶栏与黑字橙胶囊（#FF5705 / #000000），以 128px 200 字重全小写极细排印、1px 细分隔线与零阴影棚拍构建 Dieter Rams 式工业设计质感。",
  summaryEn:
    "Matte industrial-gray canvas (#D5D8DC at 86%+) crowned by a full-bleed international-orange top bar (#FF5705) and black-on-orange pills, pairing 128px 200-weight lowercase typography with zero-shadow studio photography.",
  openFontAlt: "Space Grotesk + JetBrains Mono",
  fonts: {
    display: "Power Grotesk",
    body: "Power Grotesk",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "dieter-rams-industrial-hardware",
  ctaLabel: "try OS3",
  light: {
    canvas: "#D5D8DC",
    surface: "#E6E8EB",
    elevated: "#F2F3F5",
    border: "#B7BCC2",
    ink: "#000000",
    muted: "#454A50",
    accent: "#FF5705",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#111214",
    surface: "#191B1E",
    elevated: "#23262A",
    border: "#32363C",
    ink: "#F2F3F5",
    muted: "#A4AAB2",
    accent: "#FF5705",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the entire page on matte industrial aluminum gray (#D5D8DC) rather than pure white, using #B7BCC2 1px horizontal rules instead of card boxes.",
    "Pair the signature #FF5705 international orange top bar and pill CTAs strictly with #000000 pure black ink (6.7:1 contrast) to echo physical hardware labeling.",
    "Set oversized lowercase display typography at ultra-light 200–300 weight (128px H1, 72px H2) with tight 0.90–0.93 line-height.",
    "Eliminate drop shadows, glass blur, and decorative gradients; let stark orange accents and crisp studio hardware photography carry visual hierarchy."
  ],
  rulesZh: [
    "全站画布采用哑光工业冷灰（#D5D8DC）替代刺眼纯白，板块之间只用 1px 中灰横线（#B7BCC2）切分，避免臃肿卡片盒。",
    "国际亮橙（#FF5705）顶栏与全圆主胶囊统一配纯黑文字（#000000，对比度 6.7:1），呼应实体硬件丝印标识。",
    "主标与章节宣言使用全小写 200～300 极细字重（H1 128px / H2 72px）与 0.90～0.93 紧凑行高，形成极高辨识度。",
    "整站彻底零投影、零毛玻璃、零彩色渐变，靠国际橙色点、精准栅格与真实棚拍硬件大片撑起高级感。"
  ],
  antiAiRulesEn: [
    "NEVER bleach the #D5D8DC matte gray canvas into sterile #FFFFFF or dark neon SaaS backgrounds.",
    "NEVER put low-contrast white text on the #FF5705 orange CTA pill; preserve crisp #000000 hardware ink.",
    "NEVER convert ultra-light lowercase headlines into heavy 800-weight Title Case marketing slogans.",
    "NEVER add soft drop shadows or glowing halos around pricing columns or FAQ rows."
  ],
  antiAiRulesZh: [
    "严禁把哑光工业灰画布（#D5D8DC）漂白成普通纯白或暗黑发光模板底。",
    "严禁在 #FF5705 国际橙按钮上放白字降低对比度，必须坚守黑字橙底硬件丝印规范。",
    "严禁把极细全小写标题改成粗笨的首字母大写营销口号。",
    "严禁给定价三列或问答列表加柔和投影、发光边框或多余装饰卡片。"
  ],
  scraped: rabbitTechScrapedData
};
