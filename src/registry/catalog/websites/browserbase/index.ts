import type { CatalogBrandSpec } from "@/core/design-md";
import { browserbaseScrapedData } from "./scraped";

export const browserbaseSpec: CatalogBrandSpec = {
  id: "browserbase",
  slug: "browserbase.com",
  siteUrl: "https://www.browserbase.com",
  name: "Browserbase",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/browserbase/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 255 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M41 9.002H7.5v31H41z" fill="#FFFFFF"/><path d="M27.792 29.224h-7v-1.75h7zM27.792 21.55h-7V19.8h7z" fill="#FF4500"/><path clip-rule="evenodd" d="M50 50H0V0h50zM13.861 36.954H32.17l4.145-4.145v-4.836l-3.455-3.455 2.764-2.763v-4.491l-4.146-4.145H13.862z" fill="#FF4500" fill-rule="evenodd"/><path d="M63.5 36.63V13.808h7.852a5.854 5.854 0 0 1 5.885 5.867v1.305c0 1.498-.554 2.9-1.503 3.914a5.89 5.89 0 0 1 2.16 4.563v1.305a5.854 5.854 0 0 1-5.885 5.868zm3.268-3.259h5.234c1.475 0 2.618-1.139 2.618-2.61v-1.304c0-1.47-1.143-2.61-2.618-2.61h-5.234zm0-9.782h4.576c1.475 0 2.618-1.139 2.618-2.609v-1.305c0-1.47-1.143-2.61-2.618-2.61h-4.576zM81.278 36.629v-16.61h3.253v2.51l3.68-2.51h.944c2.998 0 5.472 2.607 5.472 5.861v1.303h-3.253V25.88c0-1.434-.91-2.606-2.212-2.606h-.297l-4.327 2.895v10.452h-3.253zM102.581 36.629c-3.255 0-5.863-2.572-5.863-5.833V25.88a5.84 5.84 0 0 1 5.863-5.86h2.607a5.84 5.84 0 0 1 5.863 5.86v4.916c0 3.254-2.607 5.833-5.863 5.833zm-2.607-5.826c0 1.468 1.138 2.537 2.607 2.571h2.607c1.47 0 2.608-1.11 2.608-2.572v-4.915c0-1.469-1.138-2.606-2.608-2.606h-2.607a2.574 2.574 0 0 0-2.607 2.606zM116.976 36.629l-3.095-9.122v-7.488h3.253v6.516l1.627 5.178 2.771-8.763h2.667l2.764 8.763 1.627-5.178V20.02h3.253v7.487l-3.095 9.122h-2.77l-3.123-7.784-3.122 7.784h-2.771zM139.932 36.629c-3.16 0-5.505-2.055-5.505-4.82v-.648h3.256v.648c0 1.041.849 1.793 2.249 1.793h2.967c1.531 0 2.283-.62 2.283-1.565 0-3.682-10.527-1.303-10.527-7.619 0-2.64 2.117-4.398 5.215-4.398h2.801c2.932 0 5.215 2.116 5.215 4.853v.297h-3.256v-.297c0-1.04-.814-1.827-1.952-1.827h-2.801c-1.366 0-1.952.552-1.952 1.365 0 2.641 10.527.98 10.527 7.619 0 2.737-2.249 4.591-5.54 4.591h-2.966zM156.898 36.629c-3.228 0-5.862-2.669-5.862-5.895V25.88a5.86 5.86 0 0 1 5.862-5.86h2.608a5.835 5.835 0 0 1 5.862 5.536v3.516h-11.077v1.662a2.614 2.614 0 0 0 2.607 2.606h2.608a2.614 2.614 0 0 0 2.607-2.606v-.325h3.255v.325c0 3.226-2.607 5.895-5.862 5.895zm-2.607-10.156h7.822v-.586a2.57 2.57 0 0 0-2.607-2.606h-2.608a2.59 2.59 0 0 0-2.607 2.606zM168.936 36.629v-16.61h3.253v2.51l3.68-2.51h.944c2.998 0 5.472 2.607 5.472 5.861v1.303h-3.253V25.88c0-1.434-.91-2.606-2.212-2.606h-.29l-4.327 2.895v10.452h-3.253zM190.89 36.63l-2.704-1.827v1.828h-3.256V13.5h3.256v8.337l2.704-1.827h2.51a5.857 5.857 0 0 1 5.863 5.861v4.89c0 3.227-2.642 5.861-5.863 5.861h-2.51zm-2.704-5.765 3.711 2.51h1.496a2.614 2.614 0 0 0 2.608-2.606v-4.89a2.614 2.614 0 0 0-2.608-2.606h-1.496l-3.711 2.51zM208.104 36.629c-3.242 0-5.888-2.641-5.888-5.86V25.88c0-3.254 2.653-5.86 5.888-5.86h2.521l2.716 1.827v-1.828h3.269v16.61h-3.269V34.8l-2.716 1.828zm-2.619-5.86a2.62 2.62 0 0 0 2.619 2.605h1.503l3.727-2.51v-5.08l-3.727-2.51h-1.503a2.62 2.62 0 0 0-2.619 2.606zM225.376 36.629c-3.16 0-5.505-2.055-5.505-4.82v-.648h3.256v.648c0 1.041.848 1.793 2.249 1.793h2.966c1.532 0 2.284-.62 2.284-1.565 0-3.682-10.528-1.303-10.528-7.619 0-2.64 2.118-4.398 5.216-4.398h2.801c2.932 0 5.215 2.116 5.215 4.853v.297h-3.256v-.297c0-1.04-.814-1.827-1.952-1.827h-2.801c-1.366 0-1.953.552-1.953 1.365 0 2.641 10.528.98 10.528 7.619 0 2.737-2.249 4.591-5.54 4.591h-2.966zM242.342 36.629c-3.228 0-5.863-2.669-5.863-5.895V25.88a5.86 5.86 0 0 1 5.863-5.86h2.607a5.837 5.837 0 0 1 5.863 5.536v3.516h-11.077v1.662a2.613 2.613 0 0 0 2.607 2.606h2.607a2.614 2.614 0 0 0 2.608-2.606v-.325h3.255v.325c0 3.226-2.607 5.895-5.863 5.895zm-2.607-10.156h7.822v-.586c0-1.469-1.138-2.606-2.608-2.606h-2.607a2.59 2.59 0 0 0-2.607 2.606z" fill="currentColor"/></svg>',
  platformLabel: "Web · Headless Browser Cloud for AI",
  category: "AI & LLM",
  tags: ["ai", "light", "orange", "browser", "agents", "devtools"],
  shortTagsZh: ["桌面网站", "人工智能", "纯白烈焰橙", "浏览器智能"],
  shortTagsEn: ["Website", "AI & LLM", "White & Orange", "Browser Cloud"],
  goodForZh: ["AI代理平台", "开发者官网", "API定价页", "更新日志站"],
  goodForEn: ["Agent Infra", "Dev Platforms", "API Pricing", "Changelogs"],
  notForZh: ["美妆零售站", "严肃政务网", "暗黑游戏页"],
  notForEn: ["Beauty Retail", "Gov Portals", "Game Sites"],
  summaryZh:
    "以纯净白底（#FFFFFF / 77.4%）与冰蓝细边框（#C5D3E8）构建严谨工程师官网，首屏融入醒目的明黄色山脉插画与纯黑胶囊按钮，页脚则以整块标志性国际橙（#FF4500 / 6.6%）与超大白色 B 字收尾，极具辨识度。",
  summaryEn:
    "Crisp white editorial grid (#FFFFFF, 77.4%) etched with ice-blue #C5D3E8 borders, dramatic mountain peak artwork, pure black 99px pill CTAs, and an unmistakable full-bleed #FF4500 orange sitemap footer across home, pricing, changelog, and sign-in.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "gtPlanar",
    body: "plain",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "16px", "99px"],
  defaultRadius: "99px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "swiss-orange-white-agent-browser-cloud",
  ctaLabel: "Get a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8FAFC",
    elevated: "#E2E9F3",
    border: "#C5D3E8",
    ink: "#000000",
    muted: "#545861",
    accent: "#C93500",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0F12",
    surface: "#16181D",
    elevated: "#21252D",
    border: "#343A46",
    ink: "#F6F7F9",
    muted: "#9AA3B2",
    accent: "#FF632B",
    accentFg: "#1A0700"
  },
  rules: [
    "Anchor body chapters on clean #FFFFFF (77%+) and pale #F8FAFC surfaces bordered with crisp 1px #C5D3E8 ice-blue structural frames.",
    "Deploy signature international orange (#FF4500) fearlessly on the brand mark and full-bleed closing footer, keeping light-mode text buttons AA-safe (#C93500).",
    "Pair compact 99px pure-black primary pill CTAs (#000000 / #FFFFFF) with geometric medium-weight headlines (45px H2, Space Grotesk fallback).",
    "Integrate illustrated mountain horizons and crisp UI browser mockups directly inside the structured 1312px grid."
  ],
  rulesZh: [
    "正文保持 77% 以上纯白（#FFFFFF）与冷白（#F8FAFC）底板，配合 1px 冰蓝（#C5D3E8）结构细线框构建秩序感。",
    "标志性国际橙（#FF4500）大胆用于品牌徽标与满宽页脚；浅底文字按钮采用合规深橙 #C93500 确保 AA 对比。",
    "主行动按钮采用 99px 纯黑胶囊（#000000），与 45px 几何无衬线标题（开源平替 Space Grotesk）形成干练张力。",
    "将手绘山脉插画与无头浏览器交互样机紧密镶嵌于 1312px 网格内，兼顾工程感与故事性。"
  ],
  antiAiRulesEn: [
    "NEVER swap Browserbase's bright Swiss-white + #FF4500 orange identity for generic dark purple-blue AI slop.",
    "NEVER put white text over bright #FF632B orange pills on dark themes — pair bright orange with #1A0700 dark ink.",
    "NEVER drop the full-bleed orange footer featuring the monumental white B emblem.",
    "NEVER replace crisp 1px #C5D3E8 hairline dividers with heavy blurred drop shadows."
  ],
  antiAiRulesZh: [
    "严禁把鲜明的白底国际橙品牌基因替换成千篇一律的暗黑蓝紫 AI 页。",
    "严禁在暗色高亮橙（#FF632B）按钮上配白字，须搭配 #1A0700 深墨保障可读性。",
    "严禁删减底部极具辨识度的满宽橙底大 B 页脚。",
    "严禁用厚重模糊阴影替代利落的 1px #C5D3E8 冰蓝细线结构框。"
  ],
  scraped: browserbaseScrapedData
};
