import type { CatalogBrandSpec } from "@/core/design-md";
import { flightyScrapedData } from "./scraped";

export const flightySpec: CatalogBrandSpec = {
  id: "flighty",
  slug: "flighty",
  siteUrl: "https://flighty.com",
  name: "Flighty",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/flighty/cover.jpg",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"5\" fill=\"#050408\"/><path d=\"M17.2 7.2c.4-.4.3-1-.2-1.1-.4-.1-.9.1-1.3.4l-2.6 2.1-5.4-1.5-1.2 1.2 4.3 2.5-2.1 2.1-1.9-.3-.9.9 2.3 1.1 1.1 2.3.9-.9-.3-1.9 2.1-2.1 2.5 4.3 1.2-1.2-1.5-5.4 2.1-2.6c.3-.4.5-.9.4-1.3Z\" fill=\"#FFFFFF\"/></svg>",
  platformLabel: "Live Aviation & Flight Tracker",
  category: "Consumer & Travel",
  tags: [
    "Aviation",
    "iOS Showcase",
    "High Contrast",
    "Telemetry",
    "Travel"
  ],
  shortTagsZh: [
    "纯净白昼与航电夜幕双段",
    "Apple Design Award 风格",
    "实时通知浮卡矩阵",
    "机场等宽代码"
  ],
  shortTagsEn: [
    "Day-to-Night Cockpit Split",
    "Apple Design Award Craft",
    "Live Alert Cards",
    "Aviation Telemetry"
  ],
  goodForZh: [
    "旗舰级 iOS / 移动端消费应用的官网展示页",
    "实时追踪、交通出行与高信任工具型产品",
    "需要用真实设备通知流讲清核心价值的落地页"
  ],
  goodForEn: [
    "Flagship iOS & mobile utility product launches",
    "Real-time tracking, travel, and telemetry tools",
    "Hero showcases built around live notification streams"
  ],
  notForZh: [
    "纯文字长文博客或古典杂志型出版站点",
    "极度低对比度的莫兰迪粉彩品牌"
  ],
  notForEn: [
    "Long-form literary journals or print-inspired editorial blogs",
    "Low-contrast pastel lifestyle portfolios"
  ],
  summaryZh: "Flighty 官网采用先白后黑的戏剧化双段叙事：首屏在纯白画布 (#FFFFFF) 上以 65px 极粗紧凑无衬线标题配居中手持 iPhone 与悬浮航班通知流，随后平滑切入 #05010D 深空雷达夜幕段，以高对比信号色 (#032AFF / #C91A1A / #FFCA28) 精准传达航电级实时性。",
  summaryEn: "Flighty stages a dramatic day-to-night narrative: a pure white (#FFFFFF) hero anchors a bold 65px tight-tracked headline and a hand-held iPhone ringed by live flight alerts, then transitions smoothly into a #05010D cockpit-dark showcase accented by signal cobalt (#032AFF) and status alerts.",
  openFontAlt: "Inter / JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: [
    "18px",
    "9999px",
    "12px"
  ],
  defaultRadius: "18px",
  spacingScale: [4, 8, 12, 16, 20, 24, 36, 64],
  archetype: "device-showcase",
  ctaLabel: "Get the app",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F7",
    elevated: "#FFFFFF",
    border: "#E5E5EA",
    ink: "#000000",
    muted: "#52525B",
    accent: "#032AFF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#05010D",
    surface: "#0D0A14",
    elevated: "#16131F",
    border: "#262333",
    ink: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#FFCA28",
    accentFg: "#05010D"
  },
  rules: [
    "Open on crisp #FFFFFF (59.2% area) with a single centered 65px bold headline and real iOS device hardware framed by translucent floating notification cards.",
    "Transition seamlessly into cockpit-black (#05010D, 24.4% area) for deep feature exploration, radar maps, and delay prediction telemetry.",
    "Use high-clarity aviation status hues—signal cobalt (#032AFF), amber-gold dock active pills, and alert red (#C91A1A)—never decorative gradients.",
    "Keep tabular/monospaced alignment for airport IATA codes (SFO, JFK, ORD), gate numbers, and minute-level countdowns."
  ],
  rulesZh: [
    "首屏以纯白画布 (#FFFFFF，占比 59.2%) 配 65px 极粗居中主标与居中真机模型，两侧环绕轻阴影实时航班通知浮卡。",
    "中段平滑过渡至深空夜幕 (#05010D，占比 24.4%)，用于呈现航线雷达、延误预测与深色模式航电数据卡。",
    "状态高亮严守航空语义色：信号钴蓝 (#032AFF)、琥珀金激活胶囊与延误警示红 (#C91A1A)，拒绝无意义装饰渐变。",
    "机场三字码（SFO、JFK、ORD）、登机口编号与倒计时严格保持等宽数字对齐，确保一眼可读。"
  ],
  antiAiRulesEn: [
    "Do not replace real iOS notification mockups with generic abstract icons or floating purple spheres.",
    "Avoid washing out the #05010D dark feature sections into muddy mid-gray backgrounds.",
    "Never crowd the hero with multiple competing CTA buttons; keep one floating segmented dock and one header 'Get the app' link."
  ],
  antiAiRulesZh: [
    "禁止用抽象 3D 球体或通用图标替代真实细腻的 iOS 通知卡片与真机画面。",
    "不要把 #05010D 深空展示段弱化成浑浊中灰，必须保持高对比度夜视质感。",
    "避免在首屏堆砌多个同级按钮，仅保留悬浮分段交互胶囊与右上角轻量下载入口。"
  ],
  scraped: flightyScrapedData
};
