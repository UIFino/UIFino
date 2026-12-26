import type { CatalogScrapedData } from "@/core/design-md";

export const akiflowScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1288px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://akiflow.com/",
      desktopImg: "/catalog/akiflow/pages/home-desktop.jpg",
      mobileImg: "/catalog/akiflow/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明顶部导航栏",
          nameEn: "Global Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面与移动均高 76px，左侧紫标 Akiflow，右侧精简导航与登录试用按钮。",
          noteEn: "76px bar pairing the purple A-mark logo with clean links and auth actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.78 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "首屏主标题与界图",
          nameEn: "Hero & App Preview",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Mockup",
          noteZh: "54.4px Inter 半粗紧凑标题，下方承接高清紫色调时间块工作台预览。",
          noteEn: "54.4px tightly tracked headline anchored above a full-width planner mockup.",
          bounds: {
            desktop: { topPct: 0.78, heightPct: 11.52 },
            mobile: { topPct: 0.7, heightPct: 5.61 }
          }
        },
        {
          index: "03",
          nameZh: "集成徽标背书带",
          nameEn: "Integrations Strip",
          layoutZh: "徽标横向带",
          layoutEn: "Logo Strip",
          noteZh: "简洁单色展示主流日历、邮件与任务协作平台连接生态。",
          noteEn: "Restrained monochrome bar highlighting key calendar and inbox integrations.",
          bounds: {
            desktop: { topPct: 12.3, heightPct: 2.86 },
            mobile: { topPct: 6.31, heightPct: 2.35 }
          }
        },
        {
          index: "04",
          nameZh: "效率套件功能矩阵",
          nameEn: "Productivity Suite",
          layoutZh: "双栏卡片网",
          layoutEn: "Suite Grid",
          noteZh: "纯白浮卡与细描边清晰展示日历同步、统一收件箱与快捷键工作流。",
          noteEn: "Crisp white cards illustrating calendar sync, universal inbox, and quick capture.",
          bounds: {
            desktop: { topPct: 15.16, heightPct: 14.0 },
            mobile: { topPct: 8.66, heightPct: 15.29 }
          }
        },
        {
          index: "05",
          nameZh: "日程规划与 AI 调度",
          nameEn: "Calendar & AI Flows",
          layoutZh: "交替图文带",
          layoutEn: "AI Showcase",
          noteZh: "依次拆解会议与任务统筹、自动收集整理与内置 AI 智能排期。",
          noteEn: "Structured visual panels covering unified scheduling, capture, and AI prioritization.",
          bounds: {
            desktop: { topPct: 29.16, heightPct: 25.84 },
            mobile: { topPct: 23.95, heightPct: 26.05 }
          }
        },
        {
          index: "06",
          nameZh: "多端同步与工具箱",
          nameEn: "Sync & Toolbox Band",
          layoutZh: "网格展示带",
          layoutEn: "Device Grid",
          noteZh: "呈现桌面与移动跨端同步状态以及效率小工具集合。",
          noteEn: "Showcases seamless desktop/mobile sync alongside focused productivity utilities.",
          bounds: {
            desktop: { topPct: 55.0, heightPct: 14.0 },
            mobile: { topPct: 50.0, heightPct: 16.0 }
          }
        },
        {
          index: "07",
          nameZh: "方法论卡与用户口碑",
          nameEn: "Methodology & Proof",
          layoutZh: "四卡加评价",
          layoutEn: "Cards + Proof",
          noteZh: "深色方法论卡搭配浅色书籍、大师课与社区卡片，衔接真实用户评价。",
          noteEn: "Contrasting four-card resource row flowing into verified customer testimonials.",
          bounds: {
            desktop: { topPct: 69.0, heightPct: 22.0 },
            mobile: { topPct: 66.0, heightPct: 22.0 }
          }
        },
        {
          index: "08",
          nameZh: "评价徽章与四列页脚",
          nameEn: "Badges & Footer",
          layoutZh: "徽章加页脚",
          layoutEn: "Global Footer",
          noteZh: "Capterra 与 G2 评分徽章领衔，下接清爽四列目录与 YC 背书版权条。",
          noteEn: "Award badges sitting cleanly above a structured four-column footer and YC mark.",
          bounds: {
            desktop: { topPct: 91.0, heightPct: 9.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://akiflow.com/pricing",
      desktopImg: "/catalog/akiflow/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/akiflow/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "保持 76px 高度与首页一致的全局导航入口。",
          noteEn: "Consistent 76px navigation chrome carried across pricing exploration.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.66 }
          }
        },
        {
          index: "02",
          nameZh: "七天试用价格卡片",
          nameEn: "Pricing Hero Cards",
          layoutZh: "双列价格卡",
          layoutEn: "Plan Cards",
          noteZh: "醒目月付与年付方案并列对比，紫色高亮推荐年度优惠。",
          noteEn: "Side-by-side monthly and annual plans with purple emphasis on annual savings.",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 14.07 },
            mobile: { topPct: 0.66, heightPct: 11.46 }
          }
        },
        {
          index: "03",
          nameZh: "清晰速度价值说明",
          nameEn: "Value Highlights",
          layoutZh: "特性说明带",
          layoutEn: "Feature Grid",
          noteZh: "补充说明付费方案包含的核心集成、自动化与极速体验。",
          noteEn: "Highlights core speed benefits, keyboard workflows, and included integrations.",
          bounds: {
            desktop: { topPct: 14.9, heightPct: 17.4 },
            mobile: { topPct: 12.12, heightPct: 11.52 }
          }
        },
        {
          index: "04",
          nameZh: "时间成本测算模块",
          nameEn: "Savings Calculator",
          layoutZh: "交互测算卡",
          layoutEn: "ROI Widget",
          noteZh: "以大字号紫色数字直观呈现每周节省的时间与对应价值。",
          noteEn: "Bold purple metric readout quantifying weekly hours and dollars reclaimed.",
          bounds: {
            desktop: { topPct: 32.3, heightPct: 15.7 },
            mobile: { topPct: 23.64, heightPct: 18.36 }
          }
        },
        {
          index: "05",
          nameZh: "权益对比与问答",
          nameEn: "Matrix & FAQ Band",
          layoutZh: "表格加问答",
          layoutEn: "Compare + FAQ",
          noteZh: "清晰罗列方案差异与订阅退款常见问题解答。",
          noteEn: "Scannable inclusion table followed by clean accordion billing questions.",
          bounds: {
            desktop: { topPct: 48.0, heightPct: 38.0 },
            mobile: { topPct: 42.0, heightPct: 46.0 }
          }
        },
        {
          index: "06",
          nameZh: "召唤横幅与页脚",
          nameEn: "Closing Footer",
          layoutZh: "四列导航尾",
          layoutEn: "Global Footer",
          noteZh: "统一收尾的试用召唤与完整四列网站地图。",
          noteEn: "Closing trial banner above the four-column corporate directory footer.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "akiflow-sec-01",
      index: "01",
      nameZh: "紫标顶部导航栏",
      nameEn: "Top Navigation Bar",
      selector: "<header>",
      bbox: "1440 × 76px (y: 0px)",
      img: "/catalog/akiflow/sections/01-header.webp",
      noteZh: "76px 通透导航栏，紫标字标、文字导航与纯白描边登录键秩序井然。",
      noteEn: "Clean 76px top chrome uniting the purple A-mark logo with minimal links and CTAs."
    },
    {
      id: "akiflow-sec-02",
      index: "02",
      nameZh: "首屏标题与工作台",
      nameEn: "Hero & Workspace UI",
      selector: "<section>",
      bbox: "1440 × 840px (y: 76px)",
      img: "/catalog/akiflow/sections/02-section.webp",
      noteZh: "紧凑半粗大标题与电光紫主按钮稳居冰灰画布之上，承接完整应用界面。",
      noteEn: "Tight Inter headline and violet CTA floating above the crisp Akiflow workspace preview."
    },
    {
      id: "akiflow-sec-03",
      index: "03",
      nameZh: "集成徽标横向条",
      nameEn: "Integration Logo Row",
      selector: "<section>",
      bbox: "1440 × 280px (y: 1204px)",
      img: "/catalog/akiflow/sections/03-section.webp",
      noteZh: "克制的单色伙伴徽标栏建立跨平台日程同步信任感。",
      noteEn: "Subtle monochrome ecosystem strip emphasizing seamless third-party tool sync."
    },
    {
      id: "akiflow-sec-04",
      index: "04",
      nameZh: "效率套件功能面板",
      nameEn: "Productivity Suite Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1604px)",
      img: "/catalog/akiflow/sections/04-suite.webp",
      noteZh: "纯白浮卡搭配柔和阴影与紫色激活态展示核心时间块功能。",
      noteEn: "Pure white modular cards showcasing calendar sync, tasks, and focused planning tools."
    },
    {
      id: "akiflow-sec-05",
      index: "05",
      nameZh: "方法论卡与口碑带",
      nameEn: "Methodology & Reviews",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7048px)",
      img: "/catalog/akiflow/sections/05-testimonials.webp",
      noteZh: "深色方法论与浅色书籍、大师课、社区四卡并列，视觉张力鲜明。",
      noteEn: "Bold dark methodology card alongside soft tinted Book, Masterclass, and Community cards."
    },
    {
      id: "akiflow-sec-06",
      index: "06",
      nameZh: "评分徽章与四列页脚",
      nameEn: "Badges & Global Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 8950px)",
      img: "/catalog/akiflow/sections/06-footer.webp",
      noteZh: "主流软件评分徽章承接疏朗四列目录与 Y Combinator 背书版权条。",
      noteEn: "Capterra/G2 rating strip settling into a four-column footer and Y Combinator mark."
    }
  ],
  measuredColors: [
    {
      roleZh: "冰灰主画布",
      roleEn: "Slate Canvas",
      cssVar: "--bg-canvas",
      hex: "#F8FAFC",
      share: "70.2%"
    },
    {
      roleZh: "纯白模块底面",
      roleEn: "Pure White Surface",
      cssVar: "--bg-surface",
      hex: "#FFFFFF",
      share: "28.5%"
    },
    {
      roleZh: "深紫强调色块",
      roleEn: "Deep Violet Band",
      cssVar: "--brand-deep",
      hex: "#550097",
      share: "0.7%"
    },
    {
      roleZh: "柔灰辅助底面",
      roleEn: "Soft Slate Tint",
      cssVar: "--bg-muted",
      hex: "#F1F5F9",
      share: "0.5%"
    },
    {
      roleZh: "电光紫品牌色",
      roleEn: "Brand Purple Text",
      cssVar: "--brand-purple",
      hex: "#7200CC",
      share: "text"
    },
    {
      roleZh: "深墨主文字",
      roleEn: "Primary Ink",
      cssVar: "--text-primary",
      hex: "#212833",
      share: "text"
    },
    {
      roleZh: "冷静灰副文",
      roleEn: "Muted Copy Ink",
      cssVar: "--text-muted",
      hex: "#5E687B",
      share: "text"
    },
    {
      roleZh: "冰蓝细描边",
      roleEn: "Hairline Border",
      cssVar: "--border-light",
      hex: "#DFE7F0",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "54.4px",
      weight: "600",
      lineHeight: "59.84px",
      tracking: "-1.632px",
      cssSnippet: "font: 600 54.4px/59.84px 'Inter', sans-serif; letter-spacing: -1.632px;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "600",
      lineHeight: "48px",
      tracking: "-1.2px",
      cssSnippet: "font: 600 40px/48px 'Inter', sans-serif; letter-spacing: -1.2px;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20.8px",
      weight: "600",
      lineHeight: "24.96px",
      tracking: "-0.624px",
      cssSnippet: "font: 600 20.8px/24.96px 'Inter', sans-serif; letter-spacing: -0.624px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14.4px",
      weight: "500",
      lineHeight: "20.16px",
      tracking: "-0.432px",
      cssSnippet: "font: 500 14.4px/20.16px 'Inter', sans-serif; letter-spacing: -0.432px;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "700",
      lineHeight: "24px",
      tracking: "0.64px",
      cssSnippet: "font: 700 16px/24px 'JetBrains Mono', monospace; letter-spacing: 0.64px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "描边次级按钮",
      targetEn: "Secondary Outline Button",
      radius: "8px",
      border: "1px solid #DFE7F0",
      shadow: "none",
      extra: "height: 38px; padding: 0 14px",
      cssSnippet: "height: 38px; padding: 0 14px; border-radius: 8px; border: 1px solid #DFE7F0; background: #FFFFFF;"
    },
    {
      targetZh: "电光紫主行动键",
      targetEn: "Primary Purple CTA",
      radius: "8px",
      border: "0px none",
      shadow: "0 4px 14px rgba(107, 0, 191, 0.22)",
      extra: "height: 44px; padding: 0 22px",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 8px; background: #6B00BF; color: #FFFFFF;"
    },
    {
      targetZh: "功能展示白卡",
      targetEn: "Feature Card",
      radius: "16px",
      border: "1px solid #DFE7F0",
      shadow: "0 12px 32px rgba(33, 40, 51, 0.04)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DFE7F0; border-radius: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "描边次级按钮",
      targetEn: "Log in Outline Button",
      restBg: "#FFFFFF",
      restBorder: "1px solid #DFE7F0",
      restColor: "#323B4A",
      hoverBg: "#F1F5F9",
      hoverBorder: "1px solid #CBD5E1",
      hoverColor: "#212833",
      transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
      cssSnippet: ".btn-outline:hover { background: #F1F5F9; border-color: #CBD5E1; color: #212833; }"
    },
    {
      targetZh: "电光紫主按钮",
      targetEn: "Primary Purple CTA",
      restBg: "#7200CC",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#550097",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.25s ease",
      cssSnippet: ".btn-primary:hover { background: #550097; }"
    }
  ]
};
