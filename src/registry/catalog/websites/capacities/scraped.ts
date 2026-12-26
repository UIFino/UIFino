import type { CatalogScrapedData } from "@/core/design-md";

export const capacitiesScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://capacities.io/",
      desktopImg: "/catalog/capacities/pages/home-desktop.jpg",
      mobileImg: "/catalog/capacities/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "清爽顶部导航栏",
          nameEn: "Global Top Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面与移动均高 64px，左侧几何轨道标志，中部功能定价入口，右侧炭灰开始按钮。",
          noteEn: "64px header pairing the orbital studio mark with concise links and a charcoal Get Started CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.5 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "首屏与对象理念区",
          nameEn: "Hero & App Showcase",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Studio",
          noteZh: "64px 紧凑 Inter 大标题与柔和纸感视窗，衔接核心对象化知识理念阐述。",
          noteEn: "64px tight Inter headline resting above a calm workspace mockup and editorial product overview.",
          bounds: {
            desktop: { topPct: 0.5, heightPct: 34.65 },
            mobile: { topPct: 0.4, heightPct: 26.7 }
          }
        },
        {
          index: "03",
          nameZh: "粉彩对象卡片展示",
          nameEn: "Think In Things Band",
          layoutZh: "淡彩对象卡",
          layoutEn: "Pastel Cards",
          noteZh: "以低饱和玫瑰粉、天空蓝与奶油黄卡片生动对比传统文件夹树与对象网络。",
          noteEn: "Soft pastel object tiles contrasting structured knowledge types against legacy nested folders.",
          bounds: {
            desktop: { topPct: 35.15, heightPct: 4.02 },
            mobile: { topPct: 27.1, heightPct: 5.8 }
          }
        },
        {
          index: "04",
          nameZh: "写作与自动化工作流",
          nameEn: "Writing & Workflow",
          layoutZh: "图文功能流",
          layoutEn: "Feature Flow",
          noteZh: "细腻展示块级写作体验、双向关联与低摩擦内容录入界面。",
          noteEn: "Clean editorial previews walking through effortless block editing and automatic backlinking.",
          bounds: {
            desktop: { topPct: 39.17, heightPct: 20.25 },
            mobile: { topPct: 32.9, heightPct: 22.62 }
          }
        },
        {
          index: "05",
          nameZh: "每日笔记与日历联动",
          nameEn: "Start With Today",
          layoutZh: "日历图文带",
          layoutEn: "Daily Notes",
          noteZh: "突出以每日日志为中枢的思考节奏，搭配时间轴与标签回顾预览。",
          noteEn: "Daily-note hub showcasing calm calendar navigation and cross-referenced daily reflection.",
          bounds: {
            desktop: { topPct: 59.42, heightPct: 15.92 },
            mobile: { topPct: 55.52, heightPct: 18.48 }
          }
        },
        {
          index: "06",
          nameZh: "个人定位与隐私承诺",
          nameEn: "Privacy & Export Band",
          layoutZh: "双栏承诺带",
          layoutEn: "Privacy Note",
          noteZh: "明确个人专属思考工具定位，强调随时导出 Markdown 与开放数据格式。",
          noteEn: "Personal-first statement reinforcing portable Markdown exports and calm zero-bloat focus.",
          bounds: {
            desktop: { topPct: 75.34, heightPct: 12.66 },
            mobile: { topPct: 74.0, heightPct: 13.0 }
          }
        },
        {
          index: "07",
          nameZh: "召唤横幅与深色页脚",
          nameEn: "CTA & Dark Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "桌面收束于暖白召唤与深炭灰多列页脚；移动端在 32000px 上限内完整呈现核心亮点。",
          noteEn: "Desktop closes cleanly into a warm CTA and #1A1A1D multi-column footer with clear directory links.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://capacities.io/pricing",
      desktopImg: "/catalog/capacities/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/capacities/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "双端均高 64px，保持跨页一致的轻量导航结构。",
          noteEn: "Consistent 64px navigation header linking home, pricing, and changelog updates.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "定价方案卡片区",
          nameEn: "Pricing Tier Cards",
          layoutZh: "三列套餐卡",
          layoutEn: "3-Col Tiers",
          noteZh: "对比 Basic、Pro 与 Believer 三档套餐价格、年付优惠与核心能力。",
          noteEn: "Clear tier comparison separating Basic free access, Pro AI features, and Believer support.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 24.36 },
            mobile: { topPct: 0.4, heightPct: 30.6 }
          }
        },
        {
          index: "03",
          nameZh: "用户口碑与指标带",
          nameEn: "Community Proof",
          layoutZh: "图文数据带",
          layoutEn: "Proof & Stats",
          noteZh: "展示社区好评评分、活跃用户量级与真实工作流案例。",
          noteEn: "Review highlights paired with clean community ratings and user adoption numbers.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 20.0 },
            mobile: { topPct: 31.0, heightPct: 16.0 }
          }
        },
        {
          index: "04",
          nameZh: "详细权益对比表",
          nameEn: "Feature Matrix",
          layoutZh: "全量对比表",
          layoutEn: "Plan Matrix",
          noteZh: "细致列出同步空间、AI 额度、离线访问与导出安全各项开关。",
          noteEn: "Comprehensive matrix detailing storage, AI quotas, offline availability, and export tools.",
          bounds: {
            desktop: { topPct: 45.0, heightPct: 47.44 },
            mobile: { topPct: 47.0, heightPct: 39.46 }
          }
        },
        {
          index: "05",
          nameZh: "深炭灰全局页脚",
          nameEn: "Global Dark Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "统一收录产品、资源、社群与隐私条款目录。",
          noteEn: "Dark charcoal footer organizing product links, community hubs, and documentation.",
          bounds: {
            desktop: { topPct: 92.44, heightPct: 7.56 },
            mobile: { topPct: 86.46, heightPct: 13.54 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/whats-new",
      url: "https://capacities.io/whats-new",
      desktopImg: "/catalog/capacities/pages/changelog-desktop.webp",
      mobileImg: "/catalog/capacities/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "双端高 64px，保持与首页一致的轻盈品牌顶栏。",
          noteEn: "Shared 64px navigation header maintaining seamless orientation inside release notes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.59 },
            mobile: { topPct: 0, heightPct: 0.97 }
          }
        },
        {
          index: "02",
          nameZh: "日志标题引言区",
          nameEn: "Changelog Intro",
          layoutZh: "双栏标题带",
          layoutEn: "Intro Band",
          noteZh: "清晰声明版本更新节奏并附带订阅与反馈入口。",
          noteEn: "Concise What's new intro pairing release cadence notes with clean navigation cues.",
          bounds: {
            desktop: { topPct: 1.59, heightPct: 9.37 },
            mobile: { topPct: 0.97, heightPct: 6.07 }
          }
        },
        {
          index: "03",
          nameZh: "版本更新图文流",
          nameEn: "Release Notes Feed",
          layoutZh: "时间轴卡片",
          layoutEn: "Timeline Feed",
          noteZh: "按时间倒序陈列语音听写、Apple Watch 应用、桌面快记与平板重构日志。",
          noteEn: "Chronological entries detailing dictation, watchOS support, quick capture, and tablet updates.",
          bounds: {
            desktop: { topPct: 10.96, heightPct: 70.11 },
            mobile: { topPct: 7.04, heightPct: 60.16 }
          }
        },
        {
          index: "04",
          nameZh: "深色全局页脚",
          nameEn: "Global Dark Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "清晰多列导航与订阅栏收尾整个更新日志页。",
          noteEn: "Structured dark directory footer closing out the release notes archive cleanly.",
          bounds: {
            desktop: { topPct: 81.07, heightPct: 18.93 },
            mobile: { topPct: 67.2, heightPct: 32.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "capacities-sec-01",
      index: "01",
      nameZh: "清爽顶部导航栏",
      nameEn: "Minimal Top Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/capacities/sections/01-header.webp",
      noteZh: "高 64px，克制黑白几何标志与石墨炭主按钮。",
      noteEn: "64px crisp top bar uniting the orbital mark with neutral charcoal navigation controls."
    },
    {
      id: "capacities-sec-02",
      index: "02",
      nameZh: "首屏与工作室画幅",
      nameEn: "Mind Studio Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/capacities/sections/02-div.webp",
      noteZh: "紧排大标题搭配细腻桌面界面截图营造安静专注感。",
      noteEn: "Tight Inter hero typography framing a calm, paper-warm workspace mockup."
    },
    {
      id: "capacities-sec-03",
      index: "03",
      nameZh: "对象化思维对比区",
      nameEn: "Think In Things Band",
      selector: "<article>",
      bbox: "1440 × 516px (y: 4510px)",
      img: "/catalog/capacities/sections/03-article.webp",
      noteZh: "用粉彩对象卡片直观区分笔记类型与传统文件夹层级。",
      noteEn: "Soft pastel object tiles explaining structured thinking versus nested file trees."
    },
    {
      id: "capacities-sec-04",
      index: "04",
      nameZh: "无摩擦写作体验",
      nameEn: "Just Start Writing",
      selector: "<article>",
      bbox: "1440 × 840px (y: 5026px)",
      img: "/catalog/capacities/sections/04-article.webp",
      noteZh: "纯净白底呈现轻盈编辑流程与淡黄天蓝提示卡。",
      noteEn: "Airy white showcase illustrating fluid writing and soft-tinted contextual callouts."
    },
    {
      id: "capacities-sec-05",
      index: "05",
      nameZh: "每日日志工作流",
      nameEn: "Start With Today",
      selector: "<article>",
      bbox: "1440 × 840px (y: 7625px)",
      img: "/catalog/capacities/sections/05-article.webp",
      noteZh: "以每日笔记为核心枢纽串联任务、资料与灵感。",
      noteEn: "Daily-note hub linking tasks, references, and fleeting thoughts in one timeline."
    },
    {
      id: "capacities-sec-06",
      index: "06",
      nameZh: "个人专注定位宣言",
      nameEn: "Personal-First Statement",
      selector: "<article>",
      bbox: "1440 × 175px (y: 9668px)",
      img: "/catalog/capacities/sections/06-article.webp",
      noteZh: "简洁横幅强调面向个人思考而非重型团队协作。",
      noteEn: "Concise positioning strip affirming focus on individual minds over team sprawl."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "73.1%"
    },
    {
      roleZh: "温润米白底",
      roleEn: "Warm Alabaster",
      cssVar: "--bg-alabaster",
      hex: "#FBFAF9",
      share: "20.9%"
    },
    {
      roleZh: "淡玫瑰对象色",
      roleEn: "Soft Rose Tint",
      cssVar: "--tint-rose",
      hex: "#FFE4E6",
      share: "3.0%"
    },
    {
      roleZh: "深炭灰页脚底",
      roleEn: "Charcoal Dark Anchor",
      cssVar: "--bg-charcoal",
      hex: "#1A1A1D",
      share: "1.2%"
    },
    {
      roleZh: "天蓝对象辅色",
      roleEn: "Soft Sky Tint",
      cssVar: "--tint-sky",
      hex: "#F0F9FF",
      share: "0.5%"
    },
    {
      roleZh: "奶油黄辅助色",
      roleEn: "Soft Cream Tint",
      cssVar: "--tint-cream",
      hex: "#FFFBEB",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "64px",
      weight: "700",
      lineHeight: "67.2px",
      tracking: "-0.03em",
      cssSnippet: "font: 700 64px/1.05 'Inter', sans-serif; letter-spacing: -0.03em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "33px",
      tracking: "-0.01em",
      cssSnippet: "font: 600 24px/33px 'Inter', sans-serif; letter-spacing: -0.01em;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px",
      tracking: "0em",
      cssSnippet: "font: 500 14px/20px 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Overpass Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px",
      tracking: "0em",
      cssSnippet: "font: 400 12px/16px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主操作炭灰按钮",
      targetEn: "Primary Action Button",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 32px; padding: 0 10px",
      cssSnippet: "height: 32px; padding: 0 10px; border-radius: 8px; background: #454447;"
    },
    {
      targetZh: "粉彩对象卡片",
      targetEn: "Pastel Object Card",
      radius: "12px",
      border: "1px solid #ECEBEA",
      shadow: "none",
      extra: "soft semantic tint",
      cssSnippet: "border: 1px solid #ECEBEA; border-radius: 12px; background: #FBFAF9;"
    },
    {
      targetZh: "更新日志内容卡",
      targetEn: "Changelog Entry Frame",
      radius: "16px",
      border: "1px solid #ECEBEA",
      shadow: "0 1px 3px rgba(26, 26, 29, 0.04)",
      extra: "clean editorial frame",
      cssSnippet: "border: 1px solid #ECEBEA; border-radius: 16px; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭灰开始按钮",
      targetEn: "Get Started CTA",
      restBg: "#454447",
      restBorder: "0px none",
      restColor: "#F5F4F3",
      hoverBg: "#1A1A1D",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease",
      cssSnippet: ".btn-start:hover { background: #1A1A1D; color: #FFFFFF; }"
    },
    {
      targetZh: "粉彩导航入口卡",
      targetEn: "Object Preview Card",
      restBg: "#FBFAF9",
      restBorder: "1px solid #ECEBEA",
      restColor: "#1A1A1D",
      hoverBg: "#FFE4E6",
      hoverBorder: "1px solid #FDCACA",
      hoverColor: "#1A1A1D",
      transition: "background-color 0.2s ease, border-color 0.2s ease",
      cssSnippet: ".object-card:hover { background: #FFE4E6; border-color: #FDCACA; }"
    }
  ]
};
