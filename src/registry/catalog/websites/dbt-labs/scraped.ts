import type { CatalogScrapedData } from "@/core/design-md";

export const dbtLabsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.getdbt.com/",
      desktopImg: "/catalog/dbt-labs/pages/home-desktop.jpg",
      mobileImg: "/catalog/dbt-labs/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "紫橙渐变通告条与 91px 纯白顶栏",
          nameEn: "Violet-Orange Banner & 91px White Header",
          layoutZh: "紫橙渐变公告带 + 纯白顶栏 + 活力橙圆角 Book a demo 按钮",
          layoutEn: "Violet-Orange Strip + White Header + Vibrant Orange CTA",
          noteZh: "顶部 #632FF5 渐过渡至 #FF6900 暖橙通告带，下方纯白导航配黑框 Get started 与标志性 dbt 橙色 Book a demo 按钮。",
          noteEn: "Top #632FF5-to-#FF6900 announcement gradient above a crisp white header pairing an outlined Get started and vibrant orange Book a demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.29 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "64px Polymath 居中主标、橙色主钮与 Fivetran 联合深海暗带",
          nameEn: "64px Polymath Centered Hero, Orange CTA & Dark Fivetran Band",
          layoutZh: "纯白居中 64px Polymath 600 主标 + 活力橙主按钮 + 彩色客户墙 + 深海黑联合横幅",
          layoutEn: "Centered 64px Polymath 600 Hero + Orange CTA + Logos + Obsidian Banner",
          noteZh: "大留白纯白首屏居中 64px Polymath 600 粗体大标与 #FF6900 圆角行动键，下方以原色企业徽标墙平滑切入 #030711 深蓝黑 Fivetran + dbt Labs 联合展示段。",
          noteEn: "Generous white hero centering a 64px Polymath 600 headline and #FF6900 CTA above full-color customer logos and an #030711 obsidian showcase band.",
          bounds: {
            desktop: { topPct: 1.29, heightPct: 16.71 },
            mobile: { topPct: 0.9, heightPct: 18.1 }
          }
        },
        {
          index: "03",
          nameZh: "SQL 数据变换、血缘追踪与企业级治理矩阵",
          nameEn: "SQL Transformation, Data Lineage & Governance Matrix",
          layoutZh: "深浅交替工程区块 + 血缘 DAG 架构图解",
          layoutEn: "Alternating Light/Dark Engineering Bands + Lineage DAG",
          noteZh: "展示 SQL 建模、实时校验、语义层与跨云数据管道的状态化治理能力。",
          noteEn: "Demonstrates SQL-based transformation, real-time validation, semantic layers, and stateful pipeline orchestration.",
          bounds: {
            desktop: { topPct: 18, heightPct: 44 },
            mobile: { topPct: 19, heightPct: 44 }
          }
        },
        {
          index: "04",
          nameZh: "全球社区背书、资源中心与深蓝黑页脚",
          nameEn: "Community Proof, Resources & Obsidian Footer",
          layoutZh: "客户案例卡片 + 转化横幅 + 多栏深色页脚",
          layoutEn: "Customer Proof + CTA Band + Multi-Column Dark Footer",
          noteZh: "以深海黑 #030711 页脚收束 dbt Cloud、开源核心、文档中心、Coalesce 大会与社区入口。",
          noteEn: "Closes in an #030711 obsidian footer linking dbt Cloud, open-source core, docs, and community events.",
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
      url: "https://www.getdbt.com/pricing",
      desktopImg: "/catalog/dbt-labs/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/dbt-labs/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "通告条 + 纯白导航栏 + 橙色行动键",
          layoutEn: "Banner + White Header + Orange CTA",
          noteZh: "91px 顶栏承接产品导航、免费注册与企业演示预约。",
          noteEn: "91px header housing navigation links, free starter sign-up, and demo booking.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.17 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "Developer / Starter / Enterprise 分层报价卡",
          nameEn: "Developer / Starter / Enterprise Pricing Tier Cards",
          layoutZh: "三档清晰报价卡 + 活力橙重点标注",
          layoutEn: "3-Tier Pricing Cards + Orange Highlights",
          noteZh: "清晰呈现单人开发者免费版、团队按席位计费与企业级多环境隔离部署报价。",
          noteEn: "Contrasts free Developer, per-seat Starter, and multi-tenant Enterprise pricing plans.",
          bounds: {
            desktop: { topPct: 1.17, heightPct: 43.83 },
            mobile: { topPct: 0.9, heightPct: 45.1 }
          }
        },
        {
          index: "03",
          nameZh: "全量治理能力对照表、FAQ 与深色页脚",
          nameEn: "Governance Feature Comparison Matrix, FAQ & Footer",
          layoutZh: "对比表格 + 常见问题 + 多栏页脚",
          layoutEn: "Comparison Matrix + FAQ + Footer",
          noteZh: "详列 dbt Mesh、语义层 API、SOC 2 / HIPAA 安全合规及页脚导航。",
          noteEn: "Details dbt Mesh, Semantic Layer APIs, and SOC 2/HIPAA compliance above the footer.",
          bounds: {
            desktop: { topPct: 45, heightPct: 55 },
            mobile: { topPct: 46, heightPct: 54 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dbt-labs-sec-01",
      index: "01",
      nameZh: "64px Polymath 居中主标与活力橙行动首屏",
      nameEn: "64px Polymath Centered Hero & Vibrant Orange CTA",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/dbt-labs/sections/hero.jpg",
      noteZh: "#FFFFFF 纯白大留白居中 64px Polymath 600 主标题与标志性 #FF6900 橙色按钮，上下以紫橙渐变带与 #030711 深蓝黑块形成高反差夹心节奏。",
      noteEn: "#FFFFFF generous hero centering 64px Polymath 600 and #FF6900 orange CTAs framed between the violet-orange banner and #030711 obsidian band."
    },
    {
      id: "dbt-labs-sec-02",
      index: "02",
      nameZh: "SQL 变换引擎与状态化数据校验段",
      nameEn: "SQL Transformation Engine & Stateful Validation",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1831px)",
      img: "/catalog/dbt-labs/sections/features.jpg",
      noteZh: "以清晰卡片结构呈现数据血缘、自动化测试与生产级管道部署能力。",
      noteEn: "Presents data lineage, automated testing, and production pipeline deployment in structured cards."
    },
    {
      id: "dbt-labs-sec-03",
      index: "03",
      nameZh: "跨云数据生态与企业治理展示",
      nameEn: "Cloud Data Ecosystem & Enterprise Governance",
      selector: "<section>",
      bbox: "1440 × 760px (y: 3944px)",
      img: "/catalog/dbt-labs/sections/showcase.jpg",
      noteZh: "展示与 Snowflake、Databricks、BigQuery 等现代数据栈的无缝协同。",
      noteEn: "Showcases native interoperability across Snowflake, Databricks, BigQuery, and AI-ready workflows."
    },
    {
      id: "dbt-labs-sec-04",
      index: "04",
      nameZh: "深海黑企业与社区导航页脚",
      nameEn: "Obsidian Enterprise & Community Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 6382px)",
      img: "/catalog/dbt-labs/sections/footer.jpg",
      noteZh: "在 #030711 深蓝黑底板上汇总文档、认证体系、社区资源与法律合规。",
      noteEn: "Summarizes documentation, certification, community channels, and trust links on #030711 obsidian."
    }
  ],
  measuredColors: [
    { roleZh: "纯净亮白主画布", roleEn: "Pure Bright White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "54.0%" },
    { roleZh: "深海黑高反差区块", roleEn: "Obsidian Navy Contrast Band", cssVar: "--brand-obsidian", hex: "#030711", share: "21.5%" },
    { roleZh: "dbt 标志活力橙", roleEn: "dbt Signature Vibrant Orange", cssVar: "--brand-accent", hex: "#FF6900", share: "7.8%" },
    { roleZh: "电光紫公告强调色", roleEn: "Electric Violet Banner Accent", cssVar: "--brand-violet", hex: "#632FF5", share: "4.6%" },
    { roleZh: "极浅灰次级容器面", roleEn: "Light Cool Gray Surface", cssVar: "--brand-surface", hex: "#F9FAFB", share: "4.2%" },
    { roleZh: "深岩灰正文主墨色", roleEn: "Deep Slate Body Ink", cssVar: "--brand-ink", hex: "#1E2939", share: "3.4%" },
    { roleZh: "柔和浅灰细描边线", roleEn: "Soft Hairline Border", cssVar: "--brand-border", hex: "#E5E7EB", share: "2.6%" },
    { roleZh: "琥珀暖橙辅助点缀", roleEn: "Warm Amber Secondary Accent", cssVar: "--brand-amber", hex: "#FFAE00", share: "1.9%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "polymath",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "600",
      lineHeight: "70px (1.09)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 600; line-height: 1.09; letter-spacing: -0.025em; color: #030711;"
    },
    {
      level: "H2 Section",
      detectedFamily: "polymath",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "600",
      lineHeight: "48px (1.20)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 600; line-height: 1.2; color: #030711;"
    },
    {
      level: "Body Copy",
      detectedFamily: "polymath-text",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "25px (1.56)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.56; color: #1E2939;"
    },
    {
      level: "SQL & Lineage Tags",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #1E2939;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "活力橙 10px 圆角主按钮（Get started with dbt）",
      targetEn: "Vibrant Orange 10px Primary CTA",
      radius: "10px",
      border: "none",
      shadow: "none",
      extra: "background: #FF6900 · color: #030711 / #FFFFFF · crisp geometric weight",
      cssSnippet: "padding: 12px 24px; border-radius: 10px; background: #FF6900; color: #030711; font-weight: 600;"
    },
    {
      targetZh: "细黑描边 10px 次级按钮（Get started）",
      targetEn: "Dark-Bordered 10px Secondary Button",
      radius: "10px",
      border: "1px solid #030711",
      shadow: "none",
      extra: "background: #FFFFFF · color: #030711",
      cssSnippet: "padding: 10px 20px; border-radius: 10px; background: #FFFFFF; border: 1px solid #030711; color: #030711;"
    },
    {
      targetZh: "深海黑橙边联合胶囊徽章",
      targetEn: "Obsidian Orange-Bordered Alliance Pill",
      radius: "9999px",
      border: "1px solid #FF6900",
      shadow: "none",
      extra: "background: #030711 · high-contrast co-branding lockup",
      cssSnippet: "padding: 10px 22px; border-radius: 9999px; background: #030711; border: 1px solid #FF6900; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "dbt 活力橙主行动键",
      targetEn: "dbt Orange Primary CTA",
      restBg: "#FF6900",
      restBorder: "transparent",
      restColor: "#030711",
      hoverBg: "#E65E00",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".dbt-btn-primary { background: #FF6900; color: #030711; border-radius: 10px; transition: all 150ms ease; }\n.dbt-btn-primary:hover { background: #E65E00; color: #FFFFFF; }"
    },
    {
      targetZh: "纯白黑框次级按钮",
      targetEn: "White Outlined Header CTA",
      restBg: "#FFFFFF",
      restBorder: "#030711",
      restColor: "#030711",
      hoverBg: "#030711",
      hoverBorder: "#030711",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".dbt-btn-outline { background: #FFFFFF; border: 1px solid #030711; color: #030711; border-radius: 10px; transition: all 150ms ease; }\n.dbt-btn-outline:hover { background: #030711; color: #FFFFFF; }"
    }
  ]
};
