import type { CatalogScrapedData } from "@/core/design-md";

export const metabaseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.metabase.com/",
      desktopImg: "/catalog/metabase/pages/home-desktop.jpg",
      mobileImg: "/catalog/metabase/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "64px 清爽白底顶栏与 50.7K 星标天蓝胶囊键",
          nameEn: "64px Crisp White Header & 50.7K Star Sky-Blue CTA",
          layoutZh: "左蓝色点阵 M 标志 + 居中产品导航 + 右 50.7K 星标与 #509EE3 胶囊键",
          layoutEn: "Left Blue Dot-Grid Mark + Center Links + Right 50.7K Stars & #509EE3 CTA",
          noteZh: "64px 极净纯白顶栏以柔和天蓝 #509EE3 行动钮与高辨识 GitHub 50.7K 星标彰显开源自助 BI 亲和力。",
          noteEn: "Crisp 64px pure white navbar balancing 50.7K GitHub stars with a friendly #509EE3 Metabase sky-blue CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.82 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "60px Lato 居中双色主标与多色柱状 BI 看板首屏",
          nameEn: "60px Lato Dual-Tone Hero & Multi-Series BI Dashboard",
          layoutZh: "浅蓝新版本徽章 + 60px Lato 700 黑灰主标 + 蓝白双 CTA + 完整自助分析看板实景",
          layoutEn: "Ice-Blue New Pill + 60px Lato 700 Black/Slate Hero + Live Stacked-Bar BI Preview",
          noteZh: "居中 60px Lato 700 标题用深炭 #22242B 与冷灰 #71778B 自然突出「verify」，下方以大圆角浅灰细框卡片承载真实多色堆叠柱状图与 Metabot 对话浮卡。",
          noteEn: "Centered 60px Lato 700 headline pairing #22242B charcoal and #71778B muted slate above a real multi-series stacked-bar dashboard and Metabot chat card.",
          bounds: {
            desktop: { topPct: 0.82, heightPct: 16.18 },
            mobile: { topPct: 0.85, heightPct: 17.15 }
          }
        },
        {
          index: "03",
          nameZh: "无代码提问查询器、语义层治理与嵌入式分析区",
          nameEn: "Visual Query Builder, Semantic Layer & Embedded Analytics",
          layoutZh: "浅雾白底交替双栏 + 可交互图表预览",
          layoutEn: "Alternating Fog-White Splits + Interactive Chart Previews",
          noteZh: "拆解面向业务人员的拖拽式自助提问、SQL 原生编辑器与白标客户嵌入式看板。",
          noteEn: "Walks through no-code visual queries, native SQL modeling, and white-label embedded customer dashboards.",
          bounds: {
            desktop: { topPct: 17, heightPct: 36 },
            mobile: { topPct: 18, heightPct: 36 }
          }
        },
        {
          index: "04",
          nameZh: "生态数据源矩阵、客户案例与浅灰收尾页脚",
          nameEn: "Data Source Connectors, Customer Stories & Light Footer",
          layoutZh: "数据源图标墙 + 客户背书卡 + 多栏清爽页脚",
          layoutEn: "Connector Grid + Customer Cards + Multi-Column Light Footer",
          noteZh: "展示 Postgres、Snowflake、BigQuery、DuckDB 等 20+ 数据库接入与开源社区文档页脚。",
          noteEn: "Showcases 20+ database connectors (Postgres, Snowflake, BigQuery, DuckDB) above an approachable multi-column footer.",
          bounds: {
            desktop: { topPct: 53, heightPct: 47 },
            mobile: { topPct: 54, heightPct: 46 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "metabase-sec-01",
      index: "01",
      nameZh: "60px Lato 居中主标与多色自助 BI 看板首屏",
      nameEn: "60px Lato Centered Hero & Live Multi-Series BI Dashboard",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/metabase/sections/hero.jpg",
      noteZh: "#FFFFFF 纯白与极浅冷灰 #F9FAFB 托起标志性 #509EE3 晴天蓝按钮与多彩堆叠柱状数据卡，亲和无压迫感。",
      noteEn: "#FFFFFF canvas and #F9FAFB soft grid framing the signature #509EE3 sky-blue CTA and colorful stacked-bar dashboard."
    },
    {
      id: "metabase-sec-02",
      index: "02",
      nameZh: "语义层验证与可视化拖拽查询区",
      nameEn: "Semantic Layer Verification & Visual Query Builder",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/metabase/sections/features.jpg",
      noteZh: "以柔和 12px 白卡与 #E2E4E9 细描边拆解指标溯源与团队共享探索体验。",
      noteEn: "Uses 12px white cards and #E2E4E9 hairlines to detail governed metric traceability and visual exploration."
    },
    {
      id: "metabase-sec-03",
      index: "03",
      nameZh: "嵌入式分析与多数据源集成展示",
      nameEn: "Embedded Analytics & Data Source Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/metabase/sections/showcase.jpg",
      noteZh: "呈现白标客户分析与开箱即用的云端/自托管部署能力。",
      noteEn: "Highlights white-label customer analytics and turnkey cloud or self-hosted deployment options."
    },
    {
      id: "metabase-sec-04",
      index: "04",
      nameZh: "开源社区与产品导航浅色页脚",
      nameEn: "Open-Source Community & Product Light Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/metabase/sections/footer.jpg",
      noteZh: "收束文档、学习指南、开源仓库、云试用入口与社区论坛。",
      noteEn: "Closes with documentation, Learn guides, open-source links, and cloud trial entry points."
    }
  ],
  measuredColors: [
    { roleZh: "纯净亮白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "60.5%" },
    { roleZh: "极浅冷雾背景面", roleEn: "Soft Cool Fog Surface", cssVar: "--brand-surface", hex: "#F9FAFB", share: "15.2%" },
    { roleZh: "淡灰卡片层次底", roleEn: "Light Gray Panel Surface", cssVar: "--brand-elevated", hex: "#F4F5F7", share: "7.8%" },
    { roleZh: "Metabase 标志天蓝", roleEn: "Metabase Signature Sky Blue", cssVar: "--brand-accent", hex: "#509EE3", share: "6.4%" },
    { roleZh: "深炭黑主标题墨色", roleEn: "Deep Charcoal Headline Ink", cssVar: "--brand-ink", hex: "#22242B", share: "3.6%" },
    { roleZh: "中冷灰辅助正文色", roleEn: "Slate Gray Body Copy", cssVar: "--brand-muted", hex: "#5A6072", share: "3.1%" },
    { roleZh: "温暖图表面板珊瑚与琥珀", roleEn: "Warm Chart Amber & Coral", cssVar: "--brand-chart-amber", hex: "#F9CF48", share: "1.9%" },
    { roleZh: "柔和浅灰卡片细边框", roleEn: "Soft Gray Card Border", cssVar: "--brand-border", hex: "#E2E4E9", share: "1.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lato",
      freeAlternative: "Lato",
      size: "60px",
      weight: "700",
      lineHeight: "66px (1.10)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Lato\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.1; letter-spacing: -0.025em; color: #22242B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Lato",
      freeAlternative: "Lato",
      size: "36px",
      weight: "700",
      lineHeight: "44px (1.22)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Lato\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.22; color: #22242B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Lato",
      freeAlternative: "Lato",
      size: "16px",
      weight: "400",
      lineHeight: "25px (1.56)",
      tracking: "normal",
      cssSnippet: "font-family: \"Lato\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.56; color: #5A6072;"
    },
    {
      level: "SQL & KPI Metrics",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #5A6072;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "天蓝 8px 圆角主按钮（Get started）",
      targetEn: "Sky Blue 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "0 2px 8px rgba(80, 158, 227, 0.25)",
      extra: "background: #509EE3 · color: #FFFFFF · friendly Lato bold",
      cssSnippet: "padding: 12px 22px; border-radius: 8px; background: #509EE3; color: #FFFFFF; font-weight: 700;"
    },
    {
      targetZh: "14px 圆角自助 BI 看板白卡片",
      targetEn: "14px Rounded BI Dashboard Card",
      radius: "14px",
      border: "1px solid #E2E4E9",
      shadow: "0 14px 36px rgba(34, 36, 43, 0.06)",
      extra: "background: #FFFFFF · warm multi-series chart palette",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2E4E9; border-radius: 14px; box-shadow: 0 14px 36px rgba(34,36,43,0.06);"
    },
    {
      targetZh: "冰蓝新特性胶囊徽章",
      targetEn: "Ice-Blue New Release Pill",
      radius: "9999px",
      border: "1px solid #E2E4E9",
      shadow: "none",
      extra: "background: #FFFFFF · #E8F3FC inner New tag",
      cssSnippet: "padding: 4px 12px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #E2E4E9;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "Metabase 天蓝主行动键",
      targetEn: "Metabase Sky Blue Primary CTA",
      restBg: "#509EE3",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#3B8BD4",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".mb-btn-primary { background: #509EE3; color: #FFFFFF; border-radius: 8px; transition: background-color 160ms ease; }\n.mb-btn-primary:hover { background: #3B8BD4; }"
    },
    {
      targetZh: "顶栏白底描边联系键（Talk to sales）",
      targetEn: "Header Outline Button",
      restBg: "#FFFFFF",
      restBorder: "#E2E4E9",
      restColor: "#22242B",
      hoverBg: "#F4F5F7",
      hoverBorder: "#CBD5E1",
      hoverColor: "#0B0B0B",
      transition: "160ms ease",
      cssSnippet: ".mb-btn-outline { background: #FFFFFF; border: 1px solid #E2E4E9; color: #22242B; border-radius: 8px; transition: all 160ms ease; }\n.mb-btn-outline:hover { background: #F4F5F7; border-color: #CBD5E1; }"
    }
  ]
};
