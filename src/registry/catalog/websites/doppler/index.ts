import type { CatalogBrandSpec } from "@/core/design-md";
import { dopplerScrapedData } from "./scraped";

export const dopplerSpec: CatalogBrandSpec = {
  id: "doppler",
  slug: "doppler.com",
  siteUrl: "https://www.doppler.com",
  name: "Doppler",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/doppler/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 101 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M64.309 0.259C60.116 -0.864 55.842 1.773 54.966 6.024L50.988 25.316C48.39 37.917 38.547 47.765 25.947 50.369L7.023 54.28C2.772 55.159 0.136 59.433 1.259 63.626C2.383 67.819 6.804 70.203 10.925 68.837L29.341 62.735C41.585 58.678 55.07 62.291 63.645 71.927L76.543 86.421C79.429 89.663 84.448 89.809 87.517 86.74C90.587 83.67 90.44 78.65 87.197 75.765L72.609 62.789C62.947 54.194 59.324 40.675 63.393 28.4L69.519 9.923C70.885 5.803 68.502 1.383 64.309 0.259Z" fill="#B997FF"/><path d="M14.185 24.391C10.756 21.289 10.623 15.948 13.893 12.678C17.162 9.408 22.503 9.542 25.606 12.971L35.359 23.751C37.99 26.658 37.879 31.118 35.106 33.891C32.333 36.664 27.873 36.775 24.965 34.144L14.185 24.391Z" fill="#6B13F5"/><path d="M90.028 30.351C94.429 28.933 99.121 31.488 100.318 35.955C101.515 40.421 98.729 44.98 94.208 45.952L79.996 49.009C76.162 49.833 72.355 47.507 71.34 43.719C70.326 39.931 72.459 36.013 76.191 34.811L90.028 30.351Z" fill="#6B13F5"/><path d="M46.579 93.344C45.607 97.865 41.048 100.651 36.582 99.454C32.115 98.258 29.56 93.565 30.979 89.164L35.438 75.327C36.641 71.595 40.559 69.462 44.346 70.477C48.134 71.492 50.461 75.298 49.636 79.132L46.579 93.344Z" fill="#6B13F5"/></svg>',
  platformLabel: "Web · Secrets & AI Agent Security",
  category: "Security",
  tags: ["security", "dark", "secrets", "plum", "violet", "neon-mint"],
  shortTagsZh: ["安全合规", "深紫黑底", "荧光薄荷", "紫框页脚"],
  shortTagsEn: ["Secrets Ops", "Plum Dark", "Neon Mint", "Violet Frame"],
  goodForZh: ["安全基础设施", "密钥管理台", "智能体鉴权", "企业对比表"],
  goodForEn: ["Security Infra", "Secrets Managers", "Agent Auth", "Enterprise Tables"],
  notForZh: ["温润纸媒站", "纯白极简博客", "消费零售店"],
  notForEn: ["Print Magazines", "Minimalist Blogs", "Lifestyle Retail"],
  summaryZh:
    "深紫黑画布（#1C1624）配暖象牙白文字（#F1F0EC）、电光紫叙事高潮（#6B13F5）与高对比荧光薄荷绿主按钮（#00F575 配深紫黑字），以克制曲线光轨与微缩权限便当盒传递高信任安全工程气质。",
  summaryEn:
    "Deep plum-black canvas (#1C1624) paired with warm ivory typography (#F1F0EC), electric violet crescendo blocks (#6B13F5), and razor-legible neon-mint CTAs (#00F575 with #1C1624 ink) anchoring enterprise secrets management.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Doppler Repro",
    body: "Doppler Repro",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "24px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 80],
  archetype: "plum-violet-security-infra",
  ctaLabel: "Start for Free",
  light: {
    canvas: "#F7F5FA",
    surface: "#FFFFFF",
    elevated: "#EFEBF7",
    border: "#DDD5EB",
    ink: "#1C1624",
    muted: "#5A5168",
    accent: "#6B13F5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1C1624",
    surface: "#251E30",
    elevated: "#2F263D",
    border: "#443A54",
    ink: "#F1F0EC",
    muted: "#D0C9C4",
    accent: "#00F575",
    accentFg: "#1C1624"
  },
  rules: [
    "Ground dark mode on warm plum-black #1C1624 with off-white ivory text (#F1F0EC / #D0C9C4) instead of harsh pure #000000 and #FFFFFF.",
    "Always pair the #00F575 neon-mint CTA button with dark #1C1624 ink (> 12:1 contrast) so primary conversions cut through the plum backdrop cleanly.",
    "Use subtle radial #6B13F5 violet illumination behind proof metrics, integration orbits, and the closing CTA card while keeping inner bento cards calm and flat.",
    "Frame the 7-column sitemap footer with a crisp electric-violet border and surface live system status plus SOC 2 / ISO 27001 / GDPR badges clearly."
  ],
  rulesZh: [
    "暗色主画布采用暖调深紫黑（#1C1624）配象牙白正文字（#F1F0EC / #D0C9C4），避开刺眼纯黑纯白硬反差。",
    "荧光薄荷绿主按钮（#00F575）必须配深紫黑字色（#1C1624，对比度 > 12:1），严禁配白字导致不可读。",
    "电光紫（#6B13F5）光晕克制用于核心规模指标、云生态环与底部收口大卡，常规能力卡片维持平静的深紫细框。",
    "七列页脚以标志性亮紫厚边收束，顶角亮出绿色实时系统状态，底角排布 SOC 2 / ISO 27001 合规印章。"
  ],
  antiAiRulesEn: [
    "NEVER place white text inside the #00F575 neon-mint button; contrast drops below WCAG AA immediately.",
    "NEVER swap the warm plum #1C1624 and ivory #F1F0EC palette for generic cold slate #0F172A.",
    "NEVER add heavy neon drop-shadows to every bento card; rely on 1px 10% white hairlines on #251E30.",
    "NEVER omit concrete RBAC, audit, and compliance UI specimens in favor of generic padlock vector icons."
  ],
  antiAiRulesZh: [
    "严禁在 #00F575 荧光薄荷绿按钮上放白字，必须配深紫黑（#1C1624）字色保底高对比。",
    "严禁把深紫黑（#1C1624）与暖象牙（#F1F0EC）替换成烂大街的冷蓝灰（#0F172A）模板底。",
    "严禁给每个暗色卡片加彩色荧光外发光，仅保留 #251E30 底面与 1px 10% 白细框。",
    "严禁用空洞的大锁头矢量插画代替真实 RBAC 权限表、SOC 2 认证与细粒度对比矩阵。"
  ],
  scraped: dopplerScrapedData
};
