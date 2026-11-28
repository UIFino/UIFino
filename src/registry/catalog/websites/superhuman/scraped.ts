import type { CatalogScrapedData } from "@/core/design-md";

export const superhumanScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://superhuman.com/",
      desktopImg: "/catalog/superhuman/pages/home-desktop.jpg",
      mobileImg: "/catalog/superhuman/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 67px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 67px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.85
            },
            mobile: {
              topPct: 0,
              heightPct: 7.94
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
              topPct: 0.85,
              heightPct: 23.8
            },
            mobile: {
              topPct: 7.94,
              heightPct: 22.09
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
              topPct: 24.65,
              heightPct: 27.76
            },
            mobile: {
              topPct: 30.03,
              heightPct: 25.78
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
              topPct: 52.41,
              heightPct: 23.8
            },
            mobile: {
              topPct: 55.81,
              heightPct: 22.09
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
              topPct: 76.21,
              heightPct: 23.79
            },
            mobile: {
              topPct: 77.9,
              heightPct: 22.1
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/plans/go",
      url: "https://superhuman.com/plans/go",
      desktopImg: "/catalog/superhuman/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/superhuman/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 67px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 67px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.95
            },
            mobile: {
              topPct: 0,
              heightPct: 7.94
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /plans/go 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /plans/go.",
          bounds: {
            desktop: {
              topPct: 0.95,
              heightPct: 85.18
            },
            mobile: {
              topPct: 7.94,
              heightPct: 79.17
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
              topPct: 86.13,
              heightPct: 13.87
            },
            mobile: {
              topPct: 87.11,
              heightPct: 12.89
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "产品能力",
      titleEn: "Product",
      path: "/products/testimonials",
      url: "https://superhuman.com/products/testimonials",
      desktopImg: "/catalog/superhuman/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/superhuman/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 67px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 67px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.42
            },
            mobile: {
              topPct: 0,
              heightPct: 7.94
            }
          }
        },
        {
          index: "02",
          nameZh: "产品能力主体内容区",
          nameEn: "Product Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /products/testimonials 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /products/testimonials.",
          bounds: {
            desktop: {
              topPct: 1.42,
              heightPct: 84.78
            },
            mobile: {
              topPct: 7.94,
              heightPct: 79.17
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
              topPct: 86.2,
              heightPct: 13.8
            },
            mobile: {
              topPct: 87.11,
              heightPct: 12.89
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://superhuman.com/docs",
      desktopImg: "/catalog/superhuman/pages/docs-desktop.jpg",
      mobileImg: "/catalog/superhuman/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 67px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 67px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.68
            },
            mobile: {
              topPct: 0,
              heightPct: 7.94
            }
          }
        },
        {
          index: "02",
          nameZh: "技术文档主体内容区",
          nameEn: "Docs Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /docs 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /docs.",
          bounds: {
            desktop: {
              topPct: 0.68,
              heightPct: 85.42
            },
            mobile: {
              topPct: 7.94,
              heightPct: 79.17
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
              topPct: 86.1,
              heightPct: 13.9
            },
            mobile: {
              topPct: 87.11,
              heightPct: 12.89
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "superhuman-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 67px (y: 0px)",
      img: "/catalog/superhuman/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 67px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 67px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "superhuman-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 67px)",
      img: "/catalog/superhuman/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "superhuman-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2197px)",
      img: "/catalog/superhuman/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "superhuman-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 4394px)",
      img: "/catalog/superhuman/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "superhuman-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/superhuman/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "superhuman-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 0px)",
      img: "/catalog/superhuman/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米白主画布",
      roleEn: "Warm Oat Canvas",
      cssVar: "--brand-canvas",
      hex: "#F7F5F2",
      share: "51.4%"
    },
    {
      roleZh: "纯白顶栏与卡面",
      roleEn: "White Header & Cards",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "16.3%"
    },
    {
      roleZh: "浅石米次级区底",
      roleEn: "Stone Alternate Surface",
      cssVar: "--brand-elevated",
      hex: "#F2F0EB",
      share: "9.6%"
    },
    {
      roleZh: "深梅紫首屏钮与暗区",
      roleEn: "Deep Plum Dark Surface",
      cssVar: "--brand-plum",
      hex: "#281647",
      share: "7.5%"
    },
    {
      roleZh: "薰衣草紫公告横幅",
      roleEn: "Lavender Ribbon Tint",
      cssVar: "--brand-lavender",
      hex: "#E8E0FF",
      share: "4.1%"
    },
    {
      roleZh: "紫罗兰品牌主强调色",
      roleEn: "Royal Violet Accent",
      cssVar: "--brand-accent",
      hex: "#714CB6",
      share: "3.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Super Sans VF",
      freeAlternative: "DM Sans",
      size: "64px",
      weight: "440",
      lineHeight: "61.44px (0.96)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 64px; font-weight: 400; line-height: 0.96; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Super Sans VF",
      freeAlternative: "DM Sans",
      size: "49px",
      weight: "360",
      lineHeight: "58.8px (1.20)",
      tracking: "-1.35px",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 49px; font-weight: 300; line-height: 1.2; letter-spacing: -1.35px; color: #292827;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Super Sans VF",
      freeAlternative: "DM Sans",
      size: "28px",
      weight: "440",
      lineHeight: "32px (1.14)",
      tracking: "-0.63px",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 28px; font-weight: 400; line-height: 1.14; letter-spacing: -0.63px; color: #292827;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Super Sans VF",
      freeAlternative: "Inter",
      size: "20px",
      weight: "440",
      lineHeight: "30px (1.50)",
      tracking: "-0.15px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5; letter-spacing: -0.15px; color: #292827;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深梅紫首屏行动按钮（Get Superhuman）",
      targetEn: "Deep Plum Hero CTA",
      radius: "12px",
      border: "1px solid rgba(255,255,255,0.12)",
      shadow: "0 1px 2px rgba(20,20,19,0.24), 0 0 0 1px #353088",
      extra: "width: 214px · height: 50px",
      cssSnippet: "height: 50px; padding: 0 16px; border-radius: 12px; background: #281647; color: #FFFFFF; box-shadow: 0 0 0 1px #353088;"
    },
    {
      targetZh: "紫罗兰实心产品按钮（Try Go）",
      targetEn: "Royal Violet Product CTA",
      radius: "10px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · bg: #714CB6",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 10px; background: #714CB6; color: #FFFFFF;"
    },
    {
      targetZh: "石色 1px 客户 Logo 网格栏",
      targetEn: "Stone-Bordered Logo Strip",
      radius: "0px",
      border: "1px solid #DEDBD5",
      shadow: "none",
      extra: "6 equal columns on #F7F5F2",
      cssSnippet: "border: 1px solid #DEDBD5; background: #F7F5F2;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "首屏 Get Superhuman 按钮",
      targetEn: "Hero Primary CTA",
      restBg: "#281647",
      restBorder: "#353088",
      restColor: "#FFFFFF",
      hoverBg: "#341D5C",
      hoverBorder: "#714CB6",
      hoverColor: "#FFFFFF",
      transition: "300ms ease-in-out",
      cssSnippet: ".sh-hero-cta { background: #281647; color: #FFFFFF; border-radius: 12px; transition: background-color 300ms ease-in-out; }\n.sh-hero-cta:hover { background: #341D5C; }"
    },
    {
      targetZh: "Try Go 紫罗兰主按钮",
      targetEn: "Try Go Violet Button",
      restBg: "#714CB6",
      restBorder: "#714CB6",
      restColor: "#FFFFFF",
      hoverBg: "#5E3A9E",
      hoverBorder: "#5E3A9E",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".sh-violet-btn { background: #714CB6; color: #FFFFFF; border-radius: 10px; }\n.sh-violet-btn:hover { background: #5E3A9E; }"
    }
  ]
};
