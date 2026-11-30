import type { CatalogBrandSpec } from "@/core/design-md";
import { checklyScrapedData } from "./scraped";

export const checklySpec: CatalogBrandSpec = {
  id: "checkly",
  slug: "checklyhq.com",
  siteUrl: "https://www.checklyhq.com",
  name: "Checkly",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/checkly/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="10.5" stroke="currentColor" stroke-width="2.2"/><path d="M9.5 14.2L12.6 17.3L18.8 11" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · Monitoring-as-Code Reliability Platform",
  category: "Infra",
  tags: ["infra", "dark", "navy", "electric-blue", "cli"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "深蓝电光"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Midnight Navy & Blue"],
  goodForZh: ["合成监控平台", "可靠性工程官网", "测试自动化产品", "开发者 CLI 首页"],
  goodForEn: ["Synthetic Monitoring", "Reliability Engineering", "Test Automation Sites", "CLI-First DevTools"],
  notForZh: ["暖色生活方式站", "高留白纸感博客", "电商大促专题页"],
  notForEn: ["Warm Lifestyle Sites", "Paper Editorial Blogs", "Promo Retail Pages"],
  summaryZh:
    "以深邃稳重的 #041734 深海午夜蓝画布为底，用 -0.04em 紧凑负字距 48px Inter 500 标题与 #1976FF 电光蓝动词精准聚焦视线，配 8px 纯白反色主行动键、一键复制 CLI 命令盒与全球四区拨测终端实景，兼具航天控制室的可靠感与代码原生极客体验。",
  summaryEn:
    "Deep #041734 midnight-navy canvas pairing tight-tracked (-0.04em) 48px Inter 500 copy accented in #1976FF electric blue with crisp 8px white CTAs, a copyable CLI strip, and a live Playwright agent terminal.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 78],
  archetype: "synthetic-monitoring-navy-dark",
  ctaLabel: "Start for free",
  light: {
    canvas: "#F4F7FB",
    surface: "#FFFFFF",
    elevated: "#E9F0F8",
    border: "#CFDCEB",
    ink: "#041734",
    muted: "#4F647D",
    accent: "#1976FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#041734",
    surface: "#0F2340",
    elevated: "#0A1929",
    border: "#1E3A5F",
    ink: "#FFFFFF",
    muted: "#A7BABE",
    accent: "#1976FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Ground dark pages in rich #041734 midnight navy and #0F2340 deep-ocean cards rather than neutral black, creating unmistakable maritime-radar depth.",
    "Use crisp #FFFFFF solid 8px buttons with #041734 ink for primary CTAs while reserving #1976FF electric blue for key hero verbs and environment tags (test, staging, prod).",
    "Keep CLI onboarding (npx checkly init) and live Playwright terminal output directly visible above the fold.",
    "Reserve #22C55E emerald strictly for live Available indicators and global passing-check map dots."
  ],
  rulesZh: [
    "暗色基底坚持采用高辨识度的 #041734 深海午夜蓝与 #0F2340 深海卡片层次，而非单调纯黑。",
    "主行动按钮统一采用高反差 8px 纯白底配 #041734 深蓝字，将 #1976FF 电光蓝聚焦于首屏动词与 test/staging/prod 环境标识。",
    "首屏直接暴露可复制的 npx checkly init 命令行与真实 Playwright 终端对话，缩短工程师验证路径。",
    "#22C55E 翠绿严格保留给 Available 在线状态与全球拨测绿点，确保监控语义绝对清晰。"
  ],
  antiAiRulesEn: [
    "NEVER flatten Checkly's signature #041734 midnight-navy backdrop into generic #000000 black or purple-slate gradients.",
    "NEVER swap the crisp 8px white primary CTA for noisy rainbow or neon-green buttons.",
    "NEVER scatter #22C55E green decoratively across headings; green means healthy passing checks.",
    "NEVER loosen the -0.04em tight hero headline tracking that gives Checkly's 48px type its compact engineering density."
  ],
  antiAiRulesZh: [
    "严禁把标志性的 #041734 深海午夜蓝底色抹平成普通纯黑或紫灰渐变。",
    "严禁将利落的 8px 反白主行动键替换成廉价渐变或亮绿按钮。",
    "严禁把 #22C55E 绿色当作装饰色滥用于标题，绿色必须专属代表通过拨测的健康状态。",
    "严禁放宽 48px 首屏标题的 -0.04em 紧凑负字距，破坏精悍工程感。"
  ],
  scraped: checklyScrapedData
};
