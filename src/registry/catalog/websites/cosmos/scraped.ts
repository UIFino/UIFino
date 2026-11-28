import type { CatalogScrapedData } from "@/core/design-md";

export const cosmosScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.cosmos.so/",
      desktopImg: "/catalog/cosmos/pages/home-desktop.jpg",
      mobileImg: "/catalog/cosmos/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 92px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 92px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.5
            },
            mobile: {
              topPct: 0,
              heightPct: 2.16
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
              topPct: 2.5,
              heightPct: 23.4
            },
            mobile: {
              topPct: 2.16,
              heightPct: 23.48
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
              topPct: 25.9,
              heightPct: 27.3
            },
            mobile: {
              topPct: 25.64,
              heightPct: 27.4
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
              topPct: 53.2,
              heightPct: 23.4
            },
            mobile: {
              topPct: 53.04,
              heightPct: 23.48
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
              topPct: 76.6,
              heightPct: 23.4
            },
            mobile: {
              topPct: 76.52,
              heightPct: 23.48
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/explore",
      url: "https://www.cosmos.so/explore",
      desktopImg: "/catalog/cosmos/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/cosmos/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 92px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 92px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.29
            },
            mobile: {
              topPct: 0,
              heightPct: 1.53
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /explore 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /explore.",
          bounds: {
            desktop: {
              topPct: 2.29,
              heightPct: 84.03
            },
            mobile: {
              topPct: 1.53,
              heightPct: 84.68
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
              topPct: 86.32,
              heightPct: 13.68
            },
            mobile: {
              topPct: 86.21,
              heightPct: 13.79
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新动态",
      titleEn: "Changelog",
      path: "/sequence",
      url: "https://www.cosmos.so/sequence",
      desktopImg: "/catalog/cosmos/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/cosmos/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 92px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 92px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.21
            },
            mobile: {
              topPct: 0,
              heightPct: 2.08
            }
          }
        },
        {
          index: "02",
          nameZh: "更新动态主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /sequence 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /sequence.",
          bounds: {
            desktop: {
              topPct: 2.21,
              heightPct: 84.1
            },
            mobile: {
              topPct: 2.08,
              heightPct: 84.21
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
              topPct: 86.31,
              heightPct: 13.69
            },
            mobile: {
              topPct: 86.29,
              heightPct: 13.71
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "产品特性",
      titleEn: "Product",
      path: "/careers",
      url: "https://www.cosmos.so/careers",
      desktopImg: "/catalog/cosmos/pages/docs-desktop.jpg",
      mobileImg: "/catalog/cosmos/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 92px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 92px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 4.95
            },
            mobile: {
              topPct: 0,
              heightPct: 3.93
            }
          }
        },
        {
          index: "02",
          nameZh: "产品特性主体内容区",
          nameEn: "Product Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /careers 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /careers.",
          bounds: {
            desktop: {
              topPct: 4.95,
              heightPct: 81.74
            },
            mobile: {
              topPct: 3.93,
              heightPct: 82.62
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
              topPct: 86.69,
              heightPct: 13.31
            },
            mobile: {
              topPct: 86.55,
              heightPct: 13.45
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cosmos-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 92px (y: 0px)",
      img: "/catalog/cosmos/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 92px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 92px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "cosmos-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 92px)",
      img: "/catalog/cosmos/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "cosmos-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1031px)",
      img: "/catalog/cosmos/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "cosmos-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2062px)",
      img: "/catalog/cosmos/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "cosmos-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/cosmos/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "cosmos-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 438px (y: 3245px)",
      img: "/catalog/cosmos/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "美术馆纯白主画布",
      roleEn: "Gallery White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "78.0%"
    },
    {
      roleZh: "暖灰策展卡片面",
      roleEn: "Warm Gallery Card",
      cssVar: "--brand-surface",
      hex: "#F5F4F2",
      share: "14.5%"
    },
    {
      roleZh: "纯黑主钮与标题墨",
      roleEn: "Obsidian Ink & Pill",
      cssVar: "--brand-ink",
      hex: "#0B0B0B",
      share: "4.5%"
    },
    {
      roleZh: "暖石次级说明灰",
      roleEn: "Warm Stone Muted",
      cssVar: "--brand-muted",
      hex: "#716E6B",
      share: "1.8%"
    },
    {
      roleZh: "浅暖灰搜索框细边",
      roleEn: "Soft Search Hairline",
      cssVar: "--brand-border",
      hex: "#E6E4DF",
      share: "0.9%"
    },
    {
      roleZh: "暖灰浮层悬停面",
      roleEn: "Elevated Stone Hover",
      cssVar: "--brand-elevated",
      hex: "#ECEAE6",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Cosmos Oracle",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "72px (1.00)",
      tracking: "-2.88px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.0; letter-spacing: -2.88px; color: #0B0B0B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Cosmos Oracle",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "72px (1.00)",
      tracking: "-2.88px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.0; letter-spacing: -2.88px; color: #0B0B0B;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Cosmos Oracle",
      freeAlternative: "Plus Jakarta Sans",
      size: "26px",
      weight: "500",
      lineHeight: "29.9px (1.15)",
      tracking: "-1.04px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 26px; font-weight: 500; line-height: 1.15; letter-spacing: -1.04px; color: #0B0B0B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Cosmos Oracle",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #716E6B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角主注册钮（Join Cosmos for free）",
      targetEn: "Obsidian Full-Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "width: 213px · height: 56px · bg: #0B0B0B · ink: #FFFFFF",
      cssSnippet: "height: 56px; padding: 0 28px; border-radius: 9999px; background: #0B0B0B; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "居中胶囊探索搜索栏",
      targetEn: "Centered Pill Search Bar",
      radius: "9999px",
      border: "1px solid #E6E4DF",
      shadow: "0 6px 24px rgba(0,0,0,0.05)",
      extra: "bg: #FFFFFF · color-wheel search button",
      cssSnippet: "height: 52px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #E6E4DF; box-shadow: 0 6px 24px rgba(0,0,0,0.05);"
    },
    {
      targetZh: "暖灰画廊特性大卡（Search by color / Hide AI）",
      targetEn: "Warm Stone Feature Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg: #F5F4F2 · borderless",
      cssSnippet: "border-radius: 16px; background: #F5F4F2;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全圆角主按钮",
      targetEn: "Obsidian Pill Primary CTA",
      restBg: "#0B0B0B",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".cosmos-cta { background: #0B0B0B; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms cubic-bezier(0.4,0,0.2,1); }\n.cosmos-cta:hover { background: #262626; }"
    },
    {
      targetZh: "顶栏 Log in 轻按钮",
      targetEn: "Header Ghost Log In",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#716E6B",
      hoverBg: "#F5F4F2",
      hoverBorder: "transparent",
      hoverColor: "#0B0B0B",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".cosmos-ghost { color: #716E6B; border-radius: 9999px; }\n.cosmos-ghost:hover { background: #F5F4F2; color: #0B0B0B; }"
    }
  ]
};
