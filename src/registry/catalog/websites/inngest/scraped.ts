import type { CatalogScrapedData } from "@/core/design-md";

export const inngestScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.inngest.com/",
      desktopImg: "/catalog/inngest/pages/home-desktop.jpg",
      mobileImg: "/catalog/inngest/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与暗黑顶栏导航",
          nameEn: "Banner & Dark Top Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Banner + Navbar",
          noteZh: "高度 88px（移动端 56px），顶部 #F76246 珊瑚红通告带衔接 #0C0A09 透明主导航与 0px 直角操作键。",
          noteEn: "88px desktop / 56px mobile header pairing a #F76246 coral strip with sharp 0px-radius actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.76 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "粗犷大字首屏与执行流",
          nameEn: "Brutalist Hero & DX Flow",
          layoutZh: "全幅主视觉",
          layoutEn: "Hero + Console",
          noteZh: "72px Whyte 紧排标题 Make every backend unbreakable 配 npm 命令复制框与耐久执行可视化。",
          noteEn: "72px tight-tracked Whyte headline paired with npm install snippet and durable execution graphics.",
          bounds: {
            desktop: { topPct: 0.76, heightPct: 18.98 },
            mobile: { topPct: 0.46, heightPct: 15.96 }
          }
        },
        {
          index: "03",
          nameZh: "电光蓝队列对比与特性区",
          nameEn: "Cobalt Queue Contrast Grid",
          layoutZh: "撞色加网格",
          layoutEn: "Cobalt + Grid",
          noteZh: "大胆切入满幅 #013CF6 群青蓝宣示带，下方展开重放、并发限流与可观测工作流特性。",
          noteEn: "Bold full-bleed #013CF6 cobalt divider opening into concurrency, retries, and flow-control demos.",
          bounds: {
            desktop: { topPct: 19.74, heightPct: 25.55 },
            mobile: { topPct: 16.42, heightPct: 19.86 }
          }
        },
        {
          index: "04",
          nameZh: "生产实践案例与人物证言",
          nameEn: "Production Stories & Quotes",
          layoutZh: "图文证言区",
          layoutEn: "Stories Grid",
          noteZh: "真实工程师头像与灰度排版呈现高吞吐生产环境落地故事。",
          noteEn: "High-contrast engineering portraits and concrete metrics from production workflow deployments.",
          bounds: {
            desktop: { topPct: 45.29, heightPct: 7.53 },
            mobile: { topPct: 36.28, heightPct: 8.51 }
          }
        },
        {
          index: "05",
          nameZh: "耐久可观测代码与对比",
          nameEn: "Durable Code & Comparisons",
          layoutZh: "双栏代码框",
          layoutEn: "Split Code",
          noteZh: "展示 TypeScript / Python 简洁步骤函数并辅以群青色视觉强调块。",
          noteEn: "Clean step-function code snippets contrasted with vivid cobalt accent panels.",
          bounds: {
            desktop: { topPct: 52.82, heightPct: 15.94 },
            mobile: { topPct: 44.79, heightPct: 21.87 }
          }
        },
        {
          index: "06",
          nameZh: "弹性扩容与稳定指标区",
          nameEn: "Scale & Reliability Metrics",
          layoutZh: "指标网格区",
          layoutEn: "Metric Grid",
          noteZh: "暗炭面板清晰呈现实测吞吐峰值、自动重试率与零运维架构优势。",
          noteEn: "Flat dark panels highlighting bursty concurrency scaling and automatic step recovery.",
          bounds: {
            desktop: { topPct: 68.76, heightPct: 15.71 },
            mobile: { topPct: 66.66, heightPct: 17.78 }
          }
        },
        {
          index: "07",
          nameZh: "起步行动条与暗黑多栏页脚",
          nameEn: "Start Building & Dark Footer",
          layoutZh: "横幅加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "收束为硬朗 Start Building 行动条与标准暗黑多栏目录。",
          noteEn: "Sharp Start Building prompt anchored by a clean dark multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 84.47, heightPct: 15.53 },
            mobile: { topPct: 84.44, heightPct: 15.56 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.inngest.com/pricing",
      desktopImg: "/catalog/inngest/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/inngest/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑单行导航顶栏",
          nameEn: "Dark Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 88px（移动端 56px），保持全站统一导航结构。",
          noteEn: "Consistent 88px desktop / 56px mobile header bar across pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.96 },
            mobile: { topPct: 0, heightPct: 0.41 }
          }
        },
        {
          index: "02",
          nameZh: "朱红主推定价卡与矩阵",
          nameEn: "Coral Highlight Tiers & Matrix",
          layoutZh: "撞色加对照",
          layoutEn: "Tiers + Matrix",
          noteZh: "以醒目 #F76246 朱红主推卡领衔四档套餐，并衔接完整功能对照矩阵。",
          noteEn: "Leads with a vivid #F76246 vermilion Pro card paired with a sharp feature matrix.",
          bounds: {
            desktop: { topPct: 0.96, heightPct: 89.33 },
            mobile: { topPct: 0.41, heightPct: 92.78 }
          }
        },
        {
          index: "03",
          nameZh: "暗黑多栏目录页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "五列暗底栏",
          layoutEn: "5-Col Footer",
          noteZh: "高度 887px，与首页保持完全一致的站点地图收尾。",
          noteEn: "Standard 887px dark multi-column footer matching the home route.",
          bounds: {
            desktop: { topPct: 90.29, heightPct: 9.71 },
            mobile: { topPct: 93.19, heightPct: 6.81 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.inngest.com/changelog",
      desktopImg: "/catalog/inngest/pages/changelog-desktop.webp",
      mobileImg: "/catalog/inngest/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑单行导航顶栏",
          nameEn: "Dark Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 88px（移动端 56px），延续统一暗色导航。",
          noteEn: "Consistent dark header navigation across changelog releases.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.79 },
            mobile: { topPct: 0, heightPct: 0.96 }
          }
        },
        {
          index: "02",
          nameZh: "更新频道大标题区",
          nameEn: "Changelog Title Intro",
          layoutZh: "单栏左对齐",
          layoutEn: "Title Intro",
          noteZh: "醒目粗犷 Changelog 标题引入产品迭代流。",
          noteEn: "Bold editorial Changelog heading introducing product releases.",
          bounds: {
            desktop: { topPct: 1.79, heightPct: 4.42 },
            mobile: { topPct: 0.96, heightPct: 2.69 }
          }
        },
        {
          index: "03",
          nameZh: "图文功能发布流",
          nameEn: "Release Stream Entries",
          layoutZh: "时间线图文",
          layoutEn: "Release Stream",
          noteZh: "依次展示 Webhooks 调试、突发并发、沙箱 microVM 与权限分级更新。",
          noteEn: "Covers Webhooks, Bursty Concurrency, Sandboxes microVMs, and scoped MCP/CLI access.",
          bounds: {
            desktop: { topPct: 6.21, heightPct: 75.75 },
            mobile: { topPct: 3.65, heightPct: 80.4 }
          }
        },
        {
          index: "04",
          nameZh: "暗黑多栏目录页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "五列暗底栏",
          layoutEn: "5-Col Footer",
          noteZh: "标准 886px 暗黑五栏页脚。",
          noteEn: "Standard 886px dark multi-column footer closing the stream.",
          bounds: {
            desktop: { topPct: 81.96, heightPct: 18.04 },
            mobile: { topPct: 84.05, heightPct: 15.95 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://www.inngest.com/docs",
      desktopImg: "/catalog/inngest/pages/docs-desktop.webp",
      mobileImg: "/catalog/inngest/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档搜索顶栏导航",
          nameEn: "Docs Search Header",
          layoutZh: "单行搜索栏",
          layoutEn: "Search Header",
          noteZh: "切换至明亮白底文档系统，配备快捷检索框与 SDK 入口。",
          noteEn: "Crisp light documentation header integrating quick search and SDK navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.89 },
            mobile: { topPct: 0, heightPct: 1.4 }
          }
        },
        {
          index: "02",
          nameZh: "快速入门指南正文",
          nameEn: "Introducing Inngest Article",
          layoutZh: "左栏右正文",
          layoutEn: "Sidebar + Doc",
          noteZh: "清晰呈现 Introducing Inngest 概念图、代码示例与核心平台能力导航。",
          noteEn: "Sidebar-plus-article documentation featuring quickstarts, diagrams, and API guides.",
          bounds: {
            desktop: { topPct: 2.89, heightPct: 87.48 },
            mobile: { topPct: 1.4, heightPct: 92.81 }
          }
        },
        {
          index: "03",
          nameZh: "文档极简底部导航",
          nameEn: "Compact Docs Footer",
          layoutZh: "单行底栏",
          layoutEn: "Docs Footer",
          noteZh: "紧凑收束反馈入口与社区链接。",
          noteEn: "Compact documentation footer linking community and legal pages.",
          bounds: {
            desktop: { topPct: 90.37, heightPct: 9.63 },
            mobile: { topPct: 94.21, heightPct: 5.79 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "inngest-sec-01",
      index: "01",
      nameZh: "珊瑚红公告与暗黑顶栏",
      nameEn: "Coral Banner & Dark Header",
      selector: "<header>",
      bbox: "1440 × 88px (y: 0px)",
      img: "/catalog/inngest/sections/01-header.webp",
      noteZh: "0px 直角珊瑚红 #F76246 公告条叠放于极简暗黑导航之上，辨识度极强。",
      noteEn: "Sharp 0px-radius #F76246 coral strip layered cleanly above the transparent dark navbar."
    },
    {
      id: "inngest-sec-02",
      index: "02",
      nameZh: "粗犷大字首屏与命令框",
      nameEn: "Brutalist Display Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 88px)",
      img: "/catalog/inngest/sections/02-section.webp",
      noteZh: "72px 紧排标题配 #0C0A09 炭黑底与等宽 npm 安装框，尽显硬核工作流气质。",
      noteEn: "72px tight-tracked Whyte headline on #0C0A09 paired with a crisp npm copy command."
    },
    {
      id: "inngest-sec-03",
      index: "03",
      nameZh: "群青电光蓝宣示撞色带",
      nameEn: "Electric Cobalt Manifesto Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2280px)",
      img: "/catalog/inngest/sections/03-section.webp",
      noteZh: "全宽 #013CF6 群青蓝强势切割暗黑页面节奏，突出核心队列替代定位。",
      noteEn: "Unapologetic full-bleed #013CF6 cobalt section contrasting cleanly with charcoal grids."
    },
    {
      id: "inngest-sec-04",
      index: "04",
      nameZh: "生产环境工程师证言",
      nameEn: "Production Stories Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5232px)",
      img: "/catalog/inngest/sections/04-section.webp",
      noteZh: "高对比黑白人物肖像搭配简洁直白的线上稳定性收益数据。",
      noteEn: "High-contrast monochrome portrait paired with crisp real-world engineering metrics."
    },
    {
      id: "inngest-sec-05",
      index: "05",
      nameZh: "耐久可观测能力展示",
      nameEn: "Durable Observability Module",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6102px)",
      img: "/catalog/inngest/sections/05-section.webp",
      noteZh: "以极简直角暗灰框展示工作流步骤追踪与错误重放控制台。",
      noteEn: "Sharp 0px-radius dark frames highlighting step-level tracing and failure replay."
    },
    {
      id: "inngest-sec-06",
      index: "06",
      nameZh: "双阶对比标题收束区",
      nameEn: "High-Contrast Split Statement",
      selector: "<section>",
      bbox: "1440 × 776px (y: 7168px)",
      img: "/catalog/inngest/sections/06-section.webp",
      noteZh: "巨幅粗犷排印搭配局部群青色块强调开发体验极简哲学。",
      noteEn: "Oversized typographic statement paired with vibrant cobalt visual contrast."
    }
  ],
  measuredColors: [
    {
      roleZh: "主模块深炭灰底",
      roleEn: "Charcoal Section Surface",
      cssVar: "--brand-surface",
      hex: "#1C1C1C",
      share: "48.9%"
    },
    {
      roleZh: "全局深黑曜石底",
      roleEn: "Obsidian Page Canvas",
      cssVar: "--brand-canvas",
      hex: "#0C0A09",
      share: "35.7%"
    },
    {
      roleZh: "标志性群青电光蓝",
      roleEn: "Electric Cobalt Block",
      cssVar: "--brand-cobalt",
      hex: "#013CF6",
      share: "10.2%"
    },
    {
      roleZh: "次级面板深灰底",
      roleEn: "Elevated Dark Panel",
      cssVar: "--brand-elevated",
      hex: "#212121",
      share: "4.4%"
    },
    {
      roleZh: "标志性朱红珊瑚橙",
      roleEn: "Vermilion Coral CTA",
      cssVar: "--brand-accent",
      hex: "#F76246",
      share: "0.5%"
    },
    {
      roleZh: "纯白高反差标题",
      roleEn: "Pure White Primary Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.2%"
    },
    {
      roleZh: "冷灰正文辅助字",
      roleEn: "Muted Silver Copy",
      cssVar: "--brand-muted",
      hex: "#B3B3B3",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "WhyteV1",
      freeAlternative: "Space Grotesk",
      size: "72px",
      weight: "400",
      lineHeight: "68.4px (0.95)",
      tracking: "-1.44px (-0.02em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 72px; font-weight: 400; line-height: 0.95; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "WhyteV1",
      freeAlternative: "Space Grotesk",
      size: "64px",
      weight: "400",
      lineHeight: "70.4px (1.10)",
      tracking: "-2.24px (-0.035em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 64px; font-weight: 400; line-height: 1.1; letter-spacing: -0.035em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "CircularXX",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "24px (1.71)",
      tracking: "-0.14px (-0.01em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.71; color: #B3B3B3;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "CircularXXMono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "600",
      lineHeight: "18px (1.50)",
      tracking: "0.8px (0.066em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 600; line-height: 18px; letter-spacing: 0.066em; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 直角珊瑚红按钮",
      targetEn: "0px Brutalist Coral Button",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 24px",
      cssSnippet: "height: 32px; padding: 0 24px; border-radius: 0px; background: #F76246; color: #0C0A09; font-size: 13px; font-weight: 600;"
    },
    {
      targetZh: "直角细线暗炭工作流卡",
      targetEn: "0px Charcoal Workflow Frame",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      shadow: "none",
      extra: "background: #1C1C1C",
      cssSnippet: "background: #1C1C1C; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 0px;"
    },
    {
      targetZh: "全幅群青蓝撞色宣示区",
      targetEn: "Full-Bleed Cobalt Section",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #013CF6 · ink: #FFFFFF",
      cssSnippet: "background: #013CF6; color: #FFFFFF; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "珊瑚红直角主行动按钮",
      targetEn: "Sharp Coral Primary CTA",
      restBg: "#F76246",
      restBorder: "#F76246",
      restColor: "#0C0A09",
      hoverBg: "#FF785E",
      hoverBorder: "#FF785E",
      hoverColor: "#0C0A09",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".inngest-cta { background: #F76246; color: #0C0A09; border-radius: 0px; transition: background-color 150ms ease; }\n.inngest-cta:hover { background: #FF785E; }"
    },
    {
      targetZh: "群青电光蓝强调行动键",
      targetEn: "Electric Cobalt Action Button",
      restBg: "#013CF6",
      restBorder: "#013CF6",
      restColor: "#FFFFFF",
      hoverBg: "#1F55FF",
      hoverBorder: "#1F55FF",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".inngest-cobalt { background: #013CF6; color: #FFFFFF; border-radius: 0px; transition: background-color 150ms ease; }\n.inngest-cobalt:hover { background: #1F55FF; }"
    }
  ]
};
