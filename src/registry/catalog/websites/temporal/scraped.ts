import type { CatalogScrapedData } from "@/core/design-md";

export const temporalScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1171px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://temporal.io/",
      desktopImg: "/catalog/temporal/pages/home-desktop.jpg",
      mobileImg: "/catalog/temporal/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "紫黄光带首屏主视觉",
          nameEn: "Hero & Gradient Banner",
          layoutZh: "暗底主视觉",
          layoutEn: "Hero + Banner",
          noteZh: "64px 轻字重 Aeonik 标题搭配蓝紫琥珀流光横幅，阐述面向 AI 的耐久执行引擎。",
          noteEn: "Airy light-weight 64px Aeonik display headline floating above a rich indigo-to-amber gradient showcase.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.44 },
            mobile: { topPct: 0, heightPct: 6.42 }
          }
        },
        {
          index: "02",
          nameZh: "故障自愈工作流代码演示",
          nameEn: "Durable Workflow Code",
          layoutZh: "代码演示窗",
          layoutEn: "Code Replay",
          noteZh: "实时交互演示 Python/Go 工作流在节点故障后自动恢复执行。",
          noteEn: "Interactive workflow visualizer demonstrating automatic failure recovery using clean Noto Sans Mono code.",
          bounds: {
            desktop: { topPct: 8.44, heightPct: 35.56 },
            mobile: { topPct: 6.42, heightPct: 36.58 }
          }
        },
        {
          index: "03",
          nameZh: "核心特性与多语言生态",
          nameEn: "Platform & SDK Suite",
          layoutZh: "图文交替流",
          layoutEn: "Alt Feature",
          noteZh: "穿插明黄 #FECB2F 卡片与深蓝灰图表，展开高可用架构与企业案例。",
          noteEn: "Alternates dark slate technical diagrams with punchy #FECB2F highlights and enterprise case studies.",
          bounds: {
            desktop: { topPct: 44, heightPct: 49.94 },
            mobile: { topPct: 43, heightPct: 45.07 }
          }
        },
        {
          index: "04",
          nameZh: "深黑多列品牌页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Link Footer",
          noteZh: "收束文档、SDK、云定价、安全合规与全球社区链接。",
          noteEn: "Structured dark footer linking docs, SDKs, Temporal Cloud, security, and community events.",
          bounds: {
            desktop: { topPct: 93.94, heightPct: 6.06 },
            mobile: { topPct: 88.07, heightPct: 11.93 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://temporal.io/pricing",
      desktopImg: "/catalog/temporal/pages/pricing-desktop.webp",
      mobileImg: "/catalog/temporal/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "云定价标题与按量说明",
          nameEn: "Cloud Pricing Hero",
          layoutZh: "居中页头区",
          layoutEn: "Pricing Hero",
          noteZh: "清晰阐述 Temporal Cloud 按 Action 用量计费与起步额度。",
          noteEn: "Crisp dark hero introducing action-based Temporal Cloud pricing tiers and starter credits.",
          bounds: {
            desktop: { topPct: 0, heightPct: 11.32 },
            mobile: { topPct: 0, heightPct: 4.68 }
          }
        },
        {
          index: "02",
          nameZh: "方案结构与常见问答",
          nameEn: "Tiers, Matrix & FAQs",
          layoutZh: "卡片加问答",
          layoutEn: "Tiers + FAQ",
          noteZh: "包含支持级别、存储与命名空间计费表及 Indigo 深蓝常见问答带。",
          noteEn: "Detailed support tiers, action pricing breakdowns, and an indigo-tinted FAQ section.",
          bounds: {
            desktop: { topPct: 11.32, heightPct: 78.34 },
            mobile: { topPct: 4.68, heightPct: 76.56 }
          }
        },
        {
          index: "03",
          nameZh: "深黑多列品牌页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Link Footer",
          noteZh: "复用统一多列站点索引页脚。",
          noteEn: "Shared dark multi-column footer.",
          bounds: {
            desktop: { topPct: 89.66, heightPct: 10.34 },
            mobile: { topPct: 81.24, heightPct: 18.76 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://temporal.io/changelog",
      desktopImg: "/catalog/temporal/pages/changelog-desktop.webp",
      mobileImg: "/catalog/temporal/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "版本更新图文日志",
          nameEn: "Changelog Stream",
          layoutZh: "单栏时间轴",
          layoutEn: "Timeline Feed",
          noteZh: "时间线记录平台能力发布，底部以渐变行动横幅衔接。",
          noteEn: "Chronological engineering release log ending in a vibrant gradient call-to-action banner.",
          bounds: {
            desktop: { topPct: 0, heightPct: 87.09 },
            mobile: { topPct: 0, heightPct: 78.77 }
          }
        },
        {
          index: "02",
          nameZh: "深黑多列品牌页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Link Footer",
          noteZh: "复用统一页脚收尾。",
          noteEn: "Consistent dark footer.",
          bounds: {
            desktop: { topPct: 87.09, heightPct: 12.91 },
            mobile: { topPct: 78.77, heightPct: 21.23 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/product",
      url: "https://temporal.io/product",
      desktopImg: "/catalog/temporal/pages/features-desktop.jpg",
      mobileImg: "/catalog/temporal/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "耐久执行产品首屏",
          nameEn: "Product Platform Hero",
          layoutZh: "暗底主视觉",
          layoutEn: "Hero Banner",
          noteZh: "深炭黑配高亮代码阐述无惧崩溃的工作流平台能力。",
          noteEn: "Introduces resilient durable execution architecture on matte charcoal surfaces.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.39 },
            mobile: { topPct: 0, heightPct: 3.71 }
          }
        },
        {
          index: "02",
          nameZh: "能力全景与架构拆解",
          nameEn: "Capabilities Deep Dive",
          layoutZh: "列表加图表",
          layoutEn: "Feature List",
          noteZh: "系统拆解定时调度、重试机制、人工审批与跨语言 SDK。",
          noteEn: "Breaks down scheduling, retries, human-in-the-loop signals, and polyglot SDKs.",
          bounds: {
            desktop: { topPct: 8.39, heightPct: 84.39 },
            mobile: { topPct: 3.71, heightPct: 82.38 }
          }
        },
        {
          index: "03",
          nameZh: "深黑多列品牌页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Link Footer",
          noteZh: "复用统一页脚收尾。",
          noteEn: "Standard multi-column footer.",
          bounds: {
            desktop: { topPct: 92.78, heightPct: 7.22 },
            mobile: { topPct: 86.09, heightPct: 13.91 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "temporal-sec-01",
      index: "01",
      nameZh: "紫琥珀流光首屏",
      nameEn: "Indigo-Amber Hero Band",
      selector: "<div>",
      bbox: "1440 × 615px (y: 0px)",
      img: "/catalog/temporal/sections/01-div.webp",
      noteZh: "300 极细字重 Aeonik 白字悬浮在紫靛琥珀流光底面上，科技感十足。",
      noteEn: "Ultra-light 300-weight Aeonik display headline floating across indigo and amber light planes."
    },
    {
      id: "temporal-sec-02",
      index: "02",
      nameZh: "故障恢复标题过渡带",
      nameEn: "Recovery Section Header",
      selector: "<div>",
      bbox: "1440 × 438px (y: 615px)",
      img: "/catalog/temporal/sections/02-div.webp",
      noteZh: "哑光 #141414 黑底衬托克制等宽标签与 48px 细字大标。",
      noteEn: "Matte #141414 backdrop framing subtle monospace labels and airy 48px display typography."
    },
    {
      id: "temporal-sec-03",
      index: "03",
      nameZh: "交互式工作流代码面板",
      nameEn: "Workflow Code Panel",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1053px)",
      img: "/catalog/temporal/sections/03-header.webp",
      noteZh: "深蓝灰 #1E293B 边框包裹清晰 Python 工作流代码与状态胶囊。",
      noteEn: "Slate #1E293B frames showcasing readable Python workflow definitions and status chips."
    },
    {
      id: "temporal-sec-04",
      index: "04",
      nameZh: "深黑多列生态页脚",
      nameEn: "Multi-Column Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 755px (y: 11714px)",
      img: "/catalog/temporal/sections/04-footer.webp",
      noteZh: "清晰归类平台模块、SDK、定价、安全认证与全球开发者活动。",
      noteEn: "Comprehensive footer organizing product docs, SDKs, pricing, compliance, and events."
    }
  ],
  measuredColors: [
    {
      roleZh: "哑光炭黑全局主画布",
      roleEn: "Matte Charcoal Canvas",
      cssVar: "--bg-canvas",
      hex: "#141414",
      share: "74.6%"
    },
    {
      roleZh: "纯黑强对比分隔带",
      roleEn: "Pure Black Contrast Band",
      cssVar: "--bg-deep",
      hex: "#000000",
      share: "12.4%"
    },
    {
      roleZh: "亮白插图与反转卡片",
      roleEn: "Stark White Surface",
      cssVar: "--bg-light",
      hex: "#FFFFFF",
      share: "9.3%"
    },
    {
      roleZh: "温暖琥珀金重点高亮",
      roleEn: "Temporal Amber Gold",
      cssVar: "--color-accent",
      hex: "#FECB2F",
      share: "1.5%"
    },
    {
      roleZh: "深邃石板蓝辅助面",
      roleEn: "Slate Navy Surface",
      cssVar: "--bg-surface",
      hex: "#1E293B",
      share: "1.1%"
    },
    {
      roleZh: "电靛紫焦点边框色",
      roleEn: "Indigo Focus Border",
      cssVar: "--border-indigo",
      hex: "#444CE7",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aeonik",
      freeAlternative: "Outfit",
      size: "64px",
      weight: "300",
      lineHeight: "70.4px",
      tracking: "normal",
      cssSnippet: "font-family: \"Outfit\", sans-serif; font-size: 64px; font-weight: 300; line-height: 1.1;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Aeonik",
      freeAlternative: "Outfit",
      size: "48px",
      weight: "300",
      lineHeight: "52.8px",
      tracking: "0.48px",
      cssSnippet: "font-family: \"Outfit\", sans-serif; font-size: 48px; font-weight: 300; letter-spacing: 0.48px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Aeonik",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Noto Sans Mono",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 16px; font-weight: 400; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑顶部导航栏",
      targetEn: "Slim Dark Topbar",
      radius: "0px",
      border: "1px solid #243349",
      shadow: "none",
      cssSnippet: "height: 53px; background: #141414; border-bottom: 1px solid #243349;"
    },
    {
      targetZh: "代码演示切换胶囊",
      targetEn: "Workflow Tab Pill",
      radius: "9999px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 32px; padding: 0 16px; border-radius: 9999px; background: #1E293B; color: #CACBF9;"
    },
    {
      targetZh: "电靛紫轮廓代码卡",
      targetEn: "Indigo Edge Code Card",
      radius: "8px",
      border: "1px solid #444CE7",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #141414; border: 1px solid #444CE7;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀金行动主按钮",
      targetEn: "Primary Amber CTA",
      restBg: "#FECB2F",
      restBorder: "none",
      restColor: "#141414",
      hoverBg: "#FFD85E",
      hoverBorder: "none",
      hoverColor: "#000000",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #FECB2F; color: #141414; } .cta:hover { background: #FFD85E; }"
    },
    {
      targetZh: "代码场景切换标签",
      targetEn: "Scenario Pill Tab",
      restBg: "#1E293B",
      restBorder: "1px solid transparent",
      restColor: "#CACBF9",
      hoverBg: "#243349",
      hoverBorder: "1px solid #444CE7",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".tab:hover { background: #243349; border-color: #444CE7; color: #FFFFFF; }"
    }
  ]
};
