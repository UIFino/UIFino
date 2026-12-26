import type { CatalogBrandSpec } from "@/core/design-md";
import { evidenceScrapedData } from "./scraped";

export const evidenceSpec: CatalogBrandSpec = {
  id: "evidence",
  slug: "evidence.dev",
  siteUrl: "https://evidence.dev",
  name: "Evidence",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/evidence/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="240 240 600 600" fill="none"><path fill="currentColor" d="M292 356.248c94.446 0 169.173 10.282 247.834-31.566 78.66-41.847 155.165-31.566 247.833-31.566v108.226c-92.668 0-169.604-10.056-247.833 31.566-78.23 41.622-153.388 31.566-247.834 31.566zM787.668 723.42c-94.446 0-169.173-10.281-247.833 31.566s-155.166 31.566-247.834 31.566V678.326c92.668 0 169.605 10.056 247.834-31.566s153.387-31.566 247.833-31.566zM683.317 453.141c-50 1.026-96.18 7.299-143.482 32.467-65.182 34.68-129.467 33.482-202.702 32.118-14.659-.273-29.677-.552-45.132-.552V625.4c15.641 0 30.821.293 45.628.578 72.927 1.407 136.822 2.64 202.206-32.144 47.524-25.283 93.613-31.538 143.482-32.528z"/></svg>',
  platformLabel: "Web · BI as Code",
  category: "Infra",
  tags: ["infra", "bi-as-code", "monochrome", "geist", "minimal-light"],
  shortTagsZh: ["桌面网站", "数据基建", "纯白极简风", "单色工程感"],
  shortTagsEn: ["Website", "Infra", "Minimal Light", "Monochrome"],
  goodForZh: ["数据报表平台", "开发者工具", "分析SaaS", "技术型官网"],
  goodForEn: ["BI Platforms", "Developer Tools", "Analytics SaaS", "Technical Sites"],
  notForZh: ["炫彩消费级", "重情绪品牌", "娱乐短视频"],
  notForEn: ["Vibrant Consumer", "Emotional Brand", "Entertainment"],
  summaryZh:
    "以极致克制的纯白（#FFFFFF，54.1%）与柔雾白（#FCFCFC，39.3%）占据超过 93% 画布，全站采用 500 字重 Geist 标题、1px 中性细线框与纯黑（#000000）6px 紧凑圆角按钮，让内嵌的 SQL 与 BI 图表成为唯一视觉焦点。",
  summaryEn:
    "Ultra-restrained monochrome canvas combining #FFFFFF (54.1%) and #FCFCFC (39.3%) surfaces with weight-500 Geist headings, 1px #E5E5E5 borders, and crisp #000000 6px buttons so embedded SQL and BI visualizations command full attention.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "10px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "monochrome-geist-bi",
  ctaLabel: "Get started",
  light: {
    canvas: "#FCFCFC",
    surface: "#FFFFFF",
    elevated: "#F5F5F5",
    border: "#E5E5E5",
    ink: "#171717",
    muted: "#525252",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#090A09",
    surface: "#121412",
    elevated: "#1C1F1C",
    border: "#2E322E",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#FFFFFF",
    accentFg: "#090A09"
  },
  rules: [
    "Reserve >93% of viewport area for #FFFFFF and #FCFCFC neutral surfaces so data tables, SQL snippets, and mini-charts carry all visual density.",
    "Use #000000 as the sole primary CTA color paired with #FFFFFF text and tight 6px border-radius—never introduce competing saturated button colors.",
    "Prefer 500 medium weight over heavy 700 bold for Geist display titles (48px H1 / 36px H2) with -0.025em letter-spacing.",
    "Separate UI containers strictly with 1px #E5E5E5 hairline borders and flat elevation instead of drop shadows."
  ],
  rulesZh: [
    "保持超过 93% 的页面面积为 #FFFFFF 与 #FCFCFC 中性浅底，把全部视觉焦点让渡给数据表格、SQL 代码与迷你图表。",
    "主行动按钮统一采用纯黑（#000000）配纯白字与 6px 紧凑圆角，严禁引入多余高饱和抢色按钮。",
    "Geist 大标题（48px H1 / 36px H2）克制使用 500 中粗字重与 -0.025em 微紧字距，避免 700 粗重压迫感。",
    "模块与卡片层级完全依赖 1px #E5E5E5 细灰描边区隔，保持扁平无阴影的工程桌面质感。"
  ],
  antiAiRulesEn: [
    "NEVER paint Evidence-inspired dashboards with purple/blue gradient hero backgrounds or glassmorphic neon cards.",
    "NEVER inflate CTA buttons into oversized pill shapes or heavy 12px-padded glossy blocks.",
    "NEVER override calm 500-weight Geist typography with thick 800-weight display fonts.",
    "NEVER add heavy box shadows beneath data preview cards; use crisp 1px borders at 6%–10% neutral opacity."
  ],
  antiAiRulesZh: [
    "严禁在极简 BI 官网中加入紫蓝渐变主视觉背景或荧光毛玻璃卡片。",
    "严禁把紧凑 6px 圆角按钮拉大成夸张的胶囊形或高光拟物按钮。",
    "严禁用厚重 800 超粗字重替换克制的 500 字重 Geist 工程字体体系。",
    "严禁给报表预览卡片叠加厚重弥散阴影，应坚持 1px 浅灰细边描摹边界。"
  ],
  scraped: evidenceScrapedData
};
