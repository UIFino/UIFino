import type { CatalogBrandSpec } from "@/core/design-md";
import { mutinyScrapedData } from "./scraped";

export const mutinySpec: CatalogBrandSpec = {
  id: "mutiny",
  slug: "mutinyhq.com",
  siteUrl: "https://www.mutinyhq.com",
  name: "Mutiny",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/mutiny/cover.webp",
  logoSvg:
    "<svg fill=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\" data-name=\"Layer 1\" viewBox=\"0 0 64 64\"><path d=\"M59.52 27.8c-3.5-3.02-5.55-1.88-9.13-2.52-3.13-.57-2.16-6.35-5.45-6.82-3.37-.49-7.03 1.53-10.47.67-2.08-.52-2.15-4.87-5.45-7.17-4.8-3.34-14.13.43-20.47-.47l-.2-.63a2.015 2.015 0 1 0-3.86 1.16l13.4 41.14A2.015 2.015 0 1 0 21.75 52l-7.59-23.32.25-.05c3.79 1.34 7.48-2.21 10.86-1.39 2.39.58 3.45 5.54 5.88 5.42 3.33-.17 7.75-3.94 10.43-3.58 2.11.29 2.81 3.53 4.63 3.69 3.21.29 5.82-3.82 9.73-4.61 1.71-.35 2.9.01 3.38.09.25.04.4-.27.21-.44Z\"/></svg>",
  platformLabel: "Web · AI Sales Notetaker",
  category: "Enterprise",
  tags: ["enterprise", "sales-ai", "cream", "color-block", "serif"],
  shortTagsZh: ["企业服务", "销售纪要", "奶油底色", "撞色叙事"],
  shortTagsEn: ["Enterprise", "Sales AI", "Warm Cream", "Color Block"],
  goodForZh: ["创新办公官网", "故事化落地页", "三档位定价页", "年轻企业品牌"],
  goodForEn: ["Modern SaaS", "Story Landings", "Pricing Grids", "Sales Copilots"],
  notForZh: ["传统银行门户", "政府政务网站", "重工业制造业"],
  notForEn: ["Legacy Banks", "Gov Portals", "Heavy Industry"],
  summaryZh:
    "以温暖奶油纸（#FFF8F2）配 84px 窄体人文衬线（Instrument Serif 平替）营造鲜活刊物气质，正文以薰衣紫、冰天蓝、珊瑚粉与荧光青柠（#D2FD78）分色块讲透 AI 销售纪要体验，极具记忆度。",
  summaryEn:
    "Stands apart from gray B2B templates with a warm cream (#FFF8F2) canvas, 84px condensed serifs, and lilac, sky, coral, and neon-lime (#D2FD78) editorial story blocks anchored by crisp ink outlines.",
  openFontAlt: "Instrument Serif + DM Sans + Inter",
  fonts: {
    display: "Reckless Condensed S Regular",
    body: "KMR Waldenburg Normal",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: true
  },
  radiusScale: ["0px", "8px", "12px", "16px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "cream-colorblock-editorial-sales",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFF8F2",
    surface: "#FBFBFA",
    elevated: "#FFFFFF",
    border: "#D8D2CC",
    ink: "#1B1726",
    muted: "#5A5564",
    accent: "#1B1726",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14111A",
    surface: "#1B1726",
    elevated: "#272236",
    border: "#413A54",
    ink: "#FFF8F2",
    muted: "#C4BDD1",
    accent: "#D2FD78",
    accentFg: "#14111A"
  },
  rules: [
    "Ground loud story bands in a calm warm-cream (#FFF8F2) canvas rather than sterile #FFFFFF so colors read editorial.",
    "Assign distinct pastel/bold fills (lilac #EED7FA, sky #BCEEFD, coral #FF9987, lime #D2FD78) to each chapter instead of random accents.",
    "Pair expressive condensed serif headlines (84px/65px) with crisp #111111 ink buttons and subtle 1px dark outlines.",
    "Anchor the dark theme and page footer with high-voltage #D2FD78 lime always carrying #14111A/#111111 deep ink."
  ],
  rulesZh: [
    "以温暖奶油白（#FFF8F2）代替冰冷纯白作为底布，赋予撞色卡片出版物般高级感。",
    "每一产品章节分配专属色块（薰衣紫、冰蓝、珊瑚粉、荧光青柠），严控无序杂色。",
    "84px/65px 窄体衬线大标题配利落 #111111 碳黑按钮与极细边框，维持鲜明对比。",
    "暗色模式及页脚启用高辨识荧光青柠（#D2FD78），且必须搭配 #14111A 深墨字。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on bright #D2FD78 lime, #BCEEFD sky, or #EED7FA lilac surfaces.",
    "NEVER replace crisp #111111 ink buttons with blurry glowing rainbow gradients.",
    "NEVER swap the warm condensed Instrument Serif voice for generic bold Inter titles.",
    "NEVER drop heavy shadows beneath color-blocked cards; keep flat editorial borders."
  ],
  antiAiRulesZh: [
    "严禁在青柠（#D2FD78）、冰蓝（#BCEEFD）或浅紫（#EED7FA）背景上放白字。",
    "严禁用模糊发光彩虹渐变替换干净锐利的 #111111 碳黑实心按钮。",
    "严禁用普通粗体无衬线替换极具辨识度的窄体人文衬线大标题。",
    "严禁给平面撞色卡片添加厚重黑投影，保持编辑刊物感细框。"
  ],
  scraped: mutinyScrapedData
};
