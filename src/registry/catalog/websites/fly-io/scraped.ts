import type { CatalogScrapedData } from "@/core/design-md";

export const flyIoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://fly.io/",
      desktopImg: "/catalog/fly-io/pages/home-desktop.jpg",
      mobileImg: "/catalog/fly-io/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮胶囊吸顶导航栏",
          nameEn: "Floating Pill Sticky Navbar",
          layoutZh: "左标 + 居中白胶囊 + 右双键",
          layoutEn: "Logo + Center Pill + CTA",
          noteZh: "高度 96px，中间导航置于半透明纯白圆角胶囊内，右侧为内描边珊瑚红（#F86D60）Sign Up 组合按钮。",
          noteEn: "96px height header with a frosted white center nav pill and a #F86D60 coral-red inset-ringed Sign Up split button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.56 },
            mobile: { topPct: 0, heightPct: 1.09 }
          }
        },
        {
          index: "02",
          nameZh: "云端热气球插画首屏与智能体集成九宫格",
          nameEn: "Illustrated Sky Hero & 3x3 Agent Integration Grid",
          layoutZh: "全幅天空插画 + 左右分栏九宫格",
          layoutEn: "Illustrated Hero + 3x3 Grid",
          noteZh: "52px Mackinac 衬线标题配斜体靛紫强调句，右侧手绘热气球云海插画，下方紧接 3×3 细线圆角集成矩阵。",
          noteEn: "52px Mackinac serif headline with italic indigo accent alongside hand-drawn balloon art, followed by a 3x3 hairline agent integration grid.",
          bounds: {
            desktop: { topPct: 1.56, heightPct: 19.72 },
            mobile: { topPct: 1.09, heightPct: 15.32 }
          }
        },
        {
          index: "03",
          nameZh: "核心计算场景卡片组",
          nameEn: "Shipping Workloads Showcase",
          layoutZh: "大圆角白卡片网格",
          layoutEn: "24px-Radius Bento Cards",
          noteZh: "44px Mackinac 衬线章节标题搭配 24px 大圆角纯白卡片与柔和深紫微投影（rgba(40,25,80,0.14)）。",
          noteEn: "44px Mackinac serif section heading paired with 24px-radius white cards lifted by soft #281950 violet-tinted shadows.",
          bounds: {
            desktop: { topPct: 21.28, heightPct: 11.94 },
            mobile: { topPct: 16.41, heightPct: 15.09 }
          }
        },
        {
          index: "04",
          nameZh: "多语言框架与边缘数据部署区",
          nameEn: "Framework Stack & Global Edge Data",
          layoutZh: "框架图标墙 + 全球节点分布",
          layoutEn: "Tech Stack + Global Edge",
          noteZh: "以轻快薰衣草浅底（#FAF8FF / #F1F2F9）承载语言徽标与就近数据部署说明。",
          noteEn: "Soft lavender surfaces (#FAF8FF / #F1F2F9) framing language logos and low-latency data proximity blocks.",
          bounds: {
            desktop: { topPct: 33.22, heightPct: 17.14 },
            mobile: { topPct: 31.5, heightPct: 19.85 }
          }
        },
        {
          index: "05",
          nameZh: "客户口碑卡片与深紫安全架构区",
          nameEn: "Team Testimonials & Deep-Indigo Security Band",
          layoutZh: "口碑横排 + 暗紫安全深色带",
          layoutEn: "Quotes + Dark Indigo Band",
          noteZh: "页面下半程切入 #191034 / #1E1442 深邃午夜紫硬件隔离展示带，与前半程明亮天蓝紫云海形成昼夜反差。",
          noteEn: "Transitions into #191034/#1E1442 deep-indigo hardware isolation blocks, contrasting the airy lavender upper half.",
          bounds: {
            desktop: { topPct: 50.36, heightPct: 49.64 },
            mobile: { topPct: 51.35, heightPct: 48.65 }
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
      desktopImg: "/catalog/fly-io/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/fly-io/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮胶囊吸顶导航栏",
          nameEn: "Floating Pill Sticky Navbar",
          layoutZh: "左标 + 居中白胶囊 + 右双键",
          layoutEn: "Logo + Center Pill + CTA",
          noteZh: "高度 96px，与首页保持统一的悬浮胶囊导航与珊瑚红注册键。",
          noteEn: "96px height floating capsule navbar consistent with home.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.92 },
            mobile: { topPct: 0, heightPct: 1.17 }
          }
        },
        {
          index: "02",
          nameZh: "套餐选择器与免费档位卡片",
          nameEn: "Plan Selector & Free Tier Cards",
          layoutZh: "衬线标题 + 阶梯卡片",
          layoutEn: "Serif Header + Tier Cards",
          noteZh: "Mackinac 衬线标题直出透明定价哲学，卡片清晰列出基础额度与按秒计费口径。",
          noteEn: "Mackinac serif header introducing transparent per-second billing and clear starter tier allowances.",
          bounds: {
            desktop: { topPct: 1.92, heightPct: 25.08 },
            mobile: { topPct: 1.17, heightPct: 20.31 }
          }
        },
        {
          index: "03",
          nameZh: "算力与存储精细资源单价表",
          nameEn: "Granular Compute & Storage Rate Table",
          layoutZh: "多组等宽数字明细表",
          layoutEn: "Tabular Rate Tables",
          noteZh: "CPU、内存、GPU、卷存储与出站流量单价逐项展开，等宽数字右对齐便于架构师核算。",
          noteEn: "Line-item rate tables for vCPU, RAM, GPU, volumes, and bandwidth with clean tabular alignment.",
          bounds: {
            desktop: { topPct: 27, heightPct: 26.17 },
            mobile: { topPct: 21.48, heightPct: 28.4 }
          }
        },
        {
          index: "04",
          nameZh: "技术支持合规与初创扶持页脚",
          nameEn: "Support, Compliance & Startup Program",
          layoutZh: "三段式卡片 + 暗紫页脚",
          layoutEn: "3-Band Cards + Footer",
          noteZh: "依次说明 SLA 支持级别、SOC2 合规与初创额度计划，末尾承接深紫品牌页脚。",
          noteEn: "Support SLA tiers, compliance certifications, and startup credits closing into the dark indigo footer.",
          bounds: {
            desktop: { topPct: 53.17, heightPct: 46.83 },
            mobile: { topPct: 49.88, heightPct: 50.12 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://fly.io/changelog",
      desktopImg: "/catalog/fly-io/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/fly-io/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮胶囊吸顶导航栏",
          nameEn: "Floating Pill Sticky Navbar",
          layoutZh: "左标 + 居中白胶囊 + 右双键",
          layoutEn: "Logo + Center Pill + CTA",
          noteZh: "高度 96px，与全站一致的悬浮胶囊顶栏。",
          noteEn: "96px height floating capsule navbar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.93 },
            mobile: { topPct: 0, heightPct: 2.87 }
          }
        },
        {
          index: "02",
          nameZh: "期刊感日志页眉与最新条目流",
          nameEn: "Editorial Changelog Header & Release Stream",
          layoutZh: "单栏宽留白时间线",
          layoutEn: "Single-Col Editorial Feed",
          noteZh: "大号 Mackinac 衬线标题下按日期纵向排布工程发布条目，克制简洁、阅读体验接近独立技术专栏。",
          noteEn: "Mackinac serif header leading into a clean chronological stream of engineering release notes.",
          bounds: {
            desktop: { topPct: 3.93, heightPct: 96.07 },
            mobile: { topPct: 2.87, heightPct: 97.13 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "安全架构",
      titleEn: "Security",
      path: "/security/",
      url: "https://fly.io/security/",
      desktopImg: "/catalog/fly-io/pages/docs-desktop.jpg",
      mobileImg: "/catalog/fly-io/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮胶囊吸顶导航栏",
          nameEn: "Floating Pill Sticky Navbar",
          layoutZh: "左标 + 居中白胶囊 + 右双键",
          layoutEn: "Logo + Center Pill + CTA",
          noteZh: "高度 96px，保持全站统一顶栏架构。",
          noteEn: "96px height consistent global navbar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.73 },
            mobile: { topPct: 0, heightPct: 1.21 }
          }
        },
        {
          index: "02",
          nameZh: "硬件级微虚机安全长文",
          nameEn: "Hardware Isolation Long-Form Narrative",
          layoutZh: "单栏编辑长文 + 示意图",
          layoutEn: "Editorial Long-Form",
          noteZh: "深度剖析 Firecracker 微虚机硬件隔离与密钥边界，结合杂志级衬线标题与明快插画图解。",
          noteEn: "Deep technical narrative on Firecracker microVM isolation set in editorial Mackinac serif headings and custom diagrams.",
          bounds: {
            desktop: { topPct: 1.73, heightPct: 87.91 },
            mobile: { topPct: 1.21, heightPct: 87.23 }
          }
        },
        {
          index: "03",
          nameZh: "深紫多栏站点页脚",
          nameEn: "Deep-Indigo Footer",
          layoutZh: "多列导航网格",
          layoutEn: "Multi-Col Footer",
          noteZh: "以深靛紫底板收束文档、社区与合规入口。",
          noteEn: "Deep-indigo sitemap footer anchoring docs, status, and community links.",
          bounds: {
            desktop: { topPct: 89.64, heightPct: 10.36 },
            mobile: { topPct: 88.44, heightPct: 11.56 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fly-sec-01",
      index: "01",
      nameZh: "悬浮胶囊顶栏",
      nameEn: "Floating Capsule Header",
      selector: "<header>",
      bbox: "1440 × 96px (y: 0px)",
      img: "/catalog/fly-io/sections/01-header.jpg",
      noteZh: "实测高 96px，居中半透明纯白胶囊导航配右侧 #F86D60 珊瑚红不对称圆角注册按钮。",
      noteEn: "Measured 96px header with a frosted white center pill and #F86D60 coral-red Sign Up button."
    },
    {
      id: "fly-sec-02",
      index: "02",
      nameZh: "智能体集成九宫格",
      nameEn: "3x3 Agent Integrations Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 96px)",
      img: "/catalog/fly-io/sections/02-section.jpg",
      noteZh: "左侧 44px Mackinac 衬线标题，右侧 3×3 1px #E4DEF7 细线分隔的开源智能体图标矩阵。",
      noteEn: "Left 44px Mackinac serif heading paired with a crisp 3x3 hairline grid of AI agent integrations."
    },
    {
      id: "fly-sec-03",
      index: "03",
      nameZh: "核心交付场景大圆角卡组",
      nameEn: "24px-Radius Shipping Cards",
      selector: "<section>",
      bbox: "1440 × 736px (y: 1312px)",
      img: "/catalog/fly-io/sections/03-section.jpg",
      noteZh: "24px 大圆角纯白卡片配柔和紫调底部微影，消除传统云厂商的冰冷感。",
      noteEn: "White 24px-radius cards with subtle violet-tinted bottom elevation."
    },
    {
      id: "fly-sec-04",
      index: "04",
      nameZh: "多语言与框架矩阵",
      nameEn: "Language & Framework Strip",
      selector: "<section>",
      bbox: "1440 × 508px (y: 2048px)",
      img: "/catalog/fly-io/sections/04-section.jpg",
      noteZh: "薰衣草浅灰画布上整齐陈列主流运行时与零配置部署能力。",
      noteEn: "Clean lavender ground showcasing zero-config language and runtime compatibility."
    },
    {
      id: "fly-sec-05",
      index: "05",
      nameZh: "全球就近数据部署模块",
      nameEn: "Global Data Proximity Band",
      selector: "<section>",
      bbox: "1440 × 549px (y: 2556px)",
      img: "/catalog/fly-io/sections/05-section.jpg",
      noteZh: "结合手绘质感配图与简洁工程指标说明低延迟边缘存储。",
      noteEn: "Editorial illustration paired with concise latency notes for edge-resident databases."
    },
    {
      id: "fly-sec-06",
      index: "06",
      nameZh: "客户口碑与深紫过渡带",
      nameEn: "Customer Quotes & Transition",
      selector: "<section>",
      bbox: "1440 × 686px (y: 3105px)",
      img: "/catalog/fly-io/sections/06-section.jpg",
      noteZh: "轻盈卡片口碑区自然过渡至底部 #191034 深靛紫安全架构章节。",
      noteEn: "Airy customer quote cards transitioning into the deep #191034 hardware-security showcase."
    }
  ],
  measuredColors: [
    { roleZh: "纯白卡片底板", roleEn: "Pure White Surface", cssVar: "--brand-surface", hex: "#FFFFFF", share: "31.1%" },
    { roleZh: "淡丁香灰画布", roleEn: "Periwinkle Mist Ground", cssVar: "--brand-canvas", hex: "#F1F2F9", share: "29.2%" },
    { roleZh: "暖薰衣草柔白", roleEn: "Lavender Tint", cssVar: "--brand-elevated", hex: "#FAF8FF", share: "21.4%" },
    { roleZh: "深午夜紫暗带", roleEn: "Midnight Indigo Band", cssVar: "--brand-dark-band", hex: "#191034", share: "7.0%" },
    { roleZh: "深紫卡片底板", roleEn: "Deep Plum Card", cssVar: "--brand-dark-surface", hex: "#1E1442", share: "6.2%" },
    { roleZh: "主标题靛紫墨", roleEn: "Deep Indigo Ink", cssVar: "--brand-ink", hex: "#281950", share: "2.6%" },
    { roleZh: "1px 紫灰细边框", roleEn: "Lavender Hairline", cssVar: "--brand-border", hex: "#E4DEF7", share: "1.5%" },
    { roleZh: "珊瑚橙红主行动色", roleEn: "Coral Red Action", cssVar: "--brand-accent", hex: "#F86D60", share: "1.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Mackinac",
      freeAlternative: "Fraunces / Newsreader",
      size: "52px",
      weight: "500",
      lineHeight: "59.8px (1.15)",
      tracking: "-1.56px (-0.03em)",
      cssSnippet: "font-family: \"Fraunces\", Georgia, serif; font-size: 52px; font-weight: 500; line-height: 1.15; letter-spacing: -0.03em; color: #281950;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Mackinac",
      freeAlternative: "Fraunces / Newsreader",
      size: "44px",
      weight: "500",
      lineHeight: "47.52px (1.08)",
      tracking: "-1.1px (-0.025em)",
      cssSnippet: "font-family: \"Fraunces\", Georgia, serif; font-size: 44px; font-weight: 500; line-height: 1.08; letter-spacing: -0.025em; color: #281950;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Fricolage Grotesque",
      freeAlternative: "Plus Jakarta Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5B4F78;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 22px; font-variant-numeric: tabular-nums;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "珊瑚红胶囊主行动按钮（Start free / Sign Up）",
      targetEn: "Coral Red Primary Pill CTA",
      radius: "9999px",
      border: "1.5px solid #FCB9B2",
      shadow: "inset 0 0 0 1.5px #FCB9B2",
      extra: "height: 36px · padding: 0 18px",
      cssSnippet: "height: 36px; padding: 0 18px; border-radius: 9999px; background: #F86D60; color: #FFFFFF; box-shadow: inset 0 0 0 1.5px #FCB9B2; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "24px 大圆角紫影内容卡片",
      targetEn: "24px-Radius Soft Violet Card",
      radius: "24px",
      border: "1px solid #E4DEF7",
      shadow: "0 1px 2px rgba(40, 25, 80, 0.04), 0 16px 40px -20px rgba(40, 25, 80, 0.14)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E4DEF7; border-radius: 24px; box-shadow: 0 1px 2px rgba(40,25,80,0.04), 0 16px 40px -20px rgba(40,25,80,0.14);"
    },
    {
      targetZh: "悬浮纯白胶囊导航栏",
      targetEn: "Floating White Nav Capsule",
      radius: "9999px",
      border: "1px solid rgba(255, 255, 255, 0.8)",
      shadow: "0 6px 24px rgba(40, 25, 80, 0.08)",
      extra: "height: 44px · backdrop-filter: blur(12px)",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 9999px; background: rgba(255, 255, 255, 0.86); backdrop-filter: blur(12px); box-shadow: 0 6px 24px rgba(40, 25, 80, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "珊瑚红主行动按钮（Start free）",
      targetEn: "Coral Red Primary Button",
      restBg: "#F86D60",
      restBorder: "#FCB9B2",
      restColor: "#FFFFFF",
      hoverBg: "#EE5A4C",
      hoverBorder: "#F8A59D",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".fly-cta { background: #F86D60; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.fly-cta:hover { background: #EE5A4C; }"
    },
    {
      targetZh: "集成矩阵单元格（Claude Code / Cursor）",
      targetEn: "Integration Grid Cell",
      restBg: "#FFFFFF",
      restBorder: "#E4DEF7",
      restColor: "#281950",
      hoverBg: "#FAF8FF",
      hoverBorder: "#C5B7EE",
      hoverColor: "#5B21B6",
      transition: "160ms ease",
      cssSnippet: ".fly-cell { background: #FFFFFF; border: 1px solid #E4DEF7; color: #281950; transition: all 160ms ease; }\n.fly-cell:hover { background: #FAF8FF; color: #5B21B6; }"
    },
    {
      targetZh: "悬浮胶囊文字导航项",
      targetEn: "Floating Capsule Nav Link",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#281950",
      hoverBg: "#F1F2F9",
      hoverBorder: "#E4DEF7",
      hoverColor: "#5B21B6",
      transition: "150ms ease",
      cssSnippet: ".fly-nav-link { color: #281950; transition: color 150ms ease; }\n.fly-nav-link:hover { color: #5B21B6; }"
    }
  ]
};
