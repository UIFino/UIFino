import type { CatalogScrapedData } from "@/core/design-md";

export const vitestScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://vitest.dev/",
      desktopImg: "/catalog/vitest/pages/home-desktop.webp",
      mobileImg: "/catalog/vitest/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭黑顶部导航栏",
          nameEn: "Dark Slate Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "81px #16171D 顶栏配 1px #3B3440 底线，承载 Vitest 标志、指南/API/配置入口与 ⌘K 检索。",
          noteEn: "81px #16171D header edged by a 1px #3B3440 rule housing the Vitest mark, guide links, and ⌘K search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.71 },
            mobile: { topPct: 0, heightPct: 1.4 }
          }
        },
        {
          index: "02",
          nameZh: "翠绿光束首屏主视觉",
          nameEn: "Hero & Emerald Graphic",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Graphic",
          noteZh: "与 Vite 一脉相承的 60px APK Protocol 紧字距大标，视觉主光换为荧光翠绿等距测试卡片。",
          noteEn: "Shares Vite's tight-tracked 60px APK Protocol typography while pivoting the isometric glow to electric emerald.",
          bounds: {
            desktop: { topPct: 1.71, heightPct: 24.29 },
            mobile: { topPct: 1.4, heightPct: 22.6 }
          }
        },
        {
          index: "03",
          nameZh: "核心特性双栏网格",
          nameEn: "Fast & Integrated Grid",
          layoutZh: "双栏网格卡",
          layoutEn: "2-Col Grid",
          noteZh: "细边暗色线框卡片展示 Jest 兼容、ESM 原生支持、组件测试与即时 HMR 监听模式。",
          noteEn: "Hairline-bordered dark cards highlighting Jest compatibility, native ESM, UI mode, and instant watch reruns.",
          bounds: {
            desktop: { topPct: 26, heightPct: 27 },
            mobile: { topPct: 24, heightPct: 30 }
          }
        },
        {
          index: "04",
          nameZh: "赞助商与 VoidZero 生态",
          nameEn: "Sponsors & Ecosystem",
          layoutZh: "徽标展示墙",
          layoutEn: "Logo Wall",
          noteZh: "居中展示 VoidZero、Vercel、Chromatic、Bolt 等白金赞助商标识。",
          noteEn: "Clean monochrome sponsor showcase highlighting VoidZero, Vercel, Chromatic, and Bolt.",
          bounds: {
            desktop: { topPct: 53, heightPct: 27 },
            mobile: { topPct: 54, heightPct: 24 }
          }
        },
        {
          index: "05",
          nameZh: "绿光行动横幅与页脚",
          nameEn: "Emerald CTA & Footer",
          layoutZh: "绿光横幅尾",
          layoutEn: "CTA + Footer",
          noteZh: "高对比翠绿光晕“Start testing with Vitest”横幅下接简洁导航与 MIT 版权。",
          noteEn: "Vibrant emerald-glow 'Start testing with Vitest' banner terminating in a minimalist footer.",
          bounds: {
            desktop: { topPct: 80, heightPct: 20 },
            mobile: { topPct: 78, heightPct: 22 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "发布日志",
      titleEn: "Releases",
      path: "/releases",
      url: "https://vitest.dev/releases",
      desktopImg: "/catalog/vitest/pages/changelog-desktop.webp",
      mobileImg: "/catalog/vitest/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶部导航栏",
          nameEn: "Docs Topbar",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "复用 81px VitePress 顶部导航结构，衔接浅色高可读发布说明。",
          noteEn: "Shared 81px VitePress topbar framing the light-mode releases guide.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.72 },
            mobile: { topPct: 0, heightPct: 1.92 }
          }
        },
        {
          index: "02",
          nameZh: "发布周期与版本策略",
          nameEn: "Release Cycle Docs",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "清晰记录主次版本周期、支持窗口、弃用策略与实验性功能说明。",
          noteEn: "Documents release cadence, version support matrix, deprecations, and experimental APIs.",
          bounds: {
            desktop: { topPct: 2.72, heightPct: 94.29 },
            mobile: { topPct: 1.92, heightPct: 91.94 }
          }
        },
        {
          index: "03",
          nameZh: "简洁文档页脚",
          nameEn: "Docs Footer",
          layoutZh: "单行轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "标注 MIT 协议与 VoidZero 版权信息。",
          noteEn: "Minimal footer stating MIT license and VoidZero copyright.",
          bounds: {
            desktop: { topPct: 97.01, heightPct: 2.99 },
            mobile: { topPct: 93.86, heightPct: 6.14 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "vitest-sec-01",
      index: "01",
      nameZh: "深炭黑顶部导航栏",
      nameEn: "Dark Slate Header Bar",
      selector: "<header>",
      bbox: "1440 × 81px (y: 0px)",
      img: "/catalog/vitest/sections/01-header.webp",
      noteZh: "统一 VoidZero 家族 81px #16171D 顶栏与 1px #3B3440 底线。",
      noteEn: "Unified VoidZero 81px #16171D header bounded by a 1px #3B3440 rule."
    },
    {
      id: "vitest-sec-02",
      index: "02",
      nameZh: "翠绿测试首屏主视觉",
      nameEn: "Emerald Testing Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 81px)",
      img: "/catalog/vitest/sections/02-hero.webp",
      noteZh: "紧字距白字标题配合绿色等距测试线框，打造凌厉速度感。",
      noteEn: "Tight-tracked white display copy floating beside crisp emerald isometric test graphics."
    },
    {
      id: "vitest-sec-03",
      index: "03",
      nameZh: "核心特性双栏线框区",
      nameEn: "Feature Grid Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1050px)",
      img: "/catalog/vitest/sections/03-features.webp",
      noteZh: "暗底细边框卡片清晰展示快、轻、集成三大工程特点。",
      noteEn: "Minimal dark hairline cards spotlighting speed, Jest compatibility, and Vite integration."
    },
    {
      id: "vitest-sec-04",
      index: "04",
      nameZh: "生态赞助商单色徽标墙",
      nameEn: "Open Source Sponsors",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2550px)",
      img: "/catalog/vitest/sections/04-sponsors.webp",
      noteZh: "单色灰阶整齐陈列 Vercel、Chromatic、Bolt 与 VoidZero 徽标。",
      noteEn: "Disciplined monochrome tiers crediting Vercel, Chromatic, Bolt, and VoidZero."
    },
    {
      id: "vitest-sec-05",
      index: "05",
      nameZh: "翠绿光晕行动横幅页脚",
      nameEn: "Emerald CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 3893px)",
      img: "/catalog/vitest/sections/05-footer.webp",
      noteZh: "极具冲击力的绿光渐变行动卡片下接轻量版权尾栏。",
      noteEn: "High-contrast emerald-glow callout banner leading into a clean minimalist footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "深曜炭黑全局主画布",
      roleEn: "Obsidian Slate Canvas",
      cssVar: "--bg-canvas",
      hex: "#16171D",
      share: "99.9%"
    },
    {
      roleZh: "搜索框与内嵌暗面",
      roleEn: "Elevated Search Surface",
      cssVar: "--bg-surface",
      hex: "#14121A",
      share: "0.5%"
    },
    {
      roleZh: "纯白高对比主标题",
      roleEn: "Crisp White Heading",
      cssVar: "--text-primary",
      hex: "#FFFFFF",
      share: "7%"
    },
    {
      roleZh: "次要说明中性灰",
      roleEn: "Muted Neutral Gray",
      cssVar: "--text-muted",
      hex: "#98989F",
      share: "4%"
    },
    {
      roleZh: "暗紫灰发丝边框",
      roleEn: "Hairline Rule Border",
      cssVar: "--border-rule",
      hex: "#3B3440",
      share: "2%"
    },
    {
      roleZh: "荧光翠绿测试强调色",
      roleEn: "Vitest Emerald Accent",
      cssVar: "--color-accent",
      hex: "#4ADE80",
      share: "1.5%"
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
      targetZh: "深炭黑顶部导航栏",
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
      targetZh: "特性细边暗色卡片",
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
      targetZh: "翠绿主行动按钮",
      targetEn: "Primary Emerald CTA",
      restBg: "#4ADE80",
      restBorder: "none",
      restColor: "#0A0A0F",
      hoverBg: "#22C55E",
      hoverBorder: "none",
      hoverColor: "#0A0A0F",
      transition: "background-color 150ms ease",
      cssSnippet: ".cta { background: #4ADE80; color: #0A0A0F; } .cta:hover { background: #22C55E; }"
    }
  ]
};
