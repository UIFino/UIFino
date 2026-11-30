import type { CatalogBrandSpec } from "@/core/design-md";
import { togetherAiScrapedData } from "./scraped";

export const togetherAiSpec: CatalogBrandSpec = {
  id: "together-ai",
  slug: "together.ai",
  siteUrl: "https://www.together.ai",
  name: "Together AI",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/together-ai/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9.5" cy="14" r="5" fill="currentColor" opacity="0.85"/><circle cx="18.5" cy="14" r="5" stroke="currentColor" stroke-width="2.2"/></svg>',
  platformLabel: "Web · AI Native Cloud & Open-Source Inference",
  category: "AI & LLM",
  tags: ["ai", "light", "sculptural-3d", "monospace-cta", "cloud"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "科研白3D雕塑"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Crisp White 3D Cloud"],
  goodForZh: ["AI 算力云官网", "纯白高反差科研站", "模型推理定价页", "锋利等宽按钮科技站"],
  goodForEn: ["AI Compute Clouds", "Research-Driven Light Sites", "Model Inference Portals", "Sharp Mono-CTA Tech Brands"],
  notForZh: ["沉重暗黑赛博页", "复古纸张衬线站", "低对比柔和粉彩站"],
  notForEn: ["Heavy Dark Cyberpunk", "Vintage Serif Blogs", "Low-Contrast Pastel Sites"],
  summaryZh:
    "以极度利落的纯白 #FFFFFF 科研画布承托黑灰双色 64px The Future 主标题（Build what's next / on the AI Native Cloud）与 2px 锐角纯黑全大写等宽按钮，右侧以高饱和珊瑚橙、钴蓝与紫罗兰 3D 丝带几何雕塑打破纯白单调，在学术权威与前沿云算力之间取得绝妙平衡。",
  summaryEn:
    "Sharp #FFFFFF research-cloud canvas uniting a 64px black-and-gray headline and crisp 2px black uppercase mono CTAs with a vibrant coral, cobalt, and violet 3D sculptural ribbon graphic.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "The Future",
    body: "The Future",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "8px", "9999px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "research-white-sculptural-cloud-light",
  ctaLabel: "GET API KEY",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F8FA",
    elevated: "#EEF1F6",
    border: "#E5E7EB",
    ink: "#000000",
    muted: "#6B7280",
    accent: "#0F6FFF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0E1015",
    elevated: "#181B24",
    border: "#262B38",
    ink: "#FFFFFF",
    muted: "#9CA3AF",
    accent: "#3B8BFF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Keep the canvas uncompromisingly crisp (#FFFFFF) so chromatic energy comes strictly from the sculptural 3D hero visual and sparse #0F6FFF / #C8F6F9 compute accents.",
    "Use two-tone 64px geometric display headlines splitting pure #000000 and medium gray #6B7280.",
    "Style all primary buttons as razor-sharp 2px pure #000000 uppercase monospace rectangles (GET API KEY) rather than rounded consumer pills.",
    "Present dense open-source model catalogs and per-million-token tables with clean tabular monospace precision."
  ],
  rulesZh: [
    "维持绝对洁净的 #FFFFFF 科研白底板，让全部色彩张力聚焦在右侧珊瑚/钴蓝 3D 几何雕塑与少量 #0F6FFF / #C8F6F9 算力强调色上。",
    "首屏 64px 几何主标用纯黑 #000000 与中灰 #6B7280 分行撞色，直观呈现主次叙事。",
    "所有核心行动键坚持 2px 锐利直角纯黑全大写等宽风格（GET API KEY），坚决避免圆润消费级胶囊按钮。",
    "开源模型目录与 Token 价目表严格使用等宽对齐数字与 1px 极细线表格呈现。"
  ],
  antiAiRulesEn: [
    "NEVER invert Together AI's crisp #FFFFFF research-cloud hero into a dark-mode neon-purple backdrop.",
    "NEVER soften the sharp 2px uppercase black monospace CTAs into glossy gradient pills.",
    "NEVER scatter rainbow colors across cards—keep UI chrome monochrome and let the hero sculpture carry the color.",
    "NEVER replace tabular monospace benchmark and pricing tables with vague marketing icons."
  ],
  antiAiRulesZh: [
    "严禁把干净锋利的 #FFFFFF 科研云首页倒置成俗套的暗黑紫光 AI 落地页。",
    "严禁把锐利的 2px 纯黑全大写等宽按钮软化成带渐变的圆角大胶囊。",
    "严禁在全页卡片上乱洒彩色背景，外围控件保持黑白单色以烘托主视觉雕塑。",
    "严禁把精准等宽的开源模型单价与基准表替换成空洞营销图标。"
  ],
  scraped: togetherAiScrapedData
};
