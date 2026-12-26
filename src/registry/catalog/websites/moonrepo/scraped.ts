import type { CatalogScrapedData } from "@/core/design-md";

export const moonrepoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://moonrepo.dev/",
      desktopImg: "/catalog/moonrepo/pages/home-desktop.webp",
      mobileImg: "/catalog/moonrepo/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗紫黑首屏与品牌标",
          nameEn: "Dark Hero & Brand Intro",
          layoutZh: "暗底主视觉",
          layoutEn: "Hero Banner",
          noteZh: "深黑底色衬托紫色渐变 moonrepo 标题、Plus Jakarta Sans 紧致副标与精简顶栏。",
          noteEn: "Stark matte-black hero framing the purple-accented moonrepo wordmark and concise Plus Jakarta Sans pitch.",
          bounds: {
            desktop: { topPct: 0, heightPct: 26 },
            mobile: { topPct: 0, heightPct: 20 }
          }
        },
        {
          index: "02",
          nameZh: "moon 与 proto 双产品带",
          nameEn: "moon & proto Dual Bands",
          layoutZh: "双栏交替流",
          layoutEn: "Alt Feature",
          noteZh: "切入冷雾灰白（#E5E9F1 / #FFFFFF）画布，以皇家紫 #4A2EC6 按钮分别介绍构建调度与工具链管理。",
          noteEn: "Transitions into soft #E5E9F1/#FFFFFF bands detailing moon task orchestration and proto toolchain management.",
          bounds: {
            desktop: { topPct: 26, heightPct: 55.73 },
            mobile: { topPct: 20, heightPct: 65.25 }
          }
        },
        {
          index: "03",
          nameZh: "浅灰多列品牌页脚",
          nameEn: "Compact Link Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Link Footer",
          noteZh: "整齐收束 Learn、Ecosystem、Support 三列导航与联系入口。",
          noteEn: "Crisp compact footer organizing Learn, Ecosystem, Support columns and contact links.",
          bounds: {
            desktop: { topPct: 81.73, heightPct: 18.27 },
            mobile: { topPct: 85.25, heightPct: 14.75 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://moonrepo.dev/docs",
      desktopImg: "/catalog/moonrepo/pages/docs-desktop.webp",
      mobileImg: "/catalog/moonrepo/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "三栏文档简介与支持表",
          nameEn: "Docs Intro & Matrix",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "典型 Docusaurus 三栏结构，清晰展示多语言支持矩阵（Node/Rust/Go/Python）与快速开始。",
          noteEn: "Clean Docusaurus three-column documentation layout presenting language support matrices and quickstarts.",
          bounds: {
            desktop: { topPct: 0, heightPct: 93.6 },
            mobile: { topPct: 0, heightPct: 93.37 }
          }
        },
        {
          index: "02",
          nameZh: "浅灰多列品牌页脚",
          nameEn: "Compact Link Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Link Footer",
          noteZh: "复用统一简洁文档页脚。",
          noteEn: "Shared compact footer closing docs.",
          bounds: {
            desktop: { topPct: 93.6, heightPct: 6.4 },
            mobile: { topPct: 93.37, heightPct: 6.63 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "moonrepo-sec-01",
      index: "01",
      nameZh: "纯黑紫调首屏主视觉",
      nameEn: "Black & Violet Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/moonrepo/sections/01-div.webp",
      noteZh: "深黑背景配锐利紫粉字标与轻量工具链介绍。",
      noteEn: "Crisp dark hero introducing the moonrepo productivity suite with subtle violet accents."
    },
    {
      id: "moonrepo-sec-02",
      index: "02",
      nameZh: "proto 环境自动化卡片",
      nameEn: "proto Toolchain Band",
      selector: "<div>",
      bbox: "1440 × 538px (y: 996px)",
      img: "/catalog/moonrepo/sections/02-div.webp",
      noteZh: "在冷灰白 #E5E9F1 表面上以皇家紫 #4A2EC6 按钮突出跨语言版本管理。",
      noteEn: "Cool #E5E9F1 surface anchored by royal violet #4A2EC6 CTAs spotlighting proto automation."
    },
    {
      id: "moonrepo-sec-03",
      index: "03",
      nameZh: "简洁多列开源页脚",
      nameEn: "Compact OSS Footer",
      selector: "<footer>",
      bbox: "1440 × 343px (y: 1534px)",
      img: "/catalog/moonrepo/sections/03-footer.webp",
      noteZh: "规整三列导航配版权说明，视觉轻盈零冗余。",
      noteEn: "Clean three-column link directory keeping closing navigation concise."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑高反差首屏画布",
      roleEn: "Pure Black Hero Canvas",
      cssVar: "--bg-hero",
      hex: "#000000",
      share: "43.8%"
    },
    {
      roleZh: "纯白主要阅读背景",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "38.3%"
    },
    {
      roleZh: "冷雾蓝灰功能过渡面",
      roleEn: "Cool Mist Surface",
      cssVar: "--bg-surface",
      hex: "#E5E9F1",
      share: "16.7%"
    },
    {
      roleZh: "标志性皇家紫主按钮",
      roleEn: "Moonrepo Royal Violet",
      cssVar: "--color-accent",
      hex: "#4A2EC6",
      share: "0.7%"
    },
    {
      roleZh: "品红紫辅色高光点缀",
      roleEn: "Orchid Highlight",
      cssVar: "--accent-orchid",
      hex: "#CC61CC",
      share: "0.5%"
    },
    {
      roleZh: "深炭正文阅读字色",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--text-primary",
      hex: "#1C1E21",
      share: "8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "48px",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "40px",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 32px; font-weight: 700; line-height: 1.25;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "20px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "System Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; font-weight: 400;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家紫主行动按钮",
      targetEn: "Royal Violet CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 48px; padding: 0 24px; border-radius: 6px; background: #4A2EC6; color: #FFFFFF;"
    },
    {
      targetZh: "冷雾蓝灰说明面板",
      targetEn: "Cool Mist Info Card",
      radius: "8px",
      border: "1px solid #D6D6E7",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #E5E9F1; border: 1px solid #D6D6E7;"
    },
    {
      targetZh: "文档快捷检索触发框",
      targetEn: "Docs Search Trigger",
      radius: "6px",
      border: "1px solid #D7DFE9",
      shadow: "none",
      cssSnippet: "border-radius: 6px; background: #FFFFFF; border: 1px solid #D7DFE9;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家紫主要行动按钮",
      targetEn: "Primary Violet Button",
      restBg: "#4A2EC6",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#3D24A8",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "transform 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".cta { background: #4A2EC6; color: #FFFFFF; } .cta:hover { background: #3D24A8; }"
    },
    {
      targetZh: "文档紫色文字链接",
      targetEn: "Docs Inline Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#6E58D1",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#4A2EC6",
      transition: "color 150ms ease",
      cssSnippet: "a { color: #6E58D1; } a:hover { color: #4A2EC6; }"
    }
  ]
};
