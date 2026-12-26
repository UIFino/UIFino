import type { CatalogScrapedData } from "@/core/design-md";

export const flyIoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://fly.io/",
      desktopImg: "/catalog/fly-io/pages/home-desktop.webp",
      mobileImg: "/catalog/fly-io/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全宽透明导航栏",
          nameEn: "Transparent Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 96px，左侧渐变紫热气球品牌标，中部五项产品导航，右侧登录与珊瑚橙胶囊注册按钮。",
          noteEn: "96px header pairing the violet balloon mark, five core links, and a coral-orange Sign Up pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.38 },
            mobile: { topPct: 0, heightPct: 0.93 }
          }
        },
        {
          index: "02",
          nameZh: "薰衣草雾首屏与代理工具集成",
          nameEn: "Lavender Hero & Agent Ecosystem",
          layoutZh: "上下双段式",
          layoutEn: "Hero + Logos",
          noteZh: "68px Mackinac 衬线主标题叠于柔紫云雾渐变底，下接深色终端演示窗与 Claude/Cursor 等代理集成栏。",
          noteEn: "68px Mackinac serif headline over a soft lavender sky gradient, followed by a dark CLI terminal and agent tool strip.",
          bounds: {
            desktop: { topPct: 1.38, heightPct: 18.63 },
            mobile: { topPct: 0.93, heightPct: 13.8 }
          }
        },
        {
          index: "03",
          nameZh: "四大运行场景卡片阵列",
          nameEn: "Four Workload Showcase Cards",
          layoutZh: "四卡网格",
          layoutEn: "2x2 Card Grid",
          noteZh: "以浅紫灰描边卡片展示 Web Apps、Background Jobs、Agent Sandboxes 与 Databases 四类硬件隔离虚机场景。",
          noteEn: "Soft lavender-bordered cards showcasing Web Apps, Background Jobs, Agent Sandboxes, and Databases on isolated VMs.",
          bounds: {
            desktop: { topPct: 20.01, heightPct: 17.55 },
            mobile: { topPct: 14.73, heightPct: 26.41 }
          }
        },
        {
          index: "04",
          nameZh: "深靛紫技术栈暗色插叙带",
          nameEn: "Dark Indigo Tech Stack Band",
          layoutZh: "全幅暗带",
          layoutEn: "Dark Full Band",
          noteZh: "突然切入 #1E1442 深靛紫背景形成节奏反差，展示全语言框架与 Dockerfile 零改造部署能力。",
          noteEn: "Contrasting #1E1442 deep-indigo section highlighting multi-language framework and Dockerfile compatibility.",
          bounds: {
            desktop: { topPct: 37.56, heightPct: 7.95 },
            mobile: { topPct: 41.14, heightPct: 6.73 }
          }
        },
        {
          index: "05",
          nameZh: "全球边缘节点与近场数据分布",
          nameEn: "Global Edge Region Map",
          layoutZh: "左图右文",
          layoutEn: "Map + Copy",
          noteZh: "以柔紫点阵世界地图呈现 35+ 全球区域部署与 Anycast 就近路由，呼应硬件隔离低延迟定位。",
          noteEn: "Soft-violet dotted globe visualizing 35+ global regions and Anycast routing for low-latency data proximity.",
          bounds: {
            desktop: { topPct: 45.51, heightPct: 9.84 },
            mobile: { topPct: 47.87, heightPct: 9 }
          }
        },
        {
          index: "06",
          nameZh: "标杆指标与工程团队证言",
          nameEn: "Customer Metrics & Quotes",
          layoutZh: "指标加证言",
          layoutEn: "Stats + Quotes",
          noteZh: "以大号紫罗兰数字（3,400+ / 53%）突出冷启动与资源节省实绩，下方配客户工程负责人引用卡。",
          noteEn: "Large violet KPI callouts (3,400+ / 53%) paired with attributed engineering team testimonials.",
          bounds: {
            desktop: { topPct: 55.35, heightPct: 14.64 },
            mobile: { topPct: 56.87, heightPct: 14.81 }
          }
        },
        {
          index: "07",
          nameZh: "安全隔离特性与模板收尾转化",
          nameEn: "Security Pillars & Closing CTA",
          layoutZh: "网格加转化",
          layoutEn: "Grid + CTA",
          noteZh: "先以双栏列明 Firecracker 微虚机硬件隔离与私钥合规，再用模板入口与渐变紫尾屏引流注册。",
          noteEn: "2-column Firecracker security highlights leading into starter templates and a soft-lavender closing CTA.",
          bounds: {
            desktop: { topPct: 69.99, heightPct: 21.21 },
            mobile: { topPct: 71.68, heightPct: 17.92 }
          }
        },
        {
          index: "08",
          nameZh: "深紫黑四栏站点页脚",
          nameEn: "Deep Plum 4-Column Footer",
          layoutZh: "四列暗页脚",
          layoutEn: "4-Col Footer",
          noteZh: "沉稳 #191034 深紫黑底承载四组站点目录与右侧 Newsletter 订阅表单，收束全页暖紫调性。",
          noteEn: "#191034 deep-plum footer organizing four sitemap groups alongside a compact newsletter signup form.",
          bounds: {
            desktop: { topPct: 91.2, heightPct: 8.8 },
            mobile: { topPct: 89.6, heightPct: 10.4 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://fly.io/pricing/",
      desktopImg: "/catalog/fly-io/pages/pricing-desktop.webp",
      mobileImg: "/catalog/fly-io/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全宽透明导航栏",
          nameEn: "Transparent Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 96px，与首页保持一致的导航结构与珊瑚橙胶囊主按钮。",
          noteEn: "96px global navigation bar consistent across pricing and product routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.59 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "按秒计费定价首屏",
          nameEn: "Pay-As-You-Grow Pricing Hero",
          layoutZh: "左文右雾图",
          layoutEn: "Split Hero",
          noteZh: "以 Mackinac 衬线体阐明免费起步与按运行秒数计费原则，右侧延展标志性紫雾氛围渐变。",
          noteEn: "Mackinac serif hero articulating per-second billing over a translucent violet sky wash.",
          bounds: {
            desktop: { topPct: 1.59, heightPct: 10.91 },
            mobile: { topPct: 0.94, heightPct: 5.86 }
          }
        },
        {
          index: "03",
          nameZh: "四档方案与代理专属计划",
          nameEn: "4-Tier Plan Cards & Agent Plan",
          layoutZh: "四列细线卡",
          layoutEn: "4-Col Tiers",
          noteZh: "Free / Developer / Team / Enterprise 四档细边框卡片整齐并排，下方附独立 Agent Plan 提示横条。",
          noteEn: "Four hairline-bordered tier cards (Free through Enterprise) above a dedicated Agent Plan banner.",
          bounds: {
            desktop: { topPct: 12.5, heightPct: 15.16 },
            mobile: { topPct: 6.8, heightPct: 23.89 }
          }
        },
        {
          index: "04",
          nameZh: "资源用量明细费率表",
          nameEn: "Resource Usage Rate Tables",
          layoutZh: "标签加价表",
          layoutEn: "Tabbed Tables",
          noteZh: "按 Compute、Storage、Network、Managed Postgres 等分标签展示按秒与按 GB 单价，数字等宽右对齐。",
          noteEn: "Tabbed usage tables breaking down Compute, Storage, Network, and Postgres unit costs with aligned figures.",
          bounds: {
            desktop: { topPct: 27.66, heightPct: 21.73 },
            mobile: { topPct: 30.69, heightPct: 28.81 }
          }
        },
        {
          index: "05",
          nameZh: "技术支持与合规认证阶梯",
          nameEn: "Support & Compliance Tiers",
          layoutZh: "双段三列格",
          layoutEn: "2-Band Grid",
          noteZh: "清晰拆解 Standard / Priority / Enterprise 支持响应 SLA 及 SOC 2 Type 2 / HIPAA 合规模块。",
          noteEn: "Structured breakdown of Support SLA tiers and SOC 2 Type 2 / HIPAA compliance add-ons.",
          bounds: {
            desktop: { topPct: 49.39, heightPct: 21.9 },
            mobile: { topPct: 59.5, heightPct: 19.7 }
          }
        },
        {
          index: "06",
          nameZh: "常见问答与初创扶持计划",
          nameEn: "FAQ & Startup Program",
          layoutZh: "折叠加横幅",
          layoutEn: "FAQ + Banner",
          noteZh: "简洁手风琴答疑区衔接初创团队云额度申请入口，降低开发团队迁移顾虑。",
          noteEn: "Expandable billing FAQ paired with a dedicated Startup Program credit callout.",
          bounds: {
            desktop: { topPct: 71.29, heightPct: 18.21 },
            mobile: { topPct: 79.2, heightPct: 10.4 }
          }
        },
        {
          index: "07",
          nameZh: "深紫黑四栏站点页脚",
          nameEn: "Deep Plum 4-Column Footer",
          layoutZh: "四列暗页脚",
          layoutEn: "4-Col Footer",
          noteZh: "与首页统一的 #191034 深紫黑页脚与邮件订阅框。",
          noteEn: "Unified #191034 deep-plum sitemap and newsletter footer.",
          bounds: {
            desktop: { topPct: 89.5, heightPct: 10.5 },
            mobile: { topPct: 89.6, heightPct: 10.4 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fly-io-sec-01",
      index: "01",
      nameZh: "全宽透明导航栏",
      nameEn: "Transparent Top Header",
      selector: "<header>",
      bbox: "1440 × 96px (y: 0px)",
      img: "/catalog/fly-io/sections/01-header.webp",
      noteZh: "实测 96px 高，左侧渐变紫热气球徽标，右侧异形右圆角珊瑚橙 Sign Up 按钮（radius: 8px 20px 20px 8px）。",
      noteEn: "Measured 96px header featuring the violet balloon emblem and asymmetric coral Sign Up pill (8px 20px 20px 8px)."
    },
    {
      id: "fly-io-sec-02",
      index: "02",
      nameZh: "薰衣草雾衬线首屏舞台",
      nameEn: "Lavender Serif Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 96px)",
      img: "/catalog/fly-io/sections/02-section.webp",
      noteZh: "67.68px Mackinac 衬线标题深紫墨色（#22183C）左对齐，右下延伸柔紫蓝云雾光晕与暗色终端演示框。",
      noteEn: "67.68px Mackinac serif headline in #22183C plum over a lavender cloud wash with an embedded CLI preview."
    },
    {
      id: "fly-io-sec-03",
      index: "03",
      nameZh: "四场景虚机卡片阵列",
      nameEn: "Workload Card Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1394px)",
      img: "/catalog/fly-io/sections/03-section.webp",
      noteZh: "#FAF8FF 极淡紫白卡片配 #E7E6F4 细描边，以轻盈技术图示表达四类云端运行工作负载。",
      noteEn: "#FAF8FF tinted cards with #E7E6F4 hairline borders illustrating four isolated micro-VM workloads."
    },
    {
      id: "fly-io-sec-04",
      index: "04",
      nameZh: "深靛紫技术栈暗色带",
      nameEn: "Dark Indigo Framework Strip",
      selector: "<section>",
      bbox: "1440 × 554px (y: 2617px)",
      img: "/catalog/fly-io/sections/04-section.webp",
      noteZh: "通栏 #1E1442 深靛紫底色打破纯白长页节奏，凸显白字衬线标题与多语言部署图标。",
      noteEn: "Full-bleed #1E1442 deep-indigo band breaking up the white flow with crisp white serif typography."
    },
    {
      id: "fly-io-sec-05",
      index: "05",
      nameZh: "全球边缘部署地图区块",
      nameEn: "Global Edge Map Section",
      selector: "<section>",
      bbox: "1440 × 686px (y: 3171px)",
      img: "/catalog/fly-io/sections/05-section.webp",
      noteZh: "柔和粉紫点阵地球与区域延迟卡片左右呼应，直观呈现全球 Anycast 边缘节点布局。",
      noteEn: "Soft pastel-violet dotted globe paired with regional latency indicators illustrating Anycast edge placement."
    },
    {
      id: "fly-io-sec-06",
      index: "06",
      nameZh: "工程量化指标与团队证言",
      nameEn: "KPI Metrics & Team Quotes",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3857px)",
      img: "/catalog/fly-io/sections/06-section.webp",
      noteZh: "高对比紫罗兰数字指标居上，下方三列轻描边客户证言卡保持充足白空间与清晰阅读韵律。",
      noteEn: "Violet KPI figures anchored above clean hairline-bordered engineering testimonials."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯白画布",
      roleEn: "Primary White Canvas",
      cssVar: "--fly-canvas",
      hex: "#FFFFFF",
      share: "71.2%"
    },
    {
      roleZh: "深紫黑页脚与暗底",
      roleEn: "Deep Plum Footer Canvas",
      cssVar: "--fly-plum-dark",
      hex: "#191034",
      share: "9%"
    },
    {
      roleZh: "深靛紫插叙暗带",
      roleEn: "Dark Indigo Section Surface",
      cssVar: "--fly-indigo-band",
      hex: "#1E1442",
      share: "8.7%"
    },
    {
      roleZh: "淡薰衣草卡片底",
      roleEn: "Soft Lavender Surface",
      cssVar: "--fly-surface",
      hex: "#FAF8FF",
      share: "7.7%"
    },
    {
      roleZh: "浅紫灰细边框",
      roleEn: "Lavender Hairline Border",
      cssVar: "--fly-border",
      hex: "#E7E6F4",
      share: "2.5%"
    },
    {
      roleZh: "主标题深紫墨字",
      roleEn: "Primary Plum Ink",
      cssVar: "--fly-ink",
      hex: "#22183C",
      share: "0.7%"
    },
    {
      roleZh: "品牌电光紫强调",
      roleEn: "Brand Violet Accent",
      cssVar: "--fly-accent",
      hex: "#7C3AED",
      share: "0.5%"
    },
    {
      roleZh: "顶栏珊瑚橙主钮",
      roleEn: "Header Coral Pill CTA",
      cssVar: "--fly-coral-cta",
      hex: "#F86D60",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Mackinac",
      freeAlternative: "Fraunces",
      size: "67.68px",
      weight: "500",
      lineHeight: "74.45px (1.10)",
      tracking: "-2.71px (-0.04em)",
      cssSnippet:
        "font-family: \"Fraunces\", Georgia, serif; font-size: 68px; font-weight: 500; line-height: 1.1; letter-spacing: -0.04em; color: #22183C;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Mackinac",
      freeAlternative: "Fraunces",
      size: "52px",
      weight: "500",
      lineHeight: "71.5px (1.38)",
      tracking: "-1.3px (-0.025em)",
      cssSnippet:
        "font-family: \"Fraunces\", Georgia, serif; font-size: 52px; font-weight: 500; line-height: 1.25; letter-spacing: -0.025em; color: #22183C;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Mackinac",
      freeAlternative: "Fraunces",
      size: "28px",
      weight: "500",
      lineHeight: "37.1px (1.32)",
      tracking: "-0.7px (-0.025em)",
      cssSnippet:
        "font-family: \"Fraunces\", Georgia, serif; font-size: 28px; font-weight: 500; line-height: 1.32; letter-spacing: -0.025em; color: #22183C;"
    },
    {
      level: "Body & Kicker",
      detectedFamily: "Fricolage Grotesque",
      freeAlternative: "Bricolage Grotesque",
      size: "15px",
      weight: "500",
      lineHeight: "24px (1.60)",
      tracking: "0.01em",
      cssSnippet:
        "font-family: \"Bricolage Grotesque\", system-ui, sans-serif; font-size: 15px; font-weight: 500; line-height: 1.6; color: #564C73;"
    },
    {
      level: "Code & Terminal",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19.24px (1.48)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.48; font-variant-numeric: tabular-nums; color: #FAF8FF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶栏异形珊瑚橙按钮（Sign Up）",
      targetEn: "Asymmetric Header Coral Pill",
      radius: "8px 20px 20px 8px",
      border: "none (1.5px inset #FCB9B2 ring)",
      shadow: "inset 0 0 0 1.5px #FCB9B2",
      extra: "height: 32px · padding: 0 12px · bg: #F86D60",
      cssSnippet:
        "height: 32px; padding: 0 12px; border-radius: 8px 20px 20px 8px; background: #F86D60; color: #FFFFFF; box-shadow: inset 0 0 0 1.5px #FCB9B2;"
    },
    {
      targetZh: "淡薰衣草场景卡片（Workload Card）",
      targetEn: "Soft Lavender Feature Card",
      radius: "16px",
      border: "1px solid #E7E6F4",
      shadow: "0 12px 32px rgba(34, 24, 60, 0.05)",
      extra: "background: #FAF8FF",
      cssSnippet:
        "background: #FAF8FF; border: 1px solid #E7E6F4; border-radius: 16px; box-shadow: 0 12px 32px rgba(34, 24, 60, 0.05);"
    },
    {
      targetZh: "深靛紫插叙暗带容器",
      targetEn: "Dark Indigo Section Band",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.12)",
      shadow: "none",
      extra: "background: #1E1442 · text: #FAF8FF",
      cssSnippet:
        "background: #1E1442; color: #FAF8FF; border-top: 1px solid rgba(255, 255, 255, 0.12); border-bottom: 1px solid rgba(255, 255, 255, 0.12);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "品牌电光紫主行动按钮",
      targetEn: "Primary Violet Action CTA",
      restBg: "#7C3AED",
      restBorder: "#7C3AED",
      restColor: "#FFFFFF",
      hoverBg: "#6D28D9",
      hoverBorder: "#6D28D9",
      hoverColor: "#FFFFFF",
      transition: "180ms ease-out",
      cssSnippet:
        ".fly-btn-primary { background: #7C3AED; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease-out; }\n.fly-btn-primary:hover { background: #6D28D9; }"
    },
    {
      targetZh: "顶栏异形珊瑚橙注册按钮",
      targetEn: "Header Coral Sign Up Pill",
      restBg: "#F86D60",
      restBorder: "#FCB9B2",
      restColor: "#FFFFFF",
      hoverBg: "#EE5547",
      hoverBorder: "#F86D60",
      hoverColor: "#FFFFFF",
      transition: "180ms ease-out",
      cssSnippet:
        ".fly-coral-cta { background: #F86D60; color: #FFFFFF; border-radius: 8px 20px 20px 8px; box-shadow: inset 0 0 0 1.5px #FCB9B2; transition: background-color 180ms ease-out; }\n.fly-coral-cta:hover { background: #EE5547; }"
    },
    {
      targetZh: "淡紫描边次级按钮与标签页",
      targetEn: "Lavender Hairline Secondary Control",
      restBg: "#FFFFFF",
      restBorder: "#E7E6F4",
      restColor: "#281950",
      hoverBg: "#FAF8FF",
      hoverBorder: "#C4B5FD",
      hoverColor: "#7C3AED",
      transition: "160ms ease",
      cssSnippet:
        ".fly-btn-ghost { background: #FFFFFF; border: 1px solid #E7E6F4; color: #281950; transition: all 160ms ease; }\n.fly-btn-ghost:hover { background: #FAF8FF; border-color: #C4B5FD; color: #7C3AED; }"
    }
  ]
};
