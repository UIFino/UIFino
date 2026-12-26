import type { CatalogScrapedData } from "@/core/design-md";

export const calComScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://cal.com/",
      desktopImg: "/catalog/cal-com/pages/home-desktop.jpg",
      mobileImg: "/catalog/cal-com/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰圆角悬浮顶栏",
          nameEn: "Rounded Pill Navbar",
          layoutZh: "圆角三段栏",
          layoutEn: "Rounded 3-Zone",
          noteZh: "实测高度 68px，#F9FAFB 浅灰圆角条内排布 Cal.com 字标、产品菜单、顾问头像组与深炭黑 Get started 按钮。",
          noteEn: "68px height housing the Cal.com wordmark, menus, sales avatar chips, and solid #242424 Get started pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.37 },
            mobile: { topPct: 0, heightPct: 0.31 }
          }
        },
        {
          index: "02",
          nameZh: "行内嵌钟表大标题与预约桌面窗",
          nameEn: "Inline-Widget Hero & Booking Stage",
          layoutZh: "嵌件标题加窗",
          layoutEn: "Inline Hero + UI",
          noteZh: "80px Cal Sans 粗体行间直接嵌入实拍合照、SHA 模拟时钟与会议胶囊，下方紧接 64px 双轨 OAuth 注册钮与桌面预约窗。",
          noteEn: "80px Cal Sans headline embedding a live analog clock and meeting chip above 64px dual OAuth CTAs and desktop window.",
          bounds: {
            desktop: { topPct: 0.37, heightPct: 11.63 },
            mobile: { topPct: 0.31, heightPct: 9.69 }
          }
        },
        {
          index: "03",
          nameZh: "AI 调度代理、多场景日历与工具同步",
          nameEn: "Cal.ai Assistant, Routing & Sync Grid",
          layoutZh: "便当加同步网",
          layoutEn: "AI Bento + Sync",
          noteZh: "以高反差 #F3F4F6 柔灰与 1px #E5E7EB 细边卡片拆解单链接邀约、Cal.ai 语音/邮件助手及全生态集成网。",
          noteEn: "Crisp #F3F4F6 and 1px #E5E7EB cards demonstrating instant booking links, Cal.ai agents, and tool sync.",
          bounds: {
            desktop: { topPct: 12, heightPct: 45 },
            mobile: { topPct: 10, heightPct: 47 }
          }
        },
        {
          index: "04",
          nameZh: "用户口碑墙、Cal Events 与企业安全",
          nameEn: "User Wall, Cal Events & Enterprise",
          layoutZh: "口碑加企业卡",
          layoutEn: "Reviews + Events",
          noteZh: "串联瀑布流真实用户评价、Cal Events 活动预约、Discover 附近日程与 SOC2/HIPAA 合规徽章。",
          noteEn: "Combines masonry user testimonials, Cal Events, Discover nearby profiles, and enterprise compliance.",
          bounds: {
            desktop: { topPct: 57, heightPct: 34 },
            mobile: { topPct: 57, heightPct: 33 }
          }
        },
        {
          index: "05",
          nameZh: "问答收口与巨幅裁切字标暗黑页脚",
          nameEn: "FAQ, Rating Strip & Giant Wordmark Footer",
          layoutZh: "评分加巨字脚",
          layoutEn: "Ratings + Footer",
          noteZh: "展示 G2 / Trustpilot 高分星级后切入纯黑六列目录页脚，底沿以巨幅白色 Cal.com 半裁切字标收束。",
          noteEn: " transitions from G2/App Store ratings into a 6-column black directory anchored by an oversized cropped Cal.com wordmark.",
          bounds: {
            desktop: { topPct: 91, heightPct: 9 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://cal.com/pricing",
      desktopImg: "/catalog/cal-com/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/cal-com/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰圆角悬浮顶栏",
          nameEn: "Rounded Pill Navbar",
          layoutZh: "圆角三段栏",
          layoutEn: "Shared Header",
          noteZh: "实测高度 68px，跨页面保持统一的黑白灰极简导航条。",
          noteEn: "68px height maintaining consistent monochrome top navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "个人/团队/企业四档高反差套餐卡",
          nameEn: "4-Tier Monochrome Pricing Cards",
          layoutZh: "四列黑白套餐",
          layoutEn: "4-Tier Cards",
          noteZh: "Individuals（Free）至 Enterprise 四档并列，主推 Teams 档采用反白纯黑卡面突出视觉优先级。",
          noteEn: "Four monochrome plan cards from Individuals ($0) to Enterprise, inverting the featured tier in solid charcoal.",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 24.17 },
            mobile: { topPct: 0.55, heightPct: 31.45 }
          }
        },
        {
          index: "03",
          nameZh: "全量日程能力对账表与常见问题",
          nameEn: "Full Scheduling Matrix & FAQs",
          layoutZh: "细线表加问答",
          layoutEn: "Matrix + FAQs",
          noteZh: "逐行对账路由表单、工作流、Cal Video、SSO 与白标部署权限，下方附折叠问答。",
          noteEn: "Detailed feature matrix covering routing forms, workflows, Cal Video, SSO, and white-label options.",
          bounds: {
            desktop: { topPct: 25, heightPct: 58 },
            mobile: { topPct: 32, heightPct: 52 }
          }
        },
        {
          index: "04",
          nameZh: "六列纯黑目录与巨幅字标页脚",
          nameEn: "6-Column Black & Wordmark Footer",
          layoutZh: "六列巨字页脚",
          layoutEn: "6-Col + Wordmark",
          noteZh: "延续首页标志性的纯黑六列站点地图与底沿巨幅 Cal.com 字标。",
          noteEn: "Signature 6-column black sitemap footer crowned at the bottom by the cropped Cal.com wordmark.",
          bounds: {
            desktop: { topPct: 83, heightPct: 17 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://cal.com/changelog",
      desktopImg: "/catalog/cal-com/pages/changelog-desktop.webp",
      mobileImg: "/catalog/cal-com/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰圆角悬浮顶栏",
          nameEn: "Rounded Pill Navbar",
          layoutZh: "圆角三段栏",
          layoutEn: "Shared Header",
          noteZh: "实测高度 68px，领起按年月索引的开源发布时间线。",
          noteEn: "68px height framing the chronological release changelog.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.09 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "左年月锚点栏与双栏版本说明流",
          nameEn: "Year-Month Rail & Release Notes",
          layoutZh: "左年轴右详单",
          layoutEn: "Date Rail + Posts",
          noteZh: "左侧陈列 2026–2023 年月树，右侧展示 Cal.com Events（v7.0）、Cal Video 等双栏特性摘要与贡献者头像芯片。",
          noteEn: "Left 2026–2023 month rail beside 2-column feature summaries and Shipped-by contributor avatar chips.",
          bounds: {
            desktop: { topPct: 1.09, heightPct: 75.91 },
            mobile: { topPct: 0.6, heightPct: 80.4 }
          }
        },
        {
          index: "03",
          nameZh: "六列纯黑目录与巨幅字标页脚",
          nameEn: "6-Column Black & Wordmark Footer",
          layoutZh: "六列巨字页脚",
          layoutEn: "6-Col + Wordmark",
          noteZh: "底部平顺接入全站统一的纯黑六列目录与巨型裁切字标页脚。",
          noteEn: "Transitions directly into the 6-column black footer and giant cropped Cal.com wordmark.",
          bounds: {
            desktop: { topPct: 77, heightPct: 23 },
            mobile: { topPct: 81, heightPct: 19 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://cal.com/docs",
      desktopImg: "/catalog/cal-com/pages/docs-desktop.webp",
      mobileImg: "/catalog/cal-com/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档搜索与 AI 助手顶栏",
          nameEn: "Docs Search & Assistant Topbar",
          layoutZh: "搜索加助手栏",
          layoutEn: "Search + AI Header",
          noteZh: "高度 64px，集成 Ctrl K 搜索框、Ask Assistant 入口与纯黑 Dashboard 按钮。",
          noteEn: "64px height integrating Ctrl-K search, Ask Assistant trigger, and solid black Dashboard button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.22 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "三栏 API v2 鉴权与速率限制文档区",
          nameEn: "3-Column API v2 Reference Workspace",
          layoutZh: "三栏接口文档",
          layoutEn: "3-Col API Docs",
          noteZh: "左侧 API v2 目录树，中央详解 OAuth、API Key（cal_live_）与速率限制并配控制台截图，右侧固定页内大纲。",
          noteEn: "Left API v2 sidebar, center Authentication & Rate Limits guide with UI screenshot and code block, right ToC.",
          bounds: {
            desktop: { topPct: 1.22, heightPct: 91.78 },
            mobile: { topPct: 0.87, heightPct: 91.13 }
          }
        },
        {
          index: "03",
          nameZh: "文档有帮助投票与极简页脚",
          nameEn: "Docs Feedback & Minimal Footer",
          layoutZh: "投票加翻页脚",
          layoutEn: "Feedback + Next",
          noteZh: "底部附 Was this page helpful、OAuth 下一篇入口与社媒图标收口。",
          noteEn: "Closes with helpfulness feedback, OAuth next-page link, and social icons.",
          bounds: {
            desktop: { topPct: 93, heightPct: 7 },
            mobile: { topPct: 92, heightPct: 8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cal-com-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 68px (y: 0px)",
      img: "/catalog/cal-com/sections/01-header.webp",
      nameZh: "浅灰圆角悬浮顶栏",
      nameEn: "Rounded Monochrome Pill Header",
      noteZh: "实测高度 68px，圆角柔灰容器内左置 Cal.com 粗体字标，右置顾问头像胶囊与深炭 Get started 主按钮。",
      noteEn: "Measured 68px rounded header pairing the Cal.com wordmark with Talk-to-sales avatars and #242424 CTA."
    },
    {
      id: "cal-com-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 68px)",
      img: "/catalog/cal-com/sections/02-hero.webp",
      nameZh: "行内嵌时钟大字首屏与双轨注册",
      nameEn: "Inline-Clock Typography Hero & Dual OAuth",
      noteZh: "80px Cal Sans 行间嵌入实拍小图、SHA 指针时钟与会议状态片，下方并排 64px 高黑白双轨 OAuth 按钮。",
      noteEn: "80px Cal Sans display copy with inline analog clock and meeting chip above 64px Google/Microsoft buttons."
    },
    {
      id: "cal-com-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1850px)",
      img: "/catalog/cal-com/sections/03-section.webp",
      nameZh: "单链接预约流与 Cal.ai 智能代理卡片",
      nameEn: "Booking Link & Cal.ai Assistant Bento",
      noteZh: "在 1px #E5E7EB 细边卡片中还原真实多渠道预约对话与自动化时段协商流程。",
      noteEn: "1px #E5E7EB bordered bento cards illustrating instant booking links and Cal.ai scheduling automation."
    },
    {
      id: "cal-com-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 860px (y: 5830px)",
      img: "/catalog/cal-com/sections/04-section.webp",
      nameZh: "多工具生态日历同步矩阵",
      nameEn: "Multi-Tool Calendar Ecosystem Matrix",
      noteZh: "以中心 Cal 徽标辐射 Google Calendar、Zoom、Stripe、Slack、Linear 等双向同步节点。",
      noteEn: "Radiates two-way sync connections from the central Cal hub to Google Calendar, Zoom, Stripe, and Linear."
    },
    {
      id: "cal-com-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 68px)",
      img: "/catalog/cal-com/sections/05-pricing-tiers.webp",
      nameZh: "黑白反差四档开源套餐矩阵",
      nameEn: "High-Contrast 4-Tier Plan Cards",
      noteZh: "纯白细框与深炭黑反白卡片对比鲜明，零多余色彩干扰即可一眼识别团队主推方案。",
      noteEn: "Contrasts crisp white bordered tiers against an inverted charcoal featured card."
    },
    {
      id: "cal-com-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 1350px (y: 16799px)",
      img: "/catalog/cal-com/sections/06-footer.webp",
      nameZh: "六列纯黑目录与巨幅裁切字标页脚",
      nameEn: "6-Column Black & Cropped Wordmark Footer",
      noteZh: "纯黑底板上排布绿色系统状态胶囊、AI 提问快捷链与六列目录，底边升起巨幅白色 Cal.com 字标。",
      noteEn: "Pairs green operational status, AI prompt links, and 6 directory columns above a giant cropped Cal.com wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白极简主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "54.2%"
    },
    {
      roleZh: "浅灰微件与卡片底",
      roleEn: "Cool Light Gray Surface",
      cssVar: "--brand-surface",
      hex: "#F3F4F6",
      share: "35.2%"
    },
    {
      roleZh: "纯黑重音与页脚底",
      roleEn: "Deep Black Accent",
      cssVar: "--brand-accent",
      hex: "#111111",
      share: "8.5%"
    },
    {
      roleZh: "深炭正文与主按钮",
      roleEn: "Charcoal Ink & Primary CTA",
      cssVar: "--brand-ink",
      hex: "#242424",
      share: "1.1%"
    },
    {
      roleZh: "暖纸微调辅助面",
      roleEn: "Warm Paper Tint",
      cssVar: "--brand-elevated",
      hex: "#FBFAF7",
      share: "0.5%"
    },
    {
      roleZh: "冷灰 1px 细框边",
      roleEn: "Crisp 1px Border",
      cssVar: "--brand-border",
      hex: "#E5E7EB",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "calSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "80px",
      weight: "700",
      lineHeight: "86.4px (1.08)",
      tracking: "-0.8px (-0.01em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 80px; font-weight: 700; line-height: 1.08; letter-spacing: -0.01em; color: #242424;"
    },
    {
      level: "H2 Section",
      detectedFamily: "calSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "52px",
      weight: "700",
      lineHeight: "56px (1.08)",
      tracking: "-0.5px (-0.01em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 52px; font-weight: 700; line-height: 1.08; letter-spacing: -0.01em; color: #242424;"
    },
    {
      level: "Body Copy",
      detectedFamily: "calSans",
      freeAlternative: "Inter",
      size: "20px",
      weight: "500",
      lineHeight: "28px (1.40)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.4; color: #5F6570;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.5; color: #242424;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭 14px 大尺寸主按钮（Sign up with Google）",
      targetEn: "14px Charcoal Primary OAuth CTA",
      radius: "14px",
      border: "1px solid #242424",
      shadow: "none",
      extra: "height: 64px · bg: #242424 · ink: #FFFFFF",
      cssSnippet: "height: 64px; padding: 0 28px; border-radius: 14px; background: #242424; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "纯白细框次级按钮（Sign up with Microsoft）",
      targetEn: "14px White Outlined OAuth CTA",
      radius: "14px",
      border: "1px solid #E5E7EB",
      shadow: "0 1px 2px rgba(0,0,0,0.04)",
      extra: "height: 64px · bg: #FFFFFF · ink: #242424",
      cssSnippet: "height: 64px; padding: 0 28px; border-radius: 14px; background: #FFFFFF; color: #242424; border: 1px solid #E5E7EB;"
    },
    {
      targetZh: "发布公告眉标胶囊（NEW Cal.com launches v7）",
      targetEn: "Release Announcement Badge",
      radius: "8px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "height: 32px · bg: #FFFFFF",
      cssSnippet: "height: 32px; padding: 0 12px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E5E7EB; color: #242424;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭主按钮（Sign up with Google）",
      targetEn: "Primary OAuth CTA",
      restBg: "#242424",
      restBorder: "#242424",
      restColor: "#FFFFFF",
      hoverBg: "#111111",
      hoverBorder: "#111111",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".cal-cta { background: #242424; color: #FFFFFF; border-radius: 14px; transition: background-color 150ms ease; }\n.cal-cta:hover { background: #111111; }"
    },
    {
      targetZh: "白底描边按钮（Sign up with Microsoft）",
      targetEn: "Secondary OAuth CTA",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#242424",
      hoverBg: "#F3F4F6",
      hoverBorder: "#D1D5DB",
      hoverColor: "#111111",
      transition: "150ms ease",
      cssSnippet: ".cal-sec { background: #FFFFFF; color: #242424; border: 1px solid #E5E7EB; border-radius: 14px; transition: all 150ms ease; }\n.cal-sec:hover { background: #F3F4F6; border-color: #D1D5DB; }"
    }
  ]
};
