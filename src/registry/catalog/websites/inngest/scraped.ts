import type { CatalogScrapedData } from "@/core/design-md";

export const inngestScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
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
          nameZh: "朱红通告带与 88px 工业炭黑顶栏",
          nameEn: "Vermilion Announcement Bar & 88px Industrial Charcoal Header",
          layoutZh: "朱红 #F76246 活动条 + 炭黑等宽导航栏 + 纯白 6px Start Free 键",
          layoutEn: "Vermilion #F76246 Strip + Charcoal Mono Nav + White 6px Start Free CTA",
          noteZh: "顶部 #F76246 醒目朱红条预告「12 Days of Workflows」，下方 88px 工业炭黑顶栏以等宽大写导航项衔接细线边框。",
          noteEn: "Bold #F76246 vermilion event banner above an 88px industrial charcoal header with uppercase monospace navigation links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.13 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "72px WhyteV1 工业噪点暗底首屏与实时持久执行流",
          nameEn: "72px WhyteV1 Gritty Charcoal Hero & Live Durable Execution Graph",
          layoutZh: "左全大写 72px 粗旷标题 + CLI 复制框与朱红 START FREE + 右实时步骤节点代码图",
          layoutEn: "Left Uppercase 72px Headline + CLI Copy & Vermilion CTA + Right Live Step DAG",
          noteZh: "带细腻胶片颗粒质感的 #0C0A09 炭黑画布左侧排布全大写「MAKE EVERY BACKEND UNBREAKABLE.」，配 `npm install inngest` 终端框与 #F76246 朱红按钮，右侧直接演示带 `step.run` TypeScript 代码的持久化状态节点连线。",
          noteEn: "Tactile film-grain #0C0A09 hero pairing uppercase 72px WhyteV1 typography, an npm CLI pill, and a #F76246 vermilion CTA beside a live TypeScript step.run execution graph.",
          bounds: {
            desktop: { topPct: 1.13, heightPct: 14.87 },
            mobile: { topPct: 0.9, heightPct: 16.1 }
          }
        },
        {
          index: "03",
          nameZh: "事件驱动持久化队列、并发限流与 AI Agent 编排",
          nameEn: "Event-Driven Durable Queues, Throttling & AI Agent Workflows",
          layoutZh: "暗炭线框便当格 + TypeScript SDK 代码与轨迹视图",
          layoutEn: "Charcoal Wireframe Bento + TypeScript SDK & Trace Views",
          noteZh: "拆解零基础设施队列、自动重试、睡眠等待与长时 AI 智能体持久化执行机制。",
          noteEn: "Details zero-infra queues, automatic retries, durable sleep, and long-running AI agent execution.",
          bounds: {
            desktop: { topPct: 16, heightPct: 46 },
            mobile: { topPct: 17, heightPct: 46 }
          }
        },
        {
          index: "04",
          nameZh: "客户案例、基准指标与工业暗黑页脚",
          nameEn: "Customer Stories, Reliability Metrics & Industrial Dark Footer",
          layoutZh: "客户证言网格 + 转化区 + 多栏炭黑页脚",
          layoutEn: "Customer Grid + CTA Band + Multi-Col Charcoal Footer",
          noteZh: "收束 ElevenLabs、Cohere、SoundCloud、GitBook 等技术团队案例及完整文档页脚。",
          noteEn: "Closes with ElevenLabs, Cohere, SoundCloud, and GitBook proof above the developer footer.",
          bounds: {
            desktop: { topPct: 62, heightPct: 38 },
            mobile: { topPct: 63, heightPct: 37 }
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
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "朱红通告条 + 炭黑等宽顶栏",
          layoutEn: "Vermilion Strip + Charcoal Mono Header",
          noteZh: "88px 顶部导航固定入口承接文档、定价与免费注册。",
          noteEn: "88px header linking docs, pricing, and instant free sign-up.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.13 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "Hobby / Pro / Enterprise 按执行步数阶梯报价卡",
          nameEn: "Hobby / Pro / Enterprise Step-Volume Pricing Cards",
          layoutZh: "暗炭细线三栏报价卡 + 并发数与步数配额标注",
          layoutEn: "Charcoal Bordered 3-Tier Cards + Concurrency & Step Quotas",
          noteZh: "以极高工程透明度列明每月执行步数、并发函数上限与实时监控保留天数。",
          noteEn: "Clearly specifies monthly step executions, concurrency ceilings, and trace retention windows.",
          bounds: {
            desktop: { topPct: 1.13, heightPct: 43.87 },
            mobile: { topPct: 0.9, heightPct: 44.1 }
          }
        },
        {
          index: "03",
          nameZh: "全量持久化队列规格对比表、FAQ 与炭黑页脚",
          nameEn: "Full Durable Execution Matrix, FAQ & Charcoal Footer",
          layoutZh: "工程规格对比表 + 问答 + 多栏页脚",
          layoutEn: "Engineering Matrix + FAQ + Multi-Col Footer",
          noteZh: "逐项对比流控、批处理、自托管部署、SOC 2 安全项并衔接页脚。",
          noteEn: "Compares throttling, batching, self-hosting, and SOC 2 compliance above the footer.",
          bounds: {
            desktop: { topPct: 45, heightPct: 55 },
            mobile: { topPct: 45, heightPct: 55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "inngest-sec-01",
      index: "01",
      nameZh: "72px WhyteV1 工业噪点炭黑首屏与持久步骤流",
      nameEn: "72px WhyteV1 Gritty Charcoal Hero & Live Step Flow",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/inngest/sections/hero.jpg",
      noteZh: "#0C0A09 颗粒炭黑底配全大写 72px WhyteV1 标题、#F76246 朱红行动钮与右侧真实 step.run 绿色执行状态卡片，硬核工业味十足。",
      noteEn: "Gritty #0C0A09 charcoal canvas uniting uppercase 72px WhyteV1 typography, #F76246 vermilion CTA, and a live emerald-badged step.run code graph."
    },
    {
      id: "inngest-sec-02",
      index: "02",
      nameZh: "零基础设施持久化队列与重试编排段",
      nameEn: "Zero-Infra Durable Queues & Retry Orchestration",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/inngest/sections/features.jpg",
      noteZh: "以深炭 #1C1C1C 容器与等宽代码对照展示可靠异步工作流如何替代脆弱消息队列。",
      noteEn: "Uses #1C1C1C charcoal panels and monospace code blocks to show durable workflows replacing brittle queues."
    },
    {
      id: "inngest-sec-03",
      index: "03",
      nameZh: "可观测执行轨迹与 AI 工作流实战展示",
      nameEn: "Execution Trace Observability & AI Workflows",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/inngest/sections/showcase.jpg",
      noteZh: "展示生产级事件重放、步进耗时瀑布流与多步骤智能体容错恢复。",
      noteEn: "Highlights production event replay, step-level waterfall traces, and fault-tolerant AI agent orchestration."
    },
    {
      id: "inngest-sec-04",
      index: "04",
      nameZh: "工业炭黑开发者文档与社区页脚",
      nameEn: "Industrial Charcoal Developer Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/inngest/sections/footer.jpg",
      noteZh: "收束文档、SDK、变更日志、开源生态与企业安全合规入口。",
      noteEn: "Indexes docs, SDKs, changelog, open-source ecosystem, and security compliance links."
    }
  ],
  measuredColors: [
    { roleZh: "暖炭黑颗粒主画布", roleEn: "Gritty Warm Charcoal Canvas", cssVar: "--brand-canvas", hex: "#0C0A09", share: "52.0%" },
    { roleZh: "深工业灰卡片底面", roleEn: "Industrial Dark Gray Surface", cssVar: "--brand-surface", hex: "#1C1C1C", share: "18.5%" },
    { roleZh: "浮层代码块容器底", roleEn: "Elevated Code Panel Surface", cssVar: "--brand-elevated", hex: "#212121", share: "9.4%" },
    { roleZh: "高能朱红橙品牌主色", roleEn: "High-Energy Vermilion Accent", cssVar: "--brand-accent", hex: "#F76246", share: "6.8%" },
    { roleZh: "纯白工业大字主墨", roleEn: "Crisp White Headline Ink", cssVar: "--brand-ink", hex: "#F6F6F6", share: "5.2%" },
    { roleZh: "银灰说明文字色", roleEn: "Muted Silver Copy Ink", cssVar: "--brand-muted", hex: "#B3B3B3", share: "3.4%" },
    { roleZh: "翠绿步骤完成状态色", roleEn: "Emerald Completed Badge", cssVar: "--brand-emerald", hex: "#22C55E", share: "2.4%" },
    { roleZh: "硬朗深灰结构细框", roleEn: "Crisp Charcoal Grid Border", cssVar: "--brand-border", hex: "#33312E", share: "2.3%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "WhyteV1",
      freeAlternative: "Space Grotesk",
      size: "72px",
      weight: "400",
      lineHeight: "74px (1.03)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 72px; font-weight: 400; line-height: 1.03; letter-spacing: -0.02em; text-transform: uppercase; color: #F6F6F6;"
    },
    {
      level: "H2 Section",
      detectedFamily: "WhyteV1",
      freeAlternative: "Space Grotesk",
      size: "40px",
      weight: "500",
      lineHeight: "46px (1.15)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 40px; font-weight: 500; line-height: 1.15; color: #F6F6F6;"
    },
    {
      level: "Body Copy",
      detectedFamily: "CircularXX",
      freeAlternative: "Plus Jakarta Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #B3B3B3;"
    },
    {
      level: "CLI & Step Graph Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #F6F6F6;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "朱红 6px 工业主行动键（START FREE）",
      targetEn: "Vermilion 6px Industrial Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "background: #F76246 · color: #FFFFFF · uppercase mono feel",
      cssSnippet: "padding: 10px 20px; border-radius: 6px; background: #F76246; color: #FFFFFF; font-size: 13px; font-weight: 600; text-transform: uppercase;"
    },
    {
      targetZh: "一键复制 CLI 命令盒（npm install inngest）",
      targetEn: "One-Click CLI Command Box",
      radius: "6px",
      border: "1px solid #33312E",
      shadow: "none",
      extra: "background: #1C1C1C · monospace terminal affordance beside primary CTA",
      cssSnippet: "padding: 10px 16px; border-radius: 6px; background: #1C1C1C; border: 1px solid #33312E; font-family: \"JetBrains Mono\", monospace; color: #F6F6F6;"
    },
    {
      targetZh: "持久化执行代码与状态节点卡",
      targetEn: "Durable Execution Code & Status Node Card",
      radius: "8px",
      border: "1px solid #33312E",
      shadow: "0 16px 40px rgba(0, 0, 0, 0.5)",
      extra: "background: #141211 · emerald COMPLETED status pill + step.run trace",
      cssSnippet: "background: #141211; border: 1px solid #33312E; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱红主行动按钮",
      targetEn: "Vermilion Primary CTA",
      restBg: "#F76246",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#E34D32",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".in-btn-primary { background: #F76246; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.in-btn-primary:hover { background: #E34D32; }"
    },
    {
      targetZh: "CLI 终端命令复制框",
      targetEn: "CLI Command Box",
      restBg: "#1C1C1C",
      restBorder: "#33312E",
      restColor: "#F6F6F6",
      hoverBg: "#262422",
      hoverBorder: "#F76246",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".in-cli-box { background: #1C1C1C; border: 1px solid #33312E; color: #F6F6F6; border-radius: 6px; transition: all 150ms ease; }\n.in-cli-box:hover { background: #262422; border-color: #F76246; }"
    }
  ]
};
