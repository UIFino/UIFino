import type { CatalogBrandSpec } from "@/core/design-md";
import { codeSandboxScrapedData } from "./scraped";

export const codeSandboxSpec: CatalogBrandSpec = {
  id: "codesandbox",
  slug: "codesandbox.io",
  siteUrl: "https://sandpack.codesandbox.io/docs/guides/ssr",
  name: "CodeSandbox Sandpack",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/codesandbox/cover.jpg",
  logoSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"uifino-sandpack-mark\" fill=\"none\" viewBox=\"0 0 61 75\"><style>.uifino-sandpack-mark{color:#090909}html[data-theme=\"dark\"] .uifino-sandpack-mark{color:#FFFFFF}</style><path clip-rule=\"evenodd\" d=\"M54.675 19.806H33.51V68.35h21.165V19.806Zm-26.99-5.826v60.195H60.5V13.98H27.684Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path clip-rule=\"evenodd\" d=\"M27.49 5.825H6.325V54.37H27.49V5.825ZM.5 0v60.194h32.816V0H.5Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/></svg>",
  platformLabel: "Web · Sandpack Docs",
  category: "DevTools",
  tags: [
    "Documentation",
    "Code examples",
    "Browser coding toolkit"
  ],
  shortTagsZh: [
    "代码示例",
    "三栏文档",
    "移动索引"
  ],
  shortTagsEn: [
    "Code examples",
    "Three-column docs",
    "Mobile navigation"
  ],
  goodForZh: [
    "技术手册",
    "代码文档",
    "迁移指南"
  ],
  goodForEn: [
    "Technical guides",
    "Code docs",
    "Migration notes"
  ],
  notForZh: [
    "云端工作台",
    "账户登录",
    "营销活动"
  ],
  notForEn: [
    "Cloud dashboard",
    "Account login",
    "Marketing"
  ],
  summaryZh: "CodeSandbox 的开源 Sandpack 文档选页，不是商业 IDE。三栏文档桌面并排，手机折起两侧栏；示例仅作为代码文字浏览。独立标只识别原项目来源。归因：/catalog/codesandbox/ATTRIBUTION.txt。",
  summaryEn: "Selected docs for CodeSandbox’s open-source Sandpack toolkit, not the commercial IDE. Three desktop columns become a narrow article with collapsed menus. Examples were viewed as code only. Original project source identification; attribution: /catalog/codesandbox/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "Source monospace system stack",
    tracking: "-0.05em for the H1",
    serif: false
  },
  radiusScale: [
    "0px",
    "4.25px",
    "6px",
    "8.5px"
  ],
  defaultRadius: "4.25px",
  spacingScale: [
    4,
    8.5,
    17,
    25.5,
    34,
    42.5
  ],
  archetype: "three-column-code-documentation",
  ctaLabel: "Quickstart",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#F3F4F6",
    border: "#E5E7EB",
    ink: "#0E0E0E",
    muted: "#4B5563",
    accent: "#006B28",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#151515",
    surface: "#222222",
    elevated: "#272727",
    border: "#454545",
    ink: "#F7F7F7",
    muted: "#B8B8B8",
    accent: "#6FEC5B",
    accentFg: "#090909"
  },
  rulesZh: [
    "桌面左栏宽 272px，正文内宽 828px；目录不借用正文列。",
    "390px 的正文两侧各留 25.5px，不固定显示左右索引。",
    "顶端 4px 绿线是识别提示；不把正文顶部留白并入导航。",
    "正文标题桌面 59.5px，手机 51px；代码和正文靠字重及细分隔区分。"
  ],
  rules: [
    "Keep the 272px desktop rail distinct from the 828px inner article width.",
    "At 390px use the native collapsed rails and the 25.5px article insets.",
    "Keep the 4px green accent distinct from the real article-top spacing.",
    "The page title is 59.5px on desktop and 51px on mobile; use fine rules and type hierarchy for code."
  ],
  antiAiRulesZh: [
    "别把教程改绘成商业 IDE 或补画保存、账户控件。",
    "不要把静态示例描述成已在线运行或真实用户代码。",
    "原文的行长由代码框负责，不把移动整页裁成桌面长图。",
    "别给文档留白补摄影、色块或悬浮机器人。"
  ],
  antiAiRulesEn: [
    "Do not redraw the docs as the commercial IDE or invent account controls.",
    "Do not claim examples ran online or contain user code; the sampled pages were static.",
    "Preserve the native code pane overflow instead of cropping the desktop layout to make a phone image.",
    "Do not decorate the native reading whitespace with invented photos, panels, or assistant characters."
  ],
  scraped: codeSandboxScrapedData
};
