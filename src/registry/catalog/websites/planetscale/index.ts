import type { CatalogBrandSpec } from "@/core/design-md";
import { planetscaleScrapedData } from "./scraped";

export const planetscaleSpec: CatalogBrandSpec = {
  id: "planetscale",
  slug: "planetscale.com",
  siteUrl: "https://planetscale.com",
  name: "PlanetScale",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/planetscale/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none"><path fill="currentColor" d="M0 20C0 8.954 8.954 0 20 0c8.121 0 15.112 4.84 18.245 11.794l-26.45 26.45a20 20 0 0 1-3.225-1.83L24.984 20H20L5.858 34.142A19.94 19.94 0 0 1 0 20M39.999 20.007 20.006 40c11.04-.004 19.99-8.953 19.993-19.993"/></svg>',
  platformLabel: "Web · Sharded DB Cloud",
  category: "DevTools",
  tags: ["devtools", "light", "brutalist", "monospace", "sharp"],
  shortTagsZh: ["等宽粗犷", "零圆角框", "白皮书风", "ASCII图"],
  shortTagsEn: ["Monospace Brutalist", "Zero Radius", "Whitepaper", "ASCII Art"],
  goodForZh: ["硬核引擎", "白皮书站", "基准测试", "极客文档"],
  goodForEn: ["Database Engines", "Technical Manifestos", "Benchmark Sites", "RFC Docs"],
  notForZh: ["视觉画廊", "奢侈品牌", "情感社交"],
  notForEn: ["Visual Galleries", "Luxury Brands", "Social Feeds"],
  summaryZh:
    "反 SaaS 套路的纯等宽粗犷主义工程站：99.3% #FAFAFA 纸白画布、全站 16px ui-monospace 字阶、0px 直角国际橙（#F35815）行动钮、1px 徽标方格与 ASCII 虚线框页脚，让技术本身说话。",
  summaryEn:
    "Anti-SaaS monospace brutalist engineering aesthetic: 99.3% #FAFAFA paper canvas, uniform 16px ui-monospace typography, 0px #F35815 orange CTAs, 1px tables, and ASCII box-drawing diagrams.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "ui-monospace",
    body: "ui-monospace",
    mono: "ui-monospace",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["0px", "0px", "0px", "0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "schema-console",
  ctaLabel: "Get in touch",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#414141",
    ink: "#000000",
    muted: "#414141",
    accent: "#F35815",
    accentFg: "#111111"
  },
  dark: {
    canvas: "#111111",
    surface: "#181818",
    elevated: "#222222",
    border: "#3D3D3D",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#F35815",
    accentFg: "#111111"
  },
  rules: [
    "Enforce strict 0px border-radius across every button, tab, table cell, input, and callout box—zero rounded pills or soft shadows.",
    "Use a unified 16px monospace type scale (ui-monospace / IBM Plex Mono) across headlines, prose, and diagrams, establishing hierarchy through 700 weight, underlines, and #F35815 left ticks.",
    "Maintain >= 98% #FAFAFA paper-white canvas with #414141 ink and #0B6EC5 classic hyperlinks; reserve #FBCA00 strictly for the top release strip and #F35815 strictly for primary CTAs.",
    "Draw architecture schematics, dividers, and footer grids using crisp 1px borders and authentic ASCII box-drawing characters."
  ],
  rulesZh: [
    "所有按钮、标签、表单控件与表格严格执行 0px 零圆角与零阴影，绝不出现胶囊按钮或玻璃拟态卡片。",
    "全站标题、正文与架构图统一采用 16px 等宽字体（ui-monospace / 平替 IBM Plex Mono），依靠 700 加粗、下划线与左侧橙色竖线建立层级。",
    "保持 98% 以上 #FAFAFA 纸白画布配 #414141 炭灰字与 #0B6EC5 经典蓝超链，#FBCA00 仅用于顶条公告，#F35815 仅用于主行动钮与悬停高亮。",
    "系统拓扑图、章节分隔与五列页脚优先使用 1px 细格与真实 ASCII 字符框线，强化极客白皮书质感。"
  ],
  antiAiRulesEn: [
    "NEVER add rounded corners (border-radius > 0), soft drop shadows, or glassmorphism cards—that destroys the brutalist RFC identity.",
    "NEVER inflate the H1 into a 72px gradient marketing banner; disciplined 16px bold monospace is the deliberate signature.",
    "NEVER replace ASCII architecture diagrams or plain-text pricing.md SQL callouts with glossy 3D isometric graphics.",
    "NEVER mix decorative display fonts into the body; keep the entire page authentically monospaced."
  ],
  antiAiRulesZh: [
    "严禁添加任何大于 0px 的圆角、模糊阴影或毛玻璃卡片，直角 1px 细线是全站灵魂。",
    "严禁把首屏强改成 72px 渐变大标题，克制的 16px 加粗等宽工程宣言才是其辨识度核心。",
    "严禁用花哨 3D 等距插画替代真实 ASCII 字符架构图与可 SQL 查询的价目说明框。",
    "严禁混入花体展示字体破坏全站等宽对齐网格。"
  ],
  scraped: planetscaleScrapedData
};
