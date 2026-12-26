import type { CatalogBrandSpec } from "@/core/design-md";
import { motherduckScrapedData } from "./scraped";

export const motherduckSpec: CatalogBrandSpec = {
  id: "motherduck",
  slug: "motherduck.com",
  siteUrl: "https://motherduck.com",
  name: "MotherDuck",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/motherduck/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 17C5 12 8.5 9 13 9H17L21 6L20 11C22 12.2 23 14.3 23 16.5C23 20.1 19.6 22 14.5 22C8.8 22 5 20 5 17Z" fill="currentColor"/><circle cx="17" cy="13.5" r="1.4" fill="#F4EFEA"/></svg>',
  platformLabel: "Web · Serverless DuckDB Analytics Cloud",
  category: "Infra",
  tags: ["infra", "light", "warm", "sky", "brutalist"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "复古手绘"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Warm Sand & Sky"],
  goodForZh: ["数据分析云官网", "开源工具商业化站", "新粗野开发工具", "趣味工程文档站"],
  goodForEn: ["Analytics Cloud Sites", "Open-Source DevTools", "Neo-Brutalist Infra", "Playful Engineering Sites"],
  notForZh: ["深空暗黑金融台", "极简黑白奢品站", "高密度交易大屏"],
  notForEn: ["Dark Space FinTech", "Minimalist Luxury Sites", "Dense Trading Consoles"],
  summaryZh:
    "以温暖再生纸 #F4EFEA 暖沙画布搭配高饱和 #97D4FF 复古天蓝与 #FFDE00 鸭黄高能色块，全站贯彻 2px #383838 深炭灰硬实线边框、0px–2px 机械直角、全大写 Aeonik Fono 等宽字阶与手绘云朵插画，打造极具辨识度的复古工程手册美学。",
  summaryEn:
    "Warm recycled-paper #F4EFEA canvas punctuated by bold #97D4FF sky-blue and #FFDE00 yellow blocks, framed in 2px #383838 charcoal borders, sharp 0px–2px corners, and uppercase Aeonik Fono monospace.",
  openFontAlt: "Space Grotesk + Space Mono",
  fonts: {
    display: "Aeonik Fono",
    body: "Aeonik Fono",
    mono: "Aeonik Fono",
    tracking: "0.015em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "retro-manual-analytics-light",
  ctaLabel: "START FREE",
  light: {
    canvas: "#F4EFEA",
    surface: "#FFFFFF",
    elevated: "#EAE3DB",
    border: "#383838",
    ink: "#383838",
    muted: "#666666",
    accent: "#97D4FF",
    accentFg: "#383838"
  },
  dark: {
    canvas: "#242321",
    surface: "#302E2B",
    elevated: "#383838",
    border: "#5E5B55",
    ink: "#F4EFEA",
    muted: "#C4BEB4",
    accent: "#FFDE00",
    accentFg: "#383838"
  },
  rules: [
    "Ground the primary reading canvas in warm sand #F4EFEA with crisp 1px–2px #383838 charcoal ink rules dividing every horizontal section.",
    "Use high-clarity flat fills (#97D4FF sky blue, #FFDE00 yellow, #B0FFF4 mint) bounded by solid #383838 borders instead of smooth color gradients.",
    "Render display headings and CTA labels in uppercase monospace (Aeonik Fono / Space Mono) at 400 regular weight for a vintage technical manual cadence.",
    "Keep corner radii tightly constrained to 0px–2px across cards, demo frames, and primary buttons with zero blurred drop shadows."
  ],
  rulesZh: [
    "主画布统一采用 #F4EFEA 暖沙纸色，并用 1px–2px #383838 深炭灰实线明晰切分每个水平区块。",
    "所有彩色面（#97D4FF 天蓝、#FFDE00 鸭黄、#B0FFF4 薄荷）均采用无渐变纯平填色加炭灰描边，呈现复古印刷质感。",
    "首屏与章节标题及按钮文案保持 400 常规字重全大写等宽排版，营造精准轻快的工程手册气质。",
    "按钮、产品演示框与特性卡一律控制在 0px–2px 利落硬角，彻底拒绝虚化投影与渐变霓虹。"
  ],
  antiAiRulesEn: [
    "NEVER swap the #F4EFEA warm sand canvas for sterile #FFFFFF pure white or cold #F8FAFC SaaS gray.",
    "NEVER apply soft blur shadows, glassmorphism, or rounded 16px pills over MotherDuck's 2px #383838 hard-bordered system.",
    "NEVER introduce purple-indigo gradients; MotherDuck's chromatic voice is strictly sky blue (#97D4FF), yellow (#FFDE00), and warm sand (#F4EFEA).",
    "NEVER over-bold the 400-weight uppercase monospace display titles into heavy 800 grotesque headings."
  ],
  antiAiRulesZh: [
    "严禁将 #F4EFEA 暖沙画布替换成惨白或冰冷灰底，暖纸底色是品牌亲和力的根基。",
    "严禁在 2px #383838 硬实线描边体系中混入模糊投影、毛玻璃或 16px 大圆角胶囊。",
    "严禁掺入蓝紫渐变特效；整套色彩语言严格收敛在 #97D4FF 天蓝、#FFDE00 鸭黄与 #F4EFEA 暖沙内。",
    "严禁把 400 字重全大写等宽主标改成粗重 800 黑体，避免丢失复古技术手册的轻盈感。"
  ],
  scraped: motherduckScrapedData
};
