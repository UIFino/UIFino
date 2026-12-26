import type { CatalogBrandSpec } from "@/core/design-md";
import { tailwindcssScrapedData } from "./scraped";

export const tailwindcssSpec: CatalogBrandSpec = {
  id: "tailwindcss",
  slug: "tailwindcss.com",
  siteUrl: "https://tailwindcss.com",
  name: "Tailwind CSS",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tailwindcss/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 167 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="#38BDF8" d="M17.183 0C12.6 0 9.737 2.291 8.59 6.873c1.719-2.29 3.723-3.15 6.014-2.577 1.307.326 2.242 1.274 3.275 2.324 1.685 1.71 3.635 3.689 7.894 3.689 4.582 0 7.445-2.291 8.591-6.872-1.718 2.29-3.723 3.15-6.013 2.576-1.308-.326-2.243-1.274-3.276-2.324C23.39 1.98 21.44 0 17.183 0ZM8.59 10.309C4.01 10.309 1.145 12.6 0 17.182c1.718-2.291 3.723-3.15 6.013-2.577 1.308.326 2.243 1.274 3.276 2.324 1.685 1.71 3.635 3.689 7.894 3.689 4.582 0 7.445-2.29 8.59-6.872-1.718 2.29-3.722 3.15-6.013 2.577-1.307-.327-2.242-1.276-3.276-2.325-1.684-1.71-3.634-3.689-7.893-3.689Z"/><path fill="currentColor" d="M51.547 8.688h-3v5.803c0 1.548 1.016 1.524 3 1.427v2.346c-4.015.483-5.611-.629-5.611-3.773V8.688H43.71V6.172h2.225V2.925l2.612-.774v4.021h2.998v2.516Zm11.43-2.516h2.61v12.092h-2.61v-1.741c-.92 1.28-2.346 2.055-4.233 2.055-3.288 0-6.021-2.78-6.021-6.36 0-3.603 2.733-6.36 6.021-6.36 1.886 0 3.313.774 4.233 2.032V6.172Zm-3.821 9.915c2.176 0 3.82-1.62 3.82-3.87 0-2.248-1.644-3.868-3.82-3.868-2.177 0-3.821 1.62-3.821 3.869s1.644 3.87 3.82 3.87ZM69.94 4.36a1.687 1.687 0 0 1-1.668-1.669c.002-.443.179-.868.491-1.18a1.662 1.662 0 0 1 2.354 0c.312.312.49.737.491 1.18 0 .895-.75 1.669-1.668 1.669Zm-1.306 13.905V6.172h2.612v12.092h-2.612Zm5.635 0V.609h2.611v17.654H74.27ZM93.834 6.172h2.757l-3.797 12.092h-2.563l-2.516-8.15-2.539 8.15h-2.563L78.816 6.172h2.757l2.346 8.343 2.54-8.343h2.49l2.514 8.343 2.37-8.343ZM99.83 4.36c-.92 0-1.669-.774-1.669-1.669.002-.443.18-.868.492-1.18a1.661 1.661 0 0 1 2.354 0c.313.312.49.737.492 1.18 0 .895-.75 1.669-1.669 1.669Zm-1.306 13.905V6.172h2.612v12.092h-2.612ZM110.52 5.858c2.708 0 4.643 1.838 4.643 4.982v7.423h-2.612v-7.158c0-1.838-1.064-2.804-2.708-2.804-1.717 0-3.071 1.015-3.071 3.482v6.48h-2.612V6.174h2.612V7.72c.798-1.257 2.103-1.862 3.748-1.862Zm17.024-4.522h2.612v16.927h-2.612v-1.741c-.918 1.282-2.345 2.055-4.231 2.055-3.289 0-6.022-2.78-6.022-6.36 0-3.603 2.733-6.36 6.022-6.36 1.886 0 3.313.774 4.231 2.032V1.336Zm-3.821 14.751c2.177 0 3.821-1.62 3.821-3.87 0-2.248-1.644-3.868-3.821-3.868-2.176 0-3.82 1.62-3.82 3.869s1.644 3.87 3.82 3.87Zm15.187 2.49c-3.651 0-6.384-2.78-6.384-6.36 0-3.602 2.733-6.359 6.384-6.359 2.37 0 4.426 1.233 5.393 3.12l-2.249 1.306c-.532-1.137-1.717-1.863-3.168-1.863-2.128 0-3.748 1.62-3.748 3.797 0 2.176 1.62 3.797 3.748 3.797 1.451 0 2.636-.75 3.216-1.863l2.249 1.282c-1.015 1.91-3.071 3.144-5.441 3.144Zm9.746-9.068c0 2.201 6.505.87 6.505 5.345 0 2.419-2.104 3.724-4.716 3.724-2.418 0-4.159-1.089-4.933-2.83l2.249-1.305c.387 1.088 1.355 1.74 2.684 1.74 1.161 0 2.056-.386 2.056-1.354 0-2.151-6.505-.942-6.505-5.27 0-2.274 1.959-3.701 4.425-3.701 1.983 0 3.628.92 4.474 2.515l-2.2 1.233c-.436-.943-1.283-1.378-2.274-1.378-.943 0-1.765.41-1.765 1.281Zm11.148 0c0 2.201 6.505.87 6.505 5.345 0 2.419-2.104 3.724-4.716 3.724-2.418 0-4.158-1.089-4.933-2.83l2.249-1.305c.387 1.088 1.354 1.74 2.684 1.74 1.161 0 2.056-.386 2.056-1.354 0-2.151-6.505-.942-6.505-5.27 0-2.274 1.959-3.701 4.426-3.701 1.982 0 3.627.92 4.473 2.515l-2.2 1.233c-.435-.943-1.282-1.378-2.273-1.378-.944 0-1.766.41-1.766 1.281Z"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "grid", "hairline", "blueprint", "sky"],
  shortTagsZh: ["桌面网站", "开发工具", "浅色主调", "工程标尺"],
  shortTagsEn: ["Website", "DevTools", "Light-First", "Blueprint Grid"],
  goodForZh: ["开发者官网", "框架文档站", "组件演示台", "技术博客页"],
  goodForEn: ["Framework Landing", "Technical Docs", "Live Code Sandboxes", "Engineering Blogs"],
  notForZh: ["奢华珠宝站", "复古画册页", "儿童绘本站"],
  notForEn: ["Luxury Jewelry", "Vintage Lookbooks", "Kids Storybooks"],
  summaryZh:
    "纯白画布两侧贯通 45° 斜线阴影工程边轨与 1px 贯穿准星网格，96px 400 字重紧字距标题上方标注等宽类名小字，同屏对照深色代码块与实时渲染卡片。",
  summaryEn:
    "Crisp white canvas framed by 45-degree hatched engineering rails and full-bleed 1px grid lines, pairing 96px light-weight headlines and monospace utility callouts with side-by-side dark code editors.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "IBM Plex Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "utility-grid-devtools",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8FAFC",
    elevated: "#F1F5F9",
    border: "#E2E8F0",
    ink: "#030712",
    muted: "#4B5563",
    accent: "#0EA5E9",
    accentFg: "#030712"
  },
  dark: {
    canvas: "#030712",
    surface: "#0B1120",
    elevated: "#1E293B",
    border: "#1E293B",
    ink: "#F8FAFC",
    muted: "#94A3B8",
    accent: "#38BDF8",
    accentFg: "#030712"
  },
  rules: [
    "Frame the 1360px central column with 1px `rgba(3,7,18,0.06)` structural grid rules and 45-degree diagonal hatched margin gutters running top-to-bottom.",
    "Set oversized H1 headlines at 96px in regular 400 weight (`line-height: 1.00`, `-0.05em` tight tracking) preceded by 12px `IBM Plex Mono` utility-class spec annotations.",
    "Use solid `#030712` full-pill (`9999px`) buttons for primary actions on light backgrounds, reserving `#0EA5E9` / `#38BDF8` sky cyan for inline code tokens, eyebrows, and focus rings.",
    "Pair every CSS capability card with a `#0F172A` dark code editor pane on one side and a live rendered UI specimen on the other."
  ],
  rulesZh: [
    "围绕 1360px 核心版心贯穿 1px 5% 透明度结构细线，并在左右留白边槽内铺设 45° 斜纹工程阴影带。",
    "主标题采用罕见的 96px 超大字号配 400 常规字重（行高 1.00、字距 -0.05em），标题正上方标注一行 12px IBM Plex Mono 真实类名标尺。",
    "浅色画布上的主按钮固定用 #030712 实心纯黑胶囊，天青品牌色（#0EA5E9 / #38BDF8）克制用于行内类名高亮、章节眉标与虚线角标框。",
    "每个特性便当格坚持「左暗色代码窗（#0F172A）+ 右实时卡片/P3 色阶」同屏对照，用结果直接证明工具能力。"
  ],
  antiAiRulesEn: [
    "NEVER apply heavy drop-shadows to outer section cards; define layout cells strictly with 1px full-bleed hairline grid borders and subtle inner padding.",
    "NEVER bold 96px hero headlines to 800/900 weight; Tailwind v4's signature editorial tension comes from 400 regular weight at massive scale with -0.05em tracking.",
    "NEVER place white text `#FFFFFF` on bright sky `#38BDF8` pills (fails WCAG contrast); pair bright sky surfaces with `#030712` ink or use `#030712` solid pills.",
    "NEVER fill feature sections with generic marketing icons alone; always show real HTML/CSS code alongside interactive-looking UI outputs."
  ],
  antiAiRulesZh: [
    "严禁给外层区块套用厚重弥散投影，全站空间秩序完全靠通栏 1px 细实线与斜纹工程边槽切分。",
    "严禁把 96px 超大主标题加粗成笨重的 800 黑体，保持 400 常规字重配 -0.05em 紧字距才是原站精髓。",
    "严禁在亮天青色（#38BDF8）按钮底上配纯白文字导致发虚，亮青色块必须配 #030712 深黑字，或直接采用纯黑实心胶囊主按钮。",
    "严禁只摆空洞的功能小图标，所有特性格必须同时呈现真实代码块与对应的可视化界面成品。"
  ],
  scraped: tailwindcssScrapedData
};
