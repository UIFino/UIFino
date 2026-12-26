import type { CatalogScrapedData } from "@/core/design-md";

export const rspackScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1152px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://rspack.rs/",
      desktopImg: "/catalog/rspack/pages/home-desktop.webp",
      mobileImg: "/catalog/rspack/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "毛玻璃顶栏与搜索",
          nameEn: "Blur Rspress Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 25px 高强度毛玻璃顶栏，承载 Rspack 橙标、指南/配置/生态菜单与 Ctrl+K 检索。",
          noteEn: "64px frosted Rspress header (25px blur) with the amber-orange Rspack mark, guide links, and search pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.22 },
            mobile: { topPct: 0, heightPct: 0.95 }
          }
        },
        {
          index: "02",
          nameZh: "暖橙首屏与性能卡片",
          nameEn: "Hero & Core Highlights",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + 4 Cards",
          noteZh: "纯白底配 72px 暖橙渐层 Rspack 标题、双按钮与 Fast Startup / HMR / Webpack 兼容四卡片。",
          noteEn: "Crisp white hero showcasing the vibrant orange-amber Rspack display mark, dual CTAs, and four feature tiles.",
          bounds: {
            desktop: { topPct: 1.22, heightPct: 22.78 },
            mobile: { topPct: 0.95, heightPct: 21.05 }
          }
        },
        {
          index: "03",
          nameZh: "闪电跑分对比横条",
          nameEn: "Benchmark Bar Charts",
          layoutZh: "数据图表带",
          layoutEn: "Speed Bars",
          noteZh: "以橙黄对比色横向条形图直观量化 Rust 构建器相较传统工具的耗时优势。",
          noteEn: "Clean amber-and-orange horizontal benchmark bars quantifying Rust build velocity.",
          bounds: {
            desktop: { topPct: 24, heightPct: 15 },
            mobile: { topPct: 22, heightPct: 14 }
          }
        },
        {
          index: "04",
          nameZh: "特性矩阵与 Rstack 生态",
          nameEn: "Features & Rstack Suite",
          layoutZh: "多列网格卡",
          layoutEn: "Grid + Suite",
          noteZh: "依次展开 Code Splitting、Tree Shaking、模块联邦以及 Rsbuild/Rslib/Rspress 全家桶。",
          noteEn: "Structured grid cataloging bundling features followed by the full Rstack toolchain (Rsbuild, Rslib, Rspress).",
          bounds: {
            desktop: { topPct: 39, heightPct: 33 },
            mobile: { topPct: 36, heightPct: 37 }
          }
        },
        {
          index: "05",
          nameZh: "创新团队徽标与页脚",
          nameEn: "Innovators & Footer",
          layoutZh: "徽标加页脚",
          layoutEn: "Logos + Footer",
          noteZh: "整齐陈列 ByteDance、Microsoft、Amazon、Google 等采用方标识并收束至清晰多列页脚。",
          noteEn: "Dense monochrome logo bar (ByteDance, Microsoft, Amazon, Google) closing into a crisp footer.",
          bounds: {
            desktop: { topPct: 72, heightPct: 28 },
            mobile: { topPct: 73, heightPct: 27 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rspack-sec-01",
      index: "01",
      nameZh: "毛玻璃顶部导航栏",
      nameEn: "Frosted Rspress Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/rspack/sections/01-header.webp",
      noteZh: "高通透 25px 背景模糊顶栏搭配橙黑对比徽标与精简菜单。",
      noteEn: "Ultra-frosted 25px blur topbar pairing crisp black links with the orange Rspack mark."
    },
    {
      id: "rspack-sec-02",
      index: "02",
      nameZh: "炽橙主视觉与快速启动",
      nameEn: "Amber Hero & Pitch",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/rspack/sections/02-hero.webp",
      noteZh: "白底画布衬托 72px 暖橙品牌大字与醒目行动按钮，极速感鲜明。",
      noteEn: "Stark white canvas highlighting a bold 72px amber-orange wordmark and crisp action pills."
    },
    {
      id: "rspack-sec-03",
      index: "03",
      nameZh: "闪电基准跑分图表",
      nameEn: "Lightning Fast Benchmarks",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1100px)",
      img: "/catalog/rspack/sections/03-features.webp",
      noteZh: "清晰横向进度条对比冷启动、热更新与生产打包耗时。",
      noteEn: "Clear horizontal bars visualizing cold-build, HMR, and production bundle speedups."
    },
    {
      id: "rspack-sec-04",
      index: "04",
      nameZh: "完备特性与 Rstack 矩阵",
      nameEn: "Full Features & Rstack",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2300px)",
      img: "/catalog/rspack/sections/04-ecosystem.webp",
      noteZh: "浅灰细边图标卡整齐呈现全套 Rust 构建与测试生态。",
      noteEn: "Neatly spaced feature tiles linking Rsbuild, Rslib, Rspress, Rsdoctor, and Rstest."
    },
    {
      id: "rspack-sec-05",
      index: "05",
      nameZh: "采用团队徽标与页脚",
      nameEn: "Adopters & Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 4405px)",
      img: "/catalog/rspack/sections/05-footer.webp",
      noteZh: "高密度单色品牌墙搭配清爽多列导航收尾。",
      noteEn: "High-trust monochrome enterprise logo grid resting above a balanced multi-column footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白清爽全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "86.8%"
    },
    {
      roleZh: "浅灰卡片与分割背景",
      roleEn: "Soft Border Gray",
      cssVar: "--border-default",
      hex: "#E4E4E4",
      share: "11.3%"
    },
    {
      roleZh: "极浅灰搜索框填充面",
      roleEn: "Subtle Surface Wash",
      cssVar: "--bg-surface",
      hex: "#F2F2F2",
      share: "1.3%"
    },
    {
      roleZh: "暖黄跑分高亮辅色",
      roleEn: "Golden Speed Accent",
      cssVar: "--accent-gold",
      hex: "#DFC228",
      share: "0.6%"
    },
    {
      roleZh: "深墨黑主标题与文字",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--text-primary",
      hex: "#242424",
      share: "10%"
    },
    {
      roleZh: "标志性炽橙强调色",
      roleEn: "Rspack Flame Orange",
      cssVar: "--color-accent",
      hex: "#D14B00",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Open Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "93.6px",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.3;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Open Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "18px",
      weight: "700",
      lineHeight: "27px",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 18px; font-weight: 700; line-height: 1.5;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Open Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "25.6px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.6;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "system-ui",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "23.8px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; font-weight: 400; line-height: 1.7;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "高通透毛玻璃顶栏",
      targetEn: "Frosted Blur Header",
      radius: "0px",
      border: "1px solid #E4E4E4",
      shadow: "none",
      extra: "backdrop-filter: blur(25px)",
      cssSnippet: "height: 64px; background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(25px);"
    },
    {
      targetZh: "炽橙主行动按钮",
      targetEn: "Flame Orange CTA",
      radius: "999px",
      border: "none",
      shadow: "none",
      cssSnippet: "padding: 0 24px; border-radius: 999px; background: #C24600; color: #FFFFFF;"
    },
    {
      targetZh: "特性细边白底卡片",
      targetEn: "Feature Grid Card",
      radius: "12px",
      border: "1px solid #E4E4E4",
      shadow: "none",
      cssSnippet: "border-radius: 12px; background: #FFFFFF; border: 1px solid #E4E4E4;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炽橙主要行动按钮",
      targetEn: "Primary Orange CTA",
      restBg: "#C24600",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#A63C00",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #C24600; color: #FFFFFF; } .cta:hover { background: #A63C00; }"
    },
    {
      targetZh: "Rstack 生态子卡",
      targetEn: "Ecosystem Module Card",
      restBg: "#FFFFFF",
      restBorder: "1px solid #E4E4E4",
      restColor: "#242424",
      hoverBg: "#F9FAFB",
      hoverBorder: "1px solid #FF8B00",
      hoverColor: "#0B0C0E",
      transition: "all 150ms ease",
      cssSnippet: ".eco-card:hover { background: #F9FAFB; border-color: #FF8B00; }"
    }
  ]
};
