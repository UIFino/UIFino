import type { CatalogBrandSpec } from "@/core/design-md";
import { railwayScrapedData } from "./scraped";

export const railwaySpec: CatalogBrandSpec = {
  id: "railway",
  slug: "railway.com",
  siteUrl: "https://railway.com",
  name: "Railway",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/railway/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12c0 2.04.61 3.93 1.66 5.51h16.68A9.95 9.95 0 0 0 22 12c0-5.52-4.48-10-10-10Zm5.2 12.2H6.4a6.4 6.4 0 0 1 6.1-4.6h5.1c.26.75.4 1.56.4 2.4 0 .77-.12 1.51-.34 2.2h-.46ZM12 22c3.27 0 6.17-1.57 8-4H4c1.83 2.43 4.73 4 8 4Z"/></svg>',
  platformLabel: "Web · Full-Stack Cloud",
  category: "DevTools",
  tags: ["devtools", "dark", "serif", "violet", "infra"],
  shortTagsZh: ["桌面网站", "开发工具", "暮夜暗黑", "铁轨叙事"],
  shortTagsEn: ["Website", "DevTools", "Twilight Dark", "Rail Spine"],
  goodForZh: ["云部署站", "智能代理", "全栈平台", "按量定价"],
  goodForEn: ["Cloud Platforms", "Agent Infra", "Full-Stack PaaS", "Usage Pricing"],
  notForZh: ["纯白极简", "电商促销", "新闻门户"],
  notForEn: ["Pure-White Minimal", "Flash-Sale E-Commerce", "News Portals"],
  summaryZh:
    "暮夜紫黑基底（#13111C）融合手绘星空插画、54px IBM Plex Serif 人文衬线标题与贯穿全页的左侧铁轨叙事轴，以靛蓝/墨青/梅紫三色暗区与实景拓扑画布构建极具记忆点的云平台视觉。",
  summaryEn:
    "Twilight obsidian (#13111C) canvas uniting hand-illustrated night skies, 54px IBM Plex Serif headlines, a continuous left rail timeline spine, and live architecture canvases.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "IBM Plex Serif",
    body: "Inter",
    mono: "IBM Plex Mono",
    tracking: "-0.036em",
    serif: true
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 56, 88],
  archetype: "deploy-grid",
  ctaLabel: "Deploy →",
  light: {
    canvas: "#F7F7FA",
    surface: "#FFFFFF",
    elevated: "#EFEFF5",
    border: "#DCDCE6",
    ink: "#13111C",
    muted: "#5A586B",
    accent: "#6D3FC0",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#13111C",
    surface: "#1B1927",
    elevated: "#232033",
    border: "#33323E",
    ink: "#FFFFFF",
    muted: "#878593",
    accent: "#553F83",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Ground the primary dark experience in twilight #13111C rather than flat gray, differentiating lifecycle phases with subtle tinted dark bands (#1B2132 indigo, #1F2B2E teal, #251823 plum).",
    "Set hero (54px/500) and section (36px/400) headings in IBM Plex Serif (or Newsreader) paired with 20px Inter body copy for warm editorial authority.",
    "Anchor vertical page storytelling with a crisp 1px rail track spine on the left margin and authentic embedded architecture/observability panels.",
    "Keep primary CTAs solid dusk-violet (#553F83) with 8px radius and subtle 150ms brightness(1.1) hover feedback."
  ],
  rulesZh: [
    "以暮夜紫黑 #13111C 为主底板，用极克制的深靛（#1B2132）、深墨青（#1F2B2E）与深梅紫（#251823）区分构建、监控与扩缩章节。",
    "首屏（54px/500）与章节标题（36px/400）采用 IBM Plex Serif（平替 Newsreader）衬线体，正文搭配 20px Inter 增强云平台可读性。",
    "通过左侧贯穿式铁轨竖线串联页面叙事，内容区直接嵌入真实点阵拓扑画布与多维监控曲线，拒绝空洞概念图。",
    "主按钮保持 8px 圆角 #553F83 暮光紫，悬停仅做 150ms filter: brightness(1.1) 干脆提亮。"
  ],
  antiAiRulesEn: [
    "NEVER blast the #13111C twilight canvas with oversaturated neon magenta glows or rainbow gradients.",
    "NEVER replace the warm IBM Plex Serif headings with generic heavy geometric sans; the serif/infra contrast is Railway's signature.",
    "NEVER wrap embedded dashboard previews in loud glowing borders; frame them cleanly in #0D0C14 with 1px #33323E strokes.",
    "NEVER clutter the pricing hero with 5+ competing buttons; focus on the per-second usage curve and one clear violet CTA."
  ],
  antiAiRulesZh: [
    "严禁在暮夜紫黑底板上乱加高饱和霓虹紫粉发光阴影或彩虹渐变。",
    "严禁用粗重几何无衬线替代温暖的 IBM Plex Serif 衬线大标题，衬线与硬核运维画布的反差是核心辨识度。",
    "严禁给内嵌控制台预览加霓虹外框，必须采用 #0D0C14 深黑窗配 1px #33323E 细边。",
    "严禁在定价首屏堆砌多个同级主按钮，保持按秒计费阶梯图与单一醒目紫色行动钮。"
  ],
  scraped: railwayScrapedData
};
