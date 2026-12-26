import type { CatalogBrandSpec } from "@/core/design-md";
import { abcdinamoScrapedData } from "./scraped";

export const abcdinamoSpec: CatalogBrandSpec = {
  id: "abcdinamo",
  slug: "abcdinamo.com",
  siteUrl: "https://abcdinamo.com",
  name: "Dinamo",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/abcdinamo/cover.webp",
  logoUrl: "/catalog/abcdinamo/logo.png",
  platformLabel: "Web · Type Foundry",
  category: "Design",
  tags: ["design", "type-foundry", "color-block", "brutalist", "experimental"],
  shortTagsZh: ["桌面网站", "设计创意", "波普撞色流", "直角实验体"],
  shortTagsEn: ["Website", "Design", "Pop Color Block", "0px Foundry"],
  goodForZh: ["字体工作室", "创意机构", "实验刊物", "品牌发布"],
  goodForEn: ["Type Foundries", "Creative Studios", "Zines & Labs", "Brand Launches"],
  notForZh: ["保守银行", "企业后台", "医疗问诊"],
  notForEn: ["Legacy Banks", "B2B Admin", "Clinical Health"],
  summaryZh:
    "柏林先锋字体厂 Dinamo 的标志性波普撞色实验：纯白（#FFFFFF）主轴上猛烈拼接荧光黄（#FFEA00）、酸性绿（#03C502）、亮薰衣草紫（#D497FE）与纯黑 0px 无圆角巨型色块，极富海报冲击力。",
  summaryEn:
    "Berlin type foundry Dinamo's fearless 0px color-block monograph colliding pure #FFFFFF with flat #FFEA00 neon yellow, #03C502 acid green, #D497FE lavender, and bold #121212 specimen bands.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Monument Grotesk",
    body: "Monument Grotesk",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "0px", "0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "berlin-pop-type-foundry",
  ctaLabel: "Try Fonts",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F2F2",
    elevated: "#FFEA00",
    border: "#030303",
    ink: "#030303",
    muted: "#444444",
    accent: "#121212",
    accentFg: "#FFEA00"
  },
  dark: {
    canvas: "#121212",
    surface: "#1E1E1D",
    elevated: "#2A2A29",
    border: "#484846",
    ink: "#FFFFFF",
    muted: "#C4C4C0",
    accent: "#FFEA00",
    accentFg: "#030303"
  },
  rules: [
    "Build fearless 0px full-bleed color-block bands combining flat #FFEA00 yellow, #03C502 acid green, #D497FE lavender, and pure #FFFFFF.",
    "Maintain razor-sharp pure black (#030303) typography over vivid pastel/neon blocks with zero drop shadows or blurred gradients.",
    "Let expressive oversized grotesque display type (74px Space Grotesk alt) act as the hero architecture itself.",
    "Keep product photography and hardware merch frameless against stark alternating white and #121212 charcoal backdrops."
  ],
  rulesZh: [
    "采用无圆角 0px 全幅纯平撞色块面，大胆拼接荧光黄（#FFEA00）、酸绿（#03C502）、薰衣草紫（#D497FE）与纯白。",
    "所有高饱和撞色块均搭配锐利纯黑（#030303）文字，杜绝投影与模糊渐变。",
    "以紧排超大号几何无衬线（74px Space Grotesk 平替）本身作为页面主视觉骨架。",
    "周边商品与字体样张以无边框形态直接落在极简纯白或 #121212 炭黑底板上。"
  ],
  antiAiRulesEn: [
    "NEVER soften Dinamo's brutal 0px poster bands with rounded corners or glossy glass blurs.",
    "NEVER substitute smooth muted SaaS gradients for flat, unapologetic pop color blocks.",
    "NEVER shrink the display typography down to timid 28px corporate headings.",
    "NEVER place pale #FFEA00 yellow text directly on white backgrounds."
  ],
  antiAiRulesZh: [
    "严禁把锐利 0px 海报撞色块改成圆润卡片或柔和毛玻璃。",
    "严禁用温吞渐变替换直接利落的波普纯平色块。",
    "严禁把实验级巨字排印缩水成平庸的 28px 企业站标题。",
    "严禁在白底上直接使用低对比度荧光黄（#FFEA00）文字。"
  ],
  scraped: abcdinamoScrapedData
};
