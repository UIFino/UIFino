import type { CatalogBrandSpec } from "@/core/design-md";
import { spotheroScrapedData } from "./scraped";

export const spotheroSpec: CatalogBrandSpec = {
  id: "spothero",
  slug: "spothero.com",
  siteUrl: "https://spothero.com",
  name: "SpotHero",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/spothero/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 120 106" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M58.345 98.26c2.31 0 4.094-1.794 4.094-4.449v-10.33h2.499v16.74h-2.475v-1.555c-1.119 1.172-2.666 1.842-4.403 1.842-3.57 0-6.307-2.607-6.307-6.553V83.48h2.499v10.331c0 2.703 1.761 4.448 4.093 4.448M66.795 83.48h2.403v6.099a5.99 5.99 0 0 1 4.308-1.818c3.57 0 6.379 2.846 6.379 6.386a6.34 6.34 0 0 1-6.379 6.361 6.04 6.04 0 0 1-4.332-1.817v1.53h-2.38zm6.544 14.899c2.285 0 4.166-1.89 4.166-4.233 0-2.368-1.88-4.233-4.166-4.233-2.308 0-4.189 1.865-4.189 4.233 0 2.344 1.857 4.233 4.19 4.233M87.072 87.785c3.498 0 6.069 2.703 6.069 6.338v.79h-9.877c.333 1.984 1.975 3.467 4.022 3.467 1.404 0 2.594-.574 3.499-1.794l1.737 1.291c-1.213 1.627-3.022 2.607-5.236 2.607-3.641 0-6.45-2.726-6.45-6.361 0-3.444 2.69-6.338 6.236-6.338M83.312 93h7.401c-.404-1.866-1.904-3.11-3.689-3.11S83.74 91.134 83.311 93M99.591 90.176c-1.571 0-2.713 1.22-2.713 3.11v6.934h-2.404V88.024h2.38v1.507c.595-.981 1.57-1.603 2.904-1.603h.833v2.248zM37.85 101.889l.669-1.67-5.06-11.929h2.601l3.7 9.018 3.579-9.018h2.506l-5.823 14.386q-.573 1.36-1.384 1.957-.787.62-2.124.62h-1.599v-2.052h1.122q.667 0 1.097-.31.43-.287.716-1.002M20.392 100.458v-16.7h2.41v6.083a5.9 5.9 0 0 1 1.933-1.312 5.8 5.8 0 0 1 2.387-.501q.597 0 1.145.119.573.096 1.098.286.525.191 1.002.477.478.263.883.62.43.335.764.764.357.405.62.883.287.477.477 1.002.216.501.31 1.073.096.549.096 1.146 0 .573-.095 1.145a5.2 5.2 0 0 1-.31 1.073q-.192.525-.478 1.002a6.3 6.3 0 0 1-.62.883 5.8 5.8 0 0 1-.764.764 7 7 0 0 1-.883.62 7 7 0 0 1-1.002.453q-.525.191-1.098.286a5.4 5.4 0 0 1-1.145.12 6.2 6.2 0 0 1-2.41-.477 6.2 6.2 0 0 1-1.934-1.336v1.527zm2.363-6.06q0 .429.071.859.096.405.239.787.166.381.382.716a4.9 4.9 0 0 0 1.145 1.145q.334.214.716.382.382.165.788.262.429.072.859.072.429 0 .835-.072.406-.095.787-.263.382-.166.716-.381.334-.24.597-.525.286-.286.5-.62.24-.335.407-.716t.238-.787a3.95 3.95 0 0 0 0-1.718 3.5 3.5 0 0 0-.238-.788 4 4 0 0 0-.406-.715 3.3 3.3 0 0 0-.501-.644 3 3 0 0 0-.597-.501 3 3 0 0 0-.716-.382 3.5 3.5 0 0 0-.787-.239 3.6 3.6 0 0 0-.835-.095q-.43 0-.86.095-.405.072-.787.239-.359.142-.692.382-.335.215-.62.5a4.2 4.2 0 0 0-.526.645q-.214.333-.381.715a4.6 4.6 0 0 0-.263.788 5 5 0 0 0-.072.859"/><path fill="#1271EB" d="M87.27 40.63c0-12.139-10.285-12.92-12.574-12.92l-13.193.005-.109 43.635c2.456.014 4.894.044 7.217.092V54.605h3.505l7.172 17.244c2.694.112 5.338.205 7.921.36l-1.74-4.13-6.219-14.7c3.64-1.44 8.02-4.782 8.02-12.748m-12.643 7.008h-6.016v-13.58l5.591.007c2.639 0 5.94 1.302 5.94 6.8 0 7.049-5.515 6.773-5.515 6.773m-31.896 5.23c3.318-.16 6.635-.256 10.285-.256v-6.628s-6.303.047-10.285.184v-12.13h12.608v-6.302H35.1l.057 44.136a488 488 0 0 1 20.182-.523l.023-6.795s-6.658.07-12.63.256zm-21.898-6.573s-9.034.676-13.272.995V27.736H0L.006 75.3c2.405-.387 4.9-.778 7.555-1.115l-.007-19.912 13.295-1.078-.006 19.628a361 361 0 0 1 7.62-.557V27.702l-7.57.01zm84.762-18.777c-12.763 0-14.775 8.843-14.775 22.467s1.115 24.14 14.881 24.868C117.755 75.49 120 68.294 120 49.985c0-13.624-1.847-22.467-14.406-22.467zm6.875 22.66c0 13.317-.496 17.697-6.768 17.26-6.706-.466-7.284-5.105-7.284-17.22 0-8.28-.516-15.416 7.177-15.416 7.198 0 6.875 7.098 6.875 15.377zM28.155 7.712l-1.21-.362c-.822-.266-2.104-.677-2.104-1.741s1.162-1.524 2.032-1.524c1.161 0 2.274.484 3.145 1.21l1.886-3.676C30.284.7 28.034.12 26.197.12c-3.652 0-6.288 2.418-6.288 6.118 0 3.11 1.959 4.304 4.934 5.15 1.015.29 3.174.75 3.174 2.08s-1.481 1.837-2.594 1.837c-1.62 0-3.023-.846-4.208-1.886l-2.032 3.82c1.862 1.306 4.112 2.08 6.41 2.08 1.838 0 3.749-.508 5.176-1.717 1.45-1.233 1.886-3.095 1.886-4.908 0-2.387-1.959-4.232-4.499-4.981zM47.718.538H40.41V18.78h4.645v-5.97h2.834c3.434 0 6.458-1.93 6.458-6.233s-3.24-6.04-6.628-6.04m-.746 8.292h-1.918V4.518h1.61c1.838 0 3.236-.092 3.236 2.204S48.69 8.83 46.972 8.83zM70.753 0c-5.249 0-10.086 3.869-10.086 9.382 0 5.9 4.232 10.059 10.086 10.059 5.853 0 10.086-4.16 10.086-10.06C80.839 3.87 76 0 70.753 0m0 14.846c-2.83 0-5.152-2.298-5.152-5.441 0-2.515 2.322-4.812 5.152-4.812s5.151 2.297 5.151 4.812c0 3.143-2.322 5.44-5.151 5.44M91.174 18.781h4.645V4.518h4.275l-.396-3.98H87.12l-.422 3.98h4.475z"/></svg>',
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["light", "mobility", "parking", "royal-blue", "utility", "clean"],
  shortTagsZh: ["桌面网站", "生活出行", "停车预约", "皇家蓝调"],
  shortTagsEn: ["Website", "Parking", "Royal Blue", "Clean Utility"],
  goodForZh: ["本地预约网", "城市出行端", "工具落地页", "服务对比页"],
  goodForEn: ["Local Booking", "City Mobility", "Utility SaaS", "Service Landing"],
  notForZh: ["赛博暗黑盘", "时尚杂志风", "艺术画廊站"],
  notForEn: ["Neon Dark UI", "Fashion Magazines", "Art Galleries"],
  summaryZh:
    "以高达 95% 的纯白（#FFFFFF）与冷雾灰（#F6F7F9）中性画布托起单一克制的皇家蓝（#1271EB）行动色，配合全站统一 Plus Jakarta Sans 600 字重标题与场景摄影圆角卡片，呈现高效清爽的北美本地出行工具范式。",
  summaryEn:
    "Keeps 95% of surfaces in pure white (#FFFFFF) and cool mist (#F6F7F9), reserving crisp royal blue (#1271EB) strictly for primary booking actions with unified Plus Jakarta Sans 600-weight headings.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Plus Jakarta Sans",
    body: "Plus Jakarta Sans",
    mono: "Inter",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "royal-blue-clean-utility-mobility-booking",
  ctaLabel: "Learn More",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F7F9",
    elevated: "#EDF2F8",
    border: "#E1E6EC",
    ink: "#000000",
    muted: "#4F647A",
    accent: "#1271EB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E141B",
    surface: "#151F2A",
    elevated: "#1E2B3A",
    border: "#2D3F54",
    ink: "#FFFFFF",
    muted: "#9CB2C9",
    accent: "#4B9BFF",
    accentFg: "#0E141B"
  },
  rules: [
    "Keep >= 90% of viewport area in #FFFFFF and #F6F7F9 cool mist neutrals so royal blue (#1271EB) commands immediate attention on booking controls and trust links.",
    "Use unified 600-weight Plus Jakarta Sans across hero (40px), section titles (32px), and card labels (20px) for approachable utility clarity.",
    "Keep buttons restrained at 40px height, 6px corner radius, zero drop shadow, and generous horizontal padding (32px).",
    "Separate partner stadium logos, booking guarantees, and scenario photo cards through alternating white and #F6F7F9 bands instead of heavy borders."
  ],
  rulesZh: [
    "画面保持 90% 以上纯白（#FFFFFF）与冷雾灰（#F6F7F9）中性底色，让皇家蓝（#1271EB）精准聚焦于预约按钮与核心链接。",
    "全站统一采用 600 半粗字重 Plus Jakarta Sans（40px / 32px / 20px），保持工具产品亲和清晰的识别层级。",
    "主按钮维持 40px 高度、6px 克制微圆角与零阴影设计，以充足左右内边距确保易于点击。",
    "通过白底与浅雾灰（#F6F7F9）通栏交替区分合作场馆、步骤流程与场景卡片，避免冗杂线框。"
  ],
  antiAiRulesEn: [
    "NEVER flood SpotHero's crisp white utility surfaces with multi-color rainbow gradients or glowing blue drop shadows.",
    "NEVER replace the practical 6px-radius #1271EB buttons with oversized bubbly pill shapes.",
    "NEVER mix ornamental serif display headings into a fast-scan parking and commuter booking workflow.",
    "NEVER stack dense badge ribbons across scenario photography cards; keep a single crisp white label on a subtle dark bottom scrim."
  ],
  antiAiRulesZh: [
    "严禁在清爽纯白工具底板上铺陈蓝紫彩虹渐变或刺眼蓝色外发光阴影。",
    "严禁将利落的 6px 微圆角皇家蓝按钮改成臃肿浮夸的大圆角渐变胶囊。",
    "严禁在讲究效率的停车出行预订流中混入花哨复古衬线装饰标题。",
    "严禁在场景摄影卡片上堆砌促销贴纸，底部暗角仅保留简洁清晰的一行白字标题。"
  ],
  scraped: spotheroScrapedData
};
