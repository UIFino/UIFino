import type { CatalogBrandSpec } from "@/core/design-md";
import { solidjsScrapedData } from "./scraped";

export const solidjsSpec: CatalogBrandSpec = {
  id: "solidjs",
  slug: "solidjs.com",
  siteUrl: "https://www.solidjs.com",
  name: "SolidJS",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/solidjs/cover.webp",
  logoUrl: "/catalog/solidjs/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "ui-framework", "royal-blue", "geist", "diagrams"],
  shortTagsZh: ["开发工具", "前端框架", "皇家蓝调", "原理图解"],
  shortTagsEn: ["DevTools", "UI Library", "Royal Blue", "Diagrams"],
  goodForZh: ["框架官网页", "技术白皮书", "开发者文档", "性能对比页"],
  goodForEn: ["Framework Hubs", "Tech Docs", "Benchmarks", "Release Sites"],
  notForZh: ["奢华暗夜风", "美食博客页", "美妆电商站"],
  notForEn: ["Noir Luxury", "Food Blogs", "Beauty Retail"],
  summaryZh:
    "以皇家蓝（#0A4593）立体响应层首屏与巨型水印页脚首尾呼应，主体大面积采用纯净白（#FFFFFF）与冷雾灰（#F5F7FA）配 1px #DFE4EC 细框，结合 Geist / Geist Mono 与节点原理图精准传递无虚拟 DOM 架构之美。",
  summaryEn:
    "Bookends a crisp #FFFFFF and #F5F7FA technical body between a vivid #0A4593 royal-blue stacked-layer hero and monumental footer, pairing Geist / Geist Mono with clear fine-grained reactivity diagrams.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist Variable",
    body: "Geist Variable",
    mono: "Geist Mono Variable",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "16px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "royal-blue-geist-reactivity-diagrams-framework",
  ctaLabel: "Read the docs",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F7FA",
    elevated: "#FFFFFF",
    border: "#DFE4EC",
    ink: "#03152C",
    muted: "#4A5568",
    accent: "#0A4593",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B1220",
    surface: "#131D30",
    elevated: "#1B2942",
    border: "#2D3F5F",
    ink: "#F5F7FA",
    muted: "#A8B7CC",
    accent: "#6CA7FF",
    accentFg: "#0B1220"
  },
  rules: [
    "Pair a bold #0A4593 royal-blue hero and matching monumental footer around calm #FFFFFF and #F5F7FA documentation bands.",
    "Set oversized headlines (60–72px) in 650-weight Geist with tight -0.04em tracking matched with Geist Mono install and signal snippets.",
    "Illustrate architectural claims with crisp 1px #DFE4EC node-tree comparison diagrams instead of vague marketing abstractions.",
    "Keep button corners disciplined at 16px with solid royal-blue fills and zero murky drop shadows."
  ],
  rulesZh: [
    "用高辨识度的皇家蓝（#0A4593）首屏与巨型水印页脚首尾呼应，包裹纯净白与冷雾灰（#F5F7FA）技术正文。",
    "主标题采用 60–72px Geist 中粗字重与紧致 -0.04em 负字距，代码与安装命令统一使用 Geist Mono。",
    "用极简 1px #DFE4EC 细线节点图直白对比架构原理，杜绝空泛的装饰插画。",
    "行动按钮坚持克制的 16px 圆角实心皇家蓝风格，杜绝浑浊重阴影。"
  ],
  antiAiRulesEn: [
    "NEVER swap Solid's calm #0A4593 engineering blue for neon violet AI gradients.",
    "NEVER clutter crisp reactivity node diagrams with heavy drop shadows or glowing blur halos.",
    "NEVER mix decorative serif headlines into Geist's sharp geometric hierarchy.",
    "NEVER fill white documentation sections with noisy colorful background blobs."
  ],
  antiAiRulesZh: [
    "严禁用浮夸霓虹紫渐变替代沉稳精准的皇家蓝 #0A4593 体系。",
    "严禁给节点原理对比图堆叠厚重黑影或刺眼发光光晕。",
    "严禁在 Geist 锋利几何字阶中混入多余的花哨衬线体。",
    "严禁在纯净白技术正文区填塞杂乱彩色渐变气泡。"
  ],
  scraped: solidjsScrapedData
};
