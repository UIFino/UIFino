import type { CatalogScrapedData } from "@/core/design-md";

export const clickhouseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://clickhouse.com/",
      desktopImg: "/catalog/clickhouse/pages/home-desktop.webp",
      mobileImg: "/catalog/clickhouse/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭毛玻璃吸顶导航栏",
          nameEn: "Obsidian Blur Sticky Navbar",
          layoutZh: "左标中链右双按钮",
          layoutEn: "Logo + Nav + Dual CTA",
          noteZh: "实测高 73px，半透明 #131312 底配 8px 毛玻璃与 5% 白色极细底线，右侧高饱和柠檬黄 #FAFF69 主按钮形成视觉锚点。",
          noteEn: "Measured 73px frosted #131312 navbar with 8px backdrop blur, 5% hairline rule, and #FAFF69 yellow primary CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "高对比主屏与六宫格能力阵",
          nameEn: "Hero & 3x2 Capability Hairline Grid",
          layoutZh: "居中大标题 + 3×2 细框矩阵",
          layoutEn: "Centered Hero + 3x2 Grid",
          noteZh: "72px Basier 紧排大标题搭配亮黄 #FAFF69 主按钮与暗描边次按钮，下方 6 格无圆角细线能力矩阵覆盖分析、事务、可观测与 AI 工程。",
          noteEn: "72px Basier tight-leaded headline with #FAFF69 primary CTA above a crisp 3x2 hairline capability matrix.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 8.87 },
            mobile: { topPct: 0.55, heightPct: 12.23 }
          }
        },
        {
          index: "03",
          nameZh: "单色客户背书徽标墙",
          nameEn: "Monochrome Enterprise Logo Strip",
          layoutZh: "两行等距单色徽标",
          layoutEn: "2-Row Logo Grid",
          noteZh: "OpenAI、Anthropic、Meta、Netflix、Tesla 等超大规模数据客户徽标统一降饱和为灰白单色，保持暗黑页面克制秩序。",
          noteEn: "Hyperscale enterprise logos rendered in muted monochrome white for high-density engineering credibility.",
          bounds: {
            desktop: { topPct: 9.64, heightPct: 3.74 },
            mobile: { topPct: 12.78, heightPct: 2.12 }
          }
        },
        {
          index: "04",
          nameZh: "实时数据产品与代码终端演示区",
          nameEn: "Real-Time Data Products & CLI Showcase",
          layoutZh: "左右分栏 + 交互卡片",
          layoutEn: "Split Layout + Interactive Cards",
          noteZh: "围绕实时分析、日志观测与 AI Agent 场景展开交互卡片与命令行安装片段（curl https://clickhouse.com/ | sh）。",
          noteEn: "Interactive workload cards paired with terminal install snippets and real-time query telemetry.",
          bounds: {
            desktop: { topPct: 13.38, heightPct: 22.71 },
            mobile: { topPct: 14.9, heightPct: 18.67 }
          }
        },
        {
          index: "05",
          nameZh: "核心引擎优势与基准对比",
          nameEn: "Why ClickHouse & Speed Benchmarks",
          layoutZh: "指标卡 + 性能对比栏",
          layoutEn: "Metric Cards + Benchmarks",
          noteZh: "采用等宽数字与柠檬黄高亮柱状条强化列式存储压缩比与毫秒级聚合吞吐优势。",
          noteEn: "Monospace readouts and #FAFF69 highlight bars illustrating columnar compression and millisecond query speed.",
          bounds: {
            desktop: { topPct: 36.09, heightPct: 11.17 },
            mobile: { topPct: 33.57, heightPct: 13.51 }
          }
        },
        {
          index: "06",
          nameZh: "全栈生态集成连接器",
          nameEn: "Stack Ecosystem Integrations",
          layoutZh: "多列连接器网格",
          layoutEn: "Connector Grid",
          noteZh: "集中呈现 Kafka、Spark、dbt、S3、OpenTelemetry 等上下游数据管道原生集成。",
          noteEn: "Native integration tiles for Kafka, dbt, S3, Spark, and OpenTelemetry pipelines.",
          bounds: {
            desktop: { topPct: 47.26, heightPct: 8.66 },
            mobile: { topPct: 47.08, heightPct: 3.18 }
          }
        },
        {
          index: "07",
          nameZh: "架构原理拆解、云试用转化与页脚",
          nameEn: "Architecture Deep-Dive, Cloud CTA & Footer",
          layoutZh: "长文图表 + 亮黄转化 + 多栏页脚",
          layoutEn: "Deep-Dive + CTA + Footer",
          noteZh: "完整拆解向量化执行引擎与云原生冷热分层存储，以高对比免费云试用入口与深炭多栏页脚收尾。",
          noteEn: "Vectorized execution deep-dive leading into a free Cloud trial banner and structured dark sitemap footer.",
          bounds: {
            desktop: { topPct: 55.92, heightPct: 44.08 },
            mobile: { topPct: 50.26, heightPct: 49.74 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://clickhouse.com/pricing",
      desktopImg: "/catalog/clickhouse/pages/pricing-desktop.webp",
      mobileImg: "/catalog/clickhouse/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭毛玻璃吸顶导航栏",
          nameEn: "Obsidian Blur Sticky Navbar",
          layoutZh: "左标中链右双按钮",
          layoutEn: "Logo + Nav + Dual CTA",
          noteZh: "与首页统一的 73px 吸顶导航栏，保持一致的品牌识别与行动入口。",
          noteEn: "Consistent 73px frosted dark navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.21 },
            mobile: { topPct: 0, heightPct: 0.68 }
          }
        },
        {
          index: "02",
          nameZh: "云套餐矩阵、用量计算器与明细对比",
          nameEn: "Cloud Tiers, Estimator & Comparison Table",
          layoutZh: "三列套餐卡 + 成本试算 + 对比表",
          layoutEn: "3-Col Plans + Calculator + Matrix",
          noteZh: "Basic / Scale / Enterprise 卡片采用深灰 #1C1C1A 底与 1px 细线，计算存储分离计价表清晰标注 AWS/GCP/Azure 单价。",
          noteEn: "Basic, Scale, and Enterprise plan cards in #1C1C1A with compute-storage estimator and cloud region rate cards.",
          bounds: {
            desktop: { topPct: 1.21, heightPct: 87.57 },
            mobile: { topPct: 0.68, heightPct: 81.96 }
          }
        },
        {
          index: "03",
          nameZh: "品牌收束条与站点地图页脚",
          nameEn: "Brand Strip & Sitemap Footer",
          layoutZh: "品牌条 + 多栏导航",
          layoutEn: "Brand Strip + Sitemap",
          noteZh: "简洁横栏过渡至完整企业文档、社区与合规链接页脚。",
          noteEn: "Clean divider bar leading into full docs, community, and legal footer columns.",
          bounds: {
            desktop: { topPct: 88.78, heightPct: 11.22 },
            mobile: { topPct: 82.64, heightPct: 17.36 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "安全能力",
      titleEn: "Security",
      path: "/security",
      url: "https://clickhouse.com/security",
      desktopImg: "/catalog/clickhouse/pages/docs-desktop.webp",
      mobileImg: "/catalog/clickhouse/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭毛玻璃吸顶导航栏",
          nameEn: "Obsidian Blur Sticky Navbar",
          layoutZh: "左标中链右双按钮",
          layoutEn: "Logo + Nav + Dual CTA",
          noteZh: "实测高 73px，跨子页面保持完全一致的吸顶导航框架。",
          noteEn: "Consistent 73px frosted dark navbar across subpages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.5 },
            mobile: { topPct: 0, heightPct: 0.88 }
          }
        },
        {
          index: "02",
          nameZh: "规模化 Agentic SIEM 首屏",
          nameEn: "Agentic SIEM Hero",
          layoutZh: "居中大标题 + 安全架构视觉",
          layoutEn: "Centered Hero + Visual",
          noteZh: "突出 PB 级安全日志实时检索与自动化威胁研判定位。",
          noteEn: "Highlights petabyte-scale security log search and automated threat investigation.",
          bounds: {
            desktop: { topPct: 1.5, heightPct: 15.14 },
            mobile: { topPct: 0.88, heightPct: 12.38 }
          }
        },
        {
          index: "03",
          nameZh: "原生 SIEM 能力与日志到闭环流程",
          nameEn: "Core SIEM Capabilities & Log-to-Case Flow",
          layoutZh: "分栏功能卡 + 流程拆解",
          layoutEn: "Split Cards + Workflow",
          noteZh: "展示从原始安全事件摄取、规则检测至案例闭环的全链路界面与延迟数据。",
          noteEn: "Walks through raw log ingestion, detection rules, and resolved incident workflows.",
          bounds: {
            desktop: { topPct: 16.64, heightPct: 29.9 },
            mobile: { topPct: 13.26, heightPct: 25.19 }
          }
        },
        {
          index: "04",
          nameZh: "AI 安全代理与准入申请表单",
          nameEn: "Security Agents & Access Request",
          layoutZh: "代理卡片 + 申请表单 + 页脚",
          layoutEn: "Agent Cards + Form + Footer",
          noteZh: "呈现基于安全数据湖构建 AI Agent 的实践案例，并以预约体验表单和暗黑页脚收束。",
          noteEn: "Showcases AI security agents atop ClickHouse followed by an access request form and dark footer.",
          bounds: {
            desktop: { topPct: 46.54, heightPct: 53.46 },
            mobile: { topPct: 38.45, heightPct: 61.55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "clickhouse-sec-01",
      index: "01",
      nameZh: "深炭毛玻璃吸顶导航栏",
      nameEn: "Obsidian Frosted Sticky Header",
      selector: "<header>",
      bbox: "1440 × 73px (y: 0px)",
      img: "/catalog/clickhouse/sections/01-header.webp",
      noteZh: "实测高 73px，半透明 #131312 背景配 8px 模糊与 1px 极淡底线，右侧 #FAFF69 亮黄按钮清晰聚焦。",
      noteEn: "Measured 73px translucent #131312 header with 8px blur, subtle 1px divider, and #FAFF69 yellow CTA."
    },
    {
      id: "clickhouse-sec-02",
      index: "02",
      nameZh: "暗黑主屏与六宫格核心能力矩阵",
      nameEn: "Dark Hero & 3x2 Capability Grid",
      selector: "<section>",
      bbox: "1440 × 838px (y: 73px)",
      img: "/catalog/clickhouse/sections/02-section.webp",
      noteZh: "72px Basier 紧排纯白主标题配亮黄 4px 微圆角 CTA，下方 6 格细线面板无多余阴影，信息密度高而克制。",
      noteEn: "72px Basier headline and sharp 4px-radius #FAFF69 CTA over a clean 3x2 hairline capability matrix."
    },
    {
      id: "clickhouse-sec-03",
      index: "03",
      nameZh: "超大规模客户单色徽标墙",
      nameEn: "Hyperscale Customer Logo Strip",
      selector: "<section>",
      bbox: "1440 × 354px (y: 911px)",
      img: "/catalog/clickhouse/sections/03-section.webp",
      noteZh: "双排单色白灰徽标矩阵展示 AI 与数据头部企业背书。",
      noteEn: "Two-row monochrome logo strip featuring leading AI and cloud data teams."
    },
    {
      id: "clickhouse-sec-04",
      index: "04",
      nameZh: "实时数据产品与终端交互区",
      nameEn: "Real-Time Data Products & Terminal",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1265px)",
      img: "/catalog/clickhouse/sections/04-section.webp",
      noteZh: "深炭容器承载一键 Shell 安装指令与实时分析场景选项卡。",
      noteEn: "Dark surface module housing one-line CLI install and interactive analytics use cases."
    },
    {
      id: "clickhouse-sec-05",
      index: "05",
      nameZh: "引擎架构优势眉标过渡带",
      nameEn: "Why ClickHouse Section Header",
      selector: "<section>",
      bbox: "1440 × 60px (y: 3412px)",
      img: "/catalog/clickhouse/sections/05-section.webp",
      noteZh: "14px 大写紧排眉标切入核心列式存储与性能剖析区块。",
      noteEn: "14px tracked section kicker introducing columnar performance breakdowns."
    },
    {
      id: "clickhouse-sec-06",
      index: "06",
      nameZh: "数据栈生态集成矩阵",
      nameEn: "Data Stack Integrations Grid",
      selector: "<section>",
      bbox: "1440 × 636px (y: 4468px)",
      img: "/catalog/clickhouse/sections/06-section.webp",
      noteZh: "规整网格陈列流式摄取、BI 消费与云对象存储连接器。",
      noteEn: "Structured grid highlighting streaming ingestion, BI, and object-storage connectors."
    }
  ],
  measuredColors: [
    { roleZh: "暖黑曜石主画布", roleEn: "Obsidian Canvas", cssVar: "--brand-canvas", hex: "#131312", share: "78.0%" },
    { roleZh: "深炭卡片表面", roleEn: "Charcoal Card Surface", cssVar: "--brand-surface", hex: "#1C1C1A", share: "12.5%" },
    { roleZh: "极细结构网格线", roleEn: "Hairline Grid Border", cssVar: "--brand-border", hex: "#2A2A27", share: "3.2%" },
    { roleZh: "纯白高对比主字", roleEn: "Primary White Ink", cssVar: "--brand-ink", hex: "#FFFFFF", share: "3.5%" },
    { roleZh: "暖灰次级说明字", roleEn: "Warm Muted Copy", cssVar: "--brand-muted", hex: "#A1A19B", share: "1.6%" },
    { roleZh: "标志柠檬黄高亮", roleEn: "Signature Lemon Accent", cssVar: "--brand-accent", hex: "#FAFF69", share: "1.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Basier",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "600",
      lineHeight: "72px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section Kicker",
      detectedFamily: "Basier",
      freeAlternative: "Plus Jakarta Sans",
      size: "14px",
      weight: "600",
      lineHeight: "17.5px (1.25)",
      tracking: "0.35px (0.025em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 600; line-height: 1.25; letter-spacing: 0.025em; color: #FAFF69;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Basier",
      freeAlternative: "Plus Jakarta Sans",
      size: "20px",
      weight: "600",
      lineHeight: "25px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 600; line-height: 1.25; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #A1A19B;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 16px; font-weight: 400; line-height: 1.5; color: #F4F4F0;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "柠檬黄主行动按钮（Start free cloud trial）",
      targetEn: "Lemon-Yellow Primary CTA",
      radius: "4px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 46px · padding: 12px 24px",
      cssSnippet: "height: 46px; padding: 12px 24px; border-radius: 4px; background: #FAFF69; color: #131312; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "暗黑细线 3×2 能力网格单元",
      targetEn: "Hairline 3x2 Capability Cell",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      shadow: "none",
      extra: "background: #171715 · flat structural grid",
      cssSnippet: "background: #171715; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 0; padding: 28px;"
    },
    {
      targetZh: "吸顶毛玻璃导航栏",
      targetEn: "Frosted Sticky Header",
      radius: "0px",
      border: "bottom 1px solid rgba(255, 255, 255, 0.05)",
      shadow: "none",
      extra: "height: 73px · backdrop-filter: blur(8px)",
      cssSnippet: "height: 73px; background: rgba(19, 19, 18, 0.8); backdrop-filter: blur(8px); border-bottom: 1px solid rgba(255, 255, 255, 0.05);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "柠檬黄主按钮（Start free cloud trial）",
      targetEn: "Lemon Primary CTA",
      restBg: "#FAFF69",
      restBorder: "#FAFF69",
      restColor: "#131312",
      hoverBg: "#ECFF2E",
      hoverBorder: "#ECFF2E",
      hoverColor: "#131312",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ch-cta { background: #FAFF69; color: #131312; border-radius: 4px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.ch-cta:hover { background: #ECFF2E; }"
    },
    {
      targetZh: "暗底线框次按钮（Contact sales）",
      targetEn: "Dark Ghost Secondary CTA",
      restBg: "#171715",
      restBorder: "#32322E",
      restColor: "#FFFFFF",
      hoverBg: "#22221F",
      hoverBorder: "#52524C",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ch-ghost { background: #171715; border: 1px solid #32322E; color: #FFFFFF; border-radius: 4px; }\n.ch-ghost:hover { background: #22221F; border-color: #52524C; }"
    },
    {
      targetZh: "能力网格单元卡片",
      targetEn: "Capability Grid Tile",
      restBg: "#131312",
      restBorder: "#262623",
      restColor: "#FFFFFF",
      hoverBg: "#1B1B18",
      hoverBorder: "#FAFF69",
      hoverColor: "#FAFF69",
      transition: "160ms ease",
      cssSnippet: ".ch-tile { background: #131312; border: 1px solid #262623; transition: all 160ms ease; }\n.ch-tile:hover { background: #1B1B18; border-color: #FAFF69; }"
    }
  ]
};
