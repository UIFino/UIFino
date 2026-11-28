import type { CatalogScrapedData } from "@/core/design-md";

export const perplexityScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.perplexity.ai/",
      desktopImg: "/catalog/perplexity/pages/home-desktop.jpg",
      mobileImg: "/catalog/perplexity/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 64px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 64px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 7.11
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
            }
          }
        },
        {
          index: "02",
          nameZh: "核心首屏与视觉焦点",
          nameEn: "Primary Hero & Visual Anchor",
          layoutZh: "大字号主标题 + 行动按钮 + 产品实景",
          layoutEn: "Hero Headline + CTA + Visual",
          noteZh: "首屏以高对比标题层次、精炼副标题与高辨识产品界面/视觉焦点确立全站基调。",
          noteEn: "Establishes brand hierarchy with display typography, concise value copy, and product showcase.",
          bounds: {
            desktop: {
              topPct: 7.11,
              heightPct: 22.29
            },
            mobile: {
              topPct: 7.58,
              heightPct: 22.18
            }
          }
        },
        {
          index: "03",
          nameZh: "核心能力展示与交互卡片",
          nameEn: "Core Capabilities & Interactive Cards",
          layoutZh: "结构化特性网格与实时预览",
          layoutEn: "Feature Grid & Live Preview",
          noteZh: "通过规整网格卡片、实时产品画面与克制细线边界展示核心工作流。",
          noteEn: "Presents core workflows through structured grids, crisp hairlines, and live UI frames.",
          bounds: {
            desktop: {
              topPct: 29.4,
              heightPct: 26.01
            },
            mobile: {
              topPct: 29.76,
              heightPct: 25.88
            }
          }
        },
        {
          index: "04",
          nameZh: "深度架构、生态集成与客户验证",
          nameEn: "Architecture, Ecosystem & Social Proof",
          layoutZh: "客户徽标墙 + 技术细节模块",
          layoutEn: "Logo Proof + Deep-Dive Modules",
          noteZh: "结合标杆客户背书、技术性能对照或集成矩阵巩固产品信任度。",
          noteEn: "Combines customer logos, architectural detail, and ecosystem integrations.",
          bounds: {
            desktop: {
              topPct: 55.41,
              heightPct: 22.29
            },
            mobile: {
              topPct: 55.64,
              heightPct: 22.18
            }
          }
        },
        {
          index: "05",
          nameZh: "底部转化收口与多列目录页脚",
          nameEn: "Closing CTA & Multi-Column Footer",
          layoutZh: "收尾行动条 + 站点地图页脚",
          layoutEn: "Closing Banner + Sitemap Footer",
          noteZh: "以统一转化横幅衔接多列站点地图、法律声明与品牌收口。",
          noteEn: "Pairs a closing CTA band with a clean multi-column sitemap footer.",
          bounds: {
            desktop: {
              topPct: 77.7,
              heightPct: 22.3
            },
            mobile: {
              topPct: 77.82,
              heightPct: 22.18
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/automations",
      url: "https://www.perplexity.ai/automations",
      desktopImg: "/catalog/perplexity/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/perplexity/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 64px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 64px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 7.11
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /automations 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /automations.",
          bounds: {
            desktop: {
              topPct: 7.11,
              heightPct: 79.89
            },
            mobile: {
              topPct: 7.58,
              heightPct: 79.48
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "多列链接与版权收口",
          layoutEn: "Multi-Column Footer",
          noteZh: "延续首页统一页脚架构与次级导航。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 87,
              heightPct: 13
            },
            mobile: {
              topPct: 87.06,
              heightPct: 12.94
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新动态",
      titleEn: "Changelog",
      path: "/artifacts",
      url: "https://www.perplexity.ai/artifacts",
      desktopImg: "/catalog/perplexity/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/perplexity/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 64px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 64px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 7.11
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
            }
          }
        },
        {
          index: "02",
          nameZh: "更新动态主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /artifacts 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /artifacts.",
          bounds: {
            desktop: {
              topPct: 7.11,
              heightPct: 79.89
            },
            mobile: {
              topPct: 7.58,
              heightPct: 79.48
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "多列链接与版权收口",
          layoutEn: "Multi-Column Footer",
          noteZh: "延续首页统一页脚架构与次级导航。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 87,
              heightPct: 13
            },
            mobile: {
              topPct: 87.06,
              heightPct: 12.94
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "产品特性",
      titleEn: "Product",
      path: "/computer/plugins",
      url: "https://www.perplexity.ai/computer/plugins",
      desktopImg: "/catalog/perplexity/pages/docs-desktop.jpg",
      mobileImg: "/catalog/perplexity/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 64px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 64px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 7.11
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
            }
          }
        },
        {
          index: "02",
          nameZh: "产品特性主体内容区",
          nameEn: "Product Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /computer/plugins 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /computer/plugins.",
          bounds: {
            desktop: {
              topPct: 7.11,
              heightPct: 79.89
            },
            mobile: {
              topPct: 7.58,
              heightPct: 79.48
            }
          }
        },
        {
          index: "03",
          nameZh: "底部导航与品牌页脚",
          nameEn: "Global Sitemap Footer",
          layoutZh: "多列链接与版权收口",
          layoutEn: "Multi-Column Footer",
          noteZh: "延续首页统一页脚架构与次级导航。",
          noteEn: "Consistent closing footer matching the home route.",
          bounds: {
            desktop: {
              topPct: 87,
              heightPct: 13
            },
            mobile: {
              topPct: 87.06,
              heightPct: 12.94
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "perplexity-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/perplexity/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "perplexity-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/perplexity/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "perplexity-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/perplexity/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "perplexity-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/perplexity/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "perplexity-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 820px (/pricing y: 80px)",
      img: "/catalog/perplexity/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "perplexity-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/perplexity/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖纸白主画布",
      roleEn: "Warm Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FCFCF9",
      share: "68.0%"
    },
    {
      roleZh: "纯白输入舞台底",
      roleEn: "Pure White Composer Surface",
      cssVar: "--brand-panel",
      hex: "#FFFFFF",
      share: "22.4%"
    },
    {
      roleZh: "柔灰卡片与分段底",
      roleEn: "Soft Paper Card Surface",
      cssVar: "--brand-surface",
      hex: "#F3F3EE",
      share: "6.2%"
    },
    {
      roleZh: "深海青墨主文字",
      roleEn: "Deep Ocean Ink",
      cssVar: "--brand-ink",
      hex: "#0B2833",
      share: "2.1%"
    },
    {
      roleZh: "知性松石青焦点色",
      roleEn: "Intellectual Teal Accent",
      cssVar: "--brand-accent",
      hex: "#016A71",
      share: "0.8%"
    },
    {
      roleZh: "浅灰细框分隔线",
      roleEn: "Subtle Hairline Border",
      cssVar: "--brand-border",
      hex: "#E3E4E0",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "pplxSans",
      freeAlternative: "DM Sans",
      size: "26px",
      weight: "400",
      lineHeight: "39px (1.50)",
      tracking: "-0.13px (-0.005em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 26px; font-weight: 400; line-height: 1.5; letter-spacing: -0.005em; color: #0B2833;"
    },
    {
      level: "H2 Section",
      detectedFamily: "pplxSans",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #0B2833;"
    },
    {
      level: "Body Copy",
      detectedFamily: "pplxSans",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #5B6A70;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.5; color: #016A71;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "中央对话提问主框",
      targetEn: "Centered Search Composer Box",
      radius: "16px",
      border: "1px solid #E3E4E0",
      shadow: "0 2px 12px rgba(11,40,51,0.04)",
      extra: "bg: #FFFFFF · max-width: 720px",
      cssSnippet: "border-radius: 16px; background: #FFFFFF; border: 1px solid #E3E4E0; box-shadow: 0 2px 12px rgba(11,40,51,0.04);"
    },
    {
      targetZh: "模式切换分段胶囊（Search / Computer）",
      targetEn: "Segmented Mode Pill Switch",
      radius: "9999px",
      border: "1px solid #E3E4E0",
      shadow: "none",
      extra: "height: 32px · active bg: #FFFFFF",
      cssSnippet: "height: 32px; border-radius: 9999px; background: #F3F3EE; border: 1px solid #E3E4E0;"
    },
    {
      targetZh: "能力引导卡片",
      targetEn: "Starter Capability Card",
      radius: "12px",
      border: "1px solid #E3E4E0",
      shadow: "none",
      extra: "bg: #F3F3EE",
      cssSnippet: "border-radius: 12px; background: #F3F3EE; border: 1px solid #E3E4E0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "模式切换胶囊（Search / Computer）",
      targetEn: "Mode Toggle Pill",
      restBg: "#F3F3EE",
      restBorder: "#E3E4E0",
      restColor: "#5B6A70",
      hoverBg: "#FFFFFF",
      hoverBorder: "#016A71",
      hoverColor: "#0B2833",
      transition: "150ms ease",
      cssSnippet: ".pplx-pill { background: #F3F3EE; color: #5B6A70; border-radius: 9999px; transition: all 150ms ease; }\n.pplx-pill:hover { background: #FFFFFF; color: #0B2833; }"
    },
    {
      targetZh: "能力引导卡片",
      targetEn: "Capability Starter Card",
      restBg: "#F3F3EE",
      restBorder: "#E3E4E0",
      restColor: "#0B2833",
      hoverBg: "#FFFFFF",
      hoverBorder: "#C8CECE",
      hoverColor: "#016A71",
      transition: "150ms ease",
      cssSnippet: ".pplx-card { background: #F3F3EE; border: 1px solid #E3E4E0; border-radius: 12px; transition: all 150ms ease; }\n.pplx-card:hover { background: #FFFFFF; border-color: #C8CECE; }"
    },
    {
      targetZh: "松石青提交动作按钮",
      targetEn: "Teal Submit Action",
      restBg: "#016A71",
      restBorder: "#016A71",
      restColor: "#FFFFFF",
      hoverBg: "#015459",
      hoverBorder: "#015459",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".pplx-submit { background: #016A71; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.pplx-submit:hover { background: #015459; }"
    }
  ]
};
