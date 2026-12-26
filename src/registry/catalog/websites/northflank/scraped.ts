import type { CatalogScrapedData } from "@/core/design-md";

export const northflankScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://northflank.com/",
      desktopImg: "/catalog/northflank/pages/home-desktop.webp",
      mobileImg: "/catalog/northflank/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭极简吸顶导航栏",
          nameEn: "Dark Slate Sticky Navbar",
          layoutZh: "左标中链右微圆角双键",
          layoutEn: "Logo + Nav + Sharp Dual CTA",
          noteZh: "实测高 81px（移动端 65px），左侧渐变青绿 N 折带标，右侧 Log in 与 Get started 采用 2px 锐利微圆角暗描边。",
          noteEn: "Measured 81px desktop (65px mobile) bar with the geometric N mark and crisp 2px-radius bordered auth buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.84 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "等轴像素架构主屏与四列能力细线带",
          nameEn: "Isometric Voxel Hero & 4-Col Hairline Strip",
          layoutZh: "左文快捷键双键 + 右像素拓扑 + 4 列矩阵",
          layoutEn: "Split Voxel Hero + 4-Col Grid",
          noteZh: "68px Inter 500 负字距主标题搭配带 [D]/[B] 键盘快捷键徽章的荧光绿（#40F8AE）描边主按钮，右侧展示实时沙箱/服务/数据库体素集群与 4 列 0px 细线能力格。",
          noteEn: "68px Inter 500 headline with [D]/[B] keyboard-shortcut CTAs (#40F8AE mint border), isometric voxel cluster visualizer, and a 4-column zero-radius capability grid.",
          bounds: {
            desktop: { topPct: 0.84, heightPct: 13.09 },
            mobile: { topPct: 0.48, heightPct: 13.41 }
          }
        },
        {
          index: "03",
          nameZh: "代理执行层宣言与三栏沙箱特性",
          nameEn: "Autonomous Runtime Statement & Sandbox Pillars",
          layoutZh: "大字导语 + 0px 细框图文卡",
          layoutEn: "Statement + 0px Hairline Cards",
          noteZh: "阐述默认隔离沙箱、云端编程代理与 Vibe-coded 应用直接生产化运行体系。",
          noteEn: "Details default workload sandboxing, cloud coding agents, and production-grade execution for generated apps.",
          bounds: {
            desktop: { topPct: 13.93, heightPct: 10.8 },
            mobile: { topPct: 13.89, heightPct: 10.62 }
          }
        },
        {
          index: "04",
          nameZh: "全栈多云编排、代码 SDK 与架构拆解",
          nameEn: "Multi-Cloud BYOC, SDK & Workload Architecture",
          layoutZh: "多语言代码块 + 控制台实景",
          layoutEn: "Code SDK + Console Panels",
          noteZh: "以 JetBrains Mono 代码片段与零圆角深炭面板展示 AWS/GCP/Azure 自有云接入与任意语言容器调度。",
          noteEn: "JetBrains Mono SDK snippets and sharp dark console panels illustrating BYOC cloud clusters and any-language workloads.",
          bounds: {
            desktop: { topPct: 24.73, heightPct: 65.77 },
            mobile: { topPct: 24.51, heightPct: 63.49 }
          }
        },
        {
          index: "05",
          nameZh: "全量细线导航页脚",
          nameEn: "Full Hairline Sitemap Footer",
          layoutZh: "多栏架构目录",
          layoutEn: "Multi-Column Directory",
          noteZh: "深石板底板上以 1px 暗灰线分割平台能力、文档、安全合规与状态入口。",
          noteEn: "Structured dark slate footer dividing platform, docs, security, and status links with 1px hairlines.",
          bounds: {
            desktop: { topPct: 90.5, heightPct: 9.5 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://northflank.com/pricing",
      desktopImg: "/catalog/northflank/pages/pricing-desktop.webp",
      mobileImg: "/catalog/northflank/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭极简吸顶导航栏",
          nameEn: "Dark Slate Sticky Navbar",
          layoutZh: "左标中链右双键",
          layoutEn: "Logo + Nav + Dual CTA",
          noteZh: "实测高 81px（移动端 65px），保持全站一致。",
          noteEn: "Consistent 81px desktop (65px mobile) sticky header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.96 },
            mobile: { topPct: 0, heightPct: 0.51 }
          }
        },
        {
          index: "02",
          nameZh: "按实际运行计费首屏",
          nameEn: "Pay-For-What-You-Run Hero",
          layoutZh: "左对齐大字 + 套餐切换",
          layoutEn: "Left Hero + Tier Selector",
          noteZh: "清晰传递按秒/按算力用量的云原生透明计价主张。",
          noteEn: "Frames transparent per-workload compute pricing without idle container lock-in.",
          bounds: {
            desktop: { topPct: 0.96, heightPct: 5.92 },
            mobile: { topPct: 0.51, heightPct: 4.08 }
          }
        },
        {
          index: "03",
          nameZh: "资源单价明细矩阵",
          nameEn: "Usage Rates Matrix",
          layoutZh: "细线表格 + 等宽单价",
          layoutEn: "Hairline Rate Table",
          noteZh: "逐项列出 vCPU、内存、GPU、存储与带宽单价，等宽对齐一目了然。",
          noteEn: "Granular vCPU, RAM, GPU, disk, and bandwidth rate tables set in tabular monospace.",
          bounds: {
            desktop: { topPct: 6.88, heightPct: 22.6 },
            mobile: { topPct: 4.59, heightPct: 22.73 }
          }
        },
        {
          index: "04",
          nameZh: "账单试算器与多云竞品对比",
          nameEn: "Bill Estimator & Cloud Comparisons",
          layoutZh: "交互算价 + 对比矩阵",
          layoutEn: "Estimator + Comparison",
          noteZh: "支持按容器规格试算月账单，并横向对比多云与传统 PaaS 成本。",
          noteEn: "Interactive bill estimator paired with side-by-side multi-cloud cost comparisons.",
          bounds: {
            desktop: { topPct: 29.48, heightPct: 16.65 },
            mobile: { topPct: 27.32, heightPct: 16.15 }
          }
        },
        {
          index: "05",
          nameZh: "方案权限全表、问答与页脚",
          nameEn: "Plan Matrix, FAQ & Footer",
          layoutZh: "明细对照表 + 暗黑页脚",
          layoutEn: "Feature Table + Footer",
          noteZh: "完整展开 Developer、Pro、Enterprise 细粒度能力对比与合规页脚。",
          noteEn: "Full Developer, Pro, and Enterprise feature comparison matrix followed by the dark footer.",
          bounds: {
            desktop: { topPct: 46.13, heightPct: 53.87 },
            mobile: { topPct: 43.47, heightPct: 56.53 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://northflank.com/changelog",
      desktopImg: "/catalog/northflank/pages/changelog-desktop.webp",
      mobileImg: "/catalog/northflank/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭极简吸顶导航栏",
          nameEn: "Dark Slate Sticky Navbar",
          layoutZh: "左标中链右双键",
          layoutEn: "Logo + Nav + Dual CTA",
          noteZh: "实测高 80px（移动端 65px），延续全站导航规格。",
          noteEn: "Consistent 80px desktop (65px mobile) sticky header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.22 },
            mobile: { topPct: 0, heightPct: 1.01 }
          }
        },
        {
          index: "02",
          nameZh: "时间轴发布流与截图说明",
          nameEn: "Chronological Release Feed",
          layoutZh: "左侧日期 + 右侧更新正文",
          layoutEn: "Date Rail + Release Body",
          noteZh: "按时间倒序呈现容器运行态、GPU 调度与 CLI 迭代记录，配等宽版本标签。",
          noteEn: "Reverse-chronological changelog covering runtime, GPU orchestration, and CLI releases with monospace version tags.",
          bounds: {
            desktop: { topPct: 1.22, heightPct: 88.73 },
            mobile: { topPct: 1.01, heightPct: 66.8 }
          }
        },
        {
          index: "03",
          nameZh: "全量细线导航页脚",
          nameEn: "Full Hairline Sitemap Footer",
          layoutZh: "多栏架构目录",
          layoutEn: "Multi-Column Footer",
          noteZh: "深炭多栏页脚收束更新日志。",
          noteEn: "Dark multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 89.95, heightPct: 10.05 },
            mobile: { topPct: 67.81, heightPct: 32.19 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "企业方案",
      titleEn: "Enterprise",
      path: "/enterprise",
      url: "https://northflank.com/enterprise",
      desktopImg: "/catalog/northflank/pages/docs-desktop.webp",
      mobileImg: "/catalog/northflank/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭极简吸顶导航栏",
          nameEn: "Dark Slate Sticky Navbar",
          layoutZh: "左标中链右双键",
          layoutEn: "Logo + Nav + Dual CTA",
          noteZh: "实测高 81px（移动端 65px），跨子页一致。",
          noteEn: "Consistent 81px desktop (65px mobile) navigation header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.8 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "企业 BYOC 部署、安全隔离与合规架构",
          nameEn: "Enterprise BYOC, Isolation & Compliance",
          layoutZh: "架构框图 + 安全细线卡",
          layoutEn: "Architecture Diagrams + Security Grid",
          noteZh: "详解 AWS/GCP/Azure 自有云控制面隔离、SOC2/ISO 合规与专属 SLA 支持。",
          noteEn: "Showcases bring-your-own-cloud isolation, SOC2/ISO compliance, and enterprise runtime SLAs.",
          bounds: {
            desktop: { topPct: 0.8, heightPct: 91.42 },
            mobile: { topPct: 0.43, heightPct: 87.5 }
          }
        },
        {
          index: "03",
          nameZh: "全量细线导航页脚",
          nameEn: "Full Hairline Sitemap Footer",
          layoutZh: "多栏架构目录",
          layoutEn: "Multi-Column Footer",
          noteZh: "标准暗黑多栏导航页脚。",
          noteEn: "Standard multi-column dark footer.",
          bounds: {
            desktop: { topPct: 92.22, heightPct: 7.78 },
            mobile: { topPct: 87.93, heightPct: 12.07 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "northflank-sec-01",
      index: "01",
      nameZh: "深石板极简吸顶导航栏",
      nameEn: "Dark Slate Sticky Header",
      selector: "<header>",
      bbox: "1440 × 81px (y: 0px)",
      img: "/catalog/northflank/sections/01-header.webp",
      noteZh: "实测高 81px，#0E0F11 深石板底配 2px 锐利微圆角暗描边注册按钮。",
      noteEn: "Measured 81px #0E0F11 header with 2px-radius bordered auth controls."
    },
    {
      id: "northflank-sec-02",
      index: "02",
      nameZh: "体素拓扑首屏与四列细线能力矩阵",
      nameEn: "Isometric Voxel Hero & 4-Col Capability Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 81px)",
      img: "/catalog/northflank/sections/02-section.webp",
      noteZh: "68px Inter 500 紧字距标题与带 [D] 快捷键提示的荧光绿描边按钮，右侧体素沙箱集群与下方 4 列 0px 细线卡片构成高辨识度硬件控制台美学。",
      noteEn: "68px Inter 500 headline with [D] hotkey mint CTA paired with an isometric voxel sandbox cluster and 4-column zero-radius grid."
    },
    {
      id: "northflank-sec-03",
      index: "03",
      nameZh: "自主软件运行态章节宣言带",
      nameEn: "Autonomous Runtime Statement Band",
      selector: "<div>",
      bbox: "1440 × 264px (y: 1339px)",
      img: "/catalog/northflank/sections/03-div.webp",
      noteZh: "以极简大字引出代理代码与生产服务的统一执行层定位。",
      noteEn: "Concise display statement introducing the unified execution layer for agents and generated apps."
    },
    {
      id: "northflank-sec-04",
      index: "04",
      nameZh: "默认沙箱隔离卡片模块",
      nameEn: "Sandboxed-By-Default Capability Card",
      selector: "<article>",
      bbox: "1440 × 359px (y: 1603px)",
      img: "/catalog/northflank/sections/04-article.webp",
      noteZh: "0px 直角 #121315 深灰卡片配 10% 白细框展示微型虚拟机与容器隔离。",
      noteEn: "Sharp 0px-radius #121315 card with 10% white hairline illustrating default micro-VM sandboxing."
    },
    {
      id: "northflank-sec-05",
      index: "05",
      nameZh: "Vibe-coded 应用生产化模块",
      nameEn: "Vibe-Coded Production Runtime Card",
      selector: "<article>",
      bbox: "1440 × 416px (y: 1962px)",
      img: "/catalog/northflank/sections/05-article.webp",
      noteZh: "聚焦将 AI 生成应用直接拉起至高可用生产环境的部署界面与实时日志。",
      noteEn: "Demonstrates promoting AI-generated applications directly into resilient production clusters."
    },
    {
      id: "northflank-sec-06",
      index: "06",
      nameZh: "任意语言与多云工作负载 SDK 演示区",
      nameEn: "Any-Language Workload & SDK Section",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2378px)",
      img: "/catalog/northflank/sections/06-article.webp",
      noteZh: "JetBrains Mono 13px 代码高亮块配细线拓扑视图，展示全栈语言与 GPU 工作负载编排。",
      noteEn: "13px JetBrains Mono SDK code block paired with sharp topology cards for polyglot and GPU workloads."
    }
  ],
  measuredColors: [
    { roleZh: "深石板曜石主底", roleEn: "Deep Slate Canvas", cssVar: "--brand-canvas", hex: "#0E0F11", share: "68.1%" },
    { roleZh: "零圆角深炭面板", roleEn: "Flat Panel Surface", cssVar: "--brand-surface", hex: "#121315", share: "24.5%" },
    { roleZh: "抬升次级容器底", roleEn: "Elevated Slate Surface", cssVar: "--brand-elevated", hex: "#17181B", share: "2.4%" },
    { roleZh: "极细暗灰网格线", roleEn: "Hairline Structural Border", cssVar: "--brand-border", hex: "#2A2C31", share: "1.8%" },
    { roleZh: "高对比冷银主字", roleEn: "Cool Silver Primary Ink", cssVar: "--brand-ink", hex: "#CFD2D8", share: "1.6%" },
    { roleZh: "次级石板灰文字", roleEn: "Muted Slate Copy", cssVar: "--brand-muted", hex: "#9A9EA7", share: "1.0%" },
    { roleZh: "荧光薄荷绿行动色", roleEn: "Neon Mint Accent", cssVar: "--brand-accent", hex: "#40F8AE", share: "0.6%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "68px",
      weight: "500",
      lineHeight: "74.8px (1.10)",
      tracking: "-3.06px (-0.045em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 68px; font-weight: 500; line-height: 1.1; letter-spacing: -0.045em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "21px",
      weight: "500",
      lineHeight: "25.2px (1.20)",
      tracking: "-0.315px (-0.015em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 21px; font-weight: 500; line-height: 1.2; letter-spacing: -0.015em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "19.74px (1.41)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.41; color: #CFD2D8;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "22.1px (1.70)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.7; color: #CFD2D8;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光薄荷绿快捷键主按钮（Deploy now [D]）",
      targetEn: "Neon Mint Hotkey Primary CTA",
      radius: "2px",
      border: "1px solid rgba(64, 248, 174, 0.35)",
      shadow: "none",
      extra: "height: 48px · tinted #40F8AE 10% fill + [D] keycap",
      cssSnippet: "height: 48px; padding: 0 18px; border-radius: 2px; background: rgba(64, 248, 174, 0.12); border: 1px solid rgba(64, 248, 174, 0.35); color: #40F8AE; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "零圆角能力与客户网格单元",
      targetEn: "Zero-Radius Structural Grid Cell",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.10)",
      shadow: "none",
      extra: "background: #121315 · continuous hairline table",
      cssSnippet: "background: #121315; border: 1px solid rgba(255, 255, 255, 0.10); border-radius: 0; padding: 24px;"
    },
    {
      targetZh: "键盘快捷键微方框（[D] / [B]）",
      targetEn: "Inline Keycap Shortcut Badge",
      radius: "2px",
      border: "1px solid rgba(255, 255, 255, 0.16)",
      shadow: "none",
      extra: "20 × 20px · JetBrains Mono 11px",
      cssSnippet: "width: 20px; height: 20px; border-radius: 2px; border: 1px solid rgba(64, 248, 174, 0.35); font-family: \"JetBrains Mono\", monospace; font-size: 11px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光薄荷绿主按钮（Deploy now [D]）",
      targetEn: "Mint Primary CTA",
      restBg: "#122921",
      restBorder: "#25664C",
      restColor: "#40F8AE",
      hoverBg: "#183B2E",
      hoverBorder: "#40F8AE",
      hoverColor: "#6BFFC4",
      transition: "200ms cubic-bezier(0.165, 0.84, 0.44, 1)",
      cssSnippet: ".nf-cta { background: rgba(64, 248, 174, 0.12); border: 1px solid rgba(64, 248, 174, 0.35); color: #40F8AE; border-radius: 2px; transition: all 200ms cubic-bezier(0.165, 0.84, 0.44, 1); }\n.nf-cta:hover { background: rgba(64, 248, 174, 0.2); border-color: #40F8AE; }"
    },
    {
      targetZh: "深石板次级按钮（Book a demo [B]）",
      targetEn: "Slate Secondary CTA",
      restBg: "#121315",
      restBorder: "#2A2C31",
      restColor: "#CFD2D8",
      hoverBg: "#1A1C20",
      hoverBorder: "#454851",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.165, 0.84, 0.44, 1)",
      cssSnippet: ".nf-ghost { background: #121315; border: 1px solid #2A2C31; color: #CFD2D8; border-radius: 2px; }\n.nf-ghost:hover { background: #1A1C20; border-color: #454851; color: #FFFFFF; }"
    },
    {
      targetZh: "零圆角能力网格单元",
      targetEn: "Zero-Radius Capability Cell",
      restBg: "#0E0F11",
      restBorder: "#222428",
      restColor: "#CFD2D8",
      hoverBg: "#14161A",
      hoverBorder: "#34373F",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".nf-cell { background: #0E0F11; border: 1px solid #222428; border-radius: 0; transition: background-color 180ms ease; }\n.nf-cell:hover { background: #14161A; }"
    }
  ]
};
