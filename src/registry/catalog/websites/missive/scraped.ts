import type { CatalogScrapedData } from "@/core/design-md";

export const missiveScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://missiveapp.com/",
      desktopImg: "/catalog/missive/pages/home-desktop.jpg",
      mobileImg: "/catalog/missive/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "衬线编辑感首屏与收件箱",
          nameEn: "Editorial Hero & Inbox Preview",
          layoutZh: "居中叠排",
          layoutEn: "Hero + Stage",
          noteZh: "56px Tiempos Headline 衬线大标题配纯白画布与 #2266ED 钴蓝行动按钮，紧接实时协作收件箱窗口。",
          noteEn: "56px editorial serif headline on crisp white above a live multiplayer inbox UI window.",
          bounds: {
            desktop: { topPct: 0, heightPct: 13.05 },
            mobile: { topPct: 0, heightPct: 8.28 }
          }
        },
        {
          index: "02",
          nameZh: "企业信任徽标横带",
          nameEn: "Customer Logo Trust Strip",
          layoutZh: "横向标识",
          layoutEn: "Logo Strip",
          noteZh: "展示 6500+ 团队日常依赖 Missive 的单色标志阵列。",
          noteEn: "Monochrome proof strip spotlighting 6,500+ teams relying on Missive daily.",
          bounds: {
            desktop: { topPct: 13.05, heightPct: 3.11 },
            mobile: { topPct: 8.28, heightPct: 5.37 }
          }
        },
        {
          index: "03",
          nameZh: "邮件协作痛点对比",
          nameEn: "Team Email Problem Intro",
          layoutZh: "居中叙事",
          layoutEn: "Problem Intro",
          noteZh: "以温润留白与克制对比阐释传统转发邮件的协作盲区。",
          noteEn: "Calm contrast explaining why legacy forwarding breaks down for collaborative teams.",
          bounds: {
            desktop: { topPct: 16.16, heightPct: 7.49 },
            mobile: { topPct: 13.65, heightPct: 8.04 }
          }
        },
        {
          index: "04",
          nameZh: "多人共享草稿与内部对话",
          nameEn: "Shared Drafts & Team Chat",
          layoutZh: "大图分栏",
          layoutEn: "UI Showcase",
          noteZh: "直观演示邮件线程旁的内部讨论、实时共编回复与分配状态。",
          noteEn: "Live views showing side-by-side internal comments, collaborative drafts, and assignments.",
          bounds: {
            desktop: { topPct: 23.65, heightPct: 19.53 },
            mobile: { topPct: 21.69, heightPct: 19.93 }
          }
        },
        {
          index: "05",
          nameZh: "状态透明、定制规则与 AI",
          nameEn: "Assignments, Rules & AI",
          layoutZh: "图文交替",
          layoutEn: "Feature Story",
          noteZh: "依次展开责任分工、可编程自动化规则与嵌入式 AI 助理。",
          noteEn: "Covers task ownership, customizable workflows, and an embedded AI writing assistant.",
          bounds: {
            desktop: { topPct: 43.18, heightPct: 32.76 },
            mobile: { topPct: 41.62, heightPct: 30.51 }
          }
        },
        {
          index: "06",
          nameZh: "深黑品牌收尾与完整页脚",
          nameEn: "Obsidian Closing & Footer",
          layoutZh: "暗底页脚",
          layoutEn: "Dark Footer",
          noteZh: "骤然切入 #050607 深黑收尾区，托举小团队初心宣言与完整多列站点地图。",
          noteEn: "Bold #050607 obsidian closing band pairing small-team values with a complete sitemap footer.",
          bounds: {
            desktop: { topPct: 75.94, heightPct: 24.06 },
            mobile: { topPct: 72.13, heightPct: 27.87 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://missiveapp.com/pricing",
      desktopImg: "/catalog/missive/pages/pricing-desktop.webp",
      mobileImg: "/catalog/missive/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明定价标题与套餐卡片",
          nameEn: "Pricing Hero & Plan Cards",
          layoutZh: "多列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "展示按需计费的 Starter、Productive 与 Business 三档套餐。",
          noteEn: "Transparent per-seat Starter, Productive, and Business tiers with clean cobalt highlights.",
          bounds: {
            desktop: { topPct: 0, heightPct: 27.37 },
            mobile: { topPct: 0, heightPct: 35.52 }
          }
        },
        {
          index: "02",
          nameZh: "功能细线对照与常见问答",
          nameEn: "Feature Table & FAQs",
          layoutZh: "对比加问答",
          layoutEn: "Matrix + FAQ",
          noteZh: "浅灰细线矩阵详列协同能力与安全选项，并附折叠问答。",
          noteEn: "Hairline feature matrix detailing integrations and governance alongside accordion FAQs.",
          bounds: {
            desktop: { topPct: 27.37, heightPct: 47.36 },
            mobile: { topPct: 35.52, heightPct: 40.87 }
          }
        },
        {
          index: "03",
          nameZh: "深黑品牌收尾与页脚",
          nameEn: "Obsidian CTA & Footer",
          layoutZh: "暗底页脚",
          layoutEn: "Dark Footer",
          noteZh: "与首页一脉相承的 #050607 深黑收尾页脚。",
          noteEn: "Consistent #050607 closing callout and structured sitemap footer.",
          bounds: {
            desktop: { topPct: 74.73, heightPct: 25.27 },
            mobile: { topPct: 76.39, heightPct: 23.61 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://missiveapp.com/docs",
      desktopImg: "/catalog/missive/pages/docs-desktop.webp",
      mobileImg: "/catalog/missive/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档门户顶部栏",
          nameEn: "Docs Portal Header",
          layoutZh: "单行导航栏",
          layoutEn: "Portal Header",
          noteZh: "109px 简洁深色/浅色引导栏提供快速返回与检索。",
          noteEn: "109px compact portal header anchoring navigation and search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 6.42 },
            mobile: { topPct: 0, heightPct: 6.06 }
          }
        },
        {
          index: "02",
          nameZh: "帮助文档正文与索引",
          nameEn: "Guide Body & Index",
          layoutZh: "侧栏加正文",
          layoutEn: "Docs Layout",
          noteZh: "清晰易读的入门指南、团队工作流说明与分页导航。",
          noteEn: "Readable onboarding overview, workspace concepts, and sidebar topic tree.",
          bounds: {
            desktop: { topPct: 6.42, heightPct: 93.58 },
            mobile: { topPct: 6.06, heightPct: 93.94 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "missive-sec-01",
      index: "01",
      nameZh: "衬线首屏与收件箱舞台",
      nameEn: "Serif Hero & Inbox Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/missive/sections/01-section.webp",
      noteZh: "经典衬线大标题与清晰蓝色行动按钮配合真实共享收件箱窗口。",
      noteEn: "Editorial serif hero and crisp cobalt button framing a live collaborative inbox."
    },
    {
      id: "missive-sec-02",
      index: "02",
      nameZh: "企业信任标识带",
      nameEn: "Customer Logo Strip",
      selector: "<section>",
      bbox: "1440 × 292px (y: 1225px)",
      img: "/catalog/missive/sections/02-section.webp",
      noteZh: "单色灰阶客户标志整齐排布，低调强化 6500+ 团队背书。",
      noteEn: "Clean monochrome logo bar reinforcing adoption across 6,500+ companies."
    },
    {
      id: "missive-sec-03",
      index: "03",
      nameZh: "团队协作痛点章节",
      nameEn: "Team Email Problem Band",
      selector: "<section>",
      bbox: "1440 × 703px (y: 1517px)",
      img: "/catalog/missive/sections/03-section.webp",
      noteZh: "简洁对比卡片点明传统抄送与转发沟通的混乱。",
      noteEn: "Focused editorial contrast showing why traditional CC/forward workflows fail teams."
    },
    {
      id: "missive-sec-04",
      index: "04",
      nameZh: "共享草稿与实时讨论",
      nameEn: "Shared Drafts Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2220px)",
      img: "/catalog/missive/sections/04-section.webp",
      noteZh: "高可读浅灰细框界面展示邮件旁的团队私聊与协同编辑体验。",
      noteEn: "Crisp light mockups spotlighting internal team chat directly alongside email threads."
    },
    {
      id: "missive-sec-05",
      index: "05",
      nameZh: "责任分配与状态看板",
      nameEn: "Ownership & Status Flow",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4054px)",
      img: "/catalog/missive/sections/05-section.webp",
      noteZh: "清晰状态色标让团队随时掌握每封邮件的处理归属。",
      noteEn: "Subtle status cues ensuring clear visibility into who owns every customer thread."
    },
    {
      id: "missive-sec-06",
      index: "06",
      nameZh: "深色个性化定制面板",
      nameEn: "Custom Rules & Theme Band",
      selector: "<section>",
      bbox: "1440 × 826px (y: 5333px)",
      img: "/catalog/missive/sections/06-section.webp",
      noteZh: "柔和深色对比展现快捷指令、自定义侧栏与工作流规则。",
      noteEn: "Dark feature contrast highlighting custom rules, shortcuts, and sidebar integrations."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯白画布底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "67.6%"
    },
    {
      roleZh: "深曜石黑页脚与强调块",
      roleEn: "Obsidian Dark Band",
      cssVar: "--brand-elevated",
      hex: "#050607",
      share: "21.7%"
    },
    {
      roleZh: "浅云灰辅助底面",
      roleEn: "Soft Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F5F6F6",
      share: "10%"
    },
    {
      roleZh: "标志性钴蓝交互主色",
      roleEn: "Missive Cobalt Blue",
      cssVar: "--brand-accent",
      hex: "#2266ED",
      share: "45 hits"
    },
    {
      roleZh: "深炭灰衬线主标题字",
      roleEn: "Warm Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#34363A",
      share: "41 hits"
    },
    {
      roleZh: "冷灰细线边框",
      roleEn: "Cool Hairline Border",
      cssVar: "--brand-border",
      hex: "#E4E6E9",
      share: "10 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Tiempos Headline",
      freeAlternative: "Newsreader",
      size: "56px",
      weight: "400",
      lineHeight: "60px (1.07)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 56px; font-weight: 400; line-height: 60px; letter-spacing: -0.015em; color: #34363A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "30px",
      weight: "400",
      lineHeight: "36px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 30px; font-weight: 400; line-height: 36px; color: #34363A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "23px (1.53)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 23px; color: #59616B;"
    },
    {
      level: "UI Meta & Shortcut",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.02em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钴蓝实心主操作按钮",
      targetEn: "Primary Cobalt Button",
      radius: "6px",
      border: "1px solid #1D57CC",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 6px; background: #1D57CC; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "收件箱预览框架卡",
      targetEn: "Inbox Preview Frame",
      radius: "10px",
      border: "1px solid #E4E6E9",
      shadow: "0 8px 24px rgba(5, 6, 7, 0.06)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E4E6E9; border-radius: 10px; box-shadow: 0 8px 24px rgba(5, 6, 7, 0.06);"
    },
    {
      targetZh: "奶黄提示微徽章",
      targetEn: "Warm Cream Callout",
      radius: "6px",
      border: "1px solid #E4E6E9",
      shadow: "none",
      extra: "background: #FEF9EC · padding: 8px 12px",
      cssSnippet:
        "background: #FEF9EC; border: 1px solid #E4E6E9; border-radius: 6px; padding: 8px 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝实心主按钮",
      targetEn: "Cobalt Primary CTA",
      restBg: "#1D57CC",
      restBorder: "#1D57CC",
      restColor: "#FFFFFF",
      hoverBg: "#1644A3",
      hoverBorder: "#1644A3",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".missive-btn { background: #1D57CC; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.missive-btn:hover { background: #1644A3; }"
    },
    {
      targetZh: "定价与功能卡片",
      targetEn: "Pricing Card Hover",
      restBg: "#FFFFFF",
      restBorder: "#E4E6E9",
      restColor: "#34363A",
      hoverBg: "#F5F6F6",
      hoverBorder: "#2266ED",
      hoverColor: "#050607",
      transition: "160ms ease-out",
      cssSnippet:
        ".missive-card { background: #FFFFFF; border: 1px solid #E4E6E9; border-radius: 10px; transition: border-color 160ms ease-out, background-color 160ms ease-out; }\n.missive-card:hover { background: #F5F6F6; border-color: #2266ED; }"
    }
  ]
};
