import type { CatalogScrapedData } from "@/core/design-md";

export const lightdashScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.lightdash.com/",
      desktopImg: "/catalog/lightdash/pages/home-desktop.jpg",
      mobileImg: "/catalog/lightdash/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "80px 暗夜顶栏与靛蓝闪电行动键",
          nameEn: "80px Obsidian Header & Indigo Lightning CTA",
          layoutZh: "左白闪电 Lightdash 标志 + 居中链接 + 右纯白/电光靛蓝 #6366F1 双按钮",
          layoutEn: "Left Lightning Mark + Center Nav + Right White/#6366F1 Dual Buttons",
          noteZh: "80px 深炭黑 #0D0D12 顶栏配极细底部灰线，右侧以反白 Talk to our team 与 6px 圆角电光靛紫 Start for free 形成强视觉锚点。",
          noteEn: "80px #0D0D12 obsidian header anchored on the right by a crisp white Talk to our team button and #6366F1 electric indigo Start for free CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.03 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "72px Inter 暗黑点阵首屏与 3D 线框闪电矩阵",
          nameEn: "72px Inter Dark Dot-Grid Hero & 3D Wireframe Lightning",
          layoutZh: "左 72px Inter 400 大标配 Claude/Cursor 切换词 + 右巨大暗灰网格 3D 闪电雕塑 + 客户墙",
          layoutEn: "Left 72px Inter 400 Headline + Right Wireframe 3D Bolt + Customer Strip",
          noteZh: "深邃 #0D0D12 点阵底板上左对齐 72px Inter 400 主标题（Agentic analytics for teams on Claude），右侧嵌入深邃网格 3D 闪电轮廓与 Ask/Build/Connect 命令行，底部紧接格栅化客户标识条（fal、eBay、ServiceNow、Workday）。",
          noteEn: "Dot-matrix #0D0D12 hero pairing a left-aligned 72px Inter 400 headline with a sculpted dark wireframe lightning bolt and hairline-bordered customer strip (fal, eBay, ServiceNow, Workday).",
          bounds: {
            desktop: { topPct: 1.03, heightPct: 14.97 },
            mobile: { topPct: 0.9, heightPct: 16.1 }
          }
        },
        {
          index: "03",
          nameZh: "受治理语义层与智能体自助探索工作流",
          nameEn: "Governed Semantic Layer & Agentic Analytics Workflows",
          layoutZh: "暗底深框分栏 + 真实指标与图表预览",
          layoutEn: "Dark-Bordered Bento Panels + Governed Metric Previews",
          noteZh: "展示与 dbt 指标层无缝对接、将任意 AI 智能体接入可信企业数据的治理架构。",
          noteEn: "Illustrates native dbt semantic layer integration letting any AI agent query governed company metrics safely.",
          bounds: {
            desktop: { topPct: 16, heightPct: 38 },
            mobile: { topPct: 17, heightPct: 38 }
          }
        },
        {
          index: "04",
          nameZh: "浅暗切换案例区、企业安全与深色页脚",
          nameEn: "Customer Proof, Enterprise Governance & Dark Footer",
          layoutZh: "客户案例卡片 + 转化横幅 + 多栏深色页脚",
          layoutEn: "Case Study Cards + Closing CTA + Multi-Col Dark Footer",
          noteZh: "在暗底与明快 #F8FAFB 对比段之后收束开源 GitHub、文档、安全合规与免费试用入口。",
          noteEn: "Alternates crisp light proof sections with dark governance bands down to the multi-column developer footer.",
          bounds: {
            desktop: { topPct: 54, heightPct: 46 },
            mobile: { topPct: 55, heightPct: 45 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.lightdash.com/pricing",
      desktopImg: "/catalog/lightdash/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/lightdash/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "暗夜顶栏 + 产品导航 + 双行动钮",
          layoutEn: "Dark Header + Product Nav + Dual CTAs",
          noteZh: "80px 顶部导航承接登录、演示预约与免费起步入口。",
          noteEn: "80px header anchoring login, demo booking, and free starter sign-up.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.47 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "开源自托管 / Cloud / Enterprise 分档定价卡",
          nameEn: "Open Source / Cloud / Enterprise Pricing Tiers",
          layoutZh: "三档阶梯报价卡 + 靛紫高亮主推档位",
          layoutEn: "3-Tier Pricing Cards + Indigo Highlighted Tier",
          noteZh: "透明对比开源社区版、Lightdash Cloud 托管版与企业级私有部署的席位和治理能力。",
          noteEn: "Contrasts Open Source self-hosted, Lightdash Cloud, and Enterprise governance tiers cleanly.",
          bounds: {
            desktop: { topPct: 1.47, heightPct: 43.53 },
            mobile: { topPct: 0.9, heightPct: 44.1 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能对照表、常见问答与深色页脚",
          nameEn: "Feature Comparison Matrix, FAQ & Dark Footer",
          layoutZh: "分项对比表 + 常见问题 + 页脚",
          layoutEn: "Comparison Matrix + FAQ + Footer",
          noteZh: "详列 dbt 集成、嵌入式分析、SSO 权限、审计日志与底部导航链接。",
          noteEn: "Breaks down dbt sync, embedded BI, SSO permissions, and audit trails above the footer.",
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
      id: "lightdash-sec-01",
      index: "01",
      nameZh: "72px Inter 暗黑点阵首屏与 3D 线框闪电雕塑",
      nameEn: "72px Inter Dark Dot-Grid Hero & 3D Wireframe Lightning",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/lightdash/sections/hero.jpg",
      noteZh: "#0D0D12 深邃暗底配微弱点阵、72px Inter 400 主标题与 #6366F1 电光靛蓝按钮，右侧矗立精致 3D 线框闪电标志。",
      noteEn: "#0D0D12 dot-matrix canvas pairing a 72px Inter 400 headline, #6366F1 indigo button, and a sculpted 3D wireframe lightning emblem."
    },
    {
      id: "lightdash-sec-02",
      index: "02",
      nameZh: "智能体数据治理层与指标查询引擎",
      nameEn: "Agentic Governed Data Layer & Query Engine",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/lightdash/sections/features.jpg",
      noteZh: "展示以统一语义层约束大模型查询、杜绝口径漂移的核心产品能力。",
      noteEn: "Demonstrates grounding LLM and AI agent queries inside a single governed semantic layer."
    },
    {
      id: "lightdash-sec-03",
      index: "03",
      nameZh: "实时自助仪表盘与团队协作展示",
      nameEn: "Interactive Dashboards & Team Collaboration",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/lightdash/sections/showcase.jpg",
      noteZh: "通过明亮 #F8FAFB 与深炭 #0D0D12 区块节奏呈现数据探索和图表分享实景。",
      noteEn: "Alternates bright #F8FAFB panels with #0D0D12 dark frames to showcase dashboards and sharing."
    },
    {
      id: "lightdash-sec-04",
      index: "04",
      nameZh: "开源 BI 生态与多栏暗黑页脚",
      nameEn: "Open-Source BI & Multi-Column Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/lightdash/sections/footer.jpg",
      noteZh: "收束文档、GitHub 社区、定价方案、dbt 生态指南与合规入口。",
      noteEn: "Indexes docs, GitHub open-source community, pricing, dbt guides, and security posture."
    }
  ],
  measuredColors: [
    { roleZh: "深炭黑曜石主画布", roleEn: "Obsidian Dark Main Canvas", cssVar: "--brand-canvas", hex: "#0D0D12", share: "48.0%" },
    { roleZh: "冷雪白交替对比面", roleEn: "Crisp Light Contrast Surface", cssVar: "--brand-light-panel", hex: "#F8FAFB", share: "18.5%" },
    { roleZh: "深灰蓝卡片结构层", roleEn: "Slate-Navy Elevated Surface", cssVar: "--brand-surface", hex: "#161722", share: "11.2%" },
    { roleZh: "电光靛紫品牌主色", roleEn: "Electric Indigo Primary Accent", cssVar: "--brand-accent", hex: "#6366F1", share: "6.5%" },
    { roleZh: "浅薰衣草柔和亮点", roleEn: "Soft Lavender Highlight", cssVar: "--brand-lavender", hex: "#D1CCFF", share: "4.2%" },
    { roleZh: "纯白高对比主字色", roleEn: "Pure White Primary Ink", cssVar: "--brand-ink", hex: "#FFFFFF", share: "4.6%" },
    { roleZh: "石板蓝灰辅助正文", roleEn: "Muted Slate Body Ink", cssVar: "--brand-muted", hex: "#9499AD", share: "3.8%" },
    { roleZh: "深灰细线格栅描边", roleEn: "Hairline Grid Border", cssVar: "--brand-border", hex: "#36394A", share: "3.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "72px",
      weight: "400",
      lineHeight: "76px (1.06)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 72px; font-weight: 400; line-height: 1.06; letter-spacing: -0.03em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "500",
      lineHeight: "48px (1.20)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #9499AD;"
    },
    {
      level: "Agent Prompt & Metrics",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #D1CCFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光靛紫 6px 主行动按钮（Start for free）",
      targetEn: "Electric Indigo 6px Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "background: #6366F1 · color: #FFFFFF · crisp dark-mode contrast",
      cssSnippet: "padding: 10px 20px; border-radius: 6px; background: #6366F1; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "纯白反色 6px 演示按钮（Book a demo）",
      targetEn: "Pure White 6px Secondary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "background: #FFFFFF · color: #0D0D12",
      cssSnippet: "padding: 10px 20px; border-radius: 6px; background: #FFFFFF; color: #0D0D12; font-weight: 500;"
    },
    {
      targetZh: "1px 深灰格栅化客户标识条",
      targetEn: "1px Hairline-Grid Customer Logo Strip",
      radius: "0px",
      border: "1px solid #262835",
      shadow: "none",
      extra: "full-bleed structured cells separating monochrome logos",
      cssSnippet: "border-top: 1px solid #262835; border-bottom: 1px solid #262835; background: #0D0D12;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光靛紫主行动键",
      targetEn: "Electric Indigo Primary CTA",
      restBg: "#6366F1",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#5255E0",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ld-btn-primary { background: #6366F1; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.ld-btn-primary:hover { background: #5255E0; }"
    },
    {
      targetZh: "纯白反色演示键",
      targetEn: "Pure White Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#0D0D12",
      hoverBg: "#E5E7EB",
      hoverBorder: "transparent",
      hoverColor: "#0D0D12",
      transition: "150ms ease",
      cssSnippet: ".ld-btn-white { background: #FFFFFF; color: #0D0D12; border-radius: 6px; transition: background-color 150ms ease; }\n.ld-btn-white:hover { background: #E5E7EB; }"
    }
  ]
};
