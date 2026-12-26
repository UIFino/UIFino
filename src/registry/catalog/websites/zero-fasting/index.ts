import type { CatalogBrandSpec } from "@/core/design-md";
import { zeroFastingScrapedData } from "./scraped";

export const zeroFastingSpec: CatalogBrandSpec = {
  id: "zero-fasting",
  slug: "zerolongevity.com",
  siteUrl: "https://zerolongevity.com",
  name: "Zero",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/zero-fasting/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 26"><path d="M 11.95 4.504 L 0 24.843 L 0 25.558 L 19.554 25.558 L 19.554 21.018 L 8.27 21.018 L 19.974 0.679 L 19.974 0 L 1.332 0 L 1.332 4.504 Z M 20.239 14.943 L 20.239 15.266 C 20.239 22.005 24.789 26 31.039 26 C 36.697 26 40.257 23.458 40.93 18.898 L 35.51 18.898 C 35.154 20.673 33.848 21.844 31.198 21.844 C 28.072 21.844 26.213 19.826 26.055 16.315 L 40.969 16.315 L 40.969 14.701 C 40.969 7.155 36.222 3.967 30.881 3.967 C 24.868 3.967 20.239 8.285 20.239 14.943 Z M 30.881 8.002 C 33.611 8.002 35.193 9.536 35.391 12.724 L 26.134 12.724 C 26.569 9.737 28.31 8.002 30.881 8.002 Z M 43.471 25.557 L 49.207 25.557 L 49.207 14.985 C 49.207 10.95 51.66 9.537 55.893 9.577 L 55.893 4.13 C 52.53 4.17 50.513 5.663 49.207 8.488 L 49.207 4.453 L 43.471 4.453 Z M 67.262 20.889 C 64.045 20.889 61.429 18.219 61.429 14.938 C 61.429 11.657 64.045 8.988 67.262 8.988 C 70.479 8.988 73.096 11.657 73.096 14.938 C 73.096 18.219 70.479 20.889 67.262 20.889 Z M 67.262 25.893 C 73.194 25.893 78.002 20.988 78.002 14.938 C 78.002 8.888 73.194 3.984 67.262 3.984 C 61.331 3.984 56.523 8.888 56.523 14.938 C 56.523 20.988 61.331 25.893 67.262 25.893 Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["dark", "health", "fasting", "coral-red", "obsidian", "bold-condensed"],
  shortTagsZh: ["桌面网站", "医疗健康", "断食追踪", "红黑强反差"],
  shortTagsEn: ["Website", "Longevity", "Coral & Dark", "Bold Type"],
  goodForZh: ["健康运动网", "习惯打卡端", "应用发布页", "高能着陆页"],
  goodForEn: ["Fitness Apps", "Habit Trackers", "Mobile Launch", "High-Energy Hero"],
  notForZh: ["极简学术网", "政府门户页", "复古印刷风"],
  notForEn: ["Academic Portals", "Gov Compliance", "Vintage Print"],
  summaryZh:
    "高能量朱红首屏（#FF4130）配 100px 窄体超粗大标题直击情绪张力，中段切入深炭黑（#1A1A1A）展示发光环形断食计时器与 AI 饮食记录，尾部以纯白口碑评价、暖石问答与朱红下载大卡形成鲜明四幕节奏。",
  summaryEn:
    "High-energy #FF4130 coral-red hero with 100px condensed display type dropping into an obsidian (#1A1A1A) feature showcase of fasting timers and AI meal logs, closed by white reviews, stone FAQs, and a coral download slab.",
  openFontAlt: "Archivo + Inter",
  fonts: {
    display: "Graphik Cond Web Semibold",
    body: "Helvetica",
    mono: "Inter",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "10px", "20px", "9999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "coral-obsidian-high-energy-health-app",
  ctaLabel: "Download on App Store",
  light: {
    canvas: "#F3F0EE",
    surface: "#FFFFFF",
    elevated: "#FAFAFA",
    border: "#DFDAD6",
    ink: "#1A1A1A",
    muted: "#474747",
    accent: "#C82315",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#151515",
    surface: "#1A1A1A",
    elevated: "#262626",
    border: "#363636",
    ink: "#FFFFFF",
    muted: "#C4C4C4",
    accent: "#FF4130",
    accentFg: "#151515"
  },
  rules: [
    "Open and close with high-energy solid coral-red (#FF4130) conversion slabs to bookend a dark #1A1A1A product walkthrough.",
    "Set hero (100px) and chapter headlines (68px) in bold condensed display typography (Archivo fallback) at 1.00 line-height and -0.01em tracking.",
    "Place crisp black-frame mobile app mockups with glowing timer rings directly on #1A1A1A charcoal without noisy outer box shadows.",
    "Use deep ink (#151515) on bright #FF4130 coral accents in dark mode (or deepen to #C82315 with white ink in light mode) so buttons maintain high legibility."
  ],
  rulesZh: [
    "首尾以高能量实底朱红（#FF4130）色块强势呼应，中段切入深炭黑（#1A1A1A）呈现产品功能演示，形成鲜明视觉节奏。",
    "首屏（100px）与模块标题（68px）采用紧凑粗体无衬线（开源平替 Archivo），行高紧收至 1.00 且字距 -0.01em。",
    "深色产品实机模型直接置于 #1A1A1A 炭黑背景之上，仅依靠发光环形倒计时与界面色彩建立视觉焦点。",
    "暗底亮朱红 #FF4130 按钮配深炭墨字 #151515（浅底加深为 #C82315 配纯白字），保证全模式清晰可读对比度。"
  ],
  antiAiRulesEn: [
    "NEVER soften Zero's punchy #FF4130 coral-red blocks into washed-out pastel salmon gradients.",
    "NEVER add floating neon purple shadows behind the phone mockups; rely on clean high-contrast #1A1A1A dark ground.",
    "NEVER replace the bold condensed 100px display headlines with timid thin-weight serif fonts.",
    "NEVER crowd the FAQ accordion with colored boxes; keep hairline dividers flat over #F3F0EE warm stone."
  ],
  antiAiRulesZh: [
    "严禁将极具冲击力的 #FF4130 朱红主色淡化成廉价粉橙渐变。",
    "严禁给产品手机模型添加发散霓虹紫光晕，依靠干净深炭黑底色突显 UI 细节。",
    "严禁把 100px 运动感粗黑标题替换成纤细弱小的衬线装饰字体。",
    "严禁在 FAQ 区域套用彩色圆角气泡盒，保持 #F3F0EE 暖石底上的极简细线折叠。"
  ],
  scraped: zeroFastingScrapedData
};
