import type { CatalogBrandSpec } from "@/core/design-md";
import { trunkScrapedData } from "./scraped";

export const trunkSpec: CatalogBrandSpec = {
  id: "trunk",
  slug: "trunk.io",
  siteUrl: "https://trunk.io",
  name: "Trunk",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/trunk/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 155 53" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M62.5469 19.2747V13.3359H67.8536V19.2747H72.4241V23.358H67.8536V30.8185C67.8536 32.6003 68.8494 33.3425 70.286 33.3425C71.1343 33.3425 71.9814 33.1941 72.608 32.9714L73.3455 37.24C72.3133 37.7226 70.7652 38.0195 69.4017 38.0195C65.4585 38.0195 62.5469 35.5322 62.5469 31.1159V23.358L62.5469 19.2747Z" fill="currentColor"/><path d="M76.3672 19.2764H81.674V21.3551L81.895 21.4287C83.0746 19.9818 84.8443 18.9053 86.9441 18.9053H87.4606V23.8799H86.5757C84.6227 23.8799 82.9272 24.5477 81.674 25.5862V37.8728H76.3672L76.3672 19.2764Z" fill="currentColor"/><path d="M108.911 29.3726C108.911 34.7182 104.931 38.207 99.6978 38.207C94.5013 38.207 90.4844 34.7182 90.4844 29.3726V19.2764H95.7911V29.3726C95.7911 32.3794 97.4494 33.8269 99.6978 33.8269C101.946 33.8269 103.604 32.3794 103.604 29.3726V19.2764H108.911V29.3726Z" fill="currentColor"/><path d="M112.547 19.2764H117.854V21.3919L118.074 21.4662C119.328 19.9818 121.465 18.9053 124.229 18.9053C127.878 18.9053 130.899 21.541 130.899 26.7001V37.8354H125.593V26.997C125.593 24.3988 123.971 23.2848 122.018 23.2848C120.359 23.2848 118.849 23.8044 117.854 24.9183V37.8354H112.547L112.547 19.2764Z" fill="currentColor"/><path d="M141.922 30.4502L140.447 31.8603V37.8359H135.141V10.7393H140.447V25.81L140.668 25.8842L146.454 19.2769H152.977L153.052 19.4995L145.46 26.9606L154.268 37.6507L154.194 37.8359H147.744L141.922 30.4502Z" fill="currentColor"/><path d="M26.2239 53V47.2593C37.541 47.2593 46.7481 37.9859 46.7481 26.5873C46.7481 15.1885 37.541 5.9152 26.2239 5.9152C14.9067 5.9152 5.69969 15.1885 5.69969 26.5873H0C0 12.023 11.7643 0.17395 26.2239 0.17395C40.6839 0.17395 52.4483 12.023 52.4483 26.5873C52.4483 41.151 40.684 53 26.2239 53Z" fill="currentColor"/><path d="M13.4892 27.003H7.78906C7.78906 16.6046 16.0582 8.14465 26.2218 8.14465V13.9763C19.2011 13.9763 13.4892 19.8199 13.4892 27.003Z" fill="currentColor"/><path d="M36.8611 27.0033H31.1615C31.1615 24.2154 28.9447 21.9475 26.2196 21.9475C23.495 21.9475 21.2783 24.2154 21.2783 27.0033H15.5781C15.5781 21 20.3521 16.1163 26.2196 16.1163C32.0871 16.1163 36.8611 21 36.8611 27.0033Z" fill="currentColor"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "ci", "emerald", "devtools", "industrial"],
  shortTagsZh: ["桌面网站", "开发工具", "曜石翠绿", "CI 加速"],
  shortTagsEn: ["Website", "DevTools", "Emerald CI", "Dark Grid"],
  goodForZh: ["CI 加速", "合并队列", "测试诊断", "定价矩阵"],
  goodForEn: ["CI Tooling", "Merge Queue", "Flaky Tests", "Pricing Table"],
  notForZh: ["美妆时尚", "婚礼摄影", "亲子教育"],
  notForEn: ["Beauty Shops", "Wedding Photo", "Kids Education"],
  summaryZh:
    "深曜石工业底板（#08090B / #000000）与首屏极简纯白条带强烈对照，精准释放荧光翠绿（#4ADE80）象征 CI 全绿通过状态，配 1px #232323 细框与实时队列可视化，工程效能平台典范。",
  summaryEn:
    "Industrial obsidian canvas (#08090B / #000000) contrasting a stark white hero top strip, surgical #4ADE80 CI-passing green accents, and crisp 1px #232323 merge-queue visualizers.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "neue",
    body: "neue",
    mono: "ui-monospace",
    tracking: "-0.018em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "devtools-platform",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F6F7",
    elevated: "#EBEDF0",
    border: "#D8DCE2",
    ink: "#08090B",
    muted: "#575B61",
    accent: "#15803D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#08090B",
    surface: "#0D0E12",
    elevated: "#16181E",
    border: "#232323",
    ink: "#FFFFFF",
    muted: "#B3B3B5",
    accent: "#4ADE80",
    accentFg: "#08090B"
  },
  rules: [
    "Anchor the dark engineering showcase on #08090B obsidian and #000000 black surfaces framed by disciplined 1px #232323 hairline borders.",
    "Reserve high-visibility emerald green (#4ADE80 dark / #15803D light) to signal passing CI states, hero energy curves, and closing emphasis lines.",
    "Always pair bright #4ADE80 green backgrounds with #08090B obsidian ink (>= 11:1 contrast) — never low-contrast white text.",
    "Keep headlines tight and bold (56px H1, 45px H2, 0.94–1.00 line-height) in clean neo-grotesque sans (Inter open fallback) above tabular monospace telemetry."
  ],
  rulesZh: [
    "深色主体采用 #08090B 深曜石与 #000000 纯黑底板，统一用 1px #232323 极细边框划分 CI 可视化舞台。",
    "高明度翠绿（深色 #4ADE80 / 浅色 #15803D）象征构建通过状态，仅克制用于首屏图形带、状态徽标与结尾强调句。",
    "亮翠绿背景（#4ADE80）必须严格搭配极黑（#08090B）前景文字以确保超高对比度，严禁白字融底。",
    "主副标题紧收行高至 0.94–1.00（56px / 45px，开源平替 Inter），配合等宽数字指标展现专业工程速度。"
  ],
  antiAiRulesEn: [
    "NEVER place white text directly over bright #4ADE80 emerald pills or buttons; always use #08090B dark ink or deepen light accent to #15803D.",
    "NEVER swamp Trunk's clean obsidian dashboards in glowing blue-purple cyberpunk neon borders.",
    "NEVER replace real merge-queue graphs and flaky-test timelines with generic floating 3D illustrations.",
    "NEVER exceed 12px border radius on dashboard frames; keep crisp machined 6px–12px corners."
  ],
  antiAiRulesZh: [
    "严禁在亮翠绿（#4ADE80）底上放置白色文字，必须配 #08090B 深黑字或在浅色模式加深至 #15803D。",
    "严禁给暗色 CI 仪表盘套用赛博朋克蓝紫发光边框。",
    "严禁用抽象 3D 装饰插画替代真实的并行合并队列与测试隔离趋势图。",
    "严禁给仪表盘卡片使用 24px 臃肿大圆角，维持 6px–12px 精密工程倒角。"
  ],
  scraped: trunkScrapedData
};
