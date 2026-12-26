import type { CatalogBrandSpec } from "@/core/design-md";
import { ngrokScrapedData } from "./scraped";

export const ngrokSpec: CatalogBrandSpec = {
  id: "ngrok",
  slug: "ngrok.com",
  siteUrl: "https://ngrok.com",
  name: "ngrok",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/ngrok/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 94 36" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M32.272 12.011c-1.298-1.466-2.904-2.205-4.812-2.205-1.176 0-2.26.233-3.255.7a7.995 7.995 0 0 0-2.581 1.906 9.205 9.205 0 0 0-1.715 2.853 9.773 9.773 0 0 0-.628 3.546c0 1.25.194 2.39.58 3.419.362.98.918 1.877 1.635 2.636A7.543 7.543 0 0 0 24 26.584c.965.41 2.025.617 3.176.617.522 0 1.005-.041 1.445-.116.439-.075.858-.2 1.26-.37.4-.175.79-.398 1.18-.664.385-.27.792-.612 1.21-1.018v4.353h-.005v.421h-5.33l-4.005 4.64v.798h15.037v-24.98h-5.697v1.746Zm-.014 7.979a4.25 4.25 0 0 1-.786 1.215 3.555 3.555 0 0 1-2.592 1.1 3.627 3.627 0 0 1-1.464-.292 3.508 3.508 0 0 1-1.166-.808 3.93 3.93 0 0 1-1.054-2.72c0-.519.097-1.006.298-1.457a3.77 3.77 0 0 1 .804-1.181 4.114 4.114 0 0 1 1.162-.808 3.484 3.484 0 0 1 2.817-.016c.448.19.844.463 1.181.81.336.347.6.743.804 1.194.202.452.298.95.298 1.493 0 .505-.104 1.005-.302 1.47m-16.261-7.708a6.173 6.173 0 0 0-2.06-1.602 4.875 4.875 0 0 0-.57-.22 6.383 6.383 0 0 0-.923-.216H8.383L5.697 13.39v-3.082H.002v16.61h5.695V15.712h5.35l.444-.01v11.214h5.697V16.528c0-.885-.084-1.674-.25-2.366a4.655 4.655 0 0 0-.941-1.877zm38.367-2.018h-6.213l-2.47 2.863v-2.864h-5.7v16.61h5.71l.004-11.117h4.144l4.526-5.26zm31.051 7.672 7.79-7.392v-.281H85.7l-5.975 5.991V0h-5.696v26.87h5.696v-6.766l6.262 6.763h7.663v-.316l-8.233-8.617zm-16.11-5.78a9.436 9.436 0 0 0-3.085-1.842 10.953 10.953 0 0 0-3.855-.664c-1.407 0-2.705.226-3.884.678a9.611 9.611 0 0 0-3.072 1.858 8.488 8.488 0 0 0-2.016 2.788 8.281 8.281 0 0 0-.722 3.449c0 1.362.24 2.596.722 3.707a8.52 8.52 0 0 0 2.002 2.862c.85.798 1.86 1.415 3.036 1.847 1.177.432 2.455.647 3.842.647 1.406 0 2.707-.215 3.919-.647 1.204-.431 2.24-1.04 3.098-1.833a8.583 8.583 0 0 0 2.031-2.816c.493-1.09.742-2.29.742-3.611 0-1.316-.244-2.52-.722-3.612a8.424 8.424 0 0 0-2.035-2.81Zm-3.558 7.864c-.2.461-.463.869-.786 1.215a3.573 3.573 0 0 1-2.592 1.1c-.502 0-.981-.096-1.434-.291a3.44 3.44 0 0 1-1.16-.809 4.155 4.155 0 0 1-.788-1.215 3.825 3.825 0 0 1-.297-1.537c0-.517.098-1.004.297-1.456.201-.451.46-.849.787-1.194a3.579 3.579 0 0 1 2.597-1.1c.502 0 .98.096 1.43.29.448.19.839.461 1.16.81.328.345.586.752.786 1.214.2.461.297.954.297 1.471 0 .538-.096 1.04-.297 1.502"/></svg>',
  platformLabel: "Web · API & AI Gateway",
  category: "Infra",
  tags: ["infra", "dark", "gateway", "hairline", "monochrome"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "黑曜微彩"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Charcoal Hairline"],
  goodForZh: ["API网关", "内网穿透", "零信任网络", "流量策略"],
  goodForEn: ["API Gateways", "Developer Ingress", "Zero-Trust Networking", "Traffic Policy Consoles"],
  notForZh: ["柔和轻生活", "儿童教育", "多图杂志"],
  notForEn: ["Soft Lifestyle", "Kids Education", "Photo Magazines"],
  summaryZh:
    "深曜石（#121212）与暗炭面板（#171717）交织的极简网关美学，配 1px #404040 细框、纯白反差胶囊按钮、72px 纤细展示大字以及仅在拓扑描边上克制点亮的珊瑚/青柠/天蓝语义微彩。",
  summaryEn:
    "Architectural #121212 obsidian and #171717 charcoal surfaces partitioned by 1px #404040 hairlines, inverse white pill CTAs, 72px light display type, and micro semantic coral/lime/sky route accents.",
  openFontAlt: "Plus Jakarta Sans + Space Grotesk + JetBrains Mono",
  fonts: {
    display: "Family",
    body: "Roobert",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "gateway-infra",
  ctaLabel: "Get started (for free)",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F4F7",
    border: "#D4D4D8",
    ink: "#121212",
    muted: "#52525B",
    accent: "#0369A1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121212",
    surface: "#171717",
    elevated: "#222222",
    border: "#404040",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#74D4FF",
    accentFg: "#0A1924"
  },
  rules: [
    "Keep >= 95% of viewport area in neutral dark obsidian (#121212) and charcoal (#171717) bounded strictly by flat 1px #404040 hairline borders.",
    "Use inverse solid white pill buttons (#FEFFFF fill, #000000 ink, 9999px radius) for primary actions so hierarchy relies on brightness contrast rather than loud brand floods.",
    "Restrict chromatic accents (sky #74D4FF, emerald #00D492, coral #FF6580, lime #B9F550) strictly to 1px 20%–30% opacity route outlines and tiny status labels.",
    "Pair airy 72px 400-weight display headings (Plus Jakarta Sans alt) with compact 12px uppercase JetBrains Mono nav links and YAML policy snippets."
  ],
  rulesZh: [
    "保持 95% 以上面积为 #121212 深曜石底与 #171717 暗炭灰卡，结构仅以 1px #404040 硬朗灰线清晰划分。",
    "主行动按钮采用高反差纯白全圆角胶囊（#FEFFFF 底配 #000000 黑字），用纯粹明暗对比取代浮夸霓虹大色块。",
    "彩色元素（天蓝 #74D4FF、翡翠 #00D492、珊瑚 #FF6580、青柠 #B9F550）仅克制出现在 20%–30% 透明细描边与路由状态标签上。",
    "72px 纤细 400 字重展示大标题（开源平替 Plus Jakarta Sans）搭配 12px 大写 JetBrains Mono 等宽导航与 YAML 流量规则。"
  ],
  antiAiRulesEn: [
    "NEVER paint full-bleed neon cyan-purple background washes across ngrok's disciplined #121212/#171717 canvas.",
    "NEVER put white text on #74D4FF sky accent buttons; always pair bright sky highlights with deep #0A1924 ink.",
    "NEVER drop the crisp 1px #404040 hairline borders in favor of heavy soft outer shadows on dark cards.",
    "NEVER replace concrete CLI commands, YAML Traffic Policy snippets, and endpoint telemetry with abstract 3D tunnel illustrations."
  ],
  antiAiRulesZh: [
    "严禁在 #121212 / #171717 克制暗灰画布上铺满青紫霓虹发光雾气渐变。",
    "严禁在 #74D4FF 亮天蓝强调按钮上使用白色文字，必须配 #0A1924 深海墨色保证高可读性。",
    "严禁去掉标志性 1px #404040 细线框而改用厚重弥散黑阴影堆叠层次。",
    "严禁用抽象 3D 隧道插画替代真实 CLI 命令、YAML 流量策略代码与实时端点状态。"
  ],
  scraped: ngrokScrapedData
};
