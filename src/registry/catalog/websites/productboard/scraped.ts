import type { CatalogScrapedData } from "@/core/design-md";

export const productboardScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1180px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.productboard.com/",
      desktopImg: "/catalog/productboard/pages/home-desktop.jpg",
      mobileImg: "/catalog/productboard/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "曜黑顶部导航栏",
          nameEn: "Dark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 84px（移动 74px），左侧三色几何徽标与站名，中部导航菜单，右侧紫晶演示按钮。",
          noteEn: "84px desktop / 74px mobile bar uniting the geometric mark, concise menus, and violet demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "首屏与看板预览",
          nameEn: "Hero & Dashboard",
          layoutZh: "居中大标题",
          layoutEn: "Hero + App UI",
          noteZh: "80px 紧凑大标题叠加暗黑产品数据看板与世界五百强客户徽标带。",
          noteEn: "Tight 80px display headline above a dark analytics console and Fortune 500 trust logos.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 15.17 },
            mobile: { topPct: 0.49, heightPct: 9.22 }
          }
        },
        {
          index: "03",
          nameZh: "客户原声引用带",
          nameEn: "Customer Quote Band",
          layoutZh: "居中大引文",
          layoutEn: "Pull Quote",
          noteZh: "以简洁排版呈现核心产品负责人关于决策洞察与结果衡量的证言。",
          noteEn: "Focused editorial quote validating clearer prioritization and measurable shipping outcomes.",
          bounds: {
            desktop: { topPct: 15.81, heightPct: 5.18 },
            mobile: { topPct: 9.71, heightPct: 3.76 }
          }
        },
        {
          index: "04",
          nameZh: "核心痛点对仗标语",
          nameEn: "Editorial Split Copy",
          layoutZh: "错位大字带",
          layoutEn: "Split Display",
          noteZh: "高反差错位大字对比快速交付与做对产品之间的战略抉择。",
          noteEn: "Bold typographic counterpoint contrasting shipping speed against building the right thing.",
          bounds: {
            desktop: { topPct: 20.99, heightPct: 5.42 },
            mobile: { topPct: 13.47, heightPct: 2.52 }
          }
        },
        {
          index: "05",
          nameZh: "决策闭环总览区",
          nameEn: "Lifecycle Overview",
          layoutZh: "居中引导区",
          layoutEn: "Overview Band",
          noteZh: "引入从客户反馈收集到发布后复盘的完整智能体产品管理链路。",
          noteEn: "Concise transition framing end-to-end decision management from feedback to outcomes.",
          bounds: {
            desktop: { topPct: 26.41, heightPct: 5.09 },
            mobile: { topPct: 15.99, heightPct: 5.04 }
          }
        },
        {
          index: "06",
          nameZh: "暗色产品模块矩阵",
          nameEn: "Deep Feature Modules",
          layoutZh: "交替图文卡",
          layoutEn: "Feature Stack",
          noteZh: "细线框暗黑卡片层层展开路线图评分、营收关联、AI 洞察与协作视窗。",
          noteEn: "Hairline-bordered dark cards showcasing scoring, revenue context, and AI workflow mockups.",
          bounds: {
            desktop: { topPct: 31.5, heightPct: 26.41 },
            mobile: { topPct: 21.03, heightPct: 29.26 }
          }
        },
        {
          index: "07",
          nameZh: "团队统一认知视窗",
          nameEn: "Shared Team Context",
          layoutZh: "双栏图文带",
          layoutEn: "Context Band",
          noteZh: "演示研发、设计与产品智能体如何共享同一份实时需求与用户证据。",
          noteEn: "Two-column preview explaining shared context across human makers and product agents.",
          bounds: {
            desktop: { topPct: 57.91, heightPct: 10.33 },
            mobile: { topPct: 50.29, heightPct: 7.75 }
          }
        },
        {
          index: "08",
          nameZh: "企业治理与页脚",
          nameEn: "Governance & Footer",
          layoutZh: "治理加页脚",
          layoutEn: "Gov + Footer",
          noteZh: "汇聚企业级 AI 治理、安全合规、底部召唤横幅与完整多列站点页脚。",
          noteEn: "Enterprise governance highlights leading into a closing conversion banner and full footer.",
          bounds: {
            desktop: { topPct: 68.24, heightPct: 31.76 },
            mobile: { topPct: 58.04, heightPct: 41.96 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.productboard.com/pricing/",
      desktopImg: "/catalog/productboard/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/productboard/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面 84px、移动 74px，保持全站统一的曜黑导航结构。",
          noteEn: "Shared 84px desktop / 74px mobile obsidian header maintaining seamless orientation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.89 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "定价主视觉与套餐",
          nameEn: "Pricing Tiers Band",
          layoutZh: "多列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "高对比暗黑套餐卡列出个人试用、团队协作与企业方案核心权益与紫晶按钮。",
          noteEn: "Structured dark tier cards clearly differentiating starter, growth, and enterprise plans.",
          bounds: {
            desktop: { topPct: 0.89, heightPct: 21.11 },
            mobile: { topPct: 0.58, heightPct: 20.92 }
          }
        },
        {
          index: "03",
          nameZh: "全量权益对比矩阵",
          nameEn: "Comparison Matrix",
          layoutZh: "分组对比表",
          layoutEn: "Feature Table",
          noteZh: "清晰细线分隔各模块功能勾选、AI 调用额度与企业安全治理能力。",
          noteEn: "Grouped dark comparison matrix listing module checks, AI limits, and compliance controls.",
          bounds: {
            desktop: { topPct: 22.0, heightPct: 48.0 },
            mobile: { topPct: 21.5, heightPct: 49.0 }
          }
        },
        {
          index: "04",
          nameZh: "客户口碑与常见问答",
          nameEn: "Proof & Pricing FAQ",
          layoutZh: "引文加问答",
          layoutEn: "Quotes + FAQ",
          noteZh: "搭配客户高层证言与简洁暗黑手风琴解答席位、账单与安全疑问。",
          noteEn: "Executive customer proof followed by clean FAQ disclosures on seats and billing.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 21.0 },
            mobile: { topPct: 70.5, heightPct: 19.0 }
          }
        },
        {
          index: "05",
          nameZh: "多列导航页脚",
          nameEn: "Global Footer",
          layoutZh: "多列导航尾",
          layoutEn: "Multi-Col Foot",
          noteZh: "规范收束于产品、资源、客户与法律合规多列索引。",
          noteEn: "Balanced multi-column footer linking product suites, docs, and legal policies.",
          bounds: {
            desktop: { topPct: 91.0, heightPct: 9.0 },
            mobile: { topPct: 89.5, heightPct: 10.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "productboard-sec-01",
      index: "01",
      nameZh: "曜黑顶部导航栏",
      nameEn: "Dark Top Header",
      selector: "<header>",
      bbox: "1440 × 84px (y: 0px)",
      img: "/catalog/productboard/sections/01-header.webp",
      noteZh: "高 84px，简洁菜单与电紫主转化按钮对比鲜明。",
      noteEn: "84px obsidian top bar pairing concise navigation with an electric violet demo CTA."
    },
    {
      id: "productboard-sec-02",
      index: "02",
      nameZh: "首屏与看板预览",
      nameEn: "Hero & App Dashboard",
      selector: "<section>",
      bbox: "1440 × 840px (y: 84px)",
      img: "/catalog/productboard/sections/02-section.webp",
      noteZh: "80px 紧排大标题搭配高质感暗黑产品分析看板。",
      noteEn: "Tight 80px display typography introducing a rich dark product analytics interface."
    },
    {
      id: "productboard-sec-03",
      index: "03",
      nameZh: "客户原声大引文",
      nameEn: "Customer Pull Quote",
      selector: "<section>",
      bbox: "1440 × 683px (y: 2087px)",
      img: "/catalog/productboard/sections/03-section.webp",
      noteZh: "大字号证言配合宽敞留白增强企业级可信度。",
      noteEn: "Clean typographic quote band reinforcing strategic impact with generous negative space."
    },
    {
      id: "productboard-sec-04",
      index: "04",
      nameZh: "战略痛点错位字标",
      nameEn: "Split Display Copy",
      selector: "<section>",
      bbox: "1440 × 716px (y: 2770px)",
      img: "/catalog/productboard/sections/04-section.webp",
      noteZh: "极具张力的黑白灰错位排版凸显做对产品命题。",
      noteEn: "High-contrast staggered display type dramatizing focus over sheer shipping velocity."
    },
    {
      id: "productboard-sec-05",
      index: "05",
      nameZh: "决策链路总览标题",
      nameEn: "Decision Flow Intro",
      selector: "<section>",
      bbox: "1440 × 672px (y: 3486px)",
      img: "/catalog/productboard/sections/05-section.webp",
      noteZh: "简洁居中结构引出后续深色模块演示卡片。",
      noteEn: "Clean centered header bridging narrative framing into deep product module demos."
    },
    {
      id: "productboard-sec-06",
      index: "06",
      nameZh: "产品赌注洞察卡片",
      nameEn: "Product Bets Feature",
      selector: "<div>",
      bbox: "1440 × 840px (y: 4158px)",
      img: "/catalog/productboard/sections/06-div.webp",
      noteZh: "细线框暗黑卡面清晰展示紫晶图表与营收指标。",
      noteEn: "Hairline-framed dark feature band pairing narrative proof with violet chart visuals."
    }
  ],
  measuredColors: [
    {
      roleZh: "曜黑主画布",
      roleEn: "Obsidian Canvas",
      cssVar: "--bg-canvas",
      hex: "#0B0A10",
      share: "77.4%"
    },
    {
      roleZh: "暗紫卡片面",
      roleEn: "Dark Surface",
      cssVar: "--bg-surface",
      hex: "#121117",
      share: "13.2%"
    },
    {
      roleZh: "深黑对比带",
      roleEn: "Deep Anchor Black",
      cssVar: "--bg-black",
      hex: "#000000",
      share: "9.1%"
    },
    {
      roleZh: "电紫主按钮色",
      roleEn: "Primary Violet CTA",
      cssVar: "--accent-violet",
      hex: "#8629D9",
      share: "0.5%"
    },
    {
      roleZh: "亮紫高光色",
      roleEn: "Highlight Violet",
      cssVar: "--accent-bright",
      hex: "#9C46F1",
      share: "0.5%"
    },
    {
      roleZh: "暖象牙主字色",
      roleEn: "Primary Ivory Ink",
      cssVar: "--text-ivory",
      hex: "#FAF9F6",
      share: "text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Mona Sans",
      freeAlternative: "Geist",
      size: "80px",
      weight: "640",
      lineHeight: "80px",
      tracking: "-0.035em",
      cssSnippet: "font: 600 80px/80px 'Geist', sans-serif; letter-spacing: -0.035em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Mona Sans",
      freeAlternative: "Geist",
      size: "45px",
      weight: "640",
      lineHeight: "46.8px",
      tracking: "-0.03em",
      cssSnippet: "font: 600 45px/1.04 'Geist', sans-serif; letter-spacing: -0.03em;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "14px",
      weight: "400",
      lineHeight: "21px",
      tracking: "0em",
      cssSnippet: "font: 400 14px/21px 'Geist', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "600",
      lineHeight: "12px",
      tracking: "0em",
      cssSnippet: "font: 600 12px/12px 'Geist Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电紫主操作按钮",
      targetEn: "Primary Violet Button",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 32px; padding: 0 12px",
      cssSnippet: "height: 32px; padding: 0 12px; border-radius: 8px; background: #8629D9;"
    },
    {
      targetZh: "暗黑细线功能卡",
      targetEn: "Dark Feature Card",
      radius: "12px",
      border: "1px solid rgba(241, 239, 234, 0.16)",
      shadow: "none",
      extra: "background: #121117",
      cssSnippet: "border: 1px solid rgba(241, 239, 234, 0.16); border-radius: 12px; background: #121117;"
    },
    {
      targetZh: "接口元数据标签",
      targetEn: "Mono Endpoint Tag",
      radius: "6px",
      border: "1px solid #2E2B3B",
      shadow: "none",
      extra: "color: #DBBDF6",
      cssSnippet: "color: #DBBDF6; border: 1px solid #2E2B3B; border-radius: 6px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电紫演示主按钮",
      targetEn: "Demo CTA Button",
      restBg: "#8629D9",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#9C46F1",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.2s ease",
      cssSnippet: ".cta-demo:hover { background: #9C46F1; }"
    },
    {
      targetZh: "暗色特性卡片",
      targetEn: "Feature Card Frame",
      restBg: "#121117",
      restBorder: "1px solid rgba(241, 239, 234, 0.16)",
      restColor: "#FAF9F6",
      hoverBg: "#1C1A24",
      hoverBorder: "1px solid #9C46F1",
      hoverColor: "#FFFFFF",
      transition: "border-color 0.2s ease, background-color 0.2s ease",
      cssSnippet: ".feature-card:hover { background: #1C1A24; border-color: #9C46F1; }"
    }
  ]
};
