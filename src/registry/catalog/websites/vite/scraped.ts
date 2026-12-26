import type { CatalogScrapedData } from "@/core/design-md";

export const viteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://vite.dev/",
      desktopImg: "/catalog/vite/pages/home-desktop.webp",
      mobileImg: "/catalog/vite/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫黑顶部导航栏",
          nameEn: "Dark Violet Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "81px 深色 #16171D 导航栏，左侧 Vite 标志与版本链接、中间文档/插件/配置入口、右侧搜索与主题切换。",
          noteEn: "81px #16171D header combining the Vite mark, docs/guide/config links, Cmd+K search, and social actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.01 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "暗紫光束首屏主视觉",
          nameEn: "Hero & VoidZero Visual",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Graphic",
          noteZh: "APK Protocol 紧字距大标“The Build Tool for the Web”，配深紫 #370A7F 棱镜线框插画与双按钮。",
          noteEn: "Tight-tracked APK Protocol headline paired with glowing violet isometric build-pipeline art and dual CTAs.",
          bounds: {
            desktop: { topPct: 1.01, heightPct: 14.99 },
            mobile: { topPct: 0.78, heightPct: 13.22 }
          }
        },
        {
          index: "03",
          nameZh: "开发体验与双栏网格",
          nameEn: "DX & Feature Grid",
          layoutZh: "双栏网格卡",
          layoutEn: "2-Col Grid",
          noteZh: "展示毫秒级 HMR、ES 模块原生服务与 Rolldown 驱动的构建特性暗色线框卡片。",
          noteEn: "Dark hairline-bordered feature cards illustrating instant HMR, native ESM serving, and Rolldown bundling.",
          bounds: {
            desktop: { topPct: 16, heightPct: 24 },
            mobile: { topPct: 14, heightPct: 26 }
          }
        },
        {
          index: "04",
          nameZh: "共享底座与生态框架",
          nameEn: "Shared Foundation & Frameworks",
          layoutZh: "三列网格卡",
          layoutEn: "3-Col Bento",
          noteZh: "呈现插件生态、SSR 原生支持与 React、Vue、Svelte、Nuxt 等主流框架兼容带。",
          noteEn: "Showcases plugin ecosystem, SSR readiness, and framework integrations spanning React, Vue, Svelte, and Nuxt.",
          bounds: {
            desktop: { topPct: 40, heightPct: 24 },
            mobile: { topPct: 40, heightPct: 24 }
          }
        },
        {
          index: "05",
          nameZh: "社区数据与赞助徽标",
          nameEn: "Stats & Open Source Sponsors",
          layoutZh: "数据加徽标",
          layoutEn: "Stats + Logos",
          noteZh: "展示 80k+ Star 与 80M+ 月下载量统计，衔接 VoidZero 与 Bolt、StackBlitz 等赞助墙。",
          noteEn: "Highlights 80k+ GitHub stars and 80M+ monthly downloads above VoidZero, Bolt, and open-source sponsor logos.",
          bounds: {
            desktop: { topPct: 64, heightPct: 22 },
            mobile: { topPct: 64, heightPct: 24 }
          }
        },
        {
          index: "06",
          nameZh: "行动横幅与深炭页脚",
          nameEn: "Start CTA & Footer",
          layoutZh: "紫光横幅尾",
          layoutEn: "CTA + Footer",
          noteZh: "醒目紫黑“Start building with Vite”行动卡片下接极简版权与导航链接。",
          noteEn: "Bold violet-glow 'Start building with Vite' banner terminating in a streamlined dark footer.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "发布日志",
      titleEn: "Releases",
      path: "/releases",
      url: "https://vite.dev/releases",
      desktopImg: "/catalog/vite/pages/changelog-desktop.webp",
      mobileImg: "/catalog/vite/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶部导航栏",
          nameEn: "Docs Topbar",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "复用 81px VitePress 顶部导航结构，衔接浅色高可读发布周期说明页。",
          noteEn: "Shared 81px VitePress navigation shell framing the clean light-mode releases guide.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.5 },
            mobile: { topPct: 0, heightPct: 1.75 }
          }
        },
        {
          index: "02",
          nameZh: "发布周期与语义化版本",
          nameEn: "Release Cycle & SemVer",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "详述主要/次要版本发布节奏、支持矩阵、实验性特性策略与 Node.js 兼容范围。",
          noteEn: "Documents release cadence, supported version matrix, experimental feature policy, and Node.js compatibility.",
          bounds: {
            desktop: { topPct: 2.5, heightPct: 94.75 },
            mobile: { topPct: 1.75, heightPct: 95.8 }
          }
        },
        {
          index: "03",
          nameZh: "文档底部版权栏",
          nameEn: "Docs Footer",
          layoutZh: "单行轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "简洁展示 MIT 许可协议与 VoidZero 版权信息。",
          noteEn: "Minimal footer stating the MIT license and VoidZero attribution.",
          bounds: {
            desktop: { topPct: 97.25, heightPct: 2.75 },
            mobile: { topPct: 97.55, heightPct: 2.45 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "vite-sec-01",
      index: "01",
      nameZh: "深紫黑顶部导航栏",
      nameEn: "Dark Violet Navigation Bar",
      selector: "<header>",
      bbox: "1440 × 81px (y: 0px)",
      img: "/catalog/vite/sections/01-header.webp",
      noteZh: "以 #16171D 炭紫底色配 1px #3B3440 细底线，承载极简图标与快捷搜索。",
      noteEn: "Crisp #16171D bar bounded by a 1px #3B3440 rule housing navigation links and search trigger."
    },
    {
      id: "vite-sec-02",
      index: "02",
      nameZh: "棱镜首屏与大标题",
      nameEn: "Hero & Isometric Art",
      selector: "<section>",
      bbox: "1440 × 840px (y: 81px)",
      img: "/catalog/vite/sections/02-hero.webp",
      noteZh: "超紧字距（-3px）的 60px APK Protocol 白字大标悬浮在紫黑等距芯片线框上方。",
      noteEn: "Ultra-tight (-3px) 60px APK Protocol white display headline above glowing isometric violet graphics."
    },
    {
      id: "vite-sec-03",
      index: "03",
      nameZh: "重构开发体验双栏区",
      nameEn: "Redefining DX Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1100px)",
      img: "/catalog/vite/sections/03-features.webp",
      noteZh: "暗底 #16171D 配 1px #3B3440 紫色调边框卡片展示极速构建工作流。",
      noteEn: "Hairline #3B3440 purple-tinted card frames illustrating instant HMR and optimized bundling."
    },
    {
      id: "vite-sec-04",
      index: "04",
      nameZh: "生态能力与插件卡片",
      nameEn: "Ecosystem & Plugin Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2900px)",
      img: "/catalog/vite/sections/04-ecosystem.webp",
      noteZh: "深紫 #370A7F 高光点缀技术架构图解，突出跨框架统一工具链。",
      noteEn: "Deep #370A7F violet glow cards highlighting cross-framework plugin APIs and SSR architecture."
    },
    {
      id: "vite-sec-05",
      index: "05",
      nameZh: "紫光行动横幅与页脚",
      nameEn: "Violet CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 842px (y: 7150px)",
      img: "/catalog/vite/sections/05-footer.webp",
      noteZh: "底部“Start building with Vite”高对比渐变横幅配清晰收束页脚。",
      noteEn: "Glowing 'Start building with Vite' banner leading directly into a disciplined minimalist footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "深曜紫黑主画布",
      roleEn: "Obsidian Violet Canvas",
      cssVar: "--bg-canvas",
      hex: "#16171D",
      share: "91.4%"
    },
    {
      roleZh: "深邃品牌电紫强调面",
      roleEn: "Deep Electric Violet",
      cssVar: "--color-accent",
      hex: "#370A7F",
      share: "7.7%"
    },
    {
      roleZh: "搜索框与内嵌炭黑面",
      roleEn: "Elevated Search Surface",
      cssVar: "--bg-surface",
      hex: "#14121A",
      share: "0.8%"
    },
    {
      roleZh: "纯白高对比主标题",
      roleEn: "Crisp White Heading",
      cssVar: "--text-primary",
      hex: "#FFFFFF",
      share: "8%"
    },
    {
      roleZh: "紫调中性次级正文灰",
      roleEn: "Muted Violet Gray",
      cssVar: "--text-muted",
      hex: "#98989F",
      share: "4%"
    },
    {
      roleZh: "暗紫卡片发丝边框",
      roleEn: "Violet Hairline Border",
      cssVar: "--border-rule",
      hex: "#3B3440",
      share: "3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "APK Protocol",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "500",
      lineHeight: "67.2px",
      tracking: "-3px",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 60px; font-weight: 500; letter-spacing: -3px; line-height: 1.12;"
    },
    {
      level: "H2 Section",
      detectedFamily: "APK Protocol",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "500",
      lineHeight: "48px",
      tracking: "-1.2px",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 48px; font-weight: 500; letter-spacing: -1.2px; line-height: 1;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "700",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 500; line-height: 1.6;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "12px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; line-height: 1;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深紫黑顶部导航栏",
      targetEn: "Dark Navigation Header",
      radius: "0px",
      border: "1px solid #3B3440",
      shadow: "none",
      cssSnippet: "height: 81px; background: #16171D; border-bottom: 1px solid #3B3440;"
    },
    {
      targetZh: "快捷搜索触发胶囊",
      targetEn: "Search Command Pill",
      radius: "8px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 38px; padding: 0 12px; border-radius: 8px; background: #14121A; color: #98989F;"
    },
    {
      targetZh: "特性线框网格卡片",
      targetEn: "Feature Grid Card",
      radius: "12px",
      border: "1px solid #3B3440",
      shadow: "none",
      cssSnippet: "border-radius: 12px; background: #16171D; border: 1px solid #3B3440;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶部文档文字链接",
      targetEn: "Header Nav Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#98989F",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "color 150ms ease",
      cssSnippet: "nav a { color: #98989F; } nav a:hover { color: #FFFFFF; }"
    },
    {
      targetZh: "深紫品牌主行动按钮",
      targetEn: "Primary Violet CTA",
      restBg: "#646CFF",
      restBorder: "1px solid #747BFF",
      restColor: "#FFFFFF",
      hoverBg: "#747BFF",
      hoverBorder: "1px solid #9398FF",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #646CFF; color: #FFFFFF; } .cta:hover { background: #747BFF; }"
    }
  ]
};
