import type { CatalogBrandSpec } from "@/core/design-md";
import { orcaSecurityScrapedData } from "./scraped";

export const orcaSecuritySpec: CatalogBrandSpec = {
  id: "orca-security",
  slug: "orca.security",
  siteUrl: "https://orca.security",
  name: "Orca Security",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/orca-security/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M15.142.129c-1.582 0-3.109.242-4.545.693a16 16 0 0 1 1.557 1.666 17.5 17.5 0 0 1 1.757 2.628 19.3 19.3 0 0 1 1.414 3.281c3.473.14 6.22 3.043 6.187 6.603-.032 3.525-2.778 6.404-6.205 6.598q-.037.113-.075.224a19.3 19.3 0 0 1-1.321 3.003 17.6 17.6 0 0 1-1.757 2.628 16 16 0 0 1-1.673 1.773c1.382.42 2.853.646 4.378.646C23.143 29.872 29.921 23.214 30 15S23.426.129 15.142.129Z"/><path fill="#0080FF" d="M9.48 18.559a14.9 14.9 0 0 1-2.077 4.729 15 15 0 0 1-2.46 2.838 14.9 14.9 0 0 0 3.639 2.379q.147-.115.29-.235a14 14 0 0 0 1.901-1.935 16 16 0 0 0 1.579-2.363c.437-.798.817-1.648 1.13-2.529a6.45 6.45 0 0 1-4.003-2.884ZM5.609 4.451a14.93 14.93 0 0 1 3.899 7.051 6.6 6.6 0 0 1 4.002-2.921 17.4 17.4 0 0 0-1.158-2.61 16 16 0 0 0-1.579-2.363 14 14 0 0 0-1.901-1.936l-.15-.122a15.2 15.2 0 0 0-3.643 2.39q.272.25.53.512ZM4.343 24.241a13.14 13.14 0 0 0 3.788-9.27c0-.891-.089-1.78-.263-2.644a13.1 13.1 0 0 0-4.052-7.131 15.1 15.1 0 0 0-2.262 3.333q.236.275.449.564c.426.575.792 1.189 1.087 1.825a9.843 9.843 0 0 1-.038 8.384 10.4 10.4 0 0 1-1.534 2.35 14.8 14.8 0 0 0 2.164 3.212q.342-.3.66-.624ZM.74 19.758q.407-.587.706-1.217a8.043 8.043 0 0 0 .592-5.213 8 8 0 0 0-.563-1.662 8.6 8.6 0 0 0-.708-1.241A14.9 14.9 0 0 0 .001 15a14.7 14.7 0 0 0 .739 4.758Z"/></svg>',
  platformLabel: "Web · Cloud Security & CNAPP",
  category: "Security",
  tags: ["security", "light", "enterprise", "blue", "crimson", "cloud"],
  shortTagsZh: ["桌面网站", "安全合规", "深蓝绯红标", "企业云安全"],
  shortTagsEn: ["Website", "Security", "Navy & Crimson", "CNAPP Cloud"],
  goodForZh: ["云安全平台", "企业B2B", "风险防御站", "合规报告页"],
  goodForEn: ["Cloud Defense", "B2B Security", "CNAPP Sites", "Risk Portals"],
  notForZh: ["餐饮生活站", "可爱消费品", "摄影画廊页"],
  notForEn: ["Food Retail", "Playful Apps", "Photo Galleries"],
  summaryZh:
    "以高纯净白底（#FFFFFF / 91.2%）与极浅冰蓝（#F3F7FD）承接多云安全内容，首屏与页脚采用深海海军蓝（#101921）锚定，并以醒目的绯红胶囊按钮（#E41E5B / #C9164E）与钴蓝波形标识构建清晰转化路径。",
  summaryEn:
    "Clean enterprise white (#FFFFFF, 91.2%) and whisper-soft ice blue (#F3F7FD) chapters bookended by deep marine-navy (#101921) hero and footer stages, anchored by high-contrast crimson pill CTAs (#E41E5B/#C9164E).",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Montserrat",
    body: "Mulish",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["8px", "16px", "30px"],
  defaultRadius: "30px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "navy-crimson-cnapp-enterprise-security",
  ctaLabel: "Get Demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F7FD",
    elevated: "#E5EEFA",
    border: "#CBD7EB",
    ink: "#101921",
    muted: "#52607E",
    accent: "#C9164E",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D141C",
    surface: "#14202C",
    elevated: "#1D2D3D",
    border: "#2D4359",
    ink: "#F5F8FC",
    muted: "#99ACC4",
    accent: "#FF5C8A",
    accentFg: "#1A060E"
  },
  rules: [
    "Anchor body sections on ultra-clean #FFFFFF (90%+) and soft #F3F7FD ice-blue tint panels while framing hero and footer in deep #101921 navy.",
    "Reserve high-energy crimson (#E41E5B / #C9164E) strictly for rounded 30px primary Get Demo conversion pills.",
    "Pair balanced 500-weight geometric display headlines (56px H1, Plus Jakarta Sans fallback) with clean 16px body prose (Inter).",
    "Separate enterprise security reports, SideScanning briefs, and cloud metrics with crisp spacing instead of heavy box shadows."
  ],
  rulesZh: [
    "正文保持 90% 以上纯净白底（#FFFFFF）与浅冰蓝（#F3F7FD）过渡面，首屏与页脚以深海蓝（#101921）稳重夹持。",
    "高能量绯红（#E41E5B / #C9164E）严格限定于 30px 圆角 Get Demo 主转化胶囊按钮。",
    "采用克制 500 字重几何标题（56px，开源平替 Plus Jakarta Sans）配清晰 16px 正文（Inter）。",
    "依托充足留白与网格秩序呈现技术简报与风险指标，杜绝厚重悬浮投影。"
  ],
  antiAiRulesEn: [
    "NEVER flood Orca Security's airy white enterprise canvas with dark neon cyberpunk glow.",
    "NEVER scatter #E41E5B crimson across body text or large backgrounds; keep it laser-focused on primary CTAs.",
    "NEVER drop the authoritative #101921 deep-navy footer directory in favor of bare text links.",
    "NEVER swap clean 30px pill buttons for jagged sharp warning boxes."
  ],
  antiAiRulesZh: [
    "严禁把清爽明亮的企业级白底云安全官网改成俗套赛博朋克暗黑荧光页。",
    "严禁在正文或大背景滥用绯红主色，#E41E5B 须精准聚焦于核心转化按钮。",
    "严禁删减 #101921 深海蓝多栏企业页脚。",
    "严禁把轻盈圆润的 30px 胶囊按钮改成尖锐警示红框。"
  ],
  scraped: orcaSecurityScrapedData
};
