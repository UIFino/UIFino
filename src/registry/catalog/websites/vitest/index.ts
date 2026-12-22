import type { CatalogBrandSpec } from "@/core/design-md";
import { vitestScrapedData } from "./scraped";

export const vitestSpec: CatalogBrandSpec = {
  id: "vitest",
  slug: "vitest.dev",
  siteUrl: "https://vitest.dev/guide/",
  name: "Vitest Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/vitest/cover.jpg",
  logoSvg:
    '<svg width="45" height="43" viewBox="0 0 45 43" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21.2659 42.2067C20.9342 42.797 20.163 42.965 19.6137 42.5665L0.465308 28.6398C0.172341 28.4265 0 28.0862 0 27.7243V10.939C0 10.0148 1.04907 9.48061 1.79657 10.0235L13.5088 18.541C14.6031 19.3381 16.1476 18.9999 16.8111 17.8215L26.5113 0.577439C26.7117 0.222001 27.0887 0.00012207 27.498 0.00012207H43.0726C43.9385 0.00012207 44.4836 0.932876 44.0592 1.68683L21.2659 42.2046V42.2067Z" fill="#22FF84"/><mask id="mask0_2002_17204" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="45" height="43"><path d="M21.2659 42.2066C20.9342 42.7968 20.163 42.9649 19.6137 42.5663L0.465308 28.6397C0.172341 28.4264 0 28.086 0 27.7241V10.9389C0 10.0147 1.04907 9.48049 1.79657 10.0233L13.5088 18.5409C14.6031 19.338 16.1476 18.9998 16.8111 17.8214L26.5113 0.577317C26.7117 0.221879 27.0887 0 27.498 0H43.0726C43.9385 0 44.4836 0.932754 44.0592 1.68671L21.2659 42.2044V42.2066Z" fill="black"/></mask><g mask="url(#mask0_2002_17204)"><g filter="url(#filter0_f_2002_17204)"><ellipse cx="14.0313" cy="3.39062" rx="14.0313" ry="3.39062" transform="matrix(-0.650066 0.759878 0.759879 0.650065 32.5093 -3.61884)" fill="#00CCC6"/></g><g filter="url(#filter1_f_2002_17204)"><ellipse cx="14.0313" cy="6.0868" rx="14.0313" ry="6.0868" transform="matrix(-0.588245 -0.808682 -0.808682 0.588246 16.1094 37.5068)" fill="#00CCC6"/></g><g filter="url(#filter2_f_2002_17204)"><ellipse cx="6.44313" cy="12.1953" rx="6.37416" ry="5.55082" transform="rotate(23.1293 6.44313 12.1953)" fill="#77FF00"/></g><g filter="url(#filter3_f_2002_17204)"><ellipse cx="40.7746" cy="15.9509" rx="5.61461" ry="24.5343" transform="rotate(23.1293 40.7746 15.9509)" fill="#77FF00"/></g><g filter="url(#filter4_f_2002_17204)"><ellipse cx="4.98534" cy="10.0691" rx="4.98534" ry="10.0691" transform="matrix(0.707107 -0.707107 -0.707107 -0.707107 39.4482 10.9414)" fill="#97FFE2"/></g></g><defs><filter id="filter0_f_2002_17204" x="7.29277" y="-10.8334" width="37.3432" height="40.1616" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="4.59556" result="effect1_foregroundBlur_2002_17204"/></filter><filter id="filter1_f_2002_17204" x="-15.8693" y="8.64781" width="37.6054" height="42.1854" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="4.59556" result="effect1_foregroundBlur_2002_17204"/></filter><filter id="filter2_f_2002_17204" x="-9.0041" y="-2.68275" width="30.8944" height="29.7561" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="4.59556" result="effect1_foregroundBlur_2002_17204"/></filter><filter id="filter3_f_2002_17204" x="20.6482" y="-15.9117" width="40.2528" height="63.7251" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="4.59556" result="effect1_foregroundBlur_2002_17204"/></filter><filter id="filter4_f_2002_17204" x="18.7156" y="-16.8414" width="34.2758" height="34.2754" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="4.59556" result="effect1_foregroundBlur_2002_17204"/></filter></defs></svg>',
  platformLabel: "Web · Developer documentation",
  category: "DevTools",
  tags: [
    "developer documentation",
    "testing",
    "type assertions",
    "navigation rails",
    "code samples",
    "API reference"
  ],
  shortTagsZh: ["测试文档", "三栏阅读", "代码标签", "类型断言"],
  shortTagsEn: ["Test guides", "Reading rails", "Code tabs", "Type assertions"],
  goodForZh: ["工具手册", "接口参考", "教程文档"],
  goodForEn: ["Tool manuals", "API references", "Getting started"],
  notForZh: ["品牌海报", "服饰货架", "实时行情"],
  notForEn: ["Brand campaigns", "Fashion retail", "Market tickers"],
  summaryZh:
    "这里收录的是 Vitest 文档入口和类型断言参考，不是营销首页。桌面左栏选章节、右栏跳页内标题，中间的代码与说明保持同宽；手机把两侧索引收进一条工具栏。实测为浅色，深色配色是适配值。文档源码为 MIT，截图、变动、作者与商标说明：https://uifino.com/catalog/vitest/ATTRIBUTION.txt。",
  summaryEn:
    "This reference covers the Vitest documentation portal and type assertion reference, not its marketing homepage. Chapter and in-page navigation flank a fixed-width reading column; mobile moves both indexes into a toolbar. Light was captured; the dark palette is an adaptation. MIT source, credits and capture notes: https://uifino.com/catalog/vitest/ATTRIBUTION.txt.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "APK Protocol",
    body: "Inter",
    mono: "KH Teka Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "three-rail-test-documentation",
  ctaLabel: "Getting Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F7",
    elevated: "#FFFFFF",
    border: "#E2E2E3",
    ink: "#3C3C43",
    muted: "#67676C",
    accent: "#008039",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#15161A",
    surface: "#1D2026",
    elevated: "#272A31",
    border: "#383C45",
    ink: "#E7E7EB",
    muted: "#A6A8B3",
    accent: "#72DC9E",
    accentFg: "#10251A"
  },
  rulesZh: [
    "桌面给长文留出 688px 的正文栏，左侧放章节树，右侧只列本页锚点；别让三栏争当正文。",
    "一级标题使用 APK Protocol 600 字重、32px／40px、-0.64px 字距，二级标题为 24px／32px；正文则为 Inter 16px／28px。",
    "把 npm、yarn、pnpm、bun、deno 放在同一代码块顶缘的标签行，并用绿色下划线区分当前命令。",
    "手机保留页首的菜单和页内提纲入口，章节上下页放在正文末尾；代码维持等宽排版，长行在代码区内滚动。"
  ],
  rules: [
    "Keep the desktop article at a measured 688px wide, with a chapter tree on the left and only in-page anchors on the right.",
    "Use APK Protocol 600 at 32px/40px and -0.64px tracking for the main title, 24px/32px for sections, and Inter 16px/28px for prose.",
    "Group npm, yarn, pnpm, bun and deno as tabs along the same code block; a green underline identifies the active command.",
    "On mobile keep menu and outline controls at the top and previous/next links after the article. Preserve monospace code and horizontal scrolling inside long code samples."
  ],
  antiAiRulesZh: [
    "不要把安装命令拆成五张卡片；同一任务的包管理器差异只占一行标签。",
    "不要给每个标题填满品牌绿。标题以深色为主，绿色留给链接、选中项和行内代码。",
    "不要用大幅插画或营销口号顶替参数签名。类型断言页先给运行时限制，再放签名和可核查的代码。",
    "不要把整页涂成一种提示色；绿色提示和浅黄色警告区分建议与容易误解的限制。"
  ],
  antiAiRulesEn: [
    "Do not split installer commands into five cards. Package manager differences belong in one tab row.",
    "Do not color every heading green. Use dark headings and reserve green for links, selected controls and inline code.",
    "Do not replace an API signature with an illustration or sales pitch. The type reference starts with a runtime caveat before examples.",
    "Do not give every notice the same color: a green tip and a pale yellow warning distinguish suggestions from caveats."
  ],
  scraped: vitestScrapedData
};
