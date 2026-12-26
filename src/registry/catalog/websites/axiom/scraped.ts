import type { CatalogScrapedData } from "@/core/design-md";

export const axiomScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://axiom.co/",
      desktopImg: "/catalog/axiom/pages/home-desktop.webp",
      mobileImg: "/catalog/axiom/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简吸顶导航栏",
          nameEn: "Obsidian Sticky Navbar",
          layoutZh: "左标中链右行动",
          layoutEn: "Logo + Links + CTA",
          noteZh: "实测高 65px，纯黑 #0B0B0B 底配 1px 暗灰底线，右侧朱红橙 #DA5C2B 小尺寸 6px 圆角主按钮（28px 高）利落收尾。",
          noteEn: "Measured 65px #0B0B0B bar with 1px dark hairline and a compact 28px-tall #DA5C2B vermilion primary button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.56 },
            mobile: { topPct: 0, heightPct: 0.45 }
          }
        },
        {
          index: "02",
          nameZh: "斜向橙光主屏与实景查询工作台",
          nameEn: "Diagonal-Ray Hero & Live Query Workbench",
          layoutZh: "左文右留白 + 全宽暗黑终端框",
          layoutEn: "Editorial Hero + Workbench",
          noteZh: "64px Geist 500 负字距大标题配极克制斜向暖橙光束，紧接带真实事件时间轴直方图与 axiom-agent CLI 窗格的全宽深灰工作台。",
          noteEn: "64px Geist 500 tight-tracked headline lit by subtle diagonal vermilion rays above an interactive event-store workbench and agent CLI.",
          bounds: {
            desktop: { topPct: 0.56, heightPct: 10.88 },
            mobile: { topPct: 0.45, heightPct: 8.31 }
          }
        },
        {
          index: "03",
          nameZh: "工程团队单色徽标带",
          nameEn: "Monochrome Engineering Logo Strip",
          layoutZh: "全宽单行徽标",
          layoutEn: "Full-Width Logo Row",
          noteZh: "Vercel、Cloudflare 等现代研发团队单色标横向排布，保持低噪点暗黑质感。",
          noteEn: "Single-row monochrome customer logos from high-scale engineering teams.",
          bounds: {
            desktop: { topPct: 11.44, heightPct: 3.19 },
            mobile: { topPct: 8.76, heightPct: 3.63 }
          }
        },
        {
          index: "04",
          nameZh: "PB 级数据挑战叙事导语",
          nameEn: "Petabyte-Scale Problem Statement",
          layoutZh: "大号章节标题",
          layoutEn: "Section Statement",
          noteZh: "40px Geist 中粗标题直击传统 TB 级日志架构在 PB 规模下的盲区与失控账单。",
          noteEn: "40px Geist section header contrasting legacy terabyte logging with petabyte reality.",
          bounds: {
            desktop: { topPct: 14.63, heightPct: 3.03 },
            mobile: { topPct: 12.39, heightPct: 2.46 }
          }
        },
        {
          index: "05",
          nameZh: "三大痛点深灰卡片矩阵",
          nameEn: "3-Pillar Pain Point Cards",
          layoutZh: "三列等宽细框卡",
          layoutEn: "3-Col Dark Cards",
          noteZh: "#121212 卡片配 10.6px 圆角与暗描边，拆解可观测盲区、采样失真与运维膨胀。",
          noteEn: "#121212 cards with 10.6px radius dissecting visibility loss, cost explosions, and operational sprawl.",
          bounds: {
            desktop: { topPct: 17.66, heightPct: 4.07 },
            mobile: { topPct: 14.85, heightPct: 5.74 }
          }
        },
        {
          index: "06",
          nameZh: "全量无模式摄取能力演示",
          nameEn: "Schema-Less Ingest Showcase",
          layoutZh: "图文并排交互面板",
          layoutEn: "Interactive Split Panel",
          noteZh: "以 Berkeley Mono 等宽遥测标签配合日志流面板说明全量零丢弃摄取机制。",
          noteEn: "Berkeley Mono telemetry labels paired with live log stream panels illustrating zero-drop ingest.",
          bounds: {
            desktop: { topPct: 21.73, heightPct: 9.26 },
            mobile: { topPct: 20.59, heightPct: 12.41 }
          }
        },
        {
          index: "07",
          nameZh: "成本可预测模型、安全合规与深黑页脚",
          nameEn: "Predictable Billing, Enterprise Trust & Footer",
          layoutZh: "交互模型 + 多栏暗黑页脚",
          layoutEn: "Billing Model + Dark Footer",
          noteZh: "集中呈现无惊喜计费曲线、SOC2/HIPAA 合规架构与极简多栏黑色页脚。",
          noteEn: "Predictable cost modeling, compliance assurances, and minimal multi-column dark footer.",
          bounds: {
            desktop: { topPct: 30.99, heightPct: 69.01 },
            mobile: { topPct: 33, heightPct: 67 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://axiom.co/pricing",
      desktopImg: "/catalog/axiom/pages/pricing-desktop.webp",
      mobileImg: "/catalog/axiom/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简吸顶导航栏",
          nameEn: "Obsidian Sticky Navbar",
          layoutZh: "左标中链右行动",
          layoutEn: "Logo + Links + CTA",
          noteZh: "高度 65px，全站统一的暗黑顶栏与朱红橙行动按钮。",
          noteEn: "65px sticky obsidian navigation bar consistent with home.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.71 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "弹性规模计费首屏",
          nameEn: "Scaling Pricing Hero",
          layoutZh: "左对齐大标题",
          layoutEn: "Left-Aligned Hero",
          noteZh: "以清晰承诺开篇，强调随数据增长平滑扩展而非阶梯式惩罚收费。",
          noteEn: "Direct headline emphasizing linear petabyte economics without surprise overage tiers.",
          bounds: {
            desktop: { topPct: 0.71, heightPct: 4.54 },
            mobile: { topPct: 0.49, heightPct: 3.14 }
          }
        },
        {
          index: "03",
          nameZh: "Axiom Cloud 与 Personal 套餐卡",
          nameEn: "Cloud & Personal Tier Cards",
          layoutZh: "双列高对比暗黑卡",
          layoutEn: "2-Col Dark Plan Cards",
          noteZh: "深灰卡片内用等宽数字列出免费额度与按 GB 摄取单价，视觉克制直观。",
          noteEn: "Dark plan cards presenting generous free quotas and per-GB ingest rates in tabular monospace.",
          bounds: {
            desktop: { topPct: 5.25, heightPct: 6.36 },
            mobile: { topPct: 3.63, heightPct: 9.53 }
          }
        },
        {
          index: "04",
          nameZh: "交互式账单成本建模器",
          nameEn: "Interactive Bill Calculator",
          layoutZh: "滑块试算 + 竞品对比",
          layoutEn: "Slider Estimator + Comparison",
          noteZh: "支持按日均日志量实时试算月度费用并与传统观测平台对比。",
          noteEn: "Live ingest-volume slider modeling monthly spend against legacy observability vendors.",
          bounds: {
            desktop: { topPct: 11.61, heightPct: 10.77 },
            mobile: { topPct: 13.16, heightPct: 9.7 }
          }
        },
        {
          index: "05",
          nameZh: "企业能力、采购合规与完整对比表",
          nameEn: "Enterprise Features, Procurement & Plan Matrix",
          layoutZh: "分组明细表 + 页脚",
          layoutEn: "Feature Matrix + Footer",
          noteZh: "详列 SSO、RBAC、云市场采购与逐项功能对账表，底部接深黑站点页脚。",
          noteEn: "Enterprise governance, cloud marketplace procurement, full plan comparison table, and footer.",
          bounds: {
            desktop: { topPct: 22.38, heightPct: 77.62 },
            mobile: { topPct: 22.86, heightPct: 77.14 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://axiom.co/customers",
      desktopImg: "/catalog/axiom/pages/docs-desktop.webp",
      mobileImg: "/catalog/axiom/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简吸顶导航栏",
          nameEn: "Obsidian Sticky Navbar",
          layoutZh: "左标中链右行动",
          layoutEn: "Logo + Links + CTA",
          noteZh: "实测高 65px，保持一致的顶部导航结构。",
          noteEn: "Consistent 65px obsidian navbar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.88 },
            mobile: { topPct: 0, heightPct: 0.99 }
          }
        },
        {
          index: "02",
          nameZh: "客户规模案例画廊与页脚",
          nameEn: "Customer Case Study Gallery & Footer",
          layoutZh: "多列案例卡 + 暗黑页脚",
          layoutEn: "Case Grid + Footer",
          noteZh: "以深灰细框卡片汇总工程团队的日志降本与查询提速量化证言。",
          noteEn: "Dark bordered customer stories quantifying ingest savings and query acceleration.",
          bounds: {
            desktop: { topPct: 2.88, heightPct: 97.12 },
            mobile: { topPct: 0.99, heightPct: 99.01 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://axiom.co/login",
      desktopImg: "/catalog/axiom/pages/login-desktop.webp",
      mobileImg: "/catalog/axiom/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简居中鉴权卡片",
          nameEn: "Minimal Centered Auth View",
          layoutZh: "全屏居中单卡",
          layoutEn: "Full-Viewport Centered Card",
          noteZh: "单屏无干扰黑色画布承载 SSO、GitHub 与邮箱登录，按钮延续 #DA5C2B 朱红橙强调色。",
          noteEn: "Distraction-free single-viewport dark auth card with SSO, GitHub, and email sign-in.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "axiom-sec-01",
      index: "01",
      nameZh: "纯黑极简吸顶导航栏",
      nameEn: "Obsidian Sticky Header",
      selector: "<header>",
      bbox: "1440 × 65px (y: 0px)",
      img: "/catalog/axiom/sections/01-header.webp",
      noteZh: "实测高 65px，#0B0B0B 纯黑底配 1px 暗边框与紧凑 28px 高 #DA5C2B 主按钮。",
      noteEn: "Measured 65px #0B0B0B header with 1px dark rule and compact 28px #DA5C2B primary button."
    },
    {
      id: "axiom-sec-02",
      index: "02",
      nameZh: "斜向橙光首屏与实时日志工作台",
      nameEn: "Diagonal-Ray Hero & Event Workbench",
      selector: "<section>",
      bbox: "1440 × 840px (y: 65px)",
      img: "/catalog/axiom/sections/02-section.webp",
      noteZh: "64px Geist 500 负字距标题叠加极淡斜向橙色光束，下方嵌入高密度日志时间轴与 CLI 代理窗口。",
      noteEn: "64px Geist 500 headline with subtle diagonal orange light rays above a live event histogram and agent terminal."
    },
    {
      id: "axiom-sec-03",
      index: "03",
      nameZh: "头部工程客户徽标条",
      nameEn: "Engineering Customer Logo Strip",
      selector: "<section>",
      bbox: "1440 × 370px (y: 1330px)",
      img: "/catalog/axiom/sections/03-section.webp",
      noteZh: "低对比单色徽标矩阵突出云原生与基础设施客户背书。",
      noteEn: "Low-glare monochrome logo strip showcasing cloud-native customer adoption."
    },
    {
      id: "axiom-sec-04",
      index: "04",
      nameZh: "PB 级架构断层宣言带",
      nameEn: "Petabyte Scale Statement Band",
      selector: "<section>",
      bbox: "1440 × 352px (y: 1700px)",
      img: "/catalog/axiom/sections/04-section.webp",
      noteZh: "40px Geist 紧排大标题对比 TB 与 PB 规模下的可观测性拐点。",
      noteEn: "40px Geist tight-tracked section header framing the terabyte-to-petabyte inflection point."
    },
    {
      id: "axiom-sec-05",
      index: "05",
      nameZh: "三列深灰痛点卡片组",
      nameEn: "3-Column Dark Problem Cards",
      selector: "<article>",
      bbox: "1440 × 473px (y: 2052px)",
      img: "/catalog/axiom/sections/05-article.webp",
      noteZh: "#121212 卡片配 10.6px 圆角与极暗细边框，以极简排版拆解三大扩展瓶颈。",
      noteEn: "#121212 cards with 10.6px radius and fine borders breaking down visibility, cost, and ops bottlenecks."
    },
    {
      id: "axiom-sec-06",
      index: "06",
      nameZh: "全量零丢弃摄取面板",
      nameEn: "No Data Left Behind Panel",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2525px)",
      img: "/catalog/axiom/sections/06-section.webp",
      noteZh: "深炭交互演示区呈现无模式事件流与等宽遥测字段索引。",
      noteEn: "Dark interactive panel highlighting schema-less event streams and monospace telemetry indexing."
    }
  ],
  measuredColors: [
    { roleZh: "深邃黑曜石画布", roleEn: "Obsidian Canvas", cssVar: "--brand-canvas", hex: "#0B0B0B", share: "76.0%" },
    { roleZh: "工作台暗炭面板", roleEn: "Workbench Surface", cssVar: "--brand-surface", hex: "#121212", share: "15.5%" },
    { roleZh: "极细暗灰边界线", roleEn: "Subtle Hairline Border", cssVar: "--brand-border", hex: "#262626", share: "3.0%" },
    { roleZh: "纯白核心标题字", roleEn: "Primary White Ink", cssVar: "--brand-ink", hex: "#F5F5F5", share: "2.8%" },
    { roleZh: "中性灰次级正文", roleEn: "Muted Technical Copy", cssVar: "--brand-muted", hex: "#9A9A9A", share: "1.6%" },
    { roleZh: "朱红橙品牌行动色", roleEn: "Vermilion Orange Accent", cssVar: "--brand-accent", hex: "#DA5C2B", share: "1.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "64px",
      weight: "500",
      lineHeight: "64px (1.00)",
      tracking: "-0.96px (-0.015em)",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1; letter-spacing: -0.015em; color: #F5F5F5;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "40px",
      weight: "500",
      lineHeight: "44px (1.10)",
      tracking: "-1px (-0.025em)",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.1; letter-spacing: -0.025em; color: #F5F5F5;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "-0.4px (-0.025em)",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; letter-spacing: -0.025em; color: #F5F5F5;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "15px",
      weight: "400",
      lineHeight: "22.5px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.5; color: #9A9A9A;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Berkeley Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 500; line-height: 1.43; color: #E5E5E5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "紧凑朱红橙主行动按钮（Start free）",
      targetEn: "Compact Vermilion Primary CTA",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 28px · padding: 0px 10px",
      cssSnippet: "height: 28px; padding: 0 10px; border-radius: 6px; background: #DA5C2B; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "深灰遥测与特性卡片",
      targetEn: "Dark Telemetry Feature Card",
      radius: "10px",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      shadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
      extra: "background: #121212",
      cssSnippet: "background: #121212; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 10px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);"
    },
    {
      targetZh: "纯黑吸顶导航条",
      targetEn: "Obsidian Sticky Header",
      radius: "0px",
      border: "bottom 1px solid rgba(255, 255, 255, 0.09)",
      shadow: "none",
      extra: "height: 65px · background: #0B0B0B",
      cssSnippet: "height: 65px; background: #0B0B0B; border-bottom: 1px solid rgba(255, 255, 255, 0.09);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱红橙主按钮（Start free）",
      targetEn: "Vermilion Primary CTA",
      restBg: "#DA5C2B",
      restBorder: "#DA5C2B",
      restColor: "#FFFFFF",
      hoverBg: "#E86C3B",
      hoverBorder: "#E86C3B",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ax-cta { background: #DA5C2B; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.ax-cta:hover { background: #E86C3B; }"
    },
    {
      targetZh: "暗炭描边次按钮（Book a demo）",
      targetEn: "Dark Bordered Secondary CTA",
      restBg: "#121212",
      restBorder: "#262626",
      restColor: "#E5E5E5",
      hoverBg: "#1C1C1C",
      hoverBorder: "#404040",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ax-ghost { background: #121212; border: 1px solid #262626; color: #E5E5E5; border-radius: 6px; }\n.ax-ghost:hover { background: #1C1C1C; border-color: #404040; color: #FFFFFF; }"
    },
    {
      targetZh: "事件流与日志卡片",
      targetEn: "Telemetry Event Card",
      restBg: "#121212",
      restBorder: "#262626",
      restColor: "#F5F5F5",
      hoverBg: "#171717",
      hoverBorder: "#3A3A3A",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ax-card { background: #121212; border: 1px solid #262626; border-radius: 10px; transition: all 180ms ease; }\n.ax-card:hover { background: #171717; border-color: #3A3A3A; }"
    }
  ]
};
