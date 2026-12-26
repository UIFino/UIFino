import type { CatalogBrandSpec } from "@/core/design-md";
import { planeScrapedData } from "./scraped";

export const planeSpec: CatalogBrandSpec = {
  id: "plane",
  slug: "plane.so",
  siteUrl: "https://plane.so",
  name: "Plane",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/plane/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 1769 368" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 20.6413C1 5.3174 17.1 -4.64793 30.7966 2.20067L148.972 61.3502V200.168C148.972 219.674 159.992 237.527 177.417 246.248L284.068 299.63V340.352C284.068 355.675 267.968 365.641 254.271 358.779L29.4447 246.248C12.0201 237.527 1 219.688 1 200.168V20.6413ZM148.972 20.6413C148.972 5.3174 165.072 -4.64793 178.769 2.21435L296.945 61.3638V200.182C296.945 219.688 307.965 237.541 325.39 246.262L432.041 299.643V340.366C432.041 355.689 415.94 365.654 402.244 358.792L284.068 299.643V160.826C284.068 141.306 273.048 123.466 255.623 114.744L148.972 61.3638V20.6413ZM296.931 20.6413C296.931 5.3174 313.032 -4.64793 326.728 2.21435L551.555 114.744C568.993 123.466 580 141.306 580 160.826V340.366C580 355.689 563.899 365.654 550.203 358.792L432.027 299.643V160.826C432.027 141.306 421.007 123.466 403.582 114.744L296.931 61.3638V20.6413Z" fill="currentColor"/><path d="M1518.88 360.212H1474.4L1474.46 214.401C1472.55 187.613 1458.48 168.672 1431.12 164.778C1384.18 158.081 1355.6 188.548 1352.29 233.3L1352.35 360.212H1307.35V132.974H1337.34L1352.62 181.276H1355.14C1364.06 152.03 1384.88 134.641 1415.58 128.03C1468.24 116.72 1515.72 147.676 1518.9 202.689V360.212H1518.88Z" fill="currentColor"/><path d="M1136.61 129.142C1094.49 138.067 1062.73 169.238 1059.46 213.156H1104.43C1106.43 191.915 1120.21 174.785 1139.93 167.197C1162.88 158.344 1202.13 159.422 1219.42 179.183C1231.04 192.476 1234.91 215.47 1219.66 227.441C1201.18 241.956 1155.39 237.544 1132.25 238.651C1098.87 240.246 1066.16 253.798 1059.18 289.712C1044 367.891 1145.52 385.539 1195.54 348.892C1211.53 337.18 1223.01 319.374 1227.31 299.958H1229.6L1245.71 360.217H1273.55V203.686C1272.88 133.439 1192.34 117.314 1136.59 129.142H1136.61ZM1217 286.004C1199.78 317.951 1159.53 342.684 1125 330.21C1097.48 320.279 1096.23 279.781 1123.21 268.917C1149.73 258.239 1208.88 269.29 1228.08 240.002C1227.41 255.566 1224.72 271.69 1217.02 286.004H1217Z" fill="currentColor"/><path d="M775.663 244.504V360.207H728.525V50.9811H861.488C862.537 50.9236 863.514 51.4266 864.549 51.4841C926.101 54.847 966.642 84.4948 965.234 150.071C963.955 209.783 918.312 241.989 862.005 244.518H775.663V244.504ZM775.663 90.9187V206.104H855.84C895.965 203.201 921.287 182.851 917.061 140.327C913.239 101.812 882.901 92.169 848.698 90.89C824.568 89.9846 799.85 91.6229 775.663 90.9044V90.9187Z" fill="currentColor"/><path d="M1031.86 50.9844H987.291V360.21H1031.86V50.9844Z" fill="currentColor"/><path d="M1723.71 294.434C1716.72 309.567 1703.8 321.697 1687.74 327.071C1669.05 333.323 1640.72 331.771 1623.26 322.401C1598.4 309.064 1587.29 281.543 1587.23 254.224H1767.56C1769.77 230.856 1767.65 206.626 1757.4 185.271C1732.54 133.434 1672.62 114.535 1619.11 130.703C1556.13 149.745 1536.44 214.286 1545.88 274.3C1556.07 339.186 1609.52 371.349 1673.34 366.851C1716.51 363.819 1755.76 335.967 1766.81 294.42H1723.73L1723.71 294.434ZM1587.75 221.73C1591.9 176.619 1632.47 154.444 1674.84 163.369C1705.42 169.807 1722.82 196.336 1723.5 226.602H1587.27C1587.27 226.602 1587.62 223.096 1587.75 221.745V221.73Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Project Management",
  category: "Productivity",
  tags: ["productivity", "monochrome", "warm-sand", "ai-native", "pricing"],
  shortTagsZh: ["桌面网站", "效率办公", "黑白暖沙风", "暗亮交替流"],
  shortTagsEn: ["Website", "Productivity", "Warm Mono", "Alternating"],
  goodForZh: ["项目管理", "知识库产品", "敏捷协作", "开源SaaS"],
  goodForEn: ["Project Tracking", "Team Wikis", "Agile Workflows", "Open-Source SaaS"],
  notForZh: ["高饱和电商", "儿童娱乐", "霓虹游戏"],
  notForEn: ["Vivid Retail", "Kids Media", "Neon Gaming"],
  summaryZh:
    "以克制单色黑白（#FFFFFF / #0E0F10）为主轴，首屏用暖沙米色（#E7E1D4）画框柔和托起工作台界面，后段在极浅灰与深炭黑模块间交替切换，配超大号暗纹字标页脚呈现顶级开源协作工具美学。",
  summaryEn:
    "Restrained monochrome palette (#FFFFFF / #0E0F10) warmed by an #E7E1D4 sand mat behind the hero workspace, alternating crisp light and obsidian bands down to an oversized watermark footer.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "satoshiUpright",
    body: "interUpright",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["6px", "8px", "10px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-monochrome-workspace",
  ctaLabel: "Get started free",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F2F2F3",
    border: "#E4E6E7",
    ink: "#1D1F20",
    muted: "#4E5355",
    accent: "#090B0C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E0F10",
    surface: "#181A1B",
    elevated: "#222425",
    border: "#2C2E30",
    ink: "#E4E6E7",
    muted: "#959A9D",
    accent: "#E7E1D4",
    accentFg: "#0E0F10"
  },
  rules: [
    "Keep the entire chrome fiercely monochrome (#FFFFFF, #FAFAFA, #0E0F10, #181A1B) with zero garish rainbow button colors.",
    "Use the muted warm sand tone (#E7E1D4) sparingly as screenshot framing mats and warm dark-mode highlights.",
    "Alternate light (#FAFAFA) and dark (#0E0F10) editorial bands vertically to give long workspace pages clear pacing.",
    "Pair tight 58px geometric display headings (Plus Jakarta Sans alt) with neutral Inter body copy and crisp 1px #E4E6E7 / #2C2E30 hairlines."
  ],
  rulesZh: [
    "全站界面保持极致克制黑白单色（#FFFFFF / #FAFAFA / #0E0F10 / #181A1B），不引入喧宾夺主的高饱和彩钮。",
    "仅在首屏截图画框与暗色强调处少量使用温润暖沙色（#E7E1D4）中和冷峻感。",
    "在极浅灰与深炭黑模块间有节奏交替，避免超长协作工具官网出现视觉疲劳。",
    "紧字距 58px 几何大标题（Plus Jakarta Sans 平替）搭配中性 Inter 正文及 1px 细线边框。"
  ],
  antiAiRulesEn: [
    "NEVER inject purple-blue AI glow gradients into Plane's quiet monochrome product surfaces.",
    "NEVER replace the crisp 8px black primary buttons with bright neon pills.",
    "NEVER flatten the alternating light-and-dark band cadence into one monotonous white scroll.",
    "NEVER hide the real project tracker, Wiki, or feature matrix behind abstract vector blobs."
  ],
  antiAiRulesZh: [
    "严禁向克制的黑白单色工作台界面强加紫蓝 AI 发光渐变。",
    "严禁把 8px 圆角沉稳纯黑主按钮改成荧光彩色大胶囊。",
    "严禁把交替亮暗节奏拍平成单一乏味的纯白长页。",
    "严禁用抽象几何色块取代真实项目看板、Wiki 与功能对比矩阵。"
  ],
  scraped: planeScrapedData
};
