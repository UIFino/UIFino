import type { CatalogScrapedData } from "@/core/design-md";

export const trunkScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://trunk.io/",
      desktopImg: "/catalog/trunk/pages/home-desktop.webp",
      mobileImg: "/catalog/trunk/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "Crisp White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 50px（桌面）/ 97px（移动），纯白底承载 Trunk 树木圆环徽标、五项主频道与高对比操作按钮。",
          noteEn: "50px desktop / 97px mobile crisp white header pairing the Trunk concentric mark with clean route links and CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.79 },
            mobile: { topPct: 0, heightPct: 1.49 }
          }
        },
        {
          index: "02",
          nameZh: "绿白撞色首屏与客户徽标墙",
          nameEn: "Green-Line Hero & Logo Strip",
          layoutZh: "图文加徽标",
          layoutEn: "Hero + Logos",
          noteZh: "白底 56px 粗体主标题下方承接 #4ADE80 荧光绿能量线条主视觉与暗底客户徽标墙，制造剧烈黑白节奏反转。",
          noteEn: "56px bold black headline above a neon-emerald (#4ADE80) architectural graphic band transitioning into dark monochrome logos.",
          bounds: {
            desktop: { topPct: 0.79, heightPct: 12.94 },
            mobile: { topPct: 1.49, heightPct: 11.72 }
          }
        },
        {
          index: "03",
          nameZh: "动态 CI 按需调度展示区",
          nameEn: "Dynamic CI Selection Showcase",
          layoutZh: "居中暗舞台",
          layoutEn: "Dark Stage",
          noteZh: "切换至 #08090B 深曜石底色，以 45px 白字标题配合真实 CI 任务筛选界面与三列核心特性卡片。",
          noteEn: "Shifts into #08090B obsidian showcasing selective CI job execution above a 3-column feature caption grid.",
          bounds: {
            desktop: { topPct: 13.73, heightPct: 16.1 },
            mobile: { topPct: 13.21, heightPct: 17.61 }
          }
        },
        {
          index: "04",
          nameZh: "并行合并队列可视化区",
          nameEn: "GitHub Merge Queue Showcase",
          layoutZh: "居中暗舞台",
          layoutEn: "Queue Stage",
          noteZh: "细线描边暗卡片呈现高吞吐并行 Merge Queue 图表与反脆弱保护、智能批处理说明。",
          noteEn: "Dark hairline-framed merge queue visualizer illustrating parallel batching and anti-flake protection.",
          bounds: {
            desktop: { topPct: 29.83, heightPct: 15.54 },
            mobile: { topPct: 30.82, heightPct: 17.56 }
          }
        },
        {
          index: "05",
          nameZh: "不稳定测试隔离诊断台",
          nameEn: "Flaky Test Quarantine Stage",
          layoutZh: "图文加三列",
          layoutEn: "Diagrams + Grid",
          noteZh: "深灰卡片清晰展示 Flaky 测试检出趋势、自动隔离状态标签与根因排查时间线。",
          noteEn: "Displays flaky test detection graphs, automated quarantine tags, and engineering triage metrics.",
          bounds: {
            desktop: { topPct: 45.37, heightPct: 24.94 },
            mobile: { topPct: 48.38, heightPct: 19.26 }
          }
        },
        {
          index: "06",
          nameZh: "研发效能对比与底部转化",
          nameEn: "Productivity Metrics & CTA",
          layoutZh: "数据加横幅",
          layoutEn: "Stats + Banner",
          noteZh: "用暗底细线卡汇总客户提速数据，底部以 Don't waste time fighting broken builds 荧光绿尾标衔接行动号召。",
          noteEn: "Summarizes CI latency reductions above the closing broken-builds banner highlighted in #4ADE80 green.",
          bounds: {
            desktop: { topPct: 70.31, heightPct: 22.96 },
            mobile: { topPct: 67.64, heightPct: 16.44 }
          }
        },
        {
          index: "07",
          nameZh: "多栏深黑站点地图页脚",
          nameEn: "Multi-Col Dark Sitemap Footer",
          layoutZh: "多列目录格",
          layoutEn: "Dark Footer",
          noteZh: "1px #232323 细顶线分隔 Features / Company / Resources / Legal 等简洁导航列。",
          noteEn: "Compact #000000 multi-column sitemap footer bordered by 1px #232323 top rule.",
          bounds: {
            desktop: { topPct: 93.27, heightPct: 6.73 },
            mobile: { topPct: 84.08, heightPct: 15.92 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://trunk.io/pricing",
      desktopImg: "/catalog/trunk/pages/pricing-desktop.webp",
      mobileImg: "/catalog/trunk/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简暗色顶部导航栏",
          nameEn: "Dark Pricing Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 50px（桌面）/ 97px（移动），与暗底定价矩阵自然融为一体。",
          noteEn: "50px desktop / 97px mobile dark header anchoring the pricing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "多阶段定价套餐卡片区",
          nameEn: "Multi-Stage Pricing Tier Cards",
          layoutZh: "三列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "以 #08090B 细线卡片并排展示面向初创、成长与企业研发团队的分级报价方案。",
          noteEn: "Hairline-bordered dark tier cards tailored for startup, scale-up, and enterprise engineering orgs.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 13.83 },
            mobile: { topPct: 0.62, heightPct: 14.1 }
          }
        },
        {
          index: "03",
          nameZh: "全量 CI 功能分组对比表",
          nameEn: "Grouped CI Feature Matrix",
          layoutZh: "分组对账表",
          layoutEn: "Feature Matrix",
          noteZh: "1px #232323 细线对齐 Dynamic CI、Merge Queue、Flaky Tests 与合规权限。",
          noteEn: "Detailed hairline comparison matrix spanning Dynamic CI, Merge Queue, Flaky Tests, and enterprise governance.",
          bounds: {
            desktop: { topPct: 14.46, heightPct: 39.75 },
            mobile: { topPct: 14.72, heightPct: 51.09 }
          }
        },
        {
          index: "04",
          nameZh: "安全合规、案例与问答区",
          nameEn: "Security, Stories & FAQ Grid",
          layoutZh: "多段图文区",
          layoutEn: "Trust + FAQ",
          noteZh: "串联 SOC 2 安全概览、客户实践案例卡片与常见问题列表。",
          noteEn: "Combines security certifications, customer case cards, and structured FAQ answers.",
          bounds: {
            desktop: { topPct: 54.21, heightPct: 30.81 },
            mobile: { topPct: 65.81, heightPct: 24.35 }
          }
        },
        {
          index: "05",
          nameZh: "底部转化区与深黑页脚",
          nameEn: "Closing CTA & Dark Footer",
          layoutZh: "转化加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "Try it yourself or book a demo 行动收尾与多栏深黑站点地图。",
          noteEn: "Closing demo callout flowing into the multi-column dark sitemap footer.",
          bounds: {
            desktop: { topPct: 85.02, heightPct: 14.98 },
            mobile: { topPct: 90.16, heightPct: 9.84 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "trunk-sec-01",
      index: "01",
      nameZh: "白底绿accent首屏主标题",
      nameEn: "White & Emerald CI Hero",
      selector: "<div>",
      bbox: "1440 × 381px (y: 0px)",
      img: "/catalog/trunk/sections/01-div.webp",
      noteZh: "纯白画布叠加 56px 粗体黑字 Faster, cheaper, green CI，以 #4ADE80 荧光绿视觉线形成极强反差。",
      noteEn: "Stark white hero pairing 56px bold black copy with signature #4ADE80 emerald highlights."
    },
    {
      id: "trunk-sec-02",
      index: "02",
      nameZh: "客户徽标墙与黑白反转带",
      nameEn: "Customer Logos Transition",
      selector: "<div>",
      bbox: "1440 × 484px (y: 381px)",
      img: "/catalog/trunk/sections/02-div.webp",
      noteZh: "Brex、Ramp、Zillow 等一线研发团队单色徽标带，完成从白底到暗底的节奏转换。",
      noteEn: "Monochrome logo bar bridging the crisp white hero into the obsidian engineering showcase."
    },
    {
      id: "trunk-sec-03",
      index: "03",
      nameZh: "动态 CI 作业筛选演示舞台",
      nameEn: "Dynamic CI Job Selection",
      selector: "<div>",
      bbox: "1440 × 840px (y: 865px)",
      img: "/catalog/trunk/sections/03-div.webp",
      noteZh: "45px 白字标题配合真实 CI 作业 DAG 筛选可视化与 1px #232323 细框。",
      noteEn: "45px white headline over dark hairline CI dependency and selective execution previews."
    },
    {
      id: "trunk-sec-04",
      index: "04",
      nameZh: "并行合并队列可视化模块",
      nameEn: "Parallel Merge Queue Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1879px)",
      img: "/catalog/trunk/sections/04-div.webp",
      noteZh: "清晰展示多分支并行测试队列与智能批量合并状态。",
      noteEn: "High-density dark dashboard depicting parallel merge queues and batch testing pipelines."
    },
    {
      id: "trunk-sec-05",
      index: "05",
      nameZh: "不稳定测试检出与隔离台",
      nameEn: "Flaky Test Quarantine Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2858px)",
      img: "/catalog/trunk/sections/05-div.webp",
      noteZh: "深灰面板嵌入实时失败率曲线与自动隔离状态提示。",
      noteEn: "Dark telemetry frame presenting failure rates and automated flaky test quarantine workflows."
    },
    {
      id: "trunk-sec-06",
      index: "06",
      nameZh: "效能收益汇总与收尾横幅",
      nameEn: "Productivity Metrics & Banner",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4429px)",
      img: "/catalog/trunk/sections/06-section.webp",
      noteZh: "聚焦构建耗时缩短与成本节约指标，收束至荧光绿强调尾句。",
      noteEn: "Focuses on developer velocity metrics above the emerald-accented closing headline."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局深曜石画布底",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#08090B",
      share: "84%"
    },
    {
      roleZh: "页脚与深槽纯黑底",
      roleEn: "Pure Black Surface",
      cssVar: "--brand-surface",
      hex: "#000000",
      share: "12%"
    },
    {
      roleZh: "首屏高反差纯白区",
      roleEn: "Hero Pure White Band",
      cssVar: "--brand-hero-light",
      hex: "#FFFFFF",
      share: "2%"
    },
    {
      roleZh: "1px 暗灰结构边框",
      roleEn: "Hairline Dark Border",
      cssVar: "--brand-border",
      hex: "#232323",
      share: "0.7%"
    },
    {
      roleZh: "正文辅助冷灰文字",
      roleEn: "Secondary Muted Gray",
      cssVar: "--brand-muted",
      hex: "#B3B3B5",
      share: "0.5%"
    },
    {
      roleZh: "荧光翠绿 CI 强调",
      roleEn: "Passing Green CI Accent",
      cssVar: "--brand-accent",
      hex: "#4ADE80",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "neue",
      freeAlternative: "Inter",
      size: "56px",
      weight: "700",
      lineHeight: "53px (0.94)",
      tracking: "-1px (-0.018em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 700; line-height: 0.94; letter-spacing: -0.018em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "neue",
      freeAlternative: "Inter",
      size: "45px",
      weight: "500",
      lineHeight: "45px (1.00)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 45px; font-weight: 500; line-height: 1; letter-spacing: -0.015em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "neue",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "26px (1.44)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.44; color: #B3B3B5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19px (1.46)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.46; font-variant-numeric: tabular-nums;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "高反差纯白实心主按钮",
      targetEn: "Inverse White Primary CTA",
      radius: "8px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 8px; background: #FFFFFF; color: #08090B; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "暗底细线 CI 演示框架",
      targetEn: "Dark CI Showcase Frame",
      radius: "12px",
      border: "1px solid #232323",
      shadow: "none",
      extra: "background: #0D0E12",
      cssSnippet:
        "background: #0D0E12; border: 1px solid #232323; border-radius: 12px;"
    },
    {
      targetZh: "绿底 CI 通过状态标签",
      targetEn: "Green CI Status Badge",
      radius: "6px",
      border: "1px solid #4ADE80",
      shadow: "none",
      extra: "background: #4ADE80 · color: #08090B",
      cssSnippet:
        "background: #4ADE80; color: #08090B; border-radius: 6px; padding: 2px 8px; font-size: 12px; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白主操作按钮（Get started）",
      targetEn: "Inverse White CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#08090B",
      hoverBg: "#4ADE80",
      hoverBorder: "#4ADE80",
      hoverColor: "#08090B",
      transition: "180ms ease",
      cssSnippet:
        ".trunk-cta { background: #FFFFFF; color: #08090B; border-radius: 8px; transition: background-color 180ms ease; }\n.trunk-cta:hover { background: #4ADE80; }"
    },
    {
      targetZh: "暗灰细线卡片与次按钮",
      targetEn: "Dark Hairline Border Hover",
      restBg: "#0D0E12",
      restBorder: "#232323",
      restColor: "#FFFFFF",
      hoverBg: "#13151B",
      hoverBorder: "#4ADE80",
      hoverColor: "#FFFFFF",
      transition: "180ms ease-out",
      cssSnippet:
        ".trunk-card { background: #0D0E12; border: 1px solid #232323; border-radius: 12px; transition: border-color 180ms ease-out; }\n.trunk-card:hover { border-color: #4ADE80; }"
    }
  ]
};
