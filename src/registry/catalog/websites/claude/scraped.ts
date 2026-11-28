import type { CatalogScrapedData } from "@/core/design-md";

export const claudeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://claude.com/",
      desktopImg: "/catalog/claude/pages/home-desktop.jpg",
      mobileImg: "/catalog/claude/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 84px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 84px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.01
            },
            mobile: {
              topPct: 0,
              heightPct: 1.03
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
              topPct: 2.01,
              heightPct: 23.52
            },
            mobile: {
              topPct: 1.03,
              heightPct: 23.75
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
              topPct: 25.53,
              heightPct: 27.44
            },
            mobile: {
              topPct: 24.78,
              heightPct: 27.71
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
              topPct: 52.97,
              heightPct: 23.52
            },
            mobile: {
              topPct: 52.49,
              heightPct: 23.75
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
              topPct: 76.49,
              heightPct: 23.51
            },
            mobile: {
              topPct: 76.24,
              heightPct: 23.76
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://claude.com/pricing",
      desktopImg: "/catalog/claude/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/claude/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 84px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 84px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.04
            },
            mobile: {
              topPct: 0,
              heightPct: 8.53
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /pricing 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /pricing.",
          bounds: {
            desktop: {
              topPct: 1.04,
              heightPct: 85.11
            },
            mobile: {
              topPct: 8.53,
              heightPct: 78.66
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
              topPct: 86.15,
              heightPct: 13.85
            },
            mobile: {
              topPct: 87.19,
              heightPct: 12.81
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "产品能力",
      titleEn: "Product",
      path: "/product/overview",
      url: "https://claude.com/product/overview",
      desktopImg: "/catalog/claude/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/claude/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 84px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 84px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 9.33
            },
            mobile: {
              topPct: 0,
              heightPct: 8.53
            }
          }
        },
        {
          index: "02",
          nameZh: "产品能力主体内容区",
          nameEn: "Product Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /product/overview 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /product/overview.",
          bounds: {
            desktop: {
              topPct: 9.33,
              heightPct: 77.98
            },
            mobile: {
              topPct: 8.53,
              heightPct: 78.66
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
              topPct: 87.31,
              heightPct: 12.69
            },
            mobile: {
              topPct: 87.19,
              heightPct: 12.81
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://claude.com/customers",
      desktopImg: "/catalog/claude/pages/docs-desktop.jpg",
      mobileImg: "/catalog/claude/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 84px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 84px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.81
            },
            mobile: {
              topPct: 0,
              heightPct: 8.53
            }
          }
        },
        {
          index: "02",
          nameZh: "客户案例主体内容区",
          nameEn: "Customers Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /customers 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /customers.",
          bounds: {
            desktop: {
              topPct: 1.81,
              heightPct: 84.44
            },
            mobile: {
              topPct: 8.53,
              heightPct: 78.66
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
              topPct: 86.25,
              heightPct: 13.75
            },
            mobile: {
              topPct: 87.19,
              heightPct: 12.81
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "claude-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 84px (y: 317px)",
      img: "/catalog/claude/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 84px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 84px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "claude-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 401px)",
      img: "/catalog/claude/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "claude-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1171px)",
      img: "/catalog/claude/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "claude-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2342px)",
      img: "/catalog/claude/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "claude-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/claude/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "claude-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 2957px)",
      img: "/catalog/claude/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "温暖羊皮纸主画布",
      roleEn: "Warm Parchment Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAF9F5",
      share: "72.6%"
    },
    {
      roleZh: "深炭黑墨色与主钮",
      roleEn: "Deep Charcoal Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#141413",
      share: "15.5%"
    },
    {
      roleZh: "纯白方案卡片面",
      roleEn: "Pure White Plan Card",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "11.5%"
    },
    {
      roleZh: "暖米次级切换底",
      roleEn: "Warm Stone Toggle Fill",
      cssVar: "--brand-elevated",
      hex: "#F0EEE6",
      share: "0.2%"
    },
    {
      roleZh: "暖灰 1px 卡片边框",
      roleEn: "Warm Hairline Border",
      cssVar: "--brand-border",
      hex: "#D1CFC5",
      share: "0.1%"
    },
    {
      roleZh: "赤陶暖橙品牌星芒",
      roleEn: "Terracotta Brand Accent",
      cssVar: "--brand-accent",
      hex: "#C6613F",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "anthropicSerif",
      freeAlternative: "Newsreader",
      size: "56px",
      weight: "400",
      lineHeight: "64.4px (1.15)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 56px; font-weight: 400; line-height: 1.15; letter-spacing: -0.015em; color: #141413;"
    },
    {
      level: "H2 Section",
      detectedFamily: "anthropicSerif",
      freeAlternative: "Newsreader",
      size: "52px",
      weight: "500",
      lineHeight: "62.4px (1.20)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 52px; font-weight: 500; line-height: 1.2; color: #141413;"
    },
    {
      level: "Body Copy",
      detectedFamily: "anthropicSerif",
      freeAlternative: "Newsreader",
      size: "18px",
      weight: "400",
      lineHeight: "24.75px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 18px; font-weight: 400; line-height: 1.38; color: #5E5D59;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #5E5D59;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑 8px 主行动按钮（Try Claude）",
      targetEn: "8px Charcoal Primary CTA",
      radius: "8px",
      border: "1px solid #141413",
      shadow: "none",
      extra: "height: 36px (nav) / 44px (auth) · bg: #141413 · ink: #FAF9F5",
      cssSnippet: "height: 44px; padding: 0 18px; border-radius: 8px; background: #141413; color: #FAF9F5; border: 1px solid #141413;"
    },
    {
      targetZh: "纯白四档方案卡片（Free / Pro / Max / Ultra）",
      targetEn: "White Pricing Plan Card",
      radius: "16px",
      border: "1px solid #E8E6DC",
      shadow: "0 4px 18px rgba(20,20,19,0.04)",
      extra: "bg: #FFFFFF",
      cssSnippet: "border-radius: 16px; background: #FFFFFF; border: 1px solid #E8E6DC; box-shadow: 0 4px 18px rgba(20,20,19,0.04);"
    },
    {
      targetZh: "暖米纸细框按钮（Contact sales / Google）",
      targetEn: "Parchment Outlined Button",
      radius: "8px",
      border: "1px solid #D1CFC5",
      shadow: "none",
      extra: "height: 36px–44px · bg: #FAF9F5",
      cssSnippet: "height: 44px; padding: 0 16px; border-radius: 8px; background: #FAF9F5; color: #141413; border: 1px solid #D1CFC5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭主按钮（Try Claude）",
      targetEn: "Charcoal Primary CTA",
      restBg: "#141413",
      restBorder: "#141413",
      restColor: "#FAF9F5",
      hoverBg: "#30302E",
      hoverBorder: "#30302E",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".claude-cta { background: #141413; color: #FAF9F5; border-radius: 8px; transition: background-color 150ms ease; }\n.claude-cta:hover { background: #30302E; }"
    },
    {
      targetZh: "羊皮纸描边按钮（Contact sales）",
      targetEn: "Parchment Outline Button",
      restBg: "#FAF9F5",
      restBorder: "#D1CFC5",
      restColor: "#141413",
      hoverBg: "#F0EEE6",
      hoverBorder: "#B8B5A9",
      hoverColor: "#141413",
      transition: "150ms ease",
      cssSnippet: ".claude-outline { background: #FAF9F5; color: #141413; border: 1px solid #D1CFC5; border-radius: 8px; transition: background-color 150ms ease; }\n.claude-outline:hover { background: #F0EEE6; }"
    }
  ]
};
