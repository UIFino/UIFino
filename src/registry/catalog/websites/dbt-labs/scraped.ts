import type { CatalogScrapedData } from "@/core/design-md";

export const dbtLabsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.getdbt.com/",
      desktopImg: "/catalog/dbt-labs/pages/home-desktop.webp",
      mobileImg: "/catalog/dbt-labs/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底吸顶顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，左侧橙色 dbt 徽标，居中产品导航，右侧醒目 #FE6703 橙色注册按钮。",
          noteEn: "72px white navigation bar anchored by the orange dbt mark and #FE6703 primary CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.94 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "多色光带首屏与工作台",
          nameEn: "Vibrant Hero & Console Stage",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Console",
          noteZh: "64px Polymath 粗体标题配橙蓝渐变衬底框，凸显现代 AI 就绪数据转换工作台。",
          noteEn: "64px bold headline framing a sleek dark SQL IDE card over a vibrant orange-violet gradient.",
          bounds: {
            desktop: { topPct: 0.94, heightPct: 14.23 },
            mobile: { topPct: 0.65, heightPct: 7.77 }
          }
        },
        {
          index: "03",
          nameZh: "企业客户标志与公告带",
          nameEn: "Logo Strip & Announcement",
          layoutZh: "徽标加横幅",
          layoutEn: "Logos + Banner",
          noteZh: "简洁企业标志墙紧接 #030711 深墨黑生态合并公告横幅。",
          noteEn: "Clean enterprise logo bar paired with a high-contrast #030711 Fivetran + dbt announcement strip.",
          bounds: {
            desktop: { topPct: 15.17, heightPct: 7.1 },
            mobile: { topPct: 8.42, heightPct: 5.72 }
          }
        },
        {
          index: "04",
          nameZh: "SQL 转换与列级血缘演示",
          nameEn: "SQL & Lineage Showcases",
          layoutZh: "左文右图区",
          layoutEn: "Split Demos",
          noteZh: "逐屏拆解 SQL 模型开发、列级血缘追踪与自动化重构三大核心生产力模块。",
          noteEn: "Sequential split demos covering SQL transformations, column-level lineage, and auto-refactoring.",
          bounds: {
            desktop: { topPct: 22.27, heightPct: 25.36 },
            mobile: { topPct: 14.14, heightPct: 19.86 }
          }
        },
        {
          index: "05",
          nameZh: "开放生态与橙蓝高亮带",
          nameEn: "Ecosystem & Color Blocks",
          layoutZh: "撞色加网格",
          layoutEn: "Blocks + Grid",
          noteZh: "穿插 #FF8C00 暖橙与 #062AE0 钴蓝高能色块，展示 IDE 集成与性能提速成果。",
          noteEn: "Bold #FF8C00 amber-orange and #062AE0 cobalt highlight bands spotlighting IDE integrations and ROI.",
          bounds: {
            desktop: { topPct: 47.63, heightPct: 40.37 },
            mobile: { topPct: 34.0, heightPct: 54.0 }
          }
        },
        {
          index: "06",
          nameZh: "深墨黑多栏目录页脚",
          nameEn: "Dark Midnight Sitemap Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "纯黑 #030711 底板配规整产品、文档与社区链接矩阵收尾。",
          noteEn: "Structured #030711 midnight footer organizing platform, docs, and community directories.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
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
      desktopImg: "/catalog/dbt-labs/pages/pricing-desktop.webp",
      mobileImg: "/catalog/dbt-labs/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底吸顶顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，跨路由保持统一白底导航栏。",
          noteEn: "Consistent 72px white navigation bar leading into pricing tiers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.91 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "三档核心套餐与按量附加项",
          nameEn: "Pricing Tiers & Add-Ons",
          layoutZh: "三列细线卡",
          layoutEn: "3-Col Tiers",
          noteZh: "橙色顶线与 #FE6703 按钮突出主力推荐档，下方列出弹性附加包。",
          noteEn: "Crisp pricing cards accented by #FE6703 top rules followed by modular usage add-ons.",
          bounds: {
            desktop: { topPct: 0.91, heightPct: 23.16 },
            mobile: { topPct: 0.61, heightPct: 36.81 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能对账矩阵",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "五列对账表",
          layoutEn: "5-Col Matrix",
          noteZh: "细灰横线分组呈现开发、治理、安全与企业支持差异。",
          noteEn: "Ruled comparison matrix spanning transformation, governance, security, and support tiers.",
          bounds: {
            desktop: { topPct: 24.07, heightPct: 46.21 },
            mobile: { topPct: 37.42, heightPct: 35.36 }
          }
        },
        {
          index: "04",
          nameZh: "产品与安全计费常见问答",
          nameEn: "Product & Billing FAQs",
          layoutZh: "双组折叠表",
          layoutEn: "Dual FAQ Lists",
          noteZh: "拆分为 dbt FAQs 与 Billing/Security FAQs 两组手风琴清单。",
          noteEn: "Two grouped accordion lists covering platform licensing and enterprise security.",
          bounds: {
            desktop: { topPct: 70.28, heightPct: 20.16 },
            mobile: { topPct: 72.78, heightPct: 16.56 }
          }
        },
        {
          index: "05",
          nameZh: "深墨黑多栏目录页脚",
          nameEn: "Dark Midnight Sitemap Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "高度 757px，与首页保持一致的深黑目录页脚。",
          noteEn: "757px #030711 dark footer consistent with the main landing route.",
          bounds: {
            desktop: { topPct: 90.44, heightPct: 9.56 },
            mobile: { topPct: 89.34, heightPct: 10.66 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dbt-labs-sec-01",
      index: "01",
      nameZh: "高能橙紫首屏与 IDE 窗口",
      nameEn: "Hero & Gradient IDE Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/dbt-labs/sections/01-header.webp",
      noteZh: "纯白底配 64px 粗体标题，下方嵌入式暗黑 SQL 控制台叠放于橙紫撞色底板之上。",
      noteEn: "Crisp white hero with 64px bold type anchoring a dark SQL IDE over a vivid orange-violet slab."
    },
    {
      id: "dbt-labs-sec-02",
      index: "02",
      nameZh: "企业客户单色徽标带",
      nameEn: "Customer Logo Strip",
      selector: "<section>",
      bbox: "1440 × 200px (y: 1160px)",
      img: "/catalog/dbt-labs/sections/02-section.webp",
      noteZh: "单色清爽横排主流数据团队标志。",
      noteEn: "Balanced monochrome strip showcasing leading enterprise data teams."
    },
    {
      id: "dbt-labs-sec-03",
      index: "03",
      nameZh: "深黑生态联合公告横幅",
      nameEn: "Dark Ecosystem Announcement",
      selector: "<section>",
      bbox: "1440 × 343px (y: 1360px)",
      img: "/catalog/dbt-labs/sections/03-section.webp",
      noteZh: "高对比 #030711 黑底卡片传达 Fivetran + dbt 生态整合动态。",
      noteEn: "High-contrast #030711 announcement band highlighting the Fivetran + dbt merger."
    },
    {
      id: "dbt-labs-sec-04",
      index: "04",
      nameZh: "核心生产力宣言横条",
      nameEn: "Productivity Headline Band",
      selector: "<section>",
      bbox: "1440 × 204px (y: 1703px)",
      img: "/catalog/dbt-labs/sections/04-section.webp",
      noteZh: "居中 32px 标题高效引出三大工程演示模块。",
      noteEn: "Centered 32px section intro setting up the SQL, lineage, and refactor demos."
    },
    {
      id: "dbt-labs-sec-05",
      index: "05",
      nameZh: "SQL 数据转换演示区",
      nameEn: "SQL Transformation Split",
      selector: "<section>",
      bbox: "1440 × 553px (y: 1907px)",
      img: "/catalog/dbt-labs/sections/05-section.webp",
      noteZh: "左文右码呈现 SQL 模型开发与实时校验体验。",
      noteEn: "Split layout illustrating modular SQL modeling with instant validation feedback."
    },
    {
      id: "dbt-labs-sec-06",
      index: "06",
      nameZh: "列级交互血缘关系图",
      nameEn: "Column-Level Lineage Demo",
      selector: "<section>",
      bbox: "1440 × 591px (y: 2460px)",
      img: "/catalog/dbt-labs/sections/06-section.webp",
      noteZh: "展示跨项目与列级依赖可视化 DAG 拓扑图。",
      noteEn: "Visual DAG showcase mapping cross-project and column-level data lineage."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "65.1%"
    },
    {
      roleZh: "深墨黑对比页脚",
      roleEn: "Midnight Ink & Footer",
      cssVar: "--brand-ink",
      hex: "#030711",
      share: "11.3%"
    },
    {
      roleZh: "标志性群青电光蓝",
      roleEn: "Electric Cobalt Block",
      cssVar: "--brand-cobalt",
      hex: "#062AE0",
      share: "9.3%"
    },
    {
      roleZh: "活力暖橘色块背景",
      roleEn: "Warm Amber Orange Band",
      cssVar: "--brand-orange-band",
      hex: "#FF8C00",
      share: "9.0%"
    },
    {
      roleZh: "琥珀金渐变辅色",
      roleEn: "Amber Highlight Wash",
      cssVar: "--brand-amber",
      hex: "#FFAE00",
      share: "4.3%"
    },
    {
      roleZh: "标志性 dbt 品牌橙",
      roleEn: "Primary dbt Orange CTA",
      cssVar: "--brand-accent",
      hex: "#FE6703",
      share: "0.5%"
    },
    {
      roleZh: "电光紫渐变辅色",
      roleEn: "Violet Accent Wash",
      cssVar: "--brand-violet",
      hex: "#632FF5",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "polymath",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "600",
      lineHeight: "76.8px (1.20)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: #030711;"
    },
    {
      level: "H2 Section",
      detectedFamily: "polymath",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "600",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 600; line-height: 1.2; color: #030711;"
    },
    {
      level: "Body Copy",
      detectedFamily: "polymath-text",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #030711;"
    },
    {
      level: "Code & Eyebrow",
      detectedFamily: "ibm-plex-mono",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 500; line-height: 1.43;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "品牌橙圆角主按钮",
      targetEn: "dbt Orange Primary Button",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · padding: 0 24px",
      cssSnippet: "height: 48px; padding: 0 24px; border-radius: 12px; background: #FE6703; color: #030711; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "细线定价与特性卡片",
      targetEn: "Crisp Hairline Tier Card",
      radius: "12px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 12px;"
    },
    {
      targetZh: "全幅高能橙蓝展示容器",
      targetEn: "Color-Blocked Showcase Frame",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "background: #FF8C00 / #062AE0",
      cssSnippet: "border-radius: 16px; background: #062AE0; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "品牌橙主行动按钮",
      targetEn: "dbt Orange Primary CTA",
      restBg: "#FE6703",
      restBorder: "#FE6703",
      restColor: "#030711",
      hoverBg: "#E55800",
      hoverBorder: "#E55800",
      hoverColor: "#030711",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".dbt-cta { background: #FE6703; color: #030711; border-radius: 12px; transition: background-color 150ms ease; }\n.dbt-cta:hover { background: #E55800; }"
    },
    {
      targetZh: "群青电光蓝次级按钮",
      targetEn: "Cobalt Accent Action",
      restBg: "#062AE0",
      restBorder: "#062AE0",
      restColor: "#FFFFFF",
      hoverBg: "#0522BA",
      hoverBorder: "#0522BA",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".dbt-cobalt { background: #062AE0; color: #FFFFFF; border-radius: 12px; transition: background-color 150ms ease; }\n.dbt-cobalt:hover { background: #0522BA; }"
    }
  ]
};
