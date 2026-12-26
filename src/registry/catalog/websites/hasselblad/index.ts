import type { CatalogBrandSpec } from "@/core/design-md";
import { hasselbladScrapedData } from "./scraped";

export const hasselbladSpec: CatalogBrandSpec = {
  id: "hasselblad",
  slug: "hasselblad.com",
  siteUrl: "https://www.hasselblad.com",
  name: "Hasselblad",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/hasselblad/cover.webp",
  logoUrl: "/catalog/hasselblad/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["dark", "hardware", "camera", "luxury", "editorial", "minimal"],
  shortTagsZh: ["桌面网站", "智能硬件", "中画幅相机", "暗夜奢华"],
  shortTagsEn: ["Website", "Hardware", "Camera", "Dark Luxury"],
  goodForZh: ["影像硬件站", "奢侈品旗舰", "摄影作品集", "工业设计展"],
  goodForEn: ["Imaging Hardware", "Luxury Flagships", "Photography Exhibits", "Optical Devices"],
  notForZh: ["平价快消店", "儿童教育网", "数据报表台"],
  notForEn: ["Discount Stores", "Kids Education", "Dense BI Dashboards"],
  summaryZh:
    "以 100% 极致 #000000 纯黑暗房画布托举瑞典中画幅相机与光学镜头微距棚拍，全局坚持 0px 锐利直角、宽字距大写导航（2px+ tracking）与极细 1px 白框幽灵按钮，辅以金色日冕视觉打造博物馆级奢华光学美学。",
  summaryEn:
    "Uncompromising #000000 darkroom canvas framing Swedish medium-format cameras and prime lenses, defined by razor-sharp 0px corners, wide-tracked uppercase navigation, hairline 1px white ghost buttons, and solar-gold exhibition imagery.",
  openFontAlt: "Outfit + Inter + IBM Plex Mono",
  fonts: {
    display: "Tw Cen",
    body: "Outfit",
    mono: "IBM Plex Mono",
    tracking: "0.14em",
    serif: false
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "pure-black-medium-format-optical-showcase",
  ctaLabel: "Read More",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F4",
    elevated: "#FAFAFA",
    border: "#DCDCDC",
    ink: "#0A0A0A",
    muted: "#595959",
    accent: "#111111",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0A0A0A",
    elevated: "#161616",
    border: "#2C2C2C",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Maintain a pure #000000 darkroom background edge to edge so glass lens reflections and matte-black camera barrels dissolve seamlessly into the viewport.",
    "Enforce strict 0px architectural corners across every image frame, hairline button (`1px solid #FFFFFF`), and `STORE` header action — never round them into pills.",
    "Use wide letter-spacing (`0.14em`–`0.17em`) uppercase geometric sans headings (`Tw Cen` / `Outfit`) in crisp white to echo classic Swedish optical engraving.",
    "Stack full-bleed 100%-width product chapters vertically with zero card borders, shifting into balanced 2-column square editorial splits only for lens pairings and iconic photography."
  ],
  rulesZh: [
    "全局坚守 100% #000000 纯黑暗房底色，让镜头玻璃镀膜高光与哑光机身自然融入背景，营造沉浸式光学质感。",
    "所有画幅、1px 白线幽灵按钮与顶部 STORE 框严格维持 0px 锐利直角，绝不圆角化或胶囊化。",
    "标题与导航统一使用宽字距（0.14em–0.17em）大写几何无衬线字（开源平替 Outfit），呼应经典瑞典相机刻字气质。",
    "主力型号采用全幅纵向章节沉浸陈列，仅在镜头搭配与经典摄影展厅中切换为双列等分画廊。"
  ],
  antiAiRulesEn: [
    "NEVER soften pure #000000 black into washed-out purple-slate SaaS dark mode gradients.",
    "NEVER replace 0px hairline ghost buttons with glowing rounded pills or neon camera-lens flares.",
    "NEVER wrap medium-format camera photography inside padded card boxes with drop shadows.",
    "NEVER crowd product chapters with noisy badge stickers, countdown timers, or discount popups."
  ],
  antiAiRulesZh: [
    "严禁将纯正 #000000 暗房黑替换为发灰泛紫的廉价 SaaS 渐变暗色底。",
    "严禁把 0px 细线白框幽灵按钮改成发光大圆角胶囊或霓虹光学光斑。",
    "严禁把中画幅相机大片塞进带内边距与弥散阴影的圆角卡片盒子。",
    "严禁在影像展陈章节堆砌廉价促销角标、倒计时条或浮层弹窗。"
  ],
  scraped: hasselbladScrapedData
};
