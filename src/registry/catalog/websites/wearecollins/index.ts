import type { CatalogBrandSpec } from "@/core/design-md";
import { wearecollinsScrapedData } from "./scraped";

export const wearecollinsSpec: CatalogBrandSpec = {
  id: "wearecollins",
  slug: "wearecollins.com",
  siteUrl: "https://www.wearecollins.com",
  name: "COLLINS",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/wearecollins/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 93 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M2.69074 7.17531C2.69074 9.88598 4.76361 11.9589 7.45435 11.9589C9.26811 11.9589 10.5836 11.0819 11.4008 10.0255L13.2544 11.6798C12.0186 13.2544 9.94578 14.3506 7.39456 14.3506C3.04951 14.3506 0 11.1815 0 7.17531C0 3.1691 3.00964 0 7.35469 0C9.42756 0 11.2015 0.777325 12.4571 1.99314L10.7231 3.82683C9.88598 2.98971 8.71003 2.39177 7.33476 2.39177C4.68388 2.39177 2.69074 4.52443 2.69074 7.17531ZM22.7417 0C27.0469 0 30.0167 3.20896 30.0167 7.17531C30.0167 11.1417 27.0469 14.3506 22.7417 14.3506C18.4366 14.3506 15.4668 11.1417 15.4668 7.17531C15.4668 3.20896 18.4366 0 22.7417 0ZM22.7417 11.9589C25.3727 11.9589 27.326 9.80626 27.326 7.17531C27.326 4.54436 25.3727 2.39177 22.7417 2.39177C20.1108 2.39177 18.1575 4.54436 18.1575 7.17531C18.1575 9.80626 20.1108 11.9589 22.7417 11.9589ZM46.5997 0.199314H49.2904V11.7595H56.2664V14.1513H46.5997V0.199314ZM33.5246 0.199314H36.2154V11.7595H43.1914V14.1513H33.5246V0.199314ZM60.1211 0.199314H62.8119V14.1513H60.1211V0.199314ZM67.5834 0.199314H69.4769L77.2502 9.28804V0.199314H79.9409V14.1513H78.0474L70.2742 5.06258V14.1513H67.5834V0.199314ZM84.9836 10.4241C85.7808 11.3011 86.9966 11.9589 88.2723 11.9589C89.4681 11.9589 90.3053 11.2214 90.3053 10.2049C90.3053 8.41106 87.7142 8.19181 85.8406 7.09558C84.7444 6.45778 83.8674 5.50107 83.8674 3.92649C83.8674 1.43506 86.1595 0 88.4716 0C89.8867 0 91.2022 0.338834 92.5176 1.31547L91.1224 3.30862C90.5644 2.7904 89.6276 2.39177 88.7107 2.39177C87.6942 2.39177 86.5582 2.83026 86.5582 3.90656C86.5582 6.15881 92.996 5.46121 92.996 10.165C92.996 12.6365 90.7836 14.3506 88.2723 14.3506C86.3987 14.3506 84.6647 13.5733 83.2296 12.2578L84.9836 10.4241Z"/></svg>',
  platformLabel: "Web · Brand Transformation Consultancy",
  category: "Design",
  tags: ["design", "branding", "dark", "vermilion", "serif", "agency"],
  shortTagsZh: ["传奇设计局", "浓缩咖啡黑", "朱砂橙爆发", "人文衬线标"],
  shortTagsEn: ["Brand Agency", "Espresso Dark", "Vermilion Pop", "Serif Titles"],
  goodForZh: ["品牌顾问网", "艺术机构站", "创意工作室", "文化发布页"],
  goodForEn: ["Brand Firms", "Culture Sites", "Creative Hubs", "Launch Pages"],
  notForZh: ["医疗工具台", "企业后台表", "极简白文档"],
  notForEn: ["Clinical UI", "Admin Tables", "Plain Docs"],
  summaryZh:
    "纽约与旧金山传奇品牌咨询公司 COLLINS 典范：全站舍弃冷冽纯黑，浸润于极具温度的浓缩咖啡黑（#140700）与象牙白（#F8F8F7）人文衬线中，并以一整块炽烈朱砂橙（#FF4500）点燃视觉情绪高潮，散发顶级艺术画册气息。",
  summaryEn:
    "Legendary brand consultancy COLLINS trades cold pure black for warm espresso (#140700) and ivory (#F8F8F7) editorial serifs, punctuated by a dramatic full-bleed #FF4500 vermilion feature band evoking contemporary art monographs.",
  openFontAlt: "Newsreader + DM Sans + JetBrains Mono",
  fonts: {
    display: "COLLINS Portrait Text Web",
    body: "COLLINS Graphik Web",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "96px"],
  defaultRadius: "96px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "espresso-vermilion-editorial-brand-consultancy",
  ctaLabel: "Explore Programs",
  light: {
    canvas: "#F8F8F7",
    surface: "#FFFFFF",
    elevated: "#F0F0F0",
    border: "#CCCCCC",
    ink: "#140700",
    muted: "#594D46",
    accent: "#C73600",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#140700",
    surface: "#1F0F06",
    elevated: "#2E1A0E",
    border: "#514C49",
    ink: "#F8F8F7",
    muted: "#D0D0C8",
    accent: "#FF5A1F",
    accentFg: "#140700"
  },
  rules: [
    "Replace sterile #000000 with warm espresso-black (#140700) so ivory serif headlines feel luminous and printed.",
    "Save vermilion orange (#FF4500 / #FF5A1F) for a single explosive statement band or hover shift rather than scattering it across UI chrome.",
    "Contrast delicate editorial serif headings (Newsreader fallback) with crisp full-pill ivory CTAs (96px radius) and 0px image plates.",
    "Keep section separators as whisper-thin #514C49 umber rules with generous vertical pacing."
  ],
  rulesZh: [
    "用温润浓缩咖啡黑（#140700）取代冷硬纯黑 #000000，让象牙白衬线大标宛如暗室灯箱。",
    "炽烈朱砂橙（#FF4500 / #FF5A1F）克制用于单一高潮色块与悬停点睛，切忌满屏滥用。",
    "优雅衬线大标（Newsreader 平替）碰撞 96px 象牙白胶囊按钮与 0px 直角作品摄影。",
    "服务清单采用纤细 #514C49 褐灰横线分隔并保留充裕呼吸留白。"
  ],
  antiAiRulesEn: [
    "NEVER swap warm espresso #140700 for generic blue-tinted SaaS dark slate.",
    "NEVER add neon purple glows or glossy glassmorphic overlays onto case study plates.",
    "NEVER place white text over bright #FF5A1F hover pills; pair with #140700 ink.",
    "NEVER clutter the quiet centered serif footer with bloated SEO link farms."
  ],
  antiAiRulesZh: [
    "严禁用泛滥冷蓝黑 SaaS 底色替换极具识别度的浓缩咖啡黑 #140700。",
    "严禁在代表作品摄影上叠加霓虹紫光或毛玻璃层。",
    "严禁在明亮 #FF5A1F 按钮上放白字，必须配深咖墨 #140700。",
    "严禁在居中衬线页脚里塞满冗杂 SEO 堆砌链接。"
  ],
  scraped: wearecollinsScrapedData
};
