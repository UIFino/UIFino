import type { CatalogBrandSpec } from "@/core/design-md";
import { airbyteScrapedData } from "./scraped";

export const airbyteSpec: CatalogBrandSpec = {
  id: "airbyte",
  slug: "airbyte.com",
  siteUrl: "https://airbyte.com",
  name: "Airbyte",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/airbyte/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="9.5" stroke="currentColor" stroke-width="2"/><path d="M9.5 17.5C11.2 12.5 14 9 18.5 9.5M12 19.5C14 15.5 16.5 13 20 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Open-Source Data Integration & AI Context",
  category: "Infra",
  tags: ["infra", "light", "indigo", "ascii-art", "monospace"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "靛紫字符网格"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Indigo ASCII Grid"],
  goodForZh: ["开源数据同步平台", "极客字符艺术官网", "浅色细线网格 B2B", "VPC 数据安全方案"],
  goodForEn: ["Open-Source ELT Platforms", "ASCII-Art DevTools", "Light Hairline-Grid B2B", "VPC Data Infrastructure"],
  notForZh: ["重暗黑光斑赛博站", "暖色复古杂志风", "花哨电商促销页"],
  notForEn: ["Heavy Dark Glow Sites", "Warm Vintage Blogs", "Flashy Retail Stores"],
  summaryZh:
    "在极净 #FFFFFF 细线网格画布上融合等宽极客语法与精致视觉创意：左侧以 64px Booton Hero 排出三行短句并在末行施以紫粉渐变（In your boundary.），搭配 #695EDF 靛紫全大写等宽按钮，右侧以淡紫 ASCII 字符艺术动态描绘数据安全边界，下方紧接 1px 单元格客户背书表。",
  summaryEn:
    "Crisp #FFFFFF hairline-grid canvas fusing developer monospace rigor with playful editorial craft—featuring a three-line 64px headline ending in a violet gradient, #695EDF uppercase mono buttons, and a signature lavender ASCII-art boundary graphic.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Booton Hero",
    body: "Booton",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "indigo-ascii-grid-infra-light",
  ctaLabel: "TRY IT FREE",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EEF0FF",
    border: "#E6E6E6",
    ink: "#000000",
    muted: "#666666",
    accent: "#695EDF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0E14",
    surface: "#161621",
    elevated: "#201F30",
    border: "#2E2C42",
    ink: "#FFFFFF",
    muted: "#A1A1B5",
    accent: "#7C72F0",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor the brand in bright #FFFFFF engineering whitespace structured by razor-thin 1px #E6E6E6 table grids.",
    "Use crisp uppercase monospace typography for top navigation, 8px #695EDF primary/outlined CTAs, and interactive PAUSE controls.",
    "Reserve the violet-magenta gradient strictly for the punchline phrase of the 64px hero headline while keeping surrounding ink pure #000000.",
    "Celebrate developer craft with lightweight lavender ASCII-art boundary visuals rather than bloated 3D stock graphics."
  ],
  rulesZh: [
    "以纯净 #FFFFFF 大留白与 1px #E6E6E6 建筑级表格细线构筑高度克制的开源基础设施秩序。",
    "顶栏链接、8px #695EDF 主次按钮与 PAUSE 开关统一采用全大写等宽字体，强化极客工具感。",
    "仅在 64px 三行首屏标题的最后一行点亮紫粉渐变，其余标题与正文保持纯黑 #000000 与中灰 #666666。",
    "使用轻盈克制的淡紫 ASCII 字符艺术表达数据边界概念，彻底告别笨重陈旧的 3D 管道插画。"
  ],
  antiAiRulesEn: [
    "NEVER invert Airbyte's crisp white ASCII-grid light identity into a dark neon-glow landing page.",
    "NEVER replace the bespoke lavender ASCII-art security boundary with generic 3D glossy cloud icons.",
    "NEVER apply heavy drop shadows or rounded bubbly pills to the flat 8px uppercase mono buttons.",
    "NEVER smear gradients across every heading—keep gradients exclusively on the single hero accent phrase."
  ],
  antiAiRulesZh: [
    "严禁把干净利落的纯白字符网格风改成暗黑霓虹发光 AI 模板。",
    "严禁把极具辨识度的淡紫 ASCII 字符画替换成平庸的 3D 发光云朵插画。",
    "严禁给扁平干练的 8px 全大写等宽按钮套上厚重阴影或臃肿胶囊圆角。",
    "严禁全页滥用紫粉渐变字，渐变仅限首屏最后一句点睛短语。"
  ],
  scraped: airbyteScrapedData
};
