import type { CatalogScrapedData } from "@/core/design-md";

export const prefectScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.prefect.io/",
      desktopImg: "/catalog/prefect/pages/home-desktop.webp",
      mobileImg: "/catalog/prefect/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖沙金公告带与 77px 深梅暗夜顶栏",
          nameEn: "Warm Sand Banner & 77px Deep Plum Header",
          layoutZh: "暖沙金 MCP 公告带 + 深黑梅紫顶栏 + 纯白反色 Start free 按钮",
          layoutEn: "Warm Sand MCP Strip + Dark Header + Crisp White Start Free CTA",
          noteZh: "顶部 #DFB887 暖沙金细条形成极高对比点缀，下方 77px 深梅暗夜顶栏排布细框 Contact us / Log in 与纯白反色 Start free 按钮。",
          noteEn: "Warm sand #DFB887 announcement strip above a 77px deep plum-black header contrasting outlined buttons against a pure white Start free CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "64px Articulat 居中光束网格首屏与实时任务流演示",
          nameEn: "64px Articulat Luminous-Grid Hero & Workflow Showcase",
          layoutZh: "大格栅微光节点 + 64px Articulat 居中大标 + 头像演示钮 + 右侧章节进度点",
          layoutEn: "Luminous Hairline Grid + Centered 64px Articulat Hero + Avatar Demo CTA",
          noteZh: "在 #06000E 暗夜大方格网格上以暖金与冷冰蓝流光交汇点亮坐标，居中呈现「Trust your process, not your agents.」，配纯白 Start free 与带真人团队头像的 Book a demo 按钮。",
          noteEn: "Crisp #06000E large-cell grid accented with warm amber and ice-blue edge gleams centering 'Trust your process, not your agents.' above white and team-avatar CTAs.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 16.01 },
            mobile: { topPct: 0.87, heightPct: 17.13 }
          }
        },
        {
          index: "03",
          nameZh: "故障自愈编排引擎、状态追踪与 Python 原生代码体验",
          nameEn: "Self-Healing Orchestration, State Tracking & Native Python",
          layoutZh: "深紫炭卡片 + 动态步骤执行流 + 代码实景",
          layoutEn: "Dark Plum-Charcoal Panels + Execution Trace + Python Snippets",
          noteZh: "阐释无需改写既有 Python 即可赋予任务重试、缓存、并发控制与可观测告警的编排体验。",
          noteEn: "Demonstrates adding retries, caching, concurrency limits, and live observability to native Python workflows.",
          bounds: {
            desktop: { topPct: 17, heightPct: 45 },
            mobile: { topPct: 18, heightPct: 45 }
          }
        },
        {
          index: "04",
          nameZh: "企业案例、混合云架构与深梅暗夜页脚",
          nameEn: "Enterprise Stories, Hybrid Cloud & Deep Dark Footer",
          layoutZh: "企业证言 + 转化区 + 多栏暗夜页脚",
          layoutEn: "Customer Proof + Closing CTA + Multi-Col Dark Footer",
          noteZh: "收束 Prefect Cloud、开源引擎、文档、安全合规与社区 Slack 入口。",
          noteEn: "Closes with Prefect Cloud, open-source engine, documentation, compliance, and Slack community links.",
          bounds: {
            desktop: { topPct: 62, heightPct: 38 },
            mobile: { topPct: 63, heightPct: 37 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "prefect-sec-01",
      index: "01",
      nameZh: "64px Articulat 光束网格首屏与暖沙金公告带",
      nameEn: "64px Articulat Luminous-Grid Hero & Warm Sand Strip",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/prefect/sections/hero.webp",
      noteZh: "#06000E 暗夜大方格交汇暖金与冷蓝微光边线，上方 #DFB887 暖沙金公告条与纯白 64px 居中主标形成电影级空间张力。",
      noteEn: "#06000E grid lit by subtle amber and ice-blue edge highlights beneath the #DFB887 sand strip and 64px centered white headline."
    },
    {
      id: "prefect-sec-02",
      index: "02",
      nameZh: "可靠任务编排与智能体确定性护栏",
      nameEn: "Resilient Workflow Orchestration & Agent Guardrails",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/prefect/sections/features.webp",
      noteZh: "展示细粒度状态流转、自动回退恢复与生产级并发调度。",
      noteEn: "Details granular workflow state transitions, automatic retries, and production concurrency controls."
    },
    {
      id: "prefect-sec-03",
      index: "03",
      nameZh: "实时编排控制台与 Python 原生代码体验",
      nameEn: "Live Orchestration Console & Python-Native DX",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/prefect/sections/showcase.webp",
      noteZh: "以深炭 #0B0911 与 #15121C 面板呈现执行雷达图、日志流与事件触发规则。",
      noteEn: "Frames live flow-run radar views, log streams, and event triggers inside #0B0911 and #15121C panels."
    },
    {
      id: "prefect-sec-04",
      index: "04",
      nameZh: "深梅暗夜多栏开发者页脚",
      nameEn: "Deep Plum-Black Developer Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/prefect/sections/footer.webp",
      noteZh: "在 #06000E 暗底上系统收束文档、云服务、开源仓库与企业安全资料。",
      noteEn: "Organizes docs, cloud plans, open-source repositories, and enterprise trust resources on #06000E."
    }
  ],
  measuredColors: [
    { roleZh: "深梅暗夜主画布", roleEn: "Deep Plum-Black Canvas", cssVar: "--brand-canvas", hex: "#06000E", share: "54.0%" },
    { roleZh: "极暗紫炭卡片底", roleEn: "Dark Charcoal-Plum Surface", cssVar: "--brand-surface", hex: "#0B0911", share: "15.5%" },
    { roleZh: "浮层深灰紫容器", roleEn: "Elevated Plum Panel", cssVar: "--brand-elevated", hex: "#15121C", share: "9.2%" },
    { roleZh: "纯白高对比主字与主钮", roleEn: "Pure White Ink & Primary CTA", cssVar: "--brand-ink", hex: "#FFFFFF", share: "6.4%" },
    { roleZh: "暖沙金公告强调带", roleEn: "Warm Sand Announcement Accent", cssVar: "--brand-sand", hex: "#DFB887", share: "4.8%" },
    { roleZh: "冰蓝网格光束高光", roleEn: "Ice-Blue Grid Beam Highlight", cssVar: "--brand-accent", hex: "#4DA8FF", share: "3.6%" },
    { roleZh: "银灰辅助说明正文", roleEn: "Cool Silver Muted Text", cssVar: "--brand-muted", hex: "#A8A4B3", share: "3.5%" },
    { roleZh: "暗紫细线坐标格栅", roleEn: "Hairline Plum Grid Border", cssVar: "--brand-border", hex: "#231B33", share: "3.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "articulat",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "500",
      lineHeight: "70px (1.09)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.09; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "articulat",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "500",
      lineHeight: "48px (1.20)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "articulat",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #A8A4B3;"
    },
    {
      level: "Flow State & Code Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #DFB887;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白反色 4px 锐利主按钮（Start free）",
      targetEn: "Pure White 4px Crisp Primary CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "background: #FFFFFF · color: #06000E · crisp architectural precision",
      cssSnippet: "padding: 10px 20px; border-radius: 4px; background: #FFFFFF; color: #06000E; font-weight: 600;"
    },
    {
      targetZh: "真人头像细框演示钮（Book a demo）",
      targetEn: "Team-Avatar Outlined Demo Button",
      radius: "4px",
      border: "1px solid #2F2840",
      shadow: "none",
      extra: "background: #0B0911 · overlapping founder/engineer avatars inside CTA",
      cssSnippet: "padding: 6px 16px; border-radius: 4px; background: #0B0911; border: 1px solid #2F2840; color: #FFFFFF;"
    },
    {
      targetZh: "暖金冷蓝交汇发光坐标方格",
      targetEn: "Luminous Amber/Blue Hairline Grid Cell",
      radius: "0px",
      border: "1px solid #231B33",
      shadow: "none",
      extra: "edge-lit architectural grid with sparse directional light leaks",
      cssSnippet: "background-image: linear-gradient(to right, #231B33 1px, transparent 1px), linear-gradient(to bottom, #231B33 1px, transparent 1px); background-size: 120px 120px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白 4px 主行动按钮",
      targetEn: "Pure White 4px Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#06000E",
      hoverBg: "#DFB887",
      hoverBorder: "transparent",
      hoverColor: "#06000E",
      transition: "150ms ease",
      cssSnippet: ".pf-btn-primary { background: #FFFFFF; color: #06000E; border-radius: 4px; transition: background-color 150ms ease; }\n.pf-btn-primary:hover { background: #DFB887; }"
    },
    {
      targetZh: "暗夜细框次级按钮",
      targetEn: "Dark Outlined Secondary CTA",
      restBg: "#0B0911",
      restBorder: "#2F2840",
      restColor: "#FFFFFF",
      hoverBg: "#15121C",
      hoverBorder: "#DFB887",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".pf-btn-secondary { background: #0B0911; border: 1px solid #2F2840; color: #FFFFFF; border-radius: 4px; transition: all 150ms ease; }\n.pf-btn-secondary:hover { background: #15121C; border-color: #DFB887; }"
    }
  ]
};
