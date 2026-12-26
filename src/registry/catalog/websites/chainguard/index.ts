import type { CatalogBrandSpec } from "@/core/design-md";
import { chainguardScrapedData } from "./scraped";

export const chainguardSpec: CatalogBrandSpec = {
  id: "chainguard",
  slug: "chainguard.dev",
  siteUrl: "https://www.chainguard.dev",
  name: "Chainguard",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/chainguard/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 125 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" fill-rule="evenodd" d="M17.06 10.832a6.7 6.7 0 0 0 .251-1.861c0-4.22-3.476-8.971-6.95-8.971C6.89 0 3.413 4.75 3.413 8.97c0 .92.165 1.74.46 2.458l-2.088-.118c-.85-.048-1.633.56-1.5 1.405.05.327.149.663.324.952-.59.417-.832 1.184-.354 1.786.481.603 1.187 1.159 2.156 1.159 1.05 0 1.683-.273 2.067-.615q.041.226.177.436c.472.718 1.253 1.509 2.407 1.509 1.965 0 2.184-1.239 2.294-1.86l.024-.134 1.313-.659 1.313.66.024.133c.11.621.33 1.86 2.294 1.86 1.154 0 1.936-.79 2.407-1.51a1 1 0 0 0 .052-.085c.37.16.86.265 1.51.265.968 0 1.674-.556 2.155-1.16.588-.739.088-1.729-.811-2.01l-.298-.094c.873-.454 1.002-1.31.908-2.062-.105-.848-1.026-1.214-1.83-.932zm-6.367 4.445h-.002z" clip-rule="evenodd"/><path fill="currentColor" d="M32.815 16.074c-3.988 0-6.538-2.598-6.538-7.178 0-4.33 2.876-6.985 6.672-6.985 3.278 0 5.637 1.885 5.982 5.08h-2.608c-.249-1.751-1.4-2.944-3.374-2.944-2.377 0-4.084 1.828-4.084 4.85 0 3.136 1.687 5.041 4.026 5.041 1.994 0 3.317-1.29 3.586-3.079h2.511c-.326 3.118-2.569 5.215-6.173 5.215m8.001-.346V2.257h2.34V6.76c0 .27-.02.558-.077.924.517-.943 1.4-1.655 2.876-1.655 2.07 0 3.297 1.462 3.297 3.772v5.927h-2.339v-5.581c0-1.386-.67-2.252-1.764-2.252-1.15 0-1.994 1.02-1.994 2.329v5.504zm13.47.346c-1.63 0-3.22-1.078-3.22-2.925 0-2.117 1.629-2.848 3.642-3.117l1.342-.174c.767-.096 1.035-.385 1.035-.846 0-.655-.537-1.232-1.534-1.232-1.092 0-1.782.616-1.878 1.597h-2.416c.153-1.963 1.745-3.348 4.16-3.348 2.857 0 4.007 1.54 4.007 4.176v5.523h-2.166v-.385c0-.308.038-.597.096-.905-.499.924-1.457 1.636-3.068 1.636m.633-1.732c1.246 0 2.243-.924 2.243-2.251v-1.02c-.21.192-.537.288-1.112.404l-.767.154c-1.093.212-1.84.577-1.84 1.424 0 .827.651 1.29 1.476 1.29m6.793 1.386V6.337h2.339v9.39zm-.058-10.815V2.449h2.435v2.464zm4.813 10.815V6.337h2.34v.423c0 .27-.02.558-.077.924.517-.943 1.4-1.655 2.876-1.655 2.07 0 3.297 1.462 3.297 3.772v5.927h-2.339v-5.581c0-1.386-.67-2.252-1.764-2.252-1.15 0-1.993 1.02-1.993 2.329v5.504zM81.394 20c-2.76 0-4.333-1.482-4.333-3.618h2.378c.038 1.116.747 1.77 2.013 1.77 1.227 0 2.262-.73 2.262-2.136v-1.02c0-.423.02-.808.077-1.173-.556.846-1.457 1.558-2.915 1.558-2.434 0-4.198-1.712-4.198-4.676 0-2.925 2.032-4.676 4.084-4.676 1.648 0 2.473.673 3.029 1.655a5 5 0 0 1-.077-.924v-.423h2.34v9.102c0 3.08-1.899 4.561-4.66 4.561m.077-6.485c1.38 0 2.377-1.174 2.377-2.81s-.997-2.81-2.377-2.81c-1.419 0-2.416 1.174-2.416 2.81s.997 2.81 2.416 2.81m10.237 2.56c-1.879 0-3.355-1.29-3.355-3.773V6.337h2.358v5.6c0 1.308.575 2.251 1.706 2.251 1.19 0 2.033-.885 2.033-2.27V6.337h2.339v9.39h-2.32v-.384c0-.289.038-.616.096-.905-.48.905-1.304 1.636-2.857 1.636m10.21 0c-1.629 0-3.22-1.078-3.22-2.926 0-2.117 1.629-2.848 3.642-3.117l1.342-.174c.767-.096 1.036-.385 1.036-.846 0-.655-.537-1.232-1.534-1.232-1.093 0-1.783.616-1.879 1.597h-2.416c.153-1.963 1.745-3.348 4.16-3.348 2.857 0 4.008 1.54 4.008 4.176v5.523h-2.167v-.385c0-.308.038-.597.096-.905-.499.924-1.457 1.636-3.068 1.636m.633-1.733c1.246 0 2.243-.924 2.243-2.251v-1.02c-.211.192-.537.288-1.112.404l-.767.154c-1.093.212-1.84.577-1.84 1.424 0 .827.652 1.29 1.476 1.29m6.793 1.386v-9.39h2.339v.712c0 .346-.019.635-.077.981.499-1.058 1.342-2.001 2.742-2.001.192 0 .345.019.498.058v2.27a2.7 2.7 0 0 0-.671-.077c-1.438 0-2.492.732-2.492 2.79v4.658zm10.46.346c-2.473 0-4.275-1.693-4.275-5.003 0-3.368 2.128-5.042 4.314-5.042 1.457 0 2.357.75 2.895 1.655-.077-.347-.077-.635-.077-.924V2.257H125v13.47h-2.339v-.384c0-.327 0-.577.077-.905-.365.693-1.209 1.636-2.934 1.636m.556-1.847c1.4 0 2.435-1.29 2.435-3.175 0-1.925-1.035-3.157-2.435-3.157-1.399 0-2.454 1.29-2.454 3.157 0 1.943 1.055 3.175 2.454 3.175"/></svg>',
  platformLabel: "Web · Supply Chain Security",
  category: "Security",
  tags: ["security", "containers", "sharp-0px", "blurple", "light"],
  shortTagsZh: ["安全合规", "容器安全", "零度直角", "电紫白调"],
  shortTagsEn: ["Security", "Containers", "Sharp 0px", "Blurple Grid"],
  goodForZh: ["容器安全官网", "开源制品平台", "硬核定价矩阵", "研发安全系统"],
  goodForEn: ["Container Security", "Open-Source Artifacts", "Enterprise Pricing", "Supply-Chain SaaS"],
  notForZh: ["柔和母婴站", "手工烘焙坊", "婚庆摄影集"],
  notForEn: ["Baby Care Shops", "Artisan Bakery Sites", "Wedding Portfolios"],
  summaryZh:
    "鲜明 0px 直角建筑网格与极浅薰衣白（#FBFBFF）底板结合高饱和电紫（#6226FB）及深墨石板（#0D161C），配 -0.03em 紧凑 64px 展示标题与等宽 CVE 指标，彰显零妥协的开源供应链硬核秩序。",
  summaryEn:
    "Razor-sharp 0px architectural geometry across pale lilac-white (#FBFBFF), electric blurple (#6226FB), and deep ink-slate (#0D161C) bands, paired with -0.03em 64px display type and monospace CVE telemetry.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "gellixBold",
    body: "ui-sans-serif",
    mono: "roobertSemiMono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "0px", "2px", "4px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "sharp-blurple-supply-chain",
  ctaLabel: "Start Free",
  light: {
    canvas: "#FBFBFF",
    surface: "#F8F6FE",
    elevated: "#FFFFFF",
    border: "#E0E0E5",
    ink: "#0D161C",
    muted: "#565C60",
    accent: "#6226FB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D161C",
    surface: "#192228",
    elevated: "#232E36",
    border: "#34414B",
    ink: "#FFFFFF",
    muted: "#9EA2A4",
    accent: "#6226FB",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Enforce razor-sharp 0px border-radius across primary CTAs, nav action tiles, and structural cards for an unmistakable architectural supply-chain identity.",
    "Pair pale lilac-white (#FBFBFF / #F8F6FE) stages with high-impact #6226FB electric-blurple blocks and deep #0D161C slate proof bands.",
    "Set H1 (64px) and H2 (48px) with -0.03em tight negative tracking and 1.00–1.10 line-height, using uppercase tracked monospace (JetBrains Mono) for CVE metadata.",
    "Separate dense 4-column artifact comparison rows using crisp 1px #E7E8E8 hairlines with zero decorative shadows."
  ],
  rulesZh: [
    "主按钮、导航色块与结构卡片严格贯彻 0px 锐利直角，营造区别于普通圆角 SaaS 的硬核建筑感。",
    "用极浅薰衣白（#FBFBFF / #F8F6FE）承载主阅读面，以高饱和电紫（#6226FB）与深墨石板（#0D161C）拉出强反差节奏。",
    "大标题（64px / 48px）紧收 -0.03em 负字距，CVE 指标与版本标签采用大写 JetBrains Mono 等宽字体对齐。",
    "高密度四列制品对比表仅用 1px #E7E8E8 水平细线切分，摒弃多余投影与厚重斑马纹。"
  ],
  antiAiRulesEn: [
    "NEVER round Chainguard's signature 0px architectural buttons into bubbly 9999px pills.",
    "NEVER add soft blurry drop-shadows behind flat hairline grid cards; preserve sharp Swiss edges.",
    "NEVER wash #6226FB electric blurple into timid pastel pink-blue SaaS gradients.",
    "NEVER replace real CVE reduction telemetry and container tags with generic 3D glowing padlocks."
  ],
  antiAiRulesZh: [
    "严禁把标志性的 0px 锐利直角按钮擅自改造成圆胖大胶囊按钮。",
    "严禁在平面细框卡片后加模糊重投影，坚守瑞士平面网格切边。",
    "严禁将饱和电紫（#6226FB）稀释成软绵绵的粉蓝糖果渐变。",
    "严禁用浮夸 3D 发光挂锁插画取代真实的容器镜像标签与漏洞对比数据。"
  ],
  scraped: chainguardScrapedData
};
