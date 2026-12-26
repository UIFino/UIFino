import type { CatalogBrandSpec } from "@/core/design-md";
import { prusa3dScrapedData } from "./scraped";

export const prusa3dSpec: CatalogBrandSpec = {
  id: "prusa-3d",
  slug: "prusa3d.com",
  siteUrl: "https://www.prusa3d.com",
  name: "Prusa Research",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/prusa-3d/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 69.87 16.32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-label="Prusa"><path d="M60.2 9.93l4.04 0 -1.96 -5.72 -0.05 0 -2.03 5.72zm0.33 -9.56l3.51 0 5.83 15.58 -3.56 0 -1.17 -3.47 -5.83 0 -1.22 3.47 -3.47 0 5.91 -15.58zm-14.99 10.41c0,0.52 0.09,0.97 0.28,1.33 0.19,0.36 0.44,0.66 0.76,0.88 0.31,0.23 0.67,0.4 1.09,0.51 0.41,0.11 0.85,0.16 1.32,0.16 0.3,0 0.63,-0.03 0.98,-0.08 0.35,-0.05 0.68,-0.15 0.98,-0.29 0.31,-0.15 0.56,-0.35 0.77,-0.6 0.2,-0.26 0.3,-0.58 0.3,-0.97 0,-0.42 -0.13,-0.77 -0.4,-1.03 -0.27,-0.26 -0.62,-0.48 -1.06,-0.66 -0.44,-0.18 -0.93,-0.34 -1.48,-0.46 -0.56,-0.12 -1.12,-0.27 -1.68,-0.43 -0.59,-0.14 -1.15,-0.32 -1.71,-0.53 -0.55,-0.21 -1.04,-0.49 -1.48,-0.82 -0.44,-0.33 -0.79,-0.75 -1.06,-1.24 -0.27,-0.5 -0.4,-1.11 -0.4,-1.84 0,-0.8 0.17,-1.49 0.51,-2.08 0.34,-0.59 0.79,-1.08 1.34,-1.47 0.56,-0.4 1.18,-0.69 1.88,-0.88 0.7,-0.19 1.4,-0.28 2.09,-0.28 0.82,0 1.6,0.09 2.35,0.27 0.75,0.18 1.41,0.48 2,0.89 0.58,0.4 1.04,0.92 1.38,1.56 0.34,0.63 0.51,1.4 0.51,2.3l-3.31 0c-0.03,-0.47 -0.13,-0.85 -0.3,-1.16 -0.16,-0.3 -0.39,-0.54 -0.66,-0.72 -0.28,-0.17 -0.6,-0.3 -0.96,-0.37 -0.37,-0.07 -0.75,-0.11 -1.16,-0.11 -0.28,0 -0.55,0.03 -0.83,0.09 -0.27,0.06 -0.53,0.16 -0.75,0.3 -0.23,0.15 -0.41,0.34 -0.56,0.56 -0.14,0.23 -0.22,0.5 -0.22,0.82 0,0.31 0.06,0.55 0.18,0.74 0.12,0.19 0.34,0.36 0.69,0.51 0.34,0.16 0.81,0.32 1.41,0.48 0.61,0.17 1.4,0.38 2.37,0.63 0.19,0.04 0.44,0.1 0.74,0.18 0.31,0.08 0.63,0.19 0.98,0.33 0.34,0.14 0.68,0.32 1.02,0.53 0.34,0.22 0.66,0.49 0.94,0.81 0.28,0.32 0.51,0.7 0.69,1.15 0.17,0.44 0.26,0.95 0.26,1.53 0,0.72 -0.14,1.38 -0.42,1.99 -0.27,0.61 -0.68,1.14 -1.23,1.58 -0.54,0.45 -1.22,0.8 -2.03,1.05 -0.81,0.25 -1.74,0.38 -2.8,0.38 -0.86,0 -1.69,-0.11 -2.5,-0.33 -0.81,-0.21 -1.52,-0.55 -2.13,-1 -0.61,-0.45 -1.1,-1.02 -1.47,-1.72 -0.37,-0.7 -0.55,-1.53 -0.54,-2.49l3.32 0zm-4.19 -0.72c0,2.11 -0.59,3.68 -1.77,4.71 -1.18,1.04 -2.8,1.55 -4.88,1.55 -2.11,0 -3.75,-0.51 -4.9,-1.54 -1.16,-1.02 -1.74,-2.6 -1.74,-4.72l0 -9.69 3.43 0 0 9.69c0,0.42 0.03,0.84 0.11,1.24 0.07,0.41 0.22,0.77 0.46,1.09 0.23,0.32 0.55,0.58 0.97,0.77 0.41,0.19 0.97,0.28 1.67,0.28 1.22,0 2.06,-0.27 2.53,-0.82 0.46,-0.54 0.69,-1.4 0.69,-2.56l0 -9.69 3.43 0 0 9.69zm-24.46 -2.64l3.75 0c0.77,0 1.36,-0.18 1.76,-0.52 0.4,-0.35 0.6,-0.92 0.6,-1.71 0,-0.75 -0.2,-1.3 -0.6,-1.64 -0.4,-0.35 -0.99,-0.52 -1.76,-0.52l-3.75 0 0 4.39zm-3.43 -7.05l8.4 0c0.7,0 1.33,0.11 1.89,0.34 0.56,0.22 1.04,0.53 1.44,0.93 0.4,0.39 0.71,0.85 0.92,1.37 0.21,0.53 0.32,1.08 0.32,1.66 0,0.92 -0.2,1.71 -0.58,2.38 -0.39,0.67 -1.02,1.18 -1.89,1.53l0 0.04c0.42,0.12 0.77,0.29 1.05,0.53 0.27,0.24 0.5,0.53 0.67,0.87 0.18,0.33 0.31,0.69 0.39,1.08 0.08,0.38 0.13,0.77 0.16,1.16 0.01,0.25 0.03,0.54 0.04,0.88 0.02,0.33 0.04,0.67 0.08,1.01 0.04,0.34 0.09,0.67 0.17,0.99 0.08,0.32 0.2,0.59 0.36,0.81l-3.42 0c-0.1,-0.25 -0.18,-0.52 -0.23,-0.82 -0.05,-0.3 -0.1,-0.61 -0.13,-0.94 -0.04,-0.32 -0.07,-0.66 -0.09,-1 -0.02,-0.34 -0.05,-0.66 -0.1,-0.97 -0.11,-0.81 -0.36,-1.41 -0.74,-1.79 -0.38,-0.38 -1,-0.57 -1.85,-0.57l-3.43 0 0 6.09 -3.43 0 0 -15.58zm-10.03 7.33l2.66 0c0.39,0 0.77,-0.03 1.13,-0.08 0.37,-0.06 0.69,-0.18 0.96,-0.34 0.28,-0.17 0.5,-0.41 0.67,-0.71 0.17,-0.31 0.25,-0.71 0.25,-1.2 0,-0.5 -0.08,-0.9 -0.25,-1.2 -0.17,-0.31 -0.39,-0.54 -0.67,-0.71 -0.27,-0.17 -0.59,-0.28 -0.96,-0.34 -0.36,-0.06 -0.74,-0.09 -1.13,-0.09l-2.66 0 0 4.67zm-3.43 -7.33l7.03 0c0.97,0 1.8,0.14 2.48,0.43 0.69,0.28 1.24,0.65 1.67,1.12 0.43,0.47 0.75,1 0.94,1.6 0.2,0.61 0.3,1.22 0.3,1.85 0,0.64 -0.1,1.26 -0.3,1.85 -0.19,0.6 -0.51,1.13 -0.94,1.6 -0.43,0.46 -0.98,0.84 -1.67,1.12 -0.68,0.28 -1.51,0.42 -2.48,0.42l-3.6 0 0 5.59 -3.43 0 0 -15.58z"/></svg>',
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "3d-printing", "open-source", "industrial-orange", "maker"],
  shortTagsZh: ["桌面网站", "智能硬件", "工业亮橙", "三维制造"],
  shortTagsEn: ["Website", "Hardware", "Maker Orange", "3D Printing"],
  goodForZh: ["制造硬件站", "开源设备网", "工程产品页", "工业目录站"],
  goodForEn: ["3D Printer Makers", "Open Hardware", "Engineering Catalogs", "Industrial DTC"],
  notForZh: ["美妆独立站", "浪漫婚礼页", "轻奢香氛网"],
  notForEn: ["Beauty Storefronts", "Editorial Lifestyle", "Luxury Perfume Sites"],
  summaryZh:
    "标志性工业黑橙视觉系统：以冷灰白底板（#F8F9FB / #FFFFFF）承载精密 3D 打印机矩阵与工厂拆解网格，用纯黑（#000000）打印农场首屏与页脚压阵，并以高识别度 #FD5000 普鲁沙橙贯穿操作焦点、开源徽章与工程参数细节。",
  summaryEn:
    "Signature industrial black-and-orange hardware engineering system: cool #F8F9FB / #FFFFFF product catalogs and factory-proof grids anchored by stark #000000 hero and footer bands, energized by surgical #FD5000 Prusa orange.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Inter Tight",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "industrial-orange-maker-hardware",
  ctaLabel: "Shop Prusa",
  light: {
    canvas: "#F8F9FB",
    surface: "#FFFFFF",
    elevated: "#EFF0F3",
    border: "#DCDEE4",
    ink: "#1E1F24",
    muted: "#595B65",
    accent: "#FD5000",
    accentFg: "#140800"
  },
  dark: {
    canvas: "#0C0D0F",
    surface: "#16171B",
    elevated: "#202228",
    border: "#32353E",
    ink: "#EDEEF0",
    muted: "#A0A3AD",
    accent: "#FD5000",
    accentFg: "#140800"
  },
  rules: [
    "Frame bright #F8F9FB / #FFFFFF printer catalogs and engineering breakdowns between high-contrast #000000 factory-hero, documentary film, and footer anchors.",
    "Deploy #FD5000 Prusa industrial orange decisively on primary hardware CTAs, open-source accents, promotional callouts, and icon highlights — never as muddy full-page washes.",
    "Structure dense hardware lineups inside crisp 3-column 4px-radius white cards with clean studio cutouts, model labels, and clear pricing rows.",
    "Back up technical credibility through visible manufacturing transparency: a 6-card EU factory/electronics/open-source grid, independent press quotes, and an accessible two-column FAQ."
  ],
  rulesZh: [
    "主体打印机目录与技术拆解铺于冷净 #F8F9FB / #FFFFFF 画布，首屏、工厂纪实横幅与页脚采用 #000000 纯黑压阵拉开工业层次。",
    "#FD5000 普鲁沙橙精准集中于核心按钮、关键图标与促销角标，严禁大面积铺满背景造成视觉疲劳。",
    "全系 3D 打印机与耗材采用规整三列 4px 小圆角白底工程卡片，清爽陈列白棚抠图、机型层级与售价。",
    "中后段以「欧洲原厂制造 / 开源设计 / 独立评测 / 11 万企业背书 / 双栏 FAQ」构建硬核创客信任闭环。"
  ],
  antiAiRulesEn: [
    "NEVER swap Prusa's iconic #FD5000 safety orange for generic SaaS indigo or teal gradients.",
    "NEVER wrap rugged workshop 3D printers inside soft pastel 24px bubbles or floating glassmorphic cards.",
    "NEVER hide authentic factory floor, PCB, and print-farm photography behind abstract 3D spline art.",
    "NEVER pair white text directly on #FD5000 in light UI tokens; keep dark #140800 ink for crisp >= 5.5:1 button readability."
  ],
  antiAiRulesZh: [
    "严禁将标志性的 #FD5000 工业亮橙替换为泛滥的 SaaS 蓝紫渐变。",
    "严禁给硬核 3D 打印机套上柔和粉彩 24px 大圆角气泡或毛玻璃浮卡。",
    "严禁用抽象几何插画替代真实的打印农场、电路板产线与工厂实拍图。",
    "严禁在亮橙 #FD5000 按钮底色上误用低对比白字，浅色令牌统一配高可读深色 #140800 前景。"
  ],
  scraped: prusa3dScrapedData
};
