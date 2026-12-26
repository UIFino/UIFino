import type { CatalogBrandSpec } from "@/core/design-md";
import { carrdScrapedData } from "./scraped";

export const carrdSpec: CatalogBrandSpec = {
  id: "carrd",
  slug: "carrd.co",
  siteUrl: "https://carrd.co",
  name: "Carrd",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/carrd/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 480 552" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M450.4,76.5c-3.5-2.2-7.9-2.4-11.6-0.7l-127.3,61L41.2,7.2c-3.7-1.8-8.1-1.5-11.6,0.7C26.1,10,24,13.9,24,18v324.5 c0,4.8,2.9,9.2,7.4,11.1l140.5,58.8v123.6c0,4.1,2.1,8,5.6,10.2c1.9,1.2,4.2,1.8,6.4,1.8c1.8,0,3.5-0.4,5.2-1.2l260.1-124.8 c4.2-2,6.8-6.2,6.8-10.8V86.6C456,82.5,453.9,78.7,450.4,76.5z M48,334.5V37.1l235.8,113.1l-59.1,28.4l-121.3-55.2 c-6-2.7-13.1-0.1-15.9,6c-2.7,6-0.1,13.1,6,15.9l103.1,46.9l-17.8,8.6c-4.2,2-6.8,6.2-6.8,10.8v14.3l-69-27.8 c-6.1-2.5-13.1,0.5-15.6,6.7c-2.5,6.1,0.5,13.1,6.7,15.6l77.9,31.4v49l-69-27.8c-6.1-2.5-13.1,0.5-15.6,6.7 c-2.5,6.1,0.5,13.1,6.7,15.6l77.9,31.4v59.8L48,334.5z M432,403.6L195.9,516.9V318.2c0,0,0,0,0-0.1v-74.8c0,0,0,0,0-0.1V219 L432,105.7V403.6z M235.5,276.8c-2.9-6-0.4-13.1,5.6-16l135.3-65.4c6-2.9,13.1-0.4,16,5.6c2.9,6,0.4,13.1-5.6,16l-135.3,65.4 c-1.7,0.8-3.5,1.2-5.2,1.2C241.8,283.6,237.5,281.1,235.5,276.8z M235.5,351.7c-2.9-6-0.4-13.1,5.6-16l135.3-65.4 c6-2.9,13.1-0.4,16,5.6c2.9,6,0.4,13.1-5.6,16l-135.3,65.4c-1.7,0.8-3.5,1.2-5.2,1.2C241.8,358.5,237.5,356,235.5,351.7z M235.5,426.6c-2.9-6-0.4-13.1,5.6-16l135.3-65.4c6-2.9,13.1-0.4,16,5.6c2.9,6,0.4,13.1-5.6,16l-135.3,65.4 c-1.7,0.8-3.5,1.2-5.2,1.2C241.8,433.4,237.5,430.9,235.5,426.6z"/></svg>',
  platformLabel: "Web · One-Page Site Builder",
  category: "Content & Community",
  tags: ["dark", "minimal", "slate", "teal", "one-page", "low-poly"],
  shortTagsZh: ["桌面网站", "内容社区", "深灰极简", "青绿焦点"],
  shortTagsEn: ["Website", "Community", "Dark Slate", "Teal CTA"],
  goodForZh: ["单页建站器", "个人主页站", "极简文档站", "轻量着陆页"],
  goodForEn: ["One-Page Builders", "Link Bio Pages", "Minimal Docs", "Solo Landings"],
  notForZh: ["复杂后台盘", "多级电商站", "高频新闻站"],
  notForEn: ["ERP Dashboards", "Multi-Tier Stores", "Dense Newsrooms"],
  summaryZh:
    "单页响应建站的永恒极简标杆：沉静暗蓝紫低多边形首屏过渡至 #25252D 炭灰主画布，仅用 7% 透明度白细线、清晰左右交错样机图与高辨识度 #32ADAA 青绿按钮达成极致轻盈转化。",
  summaryEn:
    "Timeless minimalist one-page site builder transitioning from a low-poly slate-violet hero onto a calm #25252D charcoal canvas separated by 7%-white hairlines and accented strictly by #32ADAA teal CTAs.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "System Sans",
    body: "System Sans",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 16, 24, 32, 48, 80, 112],
  archetype: "minimal-dark-slate-one-pager",
  ctaLabel: "Choose a Starting Point",
  light: {
    canvas: "#F6F7FA",
    surface: "#FFFFFF",
    elevated: "#ECEEF4",
    border: "#D9DCE6",
    ink: "#22242C",
    muted: "#5A5E70",
    accent: "#1F7E7C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#25252D",
    surface: "#2E2F3A",
    elevated: "#363846",
    border: "#3E404F",
    ink: "#FFFFFF",
    muted: "#A8AAB8",
    accent: "#32ADAA",
    accentFg: "#0B1919"
  },
  rules: [
    "Keep the entire landing flow grounded on matte #25252D slate-charcoal with 7%-white 1px horizontal rules dividing major feature bands rather than nested glowing boxes.",
    "Reserve #32ADAA teal exclusively for primary action buttons and Pro checklist ticks; pair #32ADAA buttons with deep #0B1919 ink for >= 6.5:1 WCAG contrast.",
    "Limit top navigation to a single subtle Log In link in the corner so the centered hero headline, folded-card mark, and starting-point CTA hold absolute focus.",
    "Maintain generous 1.60–1.75 line-height across headings and body copy, displaying real mini-site screenshots in alternating 2-column zig-zag pairs."
  ],
  rulesZh: [
    "全站稳守哑光炭灰 #25252D 底板，区块之间仅用 7% 透明度 1px 细白线分隔，摒弃嵌套发光卡片堆砌。",
    "#32ADAA 青绿色严格限定于主行动按钮与 Go Pro 勾选图标，按钮文字使用 #0B1919 深墨黑保证 6.5:1 以上清晰可读对比度。",
    "顶部导航极简至右上角单一 Log In 入口，把全部首屏注意力收敛至折纸标志、主标题与开始按钮。",
    "标题与正文保持 1.60～1.75 舒适宽松行高，特性区通过左右交错的真实微缩网页样机图简洁传达卖点。"
  ],
  antiAiRulesEn: [
    "NEVER bloat Carrd's single-focus header into a crowded 8-link mega-menu bar.",
    "NEVER replace the subtle low-poly slate hero with flashy neon cyberpunk lasers or 3D floating spheres.",
    "NEVER place white text over bright #32ADAA teal buttons; use deep #0B1919 ink for high legibility.",
    "NEVER bury the footer under 6 heavy sitemap columns; keep Carrd's signature single-row 4-link closing bar."
  ],
  antiAiRulesZh: [
    "严禁把极简留白顶栏塞满七八个下拉菜单和营销横幅。",
    "严禁把沉稳低调的低多边形暗蓝首屏替换成浮夸霓虹赛博光效或 3D 浮球。",
    "严禁在明亮青绿 #32ADAA 按钮上叠印白字，必须配 #0B1919 深墨黑前景字。",
    "严禁把轻盈单行页脚改成臃肿的六列巨型站点地图，保留四项核心链接的克制收尾。"
  ],
  scraped: carrdScrapedData
};
