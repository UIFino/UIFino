import type { CatalogBrandSpec } from "@/core/design-md";
import { codesandboxScrapedData } from "./scraped";

export const codesandboxSpec: CatalogBrandSpec = {
  id: "codesandbox",
  slug: "codesandbox.io",
  siteUrl: "https://codesandbox.io",
  name: "CodeSandbox",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/codesandbox/cover.webp",
  logoUrl: "/catalog/codesandbox/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "cloud-ide", "acid-lime", "brutalist", "sandboxes"],
  shortTagsZh: ["云端沙箱", "暗黑酸柠", "巨幅紧排版", "满宽撞色"],
  shortTagsEn: ["Cloud IDE", "Acid Lime", "Giant Type", "Color Slab"],
  goodForZh: ["云开发平台", "AI沙箱站", "极客工具页", "品牌发布会"],
  goodForEn: ["Cloud IDE", "AI Sandbox", "Dev Platform", "Launch Site"],
  notForZh: ["柔和医疗站", "传统政企网", "古典阅读页"],
  notForEn: ["Soft Health", "Gov Portal", "Classic Read"],
  summaryZh:
    "极具爆发力的暗黑酸柠美学：57.6% 极黑哑光画布（#0E0E0E）与 27.4% 满宽荧光酸柠（#D6FB41/#E3FF73）强烈对撞，配 120px 超紧字距（-6px）几何巨标与极锐利的黑字前景，先锋感十足。",
  summaryEn:
    "High-voltage dark-and-lime contrast pitting 57.6% matte #0E0E0E charcoal against 27.4% full-bleed acid-lime slabs (#D6FB41 / #E3FF73), massive 120px tight-tracked (-6px) display typography, and razor-sharp dark ink.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "TWK Everett",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "matte-obsidian-acid-lime-cloud-sandbox",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F4",
    elevated: "#FFFFFF",
    border: "#E0E0E0",
    ink: "#0E0E0E",
    muted: "#595959",
    accent: "#4D6900",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0E0E",
    surface: "#161616",
    elevated: "#202020",
    border: "#252525",
    ink: "#F0F0F0",
    muted: "#A3A3A3",
    accent: "#D6FB41",
    accentFg: "#0E0E0E"
  },
  rules: [
    "Alternate stark matte charcoal (#0E0E0E) sections with full-bleed acid-lime (#D6FB41) storytelling bands for dramatic visual pacing.",
    "Always pair #0E0E0E pure-black ink atop acid-lime (#D6FB41 / #EAFF96) buttons and quote cards — never white labels.",
    "Drive hero impact with monumental tight-tracked display headlines (120px at -6px tracking) paired with understated Inter prose.",
    "Keep card corners sharp (4px–8px) and rely on flat color blocking and 1px #252525 rules instead of drop shadows."
  ],
  rulesZh: [
    "在极黑哑光（#0E0E0E）底段之间大胆穿插满宽酸柠（#D6FB41）故事带，制造极强视觉节拍。",
    "所有酸柠色块（#D6FB41 / #EAFF96）与按钮上必须使用纯黑（#0E0E0E）文字，严禁白字融底。",
    "首屏靠 120px 超紧字距（-6px）巨幅标题拉满张力，正文字体保持冷静克制的 Inter。",
    "卡片严格维持 4px–8px 利落小圆角，靠扁平撞色与 1px #252525 细边而非阴影区分层次。"
  ],
  antiAiRulesEn: [
    "NEVER place white text on bright #D6FB41 / #EAFF96 acid-lime fills — contrast collapses instantly.",
    "NEVER soften CodeSandbox's razor-edged industrial vibe with blurry pastel gradients or puffy 24px corners.",
    "NEVER scatter acid lime timidly as tiny dots when the signature look comes from disciplined full-width slabs.",
    "NEVER substitute tight-tracked geometric headlines with decorative serifs or wide-spaced capital headers."
  ],
  antiAiRulesZh: [
    "严禁在亮酸柠（#D6FB41 / #EAFF96）背景上放置白色文字，必须用 #0E0E0E 黑字。",
    "严禁用柔和马卡龙渐变或 24px 圆角气泡削弱凌厉的工业暗黑气质。",
    "严禁把酸柠色打散成零碎彩虹小角标，应集中于满宽叙事带与主按钮。",
    "严禁把紧字距几何巨标换成宽松全大写或装饰衬线体。"
  ],
  scraped: codesandboxScrapedData
};
