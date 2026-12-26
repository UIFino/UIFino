import type { CatalogBrandSpec } from "@/core/design-md";
import { braintrustScrapedData } from "./scraped";

export const braintrustSpec: CatalogBrandSpec = {
  id: "braintrust",
  slug: "braintrust.dev",
  siteUrl: "https://www.braintrust.dev",
  name: "Braintrust",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/braintrust/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 173 27" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9.55176 0c1.50704.00001 2.72944 1.23684 2.72944 2.76172v2.76074c0 1.52488-1.2224 2.76171-2.72944 2.76172H8.1875V9.3584h1.36426c1.50694.00001 2.72944 1.2359 2.72944 2.7607v2.7618c0 1.5248-1.2225 2.7607-2.72944 2.7607H8.1875v1.0742h1.36426c1.50704 0 2.72944 1.2369 2.72944 2.7617v2.7608c0 1.5249-1.2224 2.7617-2.72944 2.7617H6.82227c-1.50687-.0002-2.72852-1.237-2.72852-2.7617v-1.917H2.72949C1.22244 22.3213 0 21.0845 0 19.5596v-2.7617c.000238-1.5247 1.22259-2.7608 2.72949-2.7608h1.36426v-1.0742H2.72949c-1.5069 0-2.729254-1.2361-2.72949-2.7608V7.44043c0-1.52489 1.22244-2.76172 2.72949-2.76172h1.36426V2.76172C4.09375 1.23697 5.3154.000222 6.82227 0zm9.40034 0c1.507.000155 2.7286 1.23693 2.7286 2.76172v1.91699h1.3652c1.5069.00024 2.7285 1.23698 2.7285 2.76172v2.76167c-.0002 1.5246-1.2218 2.7606-2.7285 2.7608h-1.3652v1.0742h1.3652c1.5067.0002 2.7283 1.2362 2.7285 2.7608v2.7617c0 1.5247-1.2216 2.7615-2.7285 2.7617h-1.3652v1.917c0 1.5248-1.2216 2.7615-2.7286 2.7617h-2.7294c-1.507-.0001-2.7286-1.2369-2.7286-2.7617v-2.7608c0-1.5248 1.2216-2.7616 2.7286-2.7617h1.3642v-1.0742h-1.3642c-1.507-.0001-2.7285-1.236-2.7286-2.7607v-2.7618c.0001-1.5247 1.2216-2.76062 2.7286-2.7607h1.3642V8.28418h-1.3642c-1.507-.00008-2.7286-1.23688-2.7286-2.76172V2.76172c0-1.52484 1.2216-2.761643 2.7286-2.76172zm55.5723 7.90918c3.4065 0 6.2295 1.97014 6.2295 5.58102v8.2061h1.9463v2.9551h-2.9199c-1.1678-.0001-2.0116-.821-2.0117-1.9698v-.5586c-.5191 1.5428-2.0434 2.8564-4.5088 2.8565-3.0171 0-5.58-1.8385-5.5801-5.0225 0-3.0528 1.8811-4.8915 5.9687-5.3183l3.7959-.3936v-1.1816c0-1.2474-.9084-2.3311-2.9199-2.3311-1.7192.0001-2.66.952-2.8223 2.0352h-3.4384c.3569-3.01985 3.1788-4.85833 6.2607-4.85842M134.956 18.2822c0 2.3964 1.427 3.5127 3.406 3.5127 1.947 0 3.374-1.1164 3.374-3.5127V8.2373h3.407v10.1113c-.001 4.661-3.277 6.6308-6.781 6.6309-3.536 0-6.813-1.9699-6.813-6.6641V8.2373h3.407zm19.581-10.37302c3.406.00013 5.871 2.13412 6.423 4.95702h-3.341c-.324-1.2145-1.46-2.1337-3.082-2.1338-1.719 0-2.628.8865-2.628 1.9697 0 3.1841 9.31.7552 9.311 7.1885 0 3.2169-2.887 5.0888-6.229 5.0889-3.374 0-6.489-1.9372-7.008-5.3184h3.407c.357 1.4444 1.784 2.4297 3.601 2.4297 1.59 0 2.92-.7224 2.92-2.0351 0-3.7094-9.344-.887-9.344-7.2881 0-2.82301 2.629-4.85842 5.97-4.85842M47.042 2.3291c4.412.00009 6.8779 2.72444 6.8779 6.10547 0 1.83823-.5844 3.61053-2.4336 4.56253 1.8817.8535 3.4717 2.7579 3.4717 5.1543 0 3.9719-2.7578 6.4999-7.04 6.5h-9.8623V2.3291zm19.2422 9.0928h-4.7686v13.2295h-3.4072v-13.459c0-1.70695.9735-2.95504 2.7578-2.9551h5.418zm22.5615 13.2295h-3.4062V8.2373h3.4062zM100.407 7.90918c3.309 0 5.776 2.49522 5.776 5.90922v10.833h-3.31V14.4092c0-2.0352-1.232-3.5449-3.2763-3.5449-2.1412 0-3.5039 1.5096-3.5039 3.5449v10.2422H92.751V8.2373h3.3095v1.8389c.8111-1.08323 2.0112-2.16688 4.3465-2.16702m13.94.32812h3.341v2.9551h-3.341v10.3398h3.082v3.1192h-3.244c-2.077 0-3.18-1.3791-3.18-3.086v-10.373h-2.53V8.2373h2.692V3.6416h3.18zm14.606 3.1846h-4.769v13.2295h-3.407v-13.459c0-1.70699.974-2.9551 2.758-2.9551h5.418zm39.777-3.1846h3.342v2.9551h-3.342v10.3398h3.082v3.1192h-3.244c-2.076-.0002-3.178-1.3792-3.178-3.086v-10.373h-2.532V8.2373h2.694V3.6416h3.178zm-94.9517 9.0938c-1.7842.1969-2.7578.9191-2.7578 2.4619.0002 1.4441 1.2013 2.33 2.8233 2.33 2.1085-.0002 3.6005-1.674 3.6005-3.9716v-1.1817zM41.5918 21.5h6.1641c2.2057-.0001 3.6326-1.0837 3.6328-3.3154 0-2.3962-1.5243-3.4472-3.6328-3.4473h-6.1641zm-.0332-9.8486h5.4834c1.9789-.0001 3.3086-.7548 3.3086-3.1182 0-2.36341-1.427-3.05268-3.3086-3.05273h-5.4834zm47.4492-5.94144h-3.6982V2.3291h3.6982z"/></svg>',
  platformLabel: "Web · AI Observability",
  category: "Infra",
  tags: ["infra", "light", "cobalt", "blush-pink", "evals"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "钴蓝撞腮粉"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Cobalt & Blush"],
  goodForZh: ["AI可观测", "模型评测台", "追踪分析", "开发平台"],
  goodForEn: ["AI Observability", "LLM Eval Suites", "Trace Platforms", "Agent Infra"],
  notForZh: ["极简黑白", "古典画册", "促销电商"],
  notForEn: ["Monochrome Print", "Classical Luxury", "Flash-Sale Retail"],
  summaryZh:
    "以纯白（#FFFFFF）与浅灰（#F3F4F6）为底座，大胆穿插电光钴蓝（#2C1FEA）、腮红粉（#F5AFD1）与深酒红（#651D31）实色色块章节，打造极具辨识度的现代 AI 评测与可观测平台美学。",
  summaryEn:
    "Pure white (#FFFFFF) and #F3F4F6 neutral modules punctuated by bold full-bleed electric cobalt (#2C1FEA), blush pink (#F5AFD1), and deep burgundy (#651D31) bands for unmistakable AI observability character.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "btSans",
    body: "Inter",
    mono: "ui-monospace",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px", "24px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "ai-observability",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F4F6",
    elevated: "#E9EBEF",
    border: "#E4E4E7",
    ink: "#000000",
    muted: "#52525C",
    accent: "#2C1FEA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0D12",
    surface: "#151720",
    elevated: "#1F2230",
    border: "#2C3042",
    ink: "#F4F4F5",
    muted: "#A1A1AA",
    accent: "#4E43F5",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Alternate clean white (#FFFFFF) and #F3F4F6 analytical workspaces with confident flat color-blocked narrative bands in #F5AFD1 blush pink, #651D31 burgundy, and #2C1FEA cobalt.",
    "Use solid electric cobalt (#2C1FEA) exclusively for 24px-radius primary pill actions, the brand wordmark, and the full-bleed footer canvas.",
    "Set H1 (60px) and H2 (48px) in light 400-weight grotesque type (Plus Jakarta Sans alt) with 1.00 tight leading so bold color blocks stay refined.",
    "Render trace spans, evaluation scores, and log IDs strictly in 12px JetBrains Mono with tabular numerals."
  ],
  rulesZh: [
    "在清爽的纯白（#FFFFFF）与浅灰（#F3F4F6）分析面板之间，大胆穿插腮红粉（#F5AFD1）、酒红（#651D31）与钴蓝（#2C1FEA）扁平撞色叙事章节。",
    "电光钴蓝（#2C1FEA）集中用于 24px 圆角主按钮、品牌字标与满幅底部行动页脚，保持强识别度。",
    "大标题（60px / 48px）坚持轻盈 400 字重几何无衬线体（开源平替 Plus Jakarta Sans）与 1.00 紧行高，中和撞色色块的张力。",
    "链路 Span、评测分数与日志字段统一采用 12px JetBrains Mono 等宽数字对齐。"
  ],
  antiAiRulesEn: [
    "NEVER wash out Braintrust's bold flat #2C1FEA cobalt, #F5AFD1 blush pink, and #651D31 burgundy bands into blurry pastel gradients.",
    "NEVER place faint pink text directly on #FFFFFF; pair #F5AFD1 blush strictly as a background surface beneath crisp #000000 or #651D31 ink.",
    "NEVER layer heavy soft drop-shadows over the clean flat 1px #E4E4E7 panels.",
    "NEVER replace real trace graphs, prompt eval scores, and failure-analysis diagrams with generic stock AI illustrations."
  ],
  antiAiRulesZh: [
    "严禁把标志性的高纯度扁平撞色（钴蓝 #2C1FEA / 腮粉 #F5AFD1 / 酒红 #651D31）糊成廉价渐变雾气。",
    "严禁在白底直接写浅粉色字，#F5AFD1 仅用作色块背景并搭配纯黑或深酒红高对比前景。",
    "严禁给简洁的 1px #E4E4E7 扁平评测卡添加臃肿弥散外阴影。",
    "严禁用空洞 AI 卡通插画替代真实 Trace 链路图、评测分数面板与故障归因流程图。"
  ],
  scraped: braintrustScrapedData
};
