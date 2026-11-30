import type { CatalogScrapedData } from "@/core/design-md";

export const dagsterScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://dagster.io/",
      desktopImg: "/catalog/dagster/pages/home-desktop.jpg",
      mobileImg: "/catalog/dagster/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "77px 深梅紫黑顶栏与反白行动键",
          nameEn: "77px Deep Plum-Black Header & Crisp White CTA",
          layoutZh: "深梅紫黑顶栏 + 左 Dagster 徽标 + 右 8px 反白主行动键",
          layoutEn: "Plum-Black Header + Left Dagster Mark + Right White 8px CTA",
          noteZh: "77px 深邃 #06000E 梅紫黑顶栏以极细半透分割线与纯白 #FFFFFF 主行动键构成冷静克制的工程导航。",
          noteEn: "77px #06000E deep plum-black header anchored by a crisp hairline divider and pure #FFFFFF primary CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "64px Articulat 深梅暗夜首屏与数据资产编排实景台",
          nameEn: "64px Articulat Deep Plum Hero & Live Data-Asset Lineage UI",
          layoutZh: "居中暖杏色小眉标 + 64px Articulat 500 居中大标 + 白黑双钮 + 深色 DAG 资产血缘实景",
          layoutEn: "Centered Apricot Eyebrow + 64px Articulat 500 Hero + Dark Asset Lineage UI",
          noteZh: "深梅黑 #06000E / #0F0818 画布中央以 64px Articulat 500 排出「Data your team trusts. AI that runs on it.」，配纯白与细线暗底双按钮，下方展开深邃精密的数据资产依赖图与 Freshness Failure 实时告警面板。",
          noteEn: "Deep #06000E/#0F0818 plum-black canvas centering 64px Articulat 500 typography above white/dark dual CTAs and an authentic dark-mode data asset lineage graph.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 16.01 },
            mobile: { topPct: 0.87, heightPct: 17.13 }
          }
        },
        {
          index: "03",
          nameZh: "软件定义资产（SDA）、全链路可观测与 AI 数据编排",
          nameEn: "Software-Defined Assets, Lineage Observability & AI Orchestration",
          layoutZh: "深梅紫黑与冰灰白交替模块 + 拓扑图解",
          layoutEn: "Plum-Black & Cool-Light Modular Splits + Asset Graphs",
          noteZh: "展示以数据资产为中心而非脆弱任务脚本的现代化编排、状态监测与测试沙盒能力。",
          noteEn: "Details asset-centric orchestration, continuous freshness checks, and branch deployment testing.",
          bounds: {
            desktop: { topPct: 17, heightPct: 45 },
            mobile: { topPct: 18, heightPct: 45 }
          }
        },
        {
          index: "04",
          nameZh: "企业案例、开源生态与深梅黑页脚",
          nameEn: "Enterprise Stories, Open-Source Ecosystem & Dark Footer",
          layoutZh: "客户背书 + 转化区 + 多栏深梅黑页脚",
          layoutEn: "Customer Proof + CTA Band + Multi-Column Dark Footer",
          noteZh: "收束 Dagster+ 云托管、开源仓库、集成目录、文档中心与工程博客。",
          noteEn: "Closes with Dagster+ cloud links, open-source repo, integrations directory, docs, and engineering blog.",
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
      id: "dagster-sec-01",
      index: "01",
      nameZh: "64px Articulat 深梅黑首屏与数据资产血缘实景",
      nameEn: "64px Articulat Deep Plum Hero & Asset Lineage UI",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/dagster/sections/hero.jpg",
      noteZh: "#06000E 深邃梅紫黑底板配 64px Articulat 居中白标、暖杏 #FACD96 微点缀与真实暗黑数据资产拓扑控制台。",
      noteEn: "#06000E plum-black canvas pairing centered 64px Articulat headlines, subtle #FACD96 apricot metadata, and a real dark asset-lineage console."
    },
    {
      id: "dagster-sec-02",
      index: "02",
      nameZh: "资产化数据编排与实时新鲜度监测模块",
      nameEn: "Asset-Centric Orchestration & Freshness Monitoring",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/dagster/sections/features.jpg",
      noteZh: "清晰拆解数据生产、转换到 AI 消费全链路的依赖血缘与自动容错机制。",
      noteEn: "Breaks down end-to-end dependency lineage and automated recovery from ingestion to AI consumption."
    },
    {
      id: "dagster-sec-03",
      index: "03",
      nameZh: "跨栈工具集成与 Dagster+ 企业云展示",
      nameEn: "Modern Stack Integrations & Dagster+ Cloud",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/dagster/sections/showcase.jpg",
      noteZh: "以 #EEF2F6 冰灰白与深梅黑交替区块凸显 dbt、Spark、Snowflake、Python 生态协同。",
      noteEn: "Alternates #EEF2F6 crisp light bands with deep plum-black to showcase dbt, Spark, Snowflake, and Python integrations."
    },
    {
      id: "dagster-sec-04",
      index: "04",
      nameZh: "深梅黑多栏开发者导航页脚",
      nameEn: "Deep Plum-Black Developer Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/dagster/sections/footer.jpg",
      noteZh: "在 #06000E 暗底上汇总文档、Dagster University、社区 Slack 与企业安全认证。",
      noteEn: "Indexes documentation, Dagster University, Slack community, and security links on #06000E."
    }
  ],
  measuredColors: [
    { roleZh: "深梅紫黑主画布", roleEn: "Deep Plum-Black Canvas", cssVar: "--brand-canvas", hex: "#06000E", share: "48.0%" },
    { roleZh: "暗紫罗兰次级面板", roleEn: "Dark Plum Card Surface", cssVar: "--brand-surface", hex: "#0F0818", share: "18.2%" },
    { roleZh: "浮层紫炭控制台底", roleEn: "Elevated Plum Console Surface", cssVar: "--brand-elevated", hex: "#140C20", share: "10.5%" },
    { roleZh: "冰灰白对比叙事段", roleEn: "Cool Light Contrast Band", cssVar: "--brand-light-band", hex: "#EEF2F6", share: "8.8%" },
    { roleZh: "纯白高对比主字与主钮", roleEn: "Pure White Ink & Primary CTA", cssVar: "--brand-ink", hex: "#FFFFFF", share: "5.5%" },
    { roleZh: "暖杏金微标强调色", roleEn: "Warm Apricot Eyebrow Accent", cssVar: "--brand-apricot", hex: "#FACD96", share: "3.4%" },
    { roleZh: "深紫品牌点缀底", roleEn: "Deep Violet Brand Accent", cssVar: "--brand-accent", hex: "#4F43DD", share: "3.1%" },
    { roleZh: "微透紫灰结构细框", roleEn: "Subtle Plum Hairline Border", cssVar: "--brand-border", hex: "#2A1F3D", share: "2.5%" }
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
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #C6BED6;"
    },
    {
      level: "Asset Lineage & Eyebrow",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.06em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.06em; color: #FACD96;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白反色 8px 主行动键（Talk to sales）",
      targetEn: "Pure White 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #FFFFFF · color: #06000E · high-contrast minimal precision",
      cssSnippet: "padding: 10px 20px; border-radius: 8px; background: #FFFFFF; color: #06000E; font-weight: 500;"
    },
    {
      targetZh: "深梅细框 8px 次级按钮（Start for free）",
      targetEn: "Dark-Bordered 8px Secondary CTA",
      radius: "8px",
      border: "1px solid #2A1F3D",
      shadow: "none",
      extra: "background: #140C20 · color: #FFFFFF",
      cssSnippet: "padding: 10px 20px; border-radius: 8px; background: #140C20; border: 1px solid #2A1F3D; color: #FFFFFF;"
    },
    {
      targetZh: "暗夜数据资产血缘画布框",
      targetEn: "Dark Data Asset Lineage Frame",
      radius: "12px",
      border: "1px solid #2A1F3D",
      shadow: "0 18px 48px rgba(0, 0, 0, 0.55)",
      extra: "background: #0F0818 · crisp DAG nodes and freshness badges",
      cssSnippet: "background: #0F0818; border: 1px solid #2A1F3D; border-radius: 12px; box-shadow: 0 18px 48px rgba(0,0,0,0.55);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白反色主行动键",
      targetEn: "Pure White Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#06000E",
      hoverBg: "#EAE4F5",
      hoverBorder: "transparent",
      hoverColor: "#06000E",
      transition: "150ms ease",
      cssSnippet: ".dg-btn-primary { background: #FFFFFF; color: #06000E; border-radius: 8px; transition: background-color 150ms ease; }\n.dg-btn-primary:hover { background: #EAE4F5; }"
    },
    {
      targetZh: "深梅细框次级行动键",
      targetEn: "Deep Plum Bordered Secondary CTA",
      restBg: "#140C20",
      restBorder: "#2A1F3D",
      restColor: "#FFFFFF",
      hoverBg: "#1E1330",
      hoverBorder: "#4F43DD",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".dg-btn-secondary { background: #140C20; border: 1px solid #2A1F3D; color: #FFFFFF; border-radius: 8px; transition: all 150ms ease; }\n.dg-btn-secondary:hover { background: #1E1330; border-color: #4F43DD; }"
    }
  ]
};
