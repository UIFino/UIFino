import type { CatalogBrandSpec } from "@/core/design-md";
import { wizScrapedData } from "./scraped";

export const wizSpec: CatalogBrandSpec = {
  id: "wiz",
  slug: "wiz.io",
  siteUrl: "https://www.wiz.io",
  name: "Wiz",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/wiz/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 435 195" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M434.2 29.66c.18.04.33.14.45.28s.17.32.17.5-.06.36-.17.5-.27.24-.45.28c-6.56 1.51-16.5 4.45-20.56 8.5s-6.98 13.99-8.49 20.56c-.04.18-.14.33-.28.44-.14.11-.32.17-.5.17s-.36-.06-.5-.17-.24-.27-.28-.44c-1.51-6.56-4.45-16.5-8.5-20.56-4.05-4.06-13.99-6.98-20.56-8.49-.18-.04-.33-.14-.45-.28-.11-.14-.17-.32-.17-.5s.06-.35.17-.5.27-.24.44-.28c6.56-1.51 16.5-4.45 20.56-8.49 4.06-4.05 6.98-13.99 8.5-20.56.04-.18.14-.33.28-.45.14-.11.31-.17.49-.17s.36.06.5.17.24.27.28.45c1.51 6.56 4.45 16.5 8.5 20.56s13.99 6.98 20.56 8.49ZM321 159.11h53.51c.73 0 1.32.59 1.32 1.32v32.13c0 .73-.59 1.32-1.32 1.32H260.88c-1 0-1.64-.94-1.17-1.82l53.76-102.35 1.08-2.34c.4-.88-.24-1.88-1.2-1.88h-53.2c-.73 0-1.32-.59-1.32-1.32l-.12-32.66c0-.73.59-1.29 1.32-1.29h116.34c1 0 1.64 1.08 1.16 1.96l-55.31 102.56-1.36 2.37c-.51.88.13 1.98 1.15 1.98ZM192.31 52.06 133.84 193.08c-.42 1.02-1.81 1.14-2.4.19l-33-55.58c-.53-.84-1.75-.84-2.27 0l-34.38 55.81c-.58.92-1.96.8-2.38-.2L.11 52.05c-.38-.89.28-1.88 1.25-1.88h36.09c.51 0 1 .31 1.22.79l27.99 58.46c.49 1.02 1.92 1.03 2.44.03l26.4-58.49c.5-1 1.95-.99 2.44.03l25.61 58.33c.51 1.02 1.98.99 2.45-.05l25.36-58.24c.22-.5.7-.83 1.25-.83h38.46c.98 0 1.63.99 1.26 1.88Z"/><rect x="204.22" y="50.44" width="38.12" height="143.38" rx="1.32"/></svg>',
  platformLabel: "Web · Cloud & AI Security Platform",
  category: "Security",
  tags: ["security", "light", "cobalt", "enterprise", "friendly", "cloud"],
  shortTagsZh: ["桌面网站", "安全合规", "亮白钴蓝标", "亲和插画风"],
  shortTagsEn: ["Website", "Security", "Bright Cobalt", "Friendly Cloud"],
  goodForZh: ["云安全官网", "企业SaaS", "定价对比页", "开发者平台"],
  goodForEn: ["Cloud Security", "B2B SaaS", "Pricing Plans", "AI Defense"],
  notForZh: ["暗黑极客风", "恐怖游戏站", "奢华珠宝网"],
  notForEn: ["Dark Hacker UI", "Horror Games", "Luxury Jewelry"],
  summaryZh:
    "打破传统安全产品阴暗恐吓套路，以画廊纯白（#FFFFFF / 66.1%）搭配高饱和品牌钴蓝（#0254EC）、柔粉（#FFC6F8）与珊瑚红（#FF6467）手绘插画及胶囊 CTA，营造明朗可信的云与 AI 安全美学。",
  summaryEn:
    "Breaks dark cybersecurity clichés with crisp gallery white (#FFFFFF, 66.1%), signature royal cobalt (#0254EC) pill CTAs, blush-pink (#FFC6F8) and coral (#FF6467) accents, and friendly editorial line illustrations.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "fontHeadings",
    body: "fontSans",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "16px", "24px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "friendly-cobalt-cloud-security",
  ctaLabel: "Get a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F7FC",
    elevated: "#EAF1FF",
    border: "#CBD5E1",
    ink: "#25242F",
    muted: "#585E6B",
    accent: "#0254EC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C111D",
    surface: "#141B2D",
    elevated: "#1F2942",
    border: "#303D5E",
    ink: "#F8FAFC",
    muted: "#9BA6BC",
    accent: "#5A96FF",
    accentFg: "#081226"
  },
  rules: [
    "Anchor the cloud security canvas on bright #FFFFFF white paired with gentle #EAF1FF sky-blue tint cards instead of menacing black hacker themes.",
    "Reserve high-clarity cobalt blue (#0254EC) strictly for pill-shaped primary CTAs, emphasized headline keywords, and active tabs.",
    "Introduce friendly warmth with restrained coral (#FF6467) and blush-pink (#FFC6F8) editorial accents inside feature cards and illustrations.",
    "Keep pricing comparison matrices cleanly aligned on crisp 1px #E5E7EB hairlines, closing with a structured #25242F dark slate footer."
  ],
  rulesZh: [
    "以明朗纯白（#FFFFFF）与浅天蓝卡片（#EAF1FF）铺陈云安全平台，彻底告别阴沉压抑的传统黑客风。",
    "高纯度钴蓝（#0254EC）克制用于胶囊主按钮、标题关键词高亮与选中态指示。",
    "巧用柔粉（#FFC6F8）与珊瑚红（#FF6467）作为插画与特征卡片的亲和点缀色，提升品牌温度。",
    "定价对比表保持 1px #E5E7EB 细线秩序，底部以稳重深板岩色（#25242F）多栏页脚收束。"
  ],
  antiAiRulesEn: [
    "NEVER convert Wiz's welcoming daylight-cobalt security UI into dark matrix-green terminal aesthetics.",
    "NEVER scatter ungrounded neon glow borders around customer logos or pricing tier cards.",
    "NEVER replace crisp pill CTAs with bulky sharp-cornered red alarm buttons.",
    "NEVER flood light surfaces with dark body copy darker than #25242F without soft slate secondary labels (#717783)."
  ],
  antiAiRulesZh: [
    "严禁把明快友好的钴蓝白底云安全官网改成老旧的暗黑绿字黑客风。",
    "严禁给客户徽标墙或定价卡片套用刺眼发光霓虹边框。",
    "严禁把轻盈胶囊主按钮替换成沉重尖锐的红色警示框按钮。",
    "严禁忽视浅底文字层级，副文本须克制停留在柔和板岩灰（#585E6B / #717783）。"
  ],
  scraped: wizScrapedData
};
