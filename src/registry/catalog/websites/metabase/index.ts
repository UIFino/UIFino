import type { CatalogBrandSpec } from "@/core/design-md";
import { metabaseScrapedData } from "./scraped";

export const metabaseSpec: CatalogBrandSpec = {
  id: "metabase",
  slug: "metabase.com",
  siteUrl: "https://www.metabase.com",
  name: "Metabase",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/metabase/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="2" fill="currentColor"/><circle cx="8" cy="14" r="2" fill="currentColor"/><circle cx="8" cy="20" r="2" fill="currentColor"/><circle cx="14" cy="12" r="2" fill="currentColor"/><circle cx="20" cy="8" r="2" fill="currentColor"/><circle cx="20" cy="14" r="2" fill="currentColor"/><circle cx="20" cy="20" r="2" fill="currentColor"/></svg>',
  platformLabel: "Web · Open-Source BI & AI Analytics",
  category: "Infra",
  tags: ["infra", "light", "bi", "friendly-blue", "charts"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "亲和天蓝BI"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Friendly Sky-Blue BI"],
  goodForZh: ["自助商业智能平台", "亲和浅色数据看板", "开源分析工具官网", "多系列图表展示页"],
  goodForEn: ["Self-Serve BI Platforms", "Friendly Light Analytics", "Open-Source Data Tools", "Chart-First SaaS"],
  notForZh: ["冷酷暗黑极客站", "重金属工业控制台", "高饱和赛博风"],
  notForEn: ["Cold Dark Terminals", "Heavy Industrial Consoles", "Neon Cyberpunk Sites"],
  summaryZh:
    "以温和明快的 #FFFFFF / #F9FAFB 浅色画布搭配标志性 #509EE3 晴天蓝按钮与圆润友好的 Lato 700 60px 居中大标题，首屏下方直接铺开真实明亮的 Total Accounts 指标卡、紫蓝橙黄多色堆叠柱状图与 Metabot 对话浮层，完美诠释零门槛自助 BI 的清晰与亲和力。",
  summaryEn:
    "Approachable #FFFFFF and #F9FAFB canvas led by signature #509EE3 Metabase sky-blue CTAs, friendly 60px Lato 700 typography, and an immediate multi-series stacked-bar dashboard with Metabot conversational analytics.",
  openFontAlt: "Lato + JetBrains Mono",
  fonts: {
    display: "Lato",
    body: "Lato",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "14px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "friendly-sky-bi-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F4F5F7",
    border: "#E2E4E9",
    ink: "#22242B",
    muted: "#5A6072",
    accent: "#509EE3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#11141B",
    surface: "#181C26",
    elevated: "#222736",
    border: "#2E3548",
    ink: "#F9FAFB",
    muted: "#9AA2B5",
    accent: "#5AA8EC",
    accentFg: "#0B111A"
  },
  rules: [
    "Keep the entire brand sunlit and non-intimidating with #FFFFFF canvases, #F9FAFB soft grid frames, and friendly #509EE3 sky-blue actions.",
    "Use warm, humanist Lato 700 centered display headlines pairing #22242B charcoal and soft slate highlights to welcome both analysts and business users.",
    "Showcase authentic, colorful stacked-bar and KPI cards inside 14px white containers with gentle #E2E4E9 hairlines rather than dark moody telemetry.",
    "Maintain generous breathing room around embedded chat assistants (Metabot) and GitHub 50.7K community proof."
  ],
  rulesZh: [
    "全站保持阳光亲和的零门槛气质，以 #FFFFFF 亮白画布、#F9FAFB 极浅底格与 #509EE3 晴天蓝建立轻松信任感。",
    "采用人文圆润的 Lato 700 居中大标题，以 #22242B 深炭与冷灰双阶字色服务业务与数据双角色人群。",
    "用 14px 柔和白卡与 #E2E4E9 细框直接展示真实明快的多色堆叠柱状图和核心数字卡，避免冰冷暗黑压迫感。",
    "在顶部 50.7K 星标与首屏 Metabot 对话浮层周边保留充足留白，确保图表信息一眼可读。"
  ],
  antiAiRulesEn: [
    "NEVER convert Metabase's sunlit #509EE3 sky-blue BI warmth into a dark cyberpunk data terminal.",
    "NEVER replace friendly Lato 700 with razor-sharp brutalist uppercase monospace headlines.",
    "NEVER swap the warm multi-color stacked bar charts for monochrome neon wireframe graphs.",
    "NEVER surround clean 14px white dashboard cards with heavy dark shadows or glowing borders."
  ],
  antiAiRulesZh: [
    "严禁把阳光亲和的 #509EE3 天蓝自助 BI 气质强行改成暗黑赛博监控风。",
    "严禁把圆润友好的 Lato 700 标题换成凌厉冰冷的全大写极客等宽体。",
    "严禁把明快多色堆叠柱状图替换成发荧光的暗底单色折线装饰。",
    "严禁给干净轻盈的 14px 白色看板卡片加上厚重黑阴影或彩色外发光。"
  ],
  scraped: metabaseScrapedData
};
