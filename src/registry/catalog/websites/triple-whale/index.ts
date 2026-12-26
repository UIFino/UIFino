import type { CatalogBrandSpec } from "@/core/design-md";
import { tripleWhaleScrapedData } from "./scraped";

export const tripleWhaleSpec: CatalogBrandSpec = {
  id: "triple-whale",
  slug: "triplewhale.com",
  siteUrl: "https://www.triplewhale.com",
  name: "Triple Whale",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/triple-whale/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 162 118" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Triple Whale"><path d="M116.234 2.39246C98.3937 2.39246 83.6573 15.45 81.0354 32.475H80.1163C77.4945 15.45 62.758 2.39246 44.9176 2.39246H0V7.40246C0 40.65 27.0771 67.5675 60.4752 67.5675H95.689V67.9125C75.8219 70.3875 60.4376 87.225 60.4376 107.677V117.705H100.729V67.5675C134.112 67.545 161.167 40.6425 161.167 7.40996V2.39246H116.234Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["light", "commerce", "analytics", "deep-teal", "warm-linen", "ai-agent"],
  shortTagsZh: ["桌面网站", "电商零售", "深海青调", "归因大盘"],
  shortTagsEn: ["Website", "Commerce", "Ocean Teal", "Ad Analytics"],
  goodForZh: ["数据仪表站", "归因分析台", "电商SaaS", "指标展示页"],
  goodForEn: ["Analytics Dashboards", "Attribution SaaS", "Ecommerce Data Platforms", "KPI Landing Pages"],
  notForZh: ["奢品香氛站", "古风插画网", "纯文字博客"],
  notForEn: ["Luxury Perfume Sites", "Illustration Blogs", "Plain Text Docs"],
  summaryZh:
    "以沉稳深海青（#033855 / #03293E）与温润暖沙纸（#F6F2EB / #EDE7DD）及纯白（#FFFFFF）构建海洋航海秩序感，搭配 40px 紧字距 TWK Lausanne 标题、5px 利落小圆角按钮与克制冰青高光（#C7FFFF），打造电商投流归因与 Moby 智能体大盘典范。",
  summaryEn:
    "Authoritative #033855 deep ocean teal paired with warm #F6F2EB / #EDE7DD sand-linen canvases and crisp #FFFFFF cards, tight 40px TWK Lausanne headings, sharp 5px controls, and cool #C7FFFF ice-cyan highlights.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "TWK Lausanne",
    body: "TWK Lausanne",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "5px", "8px", "12px"],
  defaultRadius: "5px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "deep-teal-sand-analytics-commerce",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F2EB",
    elevated: "#EDE7DD",
    border: "#D9D3C7",
    ink: "#033855",
    muted: "#536570",
    accent: "#033855",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#03293E",
    surface: "#033855",
    elevated: "#094A6D",
    border: "#1F5D7D",
    ink: "#FFFFFF",
    muted: "#B4C9D4",
    accent: "#C7FFFF",
    accentFg: "#03293E"
  },
  rules: [
    "Alternate authoritative #033855 / #03293E deep ocean-teal narrative bands with warm #F6F2EB sand-linen cards and clean #FFFFFF product UI workspaces.",
    "Anchor every hero and primary action with crisp 5px-radius #033855 utility buttons paired with #FFFFFF text — avoid bloated 9999px pills across data-dense analytics layouts.",
    "Present real Moby AI attribution widgets, ROAS sparklines, and cohort tables directly inside rounded hairline frames while reserving #C7FFFF ice cyan exclusively for key highlight numbers on dark ocean panels.",
    "Keep display typography tight and confident (40px TWK Lausanne / Plus Jakarta Sans at 650 weight, -0.02em tracking) paired with monospace tabular metrics for instant executive scanning."
  ],
  rulesZh: [
    "以深海青（#033855 / #03293E）、暖沙纸（#F6F2EB / #EDE7DD）与纯白三色建立稳重高效的电商数据大盘节奏。",
    "按钮坚持 5px 利落工业小圆角（#033855 深海青底配纯白字），避免在高密度数据产品中滥用臃肿大胶囊。",
    "首屏与中段直出真实 Moby AI 归因面板与投流指标，#C7FFFF 冰海青高光仅克制用于暗青底板的关键数值（+42% / #1 / 10x）。",
    "大标题收紧至 -0.02em 字距配 650 干练中粗字重（开源平替 Plus Jakarta Sans），指标数字统一开启等宽对齐便于高管速览。"
  ],
  antiAiRulesEn: [
    "NEVER swap Triple Whale's maritime #033855 deep teal + #F6F2EB warm linen palette for generic dark-purple crypto dashboards.",
    "NEVER wrap attribution KPI widgets in neon glowing borders or rainbow multi-stop meshes.",
    "NEVER hide authentic BI/attribution interface screenshots behind abstract stock bar-chart illustrations.",
    "NEVER place white text directly on #C7FFFF ice-cyan accents in dark UI tokens; lock deep #03293E foreground ink."
  ],
  antiAiRulesZh: [
    "严禁将极具辨识度的 #033855 深海青配 #F6F2EB 暖沙色替换成泛滥的紫蓝暗黑监控模板。",
    "严禁给归因数据卡片加霓虹外发光边框或五彩极光底纹。",
    "严禁用空洞抽象的柱状图插画替代真实 Moby AI 报表与广告投放界面。",
    "严禁在 #C7FFFF 冰青高亮色上搭配白字，深色令牌统一锁定高对比 #03293E 深海墨色。"
  ],
  scraped: tripleWhaleScrapedData
};
