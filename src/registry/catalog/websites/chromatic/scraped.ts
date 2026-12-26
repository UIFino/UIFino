import type { CatalogScrapedData } from "@/core/design-md";

export const chromaticScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.chromatic.com/",
      desktopImg: "/catalog/chromatic/pages/home-desktop.jpg",
      mobileImg: "/catalog/chromatic/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深海蓝首屏与测试演示",
          nameEn: "Dark Hero & UI Testing",
          layoutZh: "暗底主视觉",
          layoutEn: "Hero + App UI",
          noteZh: "深石板蓝 #141C24 画布搭配 64px Nunito Sans 紧字距大标与高保真组件差异对比面板。",
          noteEn: "Deep #141C24 slate canvas pairing 64px tight-tracked Nunito Sans display copy with visual diff testing mockups.",
          bounds: {
            desktop: { topPct: 0, heightPct: 14 },
            mobile: { topPct: 0, heightPct: 11 }
          }
        },
        {
          index: "02",
          nameZh: "Agent 上下文与评审流",
          nameEn: "Context & Review Workflow",
          layoutZh: "暗亮交替流",
          layoutEn: "Alt Feature",
          noteZh: "逐段拆解像素级快照回归、AI 修复建议、浏览器矩阵并行测试与 PR 审批集成。",
          noteEn: "Alternates rich dark testing showcases covering pixel diffs, cross-browser snapshots, and automated PR reviews.",
          bounds: {
            desktop: { topPct: 14, heightPct: 48 },
            mobile: { topPct: 11, heightPct: 49 }
          }
        },
        {
          index: "03",
          nameZh: "团队背书与迁移指标",
          nameEn: "Teams & Coverage Metrics",
          layoutZh: "卡片加指标",
          layoutEn: "KPIs + Cards",
          noteZh: "以高亮蓝 #006DEB 线条及明亮白底卡片展示 CI 速度与测试覆盖提升。",
          noteEn: "Combines crisp #006DEB cobalt highlights with contrasting white showcase cards quantifying test velocity.",
          bounds: {
            desktop: { topPct: 62, heightPct: 28 },
            mobile: { topPct: 60, heightPct: 24 }
          }
        },
        {
          index: "04",
          nameZh: "深海多列品牌页脚",
          nameEn: "Platform Link Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "整齐归纳 Platform、Docs、Company 与 Storybook 生态链接。",
          noteEn: "Structured dark multi-column footer linking Platform, Docs, Company, and Storybook resources.",
          bounds: {
            desktop: { topPct: 90, heightPct: 10 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.chromatic.com/pricing",
      desktopImg: "/catalog/chromatic/pages/pricing-desktop.webp",
      mobileImg: "/catalog/chromatic/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价标题与套餐层级",
          nameEn: "Pricing Tiers & Charts",
          layoutZh: "四列网格卡",
          layoutEn: "4-Col Tiers",
          noteZh: "展示按快照量计费的阶梯方案卡片及动态成本曲线图。",
          noteEn: "Snapshot-based subscription tiers anchored by an interactive dark volume-pricing curve.",
          bounds: {
            desktop: { topPct: 0, heightPct: 30 },
            mobile: { topPct: 0, heightPct: 30 }
          }
        },
        {
          index: "02",
          nameZh: "功能权益明细表",
          nameEn: "Feature Matrix & FAQ",
          layoutZh: "数据对比表",
          layoutEn: "Data Matrix",
          noteZh: "高密度发丝线表格逐项对比视觉测试、TurboSnap 与企业 SSO 能力。",
          noteEn: "Dense hairline table detailing visual testing, TurboSnap, browser runners, and enterprise SSO.",
          bounds: {
            desktop: { topPct: 30, heightPct: 54 },
            mobile: { topPct: 30, heightPct: 48 }
          }
        },
        {
          index: "03",
          nameZh: "深海多列品牌页脚",
          nameEn: "Platform Link Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "复用统一多列站点索引页脚。",
          noteEn: "Consistent dark multi-column footer.",
          bounds: {
            desktop: { topPct: 84, heightPct: 16 },
            mobile: { topPct: 78, heightPct: 22 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://www.chromatic.com/docs/",
      desktopImg: "/catalog/chromatic/pages/docs-desktop.webp",
      mobileImg: "/catalog/chromatic/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅底三栏文档主体",
          nameEn: "Light Docs Overview",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "切回清爽纯白阅读画布，阐述 CI 集成、Storybook/Playwright/Cypress 接入方式。",
          noteEn: "Clean white three-column documentation view detailing CI setup for Storybook, Playwright, and Cypress.",
          bounds: {
            desktop: { topPct: 0, heightPct: 83.23 },
            mobile: { topPct: 0, heightPct: 72.55 }
          }
        },
        {
          index: "02",
          nameZh: "多列文档页脚",
          nameEn: "Docs Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "浅色背景下的完整站点导航与版权署名。",
          noteEn: "Light-mode multi-column sitemap footer closing the documentation section.",
          bounds: {
            desktop: { topPct: 83.23, heightPct: 16.77 },
            mobile: { topPct: 72.55, heightPct: 27.45 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "chromatic-sec-01",
      index: "01",
      nameZh: "深海蓝首屏与视觉测试",
      nameEn: "Dark Hero & Visual Diffs",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/chromatic/sections/01-hero.webp",
      noteZh: "深石板蓝 #141C24 配 64px 标题与高保真组件 Diff 界面截图。",
      noteEn: "Deep #141C24 slate canvas showcasing tight 64px headlines and live UI diff previews."
    },
    {
      id: "chromatic-sec-02",
      index: "02",
      nameZh: "AI 上下文协作界面",
      nameEn: "Agent UI Context Panel",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1050px)",
      img: "/catalog/chromatic/sections/02-context.webp",
      noteZh: "呈现组件状态快照与编码代理自动修复闭环演示。",
      noteEn: "Visualizes component context feeds enabling coding agents to spot and fix visual regressions."
    },
    {
      id: "chromatic-sec-03",
      index: "03",
      nameZh: "自动化评审与对比带",
      nameEn: "PR Review & Compare Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3100px)",
      img: "/catalog/chromatic/sections/03-reviews.webp",
      noteZh: "暗底高亮对比曲线与清晰 PR 审查状态标识。",
      noteEn: "Highlights cross-browser snapshot comparison curves and inline review approvals."
    },
    {
      id: "chromatic-sec-04",
      index: "04",
      nameZh: "低成本扩展与高速跑分",
      nameEn: "Scale & Coverage Section",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5100px)",
      img: "/catalog/chromatic/sections/04-coverage.webp",
      noteZh: "结合简洁图表展示 TurboSnap 节省计算资源与加速效果。",
      noteEn: "Uses crisp charting cards to communicate TurboSnap speedups and test-cost savings."
    },
    {
      id: "chromatic-sec-05",
      index: "05",
      nameZh: "深海蓝多列站点页脚",
      nameEn: "Multi-Column Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 8812px)",
      img: "/catalog/chromatic/sections/05-footer.webp",
      noteZh: "在统一深石板蓝底色上规整排布平台、文档与生态链接。",
      noteEn: "Streamlined multi-column directory resting cleanly on #141C24 slate."
    }
  ],
  measuredColors: [
    {
      roleZh: "深石板蓝全局主底",
      roleEn: "Deep Slate Canvas",
      cssVar: "--bg-canvas",
      hex: "#141C24",
      share: "58%"
    },
    {
      roleZh: "纯白高对比文档与卡片",
      roleEn: "Crisp White Surface",
      cssVar: "--bg-light",
      hex: "#FFFFFF",
      share: "23.2%"
    },
    {
      roleZh: "冰川浅蓝文档底色",
      roleEn: "Ice Tint Surface",
      cssVar: "--bg-ice",
      hex: "#F7FAFD",
      share: "15.3%"
    },
    {
      roleZh: "抬升灰蓝卡片容器",
      roleEn: "Elevated Slate Card",
      cssVar: "--bg-surface",
      hex: "#232A35",
      share: "2%"
    },
    {
      roleZh: "高饱和工程钴蓝主色",
      roleEn: "Chromatic Cobalt Accent",
      cssVar: "--color-accent",
      hex: "#006DEB",
      share: "0.5%"
    },
    {
      roleZh: "柔雾银蓝正文阅读字",
      roleEn: "Muted Silver Ink",
      cssVar: "--text-muted",
      hex: "#B2BECD",
      share: "4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "600",
      lineHeight: "68px",
      tracking: "-1.28px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 64px; font-weight: 600; letter-spacing: -1.28px;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "600",
      lineHeight: "64px",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 600; line-height: 1.33;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.6;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "System Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深色测试差异对比卡",
      targetEn: "Dark Visual Diff Panel",
      radius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #232A35; border: 1px solid rgba(255, 255, 255, 0.1);"
    },
    {
      targetZh: "工程蓝主要行动按钮",
      targetEn: "Primary Cobalt CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      cssSnippet: "border-radius: 6px; background: #006DEB; color: #FFFFFF; padding: 10px 20px;"
    },
    {
      targetZh: "浅底文档指南卡片",
      targetEn: "Ice Docs Callout Card",
      radius: "6px",
      border: "1px solid #D9E5F2",
      shadow: "none",
      cssSnippet: "border-radius: 6px; background: #F7FAFD; border: 1px solid #D9E5F2;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "工程钴蓝主按钮",
      targetEn: "Primary Cobalt Button",
      restBg: "#006DEB",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#0059C1",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #006DEB; color: #FFFFFF; } .cta:hover { background: #0059C1; }"
    },
    {
      targetZh: "暗底描边演示链接",
      targetEn: "Outline Demo Button",
      restBg: "transparent",
      restBorder: "1px solid rgba(255, 255, 255, 0.2)",
      restColor: "#FFFFFF",
      hoverBg: "#232A35",
      hoverBorder: "1px solid #1A85FF",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".btn:hover { background: #232A35; border-color: #1A85FF; }"
    }
  ]
};
