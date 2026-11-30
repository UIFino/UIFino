import type { CatalogScrapedData } from "@/core/design-md";

export const signozScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://signoz.io/",
      desktopImg: "/catalog/signoz/pages/home-desktop.jpg",
      mobileImg: "/catalog/signoz/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "56px 深炭极简监控顶栏",
          nameEn: "56px Carbon Observability Navbar",
          layoutZh: "56px 紧凑黑底顶栏 + ⌘K 搜索 + 32.8k 星标",
          layoutEn: "56px Dark Header + ⌘K Search + 32.8k Stars",
          noteZh: "实测高 56px，#0A0C10 暗黑底板紧凑排布橙红眼标识、文档快捷键检索框（⌘K）、32.8k GitHub 星标与 3px 锐角 #4E74F8 钴蓝主行动键。",
          noteEn: "56px #0A0C10 navbar combining the SigNoz mark, ⌘K docs search, 32.8k GitHub stars, and a 3px #4E74F8 cobalt CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.72 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "双栏点阵地图首屏与客户证言格",
          nameEn: "Dot-Matrix Split Hero & Hairline Proof Strip",
          layoutZh: "左 60px 双阶灰度标题 + 右介绍双按钮 + 三栏证言",
          layoutEn: "Left 60px Dual-Tone Title + Right Copy/CTAs + 3-Col Proof",
          noteZh: "弱像素点阵底纹上左置 60px 冰白/雾灰双层标题，右置简洁说明与 3px 钴蓝/炭灰双按钮，紧接 1px 细线框内的客户徽标与三栏开源背书语录。",
          noteEn: "Subtle dot-matrix backdrop with a left 60px two-tone headline, right concise pitch with 3px cobalt/graphite buttons, and a 1px-bordered customer proof band.",
          bounds: {
            desktop: { topPct: 0.72, heightPct: 10.79 },
            mobile: { topPct: 0.72, heightPct: 12.28 }
          }
        },
        {
          index: "03",
          nameZh: "日志指标链路三合一 OpenTelemetry 工作台",
          nameEn: "Unified Logs, Metrics & Traces OTel Workbench",
          layoutZh: "高密度暗黑遥测看板 + 火焰图追踪演示",
          layoutEn: "Dense Dark Telemetry Console + Flamegraph View",
          noteZh: "以真实深色产品控制台展示 Logs、Metrics、Traces 无缝关联与 ClickHouse 底层高速过滤。",
          noteEn: "Showcases unified OpenTelemetry Logs, Metrics, and Traces correlation powered by ClickHouse.",
          bounds: {
            desktop: { topPct: 11.51, heightPct: 33.11 },
            mobile: { topPct: 13, heightPct: 31.5 }
          }
        },
        {
          index: "04",
          nameZh: "智能体原生可观测与低成本架构对照段",
          nameEn: "Agent-Native Observability & Cost Comparison",
          layoutZh: "暗黑细线卡片 + 账单对照面板",
          layoutEn: "Dark Hairline Cards + Datadog Cost Comparison",
          noteZh: "突出开源标准与 AI Agent 链路监控能力，并清晰对比与传统商业 APM 账单的成本优势。",
          noteEn: "Highlights open-standard AI agent observability and transparent cost savings versus legacy commercial APM suites.",
          bounds: {
            desktop: { topPct: 44.62, heightPct: 16.31 },
            mobile: { topPct: 44.5, heightPct: 17.5 }
          }
        },
        {
          index: "05",
          nameZh: "极速排障工作流、开源生态与碳黑页脚",
          nameEn: "Zero-Context-Switch Troubleshooting & Dark Footer",
          layoutZh: "多模块特性流 + 转化横幅 + 五栏碳黑页脚",
          layoutEn: "Feature Stream + Closing CTA + 5-Col Footer",
          noteZh: "涵盖无上下文切换排障、自托管与云端双部署及全站开发者文档索引页脚。",
          noteEn: "Covers seamless root-cause troubleshooting, Cloud vs Self-Hosted options, and the multi-column developer footer.",
          bounds: {
            desktop: { topPct: 60.93, heightPct: 39.07 },
            mobile: { topPct: 62, heightPct: 38 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://signoz.io/pricing/",
      desktopImg: "/catalog/signoz/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/signoz/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明按量计费首屏与开源对比卡",
          nameEn: "Usage-Based Pricing Hero & Tier Cards",
          layoutZh: "56px 顶栏 + 透明单价表 + 套餐卡",
          layoutEn: "56px Header + Transparent Unit Rates + Tiers",
          noteZh: "以极简碳黑细线表公开每 GB 日志、每百万追踪与指标单价，彻底摒弃隐藏主机席位费。",
          noteEn: "Publishes transparent per-GB logs and traces pricing without hidden per-host or per-seat charges.",
          bounds: {
            desktop: { topPct: 0, heightPct: 42 },
            mobile: { topPct: 0, heightPct: 45 }
          }
        },
        {
          index: "02",
          nameZh: "功能明细矩阵、账单估算器与页脚",
          nameEn: "Feature Matrix, Bill Estimator & Dark Footer",
          layoutZh: "对照矩阵 + 问答 + 多栏页脚",
          layoutEn: "Comparison Table + FAQ + Footer",
          noteZh: "详细列出 Teams、Enterprise 与 Community 自托管差异及常见采购问答。",
          noteEn: "Details Teams, Enterprise, and open-source Community capabilities with procurement FAQ and footer.",
          bounds: {
            desktop: { topPct: 42, heightPct: 58 },
            mobile: { topPct: 45, heightPct: 55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "signoz-sec-01",
      index: "01",
      nameZh: "56px 极简顶栏与双栏点阵首屏",
      nameEn: "56px Compact Header & Dot-Matrix Split Hero",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/signoz/sections/hero.jpg",
      noteZh: "#0A0C10 碳黑底板上以点阵纹理衬托 60px 双阶灰度标题、3px #4E74F8 钴蓝主按钮及 1px 细线客户证言盒。",
      noteEn: "#0A0C10 carbon backdrop with dot-matrix pattern framing the 60px two-tone headline, 3px #4E74F8 CTA, and 1px customer proof box."
    },
    {
      id: "signoz-sec-02",
      index: "02",
      nameZh: "OpenTelemetry 三合一遥测控制台区",
      nameEn: "Unified OTel Telemetry Workbench Section",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/signoz/sections/features.jpg",
      noteZh: "高信息密度暗黑面板直观呈现分布式链路火焰图、延迟分布直方图与日志上下文钻取。",
      noteEn: "High-density dark telemetry panels displaying distributed trace flamegraphs, latency histograms, and log correlation."
    },
    {
      id: "signoz-sec-03",
      index: "03",
      nameZh: "智能体可观测与极速排障模块",
      nameEn: "Agent Observability & Troubleshooting Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/signoz/sections/showcase.jpg",
      noteZh: "以 #16181D / #23262E 细线分层暗卡呈现无需切换工具的端到端故障定位路径。",
      noteEn: "Layers #16181D and #23262E crisp bordered cards detailing single-pane root-cause analysis."
    },
    {
      id: "signoz-sec-04",
      index: "04",
      nameZh: "碳黑开发者导航页脚",
      nameEn: "Carbon Developer Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/signoz/sections/footer.jpg",
      noteZh: "沉稳收束产品能力、开源文档、OpenTelemetry 指南与合规信息。",
      noteEn: "Cleanly anchors product modules, OpenTelemetry docs, community links, and security compliance."
    }
  ],
  measuredColors: [
    { roleZh: "深碳黑监控主画布", roleEn: "Deep Carbon Canvas", cssVar: "--brand-canvas", hex: "#0A0C10", share: "64.0%" },
    { roleZh: "暗铁灰抬升卡片面", roleEn: "Iron Gray Elevated Surface", cssVar: "--brand-surface", hex: "#14171F", share: "15.2%" },
    { roleZh: "石墨次级按钮与边框", roleEn: "Graphite Button & Border", cssVar: "--brand-elevated", hex: "#23262E", share: "8.4%" },
    { roleZh: "钴蓝主行动强调色", roleEn: "Cobalt Primary CTA", cssVar: "--brand-accent", hex: "#4E74F8", share: "4.6%" },
    { roleZh: "冷白核心标题墨", roleEn: "Crisp Cool-White Ink", cssVar: "--brand-ink", hex: "#ECEEF2", share: "3.2%" },
    { roleZh: "银灰副标题与引文墨", roleEn: "Silver Slate Secondary Ink", cssVar: "--brand-secondary", hex: "#ADB4C2", share: "2.4%" },
    { roleZh: "冷烟灰辅助元数据", roleEn: "Muted Slate Metadata", cssVar: "--brand-muted", hex: "#747B8B", share: "1.4%" },
    { roleZh: "极细暗灰网格描边", roleEn: "Hairline Dark Border", cssVar: "--brand-border", hex: "#1E222B", share: "0.8%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "500",
      lineHeight: "66px (1.10)",
      tracking: "-0.023em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 500; line-height: 1.1; letter-spacing: -1.4px; color: #ECEEF2;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "44px",
      weight: "500",
      lineHeight: "52px (1.18)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 44px; font-weight: 500; line-height: 1.18; color: #ECEEF2;"
    },
    {
      level: "Body & Quote",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #ADB4C2;"
    },
    {
      level: "Telemetry & Shortcuts",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #ADB4C2;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "3px 锐角钴蓝主行动键（Get Started - Free）",
      targetEn: "3px Crisp Cobalt Primary CTA",
      radius: "3px",
      border: "none",
      shadow: "none",
      extra: "background: #4E74F8 · color: #ECEEF2 · font-size: 14px",
      cssSnippet: "padding: 10px 18px; border-radius: 3px; background: #4E74F8; color: #ECEEF2; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "3px 石墨灰次级按钮（Book a demo）",
      targetEn: "3px Graphite Secondary CTA",
      radius: "3px",
      border: "1px solid #2E333E",
      shadow: "none",
      extra: "background: #23262E · color: #ECEEF2",
      cssSnippet: "padding: 10px 18px; border-radius: 3px; background: #23262E; border: 1px solid #2E333E; color: #ECEEF2;"
    },
    {
      targetZh: "56px 紧凑监控导航栏与 1px 细线证言格",
      targetEn: "56px Compact Header & 1px Proof Box",
      radius: "4px",
      border: "1px solid #1E222B",
      shadow: "none",
      extra: "height: 56px · background: #0A0C10",
      cssSnippet: "height: 56px; background: #0A0C10; border-bottom: 1px solid #1E222B;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝 3px 主按钮",
      targetEn: "3px Cobalt Primary CTA",
      restBg: "#4E74F8",
      restBorder: "transparent",
      restColor: "#ECEEF2",
      hoverBg: "#6285FF",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".sn-btn-primary { background: #4E74F8; color: #ECEEF2; border-radius: 3px; transition: background-color 160ms ease; }\n.sn-btn-primary:hover { background: #6285FF; color: #FFFFFF; }"
    },
    {
      targetZh: "石墨灰 3px 次级按钮",
      targetEn: "3px Graphite Secondary CTA",
      restBg: "#23262E",
      restBorder: "#2E333E",
      restColor: "#ECEEF2",
      hoverBg: "#2D313B",
      hoverBorder: "#4E74F8",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".sn-btn-secondary { background: #23262E; border: 1px solid #2E333E; color: #ECEEF2; border-radius: 3px; transition: all 160ms ease; }\n.sn-btn-secondary:hover { background: #2D313B; border-color: #4E74F8; }"
    }
  ]
};
