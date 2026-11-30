import type { CatalogBrandSpec } from "@/core/design-md";
import { ngrokScrapedData } from "./scraped";

export const ngrokSpec: CatalogBrandSpec = {
  id: "ngrok",
  slug: "ngrok.com",
  siteUrl: "https://ngrok.com",
  name: "ngrok",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/ngrok/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 94 36" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M32.272 12.011c-1.298-1.466-2.904-2.205-4.812-2.205-1.176 0-2.26.233-3.255.7a7.995 7.995 0 0 0-2.581 1.906 9.205 9.205 0 0 0-1.715 2.853 9.773 9.773 0 0 0-.628 3.546c0 1.25.194 2.39.58 3.419.362.98.918 1.877 1.635 2.636A7.543 7.543 0 0 0 24 26.584c.965.41 2.025.617 3.176.617.522 0 1.005-.041 1.445-.116.439-.075.858-.2 1.26-.37.4-.175.79-.398 1.18-.664.385-.27.792-.612 1.21-1.018v4.353h-.005v.421h-5.33l-4.005 4.64v.798h15.037v-24.98h-5.697v1.746Zm-.014 7.979a4.25 4.25 0 0 1-.786 1.215 3.555 3.555 0 0 1-2.592 1.1 3.627 3.627 0 0 1-1.464-.292 3.508 3.508 0 0 1-1.166-.808 3.93 3.93 0 0 1-1.054-2.72c0-.519.097-1.006.298-1.457a3.77 3.77 0 0 1 .804-1.181 4.114 4.114 0 0 1 1.162-.808 3.484 3.484 0 0 1 2.817-.016c.448.19.844.463 1.181.81.336.347.6.743.804 1.194.202.452.298.95.298 1.493 0 .505-.104 1.005-.302 1.47m-16.261-7.708a6.173 6.173 0 0 0-2.06-1.602 4.875 4.875 0 0 0-.57-.22 6.383 6.383 0 0 0-.923-.216H8.383L5.697 13.39v-3.082H.002v16.61h5.695V15.712h5.35l.444-.01v11.214h5.697V16.528c0-.885-.084-1.674-.25-2.366a4.655 4.655 0 0 0-.941-1.877zm38.367-2.018h-6.213l-2.47 2.863v-2.864h-5.7v16.61h5.71l.004-11.117h4.144l4.526-5.26zm31.051 7.672 7.79-7.392v-.281H85.7l-5.975 5.991V0h-5.696v26.87h5.696v-6.766l6.262 6.763h7.663v-.316l-8.233-8.617zm-16.11-5.78a9.436 9.436 0 0 0-3.085-1.842 10.953 10.953 0 0 0-3.855-.664c-1.407 0-2.705.226-3.884.678a9.611 9.611 0 0 0-3.072 1.858 8.488 8.488 0 0 0-2.016 2.788 8.281 8.281 0 0 0-.722 3.449c0 1.362.24 2.596.722 3.707a8.52 8.52 0 0 0 2.002 2.862c.85.798 1.86 1.415 3.036 1.847 1.177.432 2.455.647 3.842.647 1.406 0 2.707-.215 3.919-.647 1.204-.431 2.24-1.04 3.098-1.833a8.583 8.583 0 0 0 2.031-2.816c.493-1.09.742-2.29.742-3.611 0-1.316-.244-2.52-.722-3.612a8.424 8.424 0 0 0-2.035-2.81Zm-3.558 7.864c-.2.461-.463.869-.786 1.215a3.573 3.573 0 0 1-2.592 1.1c-.502 0-.981-.096-1.434-.291a3.44 3.44 0 0 1-1.16-.809 4.155 4.155 0 0 1-.788-1.215 3.825 3.825 0 0 1-.297-1.537c0-.517.098-1.004.297-1.456.201-.451.46-.849.787-1.194a3.579 3.579 0 0 1 2.597-1.1c.502 0 .98.096 1.43.29.448.19.839.461 1.16.81.328.345.586.752.786 1.214.2.461.297.954.297 1.471 0 .538-.096 1.04-.297 1.502"/></svg>',
  platformLabel: "Web · Unified Ingress & AI Gateway",
  category: "Infra",
  tags: ["infra", "dark", "serif", "mono", "gateway"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "暗炭衬线等宽"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Charcoal Serif & Mono"],
  goodForZh: ["API 与 AI 网关", "零信任网络隧道", "开发者基础设施", "暗黑编辑感产品官网"],
  goodForEn: ["API & AI Gateways", "Zero-Trust Ingress", "Developer Infra", "Editorial Dark Dev Sites"],
  notForZh: ["高饱和童趣应用", "暖米白生活电商", "密集多色运营专题"],
  notForEn: ["Playful Consumer Apps", "Warm Retail Stores", "Loud Promo Microsites"],
  summaryZh:
    "在深炭黑（#111111）与暗石墨（#181818）画布上大胆混搭 72px Family 编辑感衬线大字、Roobert 几何正文与 12px 全大写 JetBrains Mono 顶栏；纯白高对比胶囊主按钮配微光晕，以琥珀金（#E5A024）与翠绿（#22C58B）精准区分 AI Gateway 与通用网关两条产品线。",
  summaryEn:
    "Deep #111111 charcoal and #181818 graphite surfaces pairing 72px Family editorial serif headlines, Roobert sans copy, and 12px uppercase JetBrains Mono nav labels—punctuated by luminous white pill CTAs and amber (#E5A024) / emerald (#22C58B) dual-gateway accents.",
  openFontAlt: "Newsreader + Space Grotesk + JetBrains Mono",
  fonts: {
    display: "Family",
    body: "Roobert",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-gateway-dark",
  ctaLabel: "GET STARTED (FOR FREE)",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#DCDCDC",
    ink: "#111111",
    muted: "#5C5C5C",
    accent: "#16A373",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111111",
    surface: "#181818",
    elevated: "#242424",
    border: "#3F3F3F",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#22C58B",
    accentFg: "#111111"
  },
  rules: [
    "Pair 72px / 48px Family (or Newsreader) regular-weight editorial serifs with 12px uppercase JetBrains Mono navigation and micro-labels on a pure #111111 charcoal ground.",
    "Build architecture modules from #181818 dark graphite cards with crisp 1px #3F3F3F borders and 12px corners, never muddy drop shadows.",
    "Keep primary conversion buttons pure white (#FFFFFF) pills with #111111 monospace uppercase labels and only a whisper-soft iridescent halo.",
    "Restrict chromatic color to product-line coding: amber #E5A024 for AI Gateway badges/streams and emerald #22C58B for Universal Gateway traffic flows."
  ],
  rulesZh: [
    "在 #111111 纯暗炭画布上以 72px / 48px 常规字重编辑感衬线标题（Family / Newsreader）碰撞 12px 全大写 JetBrains Mono 等宽导航与微标签。",
    "产品架构区统一采用 #181818 暗石墨卡片、1px #3F3F3F 清晰结构线与 12px 圆角，杜绝浑浊厚重阴影。",
    "主转化按钮坚持纯白（#FFFFFF）9999px 全胶囊配 #111111 等宽大写文字，外围仅保留极轻虹彩微光。",
    "彩色信号严格服务于双产品线识别：琥珀金 #E5A024 标记 AI Gateway，翠绿 #22C58B 标记通用 Gateway。"
  ],
  antiAiRulesEn: [
    "NEVER replace the 400-weight editorial serif display typography with heavy bold Inter; the calm serif contrast is ngrok's signature identity.",
    "NEVER paint buttons in loud neon purple or cyan; ngrok relies on austere #FFFFFF pills against #111111 charcoal.",
    "NEVER mix amber and emerald haphazardly on decorative elements; each hue strictly designates a specific gateway product track.",
    "NEVER drop the uppercase JetBrains Mono micro-typography on nav links, tags, and CTA labels."
  ],
  antiAiRulesZh: [
    "严禁用粗体几何无衬线替代 400 字重编辑感衬线主标题，克制的衬线张力是 ngrok 的核心辨识度。",
    "严禁把纯白胶囊主按钮改成霓虹紫或亮蓝渐变，全站动作键必须坚持黑底纯白的高反差极简策略。",
    "严禁把琥珀金与翠绿色随意用作装饰色块，双色仅用于区分 AI Gateway 与通用 Gateway 两大架构分支。",
    "严禁省略导航、分类标与主按钮中的全大写 JetBrains Mono 等宽微排版。"
  ],
  scraped: ngrokScrapedData
};
