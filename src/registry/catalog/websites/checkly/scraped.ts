import type { CatalogScrapedData } from "@/core/design-md";

export const checklyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.checklyhq.com/",
      desktopImg: "/catalog/checkly/pages/home-desktop.jpg",
      mobileImg: "/catalog/checkly/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深海蓝吸顶导航栏",
          nameEn: "Deep Navy Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 78px，透明叠放于 #041734 深海蓝首屏之上，左侧 Checkly 蓝勾字标，右侧简洁试用入口。",
          noteEn: "78px transparent bar over #041734 navy displaying the blue-check Checkly wordmark and primary CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.74 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "活跃可靠性首屏与终端框",
          nameEn: "Hero & Agent CLI Switch",
          layoutZh: "双栏加终端",
          layoutEn: "Hero + CLI",
          noteZh: "48px Inter 500 紧凑标题搭配 Agent view 切换键与 $ npx checkly init 等宽指令窗。",
          noteEn: "48px tight-tracked headline paired with an Agent view toggle and $ npx checkly init terminal card.",
          bounds: {
            desktop: { topPct: 0.74, heightPct: 6.9 },
            mobile: { topPct: 0.4, heightPct: 6.4 }
          }
        },
        {
          index: "03",
          nameZh: "单色企业客户徽标带",
          nameEn: "Enterprise Logo Trust Strip",
          layoutZh: "单行徽标带",
          layoutEn: "Logo Strip",
          noteZh: "深蓝画布上以低饱和银灰居中排布企业客户标志。",
          noteEn: "Muted monochrome enterprise logos centered cleanly across the deep-navy band.",
          bounds: {
            desktop: { topPct: 7.64, heightPct: 2.7 },
            mobile: { topPct: 6.8, heightPct: 2.99 }
          }
        },
        {
          index: "04",
          nameZh: "重构监控与研发速度区",
          nameEn: "Monitoring & Velocity Panels",
          layoutZh: "双列细线卡",
          layoutEn: "2-Col Panels",
          noteZh: "#0F2340 蓝灰卡片配 1px 冰蓝微透边框，展示自动化检测、告警与端到端 Playwright 测试流。",
          noteEn: "#0F2340 slate-blue panels bordered by translucent steel-blue hairlines showcasing live monitoring flows.",
          bounds: {
            desktop: { topPct: 10.34, heightPct: 16.03 },
            mobile: { topPct: 9.79, heightPct: 15.52 }
          }
        },
        {
          index: "05",
          nameZh: "工程团队证言与架构对比",
          nameEn: "Testimonials & Stack Compare",
          layoutZh: "证言加对比",
          layoutEn: "Quotes + Split",
          noteZh: "真实开发团队反馈与传统监控栈 vs 开发者代码优先架构的直观对比。",
          noteEn: "Developer testimonials followed by a legacy-monitoring vs code-first workflow comparison.",
          bounds: {
            desktop: { topPct: 26.37, heightPct: 15.06 },
            mobile: { topPct: 25.31, heightPct: 13.38 }
          }
        },
        {
          index: "06",
          nameZh: "AI 排障工作流与状态条",
          nameEn: "AI Reliability Workflow Grid",
          layoutZh: "模块格加状态",
          layoutEn: "Grid + Status",
          noteZh: "整合 Detect / Communicate / Resolve 三阶段演示、多色状态脉冲条与代码集成示例。",
          noteEn: "Covers Detect, Communicate, and Resolve workflows with live status strips and SDK snippets.",
          bounds: {
            desktop: { topPct: 41.43, heightPct: 48.0 },
            mobile: { topPct: 38.69, heightPct: 50.5 },
          }
        },
        {
          index: "07",
          nameZh: "深蓝多栏目录页脚",
          nameEn: "Deep Navy Sitemap Footer",
          layoutZh: "五列暗蓝底",
          layoutEn: "5-Col Footer",
          noteZh: "统一 #060C18 深海暗底与低对比冷灰分栏链接，收束全页视觉。",
          noteEn: "Structured #060C18 sitemap footer with muted slate-blue resource and compliance links.",
          bounds: {
            desktop: { topPct: 89.43, heightPct: 10.57 },
            mobile: { topPct: 89.19, heightPct: 10.81 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.checklyhq.com/pricing/",
      desktopImg: "/catalog/checkly/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/checkly/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "明亮白底导航顶栏",
          nameEn: "Light Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 78px，定价频道切换至清晰明亮白底，保持高密度账单可读性。",
          noteEn: "78px crisp white navigation header anchoring the bright pricing comparison layout.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.67 }
          }
        },
        {
          index: "02",
          nameZh: "四档套餐价格卡",
          nameEn: "4-Tier Pricing Cards",
          layoutZh: "四列细线卡",
          layoutEn: "4-Col Tiers",
          noteZh: "Hobby、Starter、Team、Enterprise 四列并置，以亮电蓝 #0075FF 突出主推档按钮。",
          noteEn: "4 structured tiers (Hobby, Starter, Team, Enterprise) spotlighted with electric blue #0075FF CTAs.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 15.49 },
            mobile: { topPct: 0.67, heightPct: 28.96 }
          }
        },
        {
          index: "03",
          nameZh: "分组全量特性对比矩阵",
          nameEn: "Grouped Feature Matrix",
          layoutZh: "五列对账表",
          layoutEn: "5-Col Matrix",
          noteZh: "极细水平分割线清晰展示监控频次、Playwright 运行与告警通道差异。",
          noteEn: "Clean hairline feature matrix comparing check runs, browsers, alerts, and SLA controls.",
          bounds: {
            desktop: { topPct: 16.26, heightPct: 44.04 },
            mobile: { topPct: 29.63, heightPct: 41.37 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题手风琴区",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单列折叠表",
          layoutEn: "FAQ Accordion",
          noteZh: "规整浅灰横线分隔可展开计费常见问题。",
          noteEn: "Crisp horizontal-ruled FAQ accordion answering billing and usage questions.",
          bounds: {
            desktop: { topPct: 60.3, heightPct: 23.63 },
            mobile: { topPct: 71.0, heightPct: 16.0 }
          }
        },
        {
          index: "05",
          nameZh: "深蓝转化横幅与页脚",
          nameEn: "Dark CTA & Sitemap Footer",
          layoutZh: "横幅加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "重新切回 #041734 深海蓝行动区与标准多栏页脚。",
          noteEn: "Returns to deep navy #041734 for the closing trial prompt and sitemap footer.",
          bounds: {
            desktop: { topPct: 83.93, heightPct: 16.07 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://www.checklyhq.com/docs/",
      desktopImg: "/catalog/checkly/pages/docs-desktop.webp",
      mobileImg: "/catalog/checkly/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档检索与顶栏导航",
          nameEn: "Docs Search Header",
          layoutZh: "单行搜索栏",
          layoutEn: "Search Header",
          noteZh: "高度 96px，提供快捷检索入口与核心频道跳转。",
          noteEn: "96px documentation bar integrating instant search and top-level doc links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.48 },
            mobile: { topPct: 0, heightPct: 1.52 }
          }
        },
        {
          index: "02",
          nameZh: "快速入门与专题卡片目录",
          nameEn: "Quickstart & Docs Directory",
          layoutZh: "左栏右卡片",
          layoutEn: "Sidebar + Grid",
          noteZh: "左侧常驻导航目录，右侧分组排布 API、Browser、Multistep 与 OpenTelemetry 文档卡。",
          noteEn: "Persistent left doc rail paired with grouped API, Browser, Multistep, and OpenTelemetry guides.",
          bounds: {
            desktop: { topPct: 2.48, heightPct: 97.52 },
            mobile: { topPct: 1.52, heightPct: 98.48 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "checkly-sec-01",
      index: "01",
      nameZh: "78px 深海蓝吸顶顶栏",
      nameEn: "78px Deep Navy Header",
      selector: "<header>",
      bbox: "1440 × 78px (y: 0px)",
      img: "/catalog/checkly/sections/01-header.webp",
      noteZh: "无厚重底边框的透明深海蓝导航条，Checkly 徽标蓝色对勾极具识别度。",
      noteEn: "Clean borderless 78px bar over #041734 navy anchored by the electric-blue checkmark logo."
    },
    {
      id: "checkly-sec-02",
      index: "02",
      nameZh: "可靠性首屏与终端指令卡",
      nameEn: "Reliability Hero & CLI Card",
      selector: "<section>",
      bbox: "1440 × 732px (y: 78px)",
      img: "/catalog/checkly/sections/02-section.webp",
      noteZh: "48px Inter 500 紧凑标题与 $ npx checkly init 实景命令窗口左右平衡。",
      noteEn: "Balanced 48px tight-tracked hero beside an interactive $ npx checkly init terminal pane."
    },
    {
      id: "checkly-sec-03",
      index: "03",
      nameZh: "单色企业客户信任条",
      nameEn: "Enterprise Logo Trust Strip",
      selector: "<section>",
      bbox: "1440 × 286px (y: 810px)",
      img: "/catalog/checkly/sections/03-section.webp",
      noteZh: "深海蓝背景上排布银灰单色客户徽标强化企业可靠性背书。",
      noteEn: "Muted monochrome enterprise logos centered cleanly over deep midnight navy."
    },
    {
      id: "checkly-sec-04",
      index: "04",
      nameZh: "面向智能体的监控重塑区",
      nameEn: "Agentic Monitoring Overview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1096px)",
      img: "/catalog/checkly/sections/04-section.webp",
      noteZh: "#0F2340 面板与冰蓝半透细框展示主动健康检查与代码化告警流。",
      noteEn: "#0F2340 navy panels with translucent steel-blue hairlines framing monitoring-as-code workflows."
    },
    {
      id: "checkly-sec-05",
      index: "05",
      nameZh: "跟上研发节奏演示模块",
      nameEn: "Development Velocity Showcase",
      selector: "<section>",
      bbox: "1440 × 828px (y: 1967px)",
      img: "/catalog/checkly/sections/05-section.webp",
      noteZh: "暗底嵌入真实 Playwright 检查结果与链路报错快照。",
      noteEn: "Embedded Playwright check runs and trace diagnostic views inside crisp dark frames."
    },
    {
      id: "checkly-sec-06",
      index: "06",
      nameZh: "开发者真实证言卡片墙",
      nameEn: "Developer Testimonials Grid",
      selector: "<section>",
      bbox: "1440 × 698px (y: 2795px)",
      img: "/catalog/checkly/sections/06-section.webp",
      noteZh: "整齐多列深蓝卡片呈现研发负责人对主动监控的真实评价。",
      noteEn: "Structured dark-navy grid presenting concise engineering testimonials."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局深海蓝主底",
      roleEn: "Deep Midnight Canvas",
      cssVar: "--brand-canvas",
      hex: "#041734",
      share: "60.8%"
    },
    {
      roleZh: "蓝灰卡片面板底",
      roleEn: "Slate Navy Surface",
      cssVar: "--brand-surface",
      hex: "#0F2340",
      share: "15.1%"
    },
    {
      roleZh: "深海军蓝分层底",
      roleEn: "Deep Navy Elevated",
      cssVar: "--brand-elevated",
      hex: "#0A1929",
      share: "7.2%"
    },
    {
      roleZh: "暗夜页脚深底色",
      roleEn: "Footer Void Navy",
      cssVar: "--brand-footer",
      hex: "#060C18",
      share: "4.7%"
    },
    {
      roleZh: "终端黑曜石面板",
      roleEn: "CLI Console Dark",
      cssVar: "--brand-console",
      hex: "#0D1117",
      share: "2.4%"
    },
    {
      roleZh: "冰白正文主文字",
      roleEn: "Crisp Slate White Ink",
      cssVar: "--brand-ink",
      hex: "#E2E8F0",
      share: "1.5%"
    },
    {
      roleZh: "雾蓝灰辅助文案",
      roleEn: "Muted Mist Gray",
      cssVar: "--brand-muted",
      hex: "#A7BABE",
      share: "0.8%"
    },
    {
      roleZh: "电光蓝品牌强调",
      roleEn: "Electric Checkly Blue",
      cssVar: "--brand-accent",
      hex: "#0075FF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-1.92px (-0.04em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "500",
      lineHeight: "28px (1.40)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.4; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #A7BABE;"
    },
    {
      level: "Code & CLI",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "15px",
      weight: "400",
      lineHeight: "22.5px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 15px; line-height: 22.5px; color: #E2E8F0;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光蓝主行动按钮",
      targetEn: "Electric Blue Primary CTA",
      radius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.15)",
      shadow: "none",
      extra: "height: 44px · padding: 0 14px",
      cssSnippet: "height: 44px; padding: 0 14px; border-radius: 8px; background: #0075FF; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "深海蓝细框监控面板",
      targetEn: "Navy Hairline Monitoring Card",
      radius: "10px",
      border: "1px solid rgba(96, 148, 193, 0.25)",
      shadow: "none",
      extra: "background: #0F2340",
      cssSnippet: "background: #0F2340; border: 1px solid rgba(96, 148, 193, 0.25); border-radius: 10px;"
    },
    {
      targetZh: "命令行交互切换框（Agent view）",
      targetEn: "CLI Mode Toggle Frame",
      radius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.15)",
      shadow: "0 10px 15px -3px rgba(0, 0, 0, 0.25)",
      extra: "background: #0D1117",
      cssSnippet: "background: #0D1117; border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 8px; color: #E2E8F0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝主行动按钮",
      targetEn: "Electric Blue Primary CTA",
      restBg: "#0064DB",
      restBorder: "#0064DB",
      restColor: "#FFFFFF",
      hoverBg: "#0075FF",
      hoverBorder: "#60A5FA",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".checkly-cta { background: #0064DB; color: #FFFFFF; border-radius: 8px; transition: all 150ms ease; }\n.checkly-cta:hover { background: #0075FF; }"
    },
    {
      targetZh: "深海蓝 CLI 切换按钮",
      targetEn: "Dark CLI View Toggle",
      restBg: "#0D1117",
      restBorder: "#2D4761",
      restColor: "#A7BABE",
      hoverBg: "#162A45",
      hoverBorder: "#6094C1",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".checkly-toggle { background: #0D1117; border: 1px solid #2D4761; color: #A7BABE; border-radius: 8px; transition: all 150ms ease; }\n.checkly-toggle:hover { background: #162A45; color: #FFFFFF; }"
    }
  ]
};
