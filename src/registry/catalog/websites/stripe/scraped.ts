import type { CatalogScrapedData } from "@/core/design-md";

export const stripeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1266px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://stripe.com/",
      desktopImg: "/catalog/stripe/pages/home-desktop.jpg",
      mobileImg: "/catalog/stripe/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 76px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 76px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 8.44
            },
            mobile: {
              topPct: 0,
              heightPct: 8.53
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
              topPct: 8.44,
              heightPct: 21.97
            },
            mobile: {
              topPct: 8.53,
              heightPct: 21.95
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
              topPct: 30.41,
              heightPct: 25.64
            },
            mobile: {
              topPct: 30.48,
              heightPct: 25.61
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
              topPct: 56.05,
              heightPct: 21.97
            },
            mobile: {
              topPct: 56.09,
              heightPct: 21.95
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
              topPct: 78.02,
              heightPct: 21.98
            },
            mobile: {
              topPct: 78.04,
              heightPct: 21.96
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
      url: "https://stripe.com/pricing",
      desktopImg: "/catalog/stripe/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/stripe/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 76px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 76px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 8.44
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
              topPct: 8.44,
              heightPct: 78.74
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
              topPct: 87.18,
              heightPct: 12.82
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
      titleZh: "技术博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://stripe.com/blog",
      desktopImg: "/catalog/stripe/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/stripe/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 76px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 76px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 8.44
            },
            mobile: {
              topPct: 0,
              heightPct: 8.53
            }
          }
        },
        {
          index: "02",
          nameZh: "技术博客主体内容区",
          nameEn: "Blog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /blog 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /blog.",
          bounds: {
            desktop: {
              topPct: 8.44,
              heightPct: 78.74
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
              topPct: 87.18,
              heightPct: 12.82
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
      url: "https://stripe.com/customers",
      desktopImg: "/catalog/stripe/pages/docs-desktop.jpg",
      mobileImg: "/catalog/stripe/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 76px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 76px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.78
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
              topPct: 0.78,
              heightPct: 85.33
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
              topPct: 86.11,
              heightPct: 13.89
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
      id: "stripe-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 76px (y: 36px)",
      img: "/catalog/stripe/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 76px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 76px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "stripe-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 788px (y: 112px)",
      img: "/catalog/stripe/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "stripe-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/stripe/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "stripe-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/stripe/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "stripe-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 820px (/pricing y: 80px)",
      img: "/catalog/stripe/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "stripe-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/stripe/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "56.8%"
    },
    {
      roleZh: "冰灰蓝卡片表面",
      roleEn: "Ice Slate Surface",
      cssVar: "--brand-surface",
      hex: "#F8FAFD",
      share: "17.0%"
    },
    {
      roleZh: "1px 建筑参考网格线",
      roleEn: "Architectural Gridline",
      cssVar: "--brand-border",
      hex: "#E5EDF5",
      share: "12.8%"
    },
    {
      roleZh: "深夜蓝开发者暗带",
      roleEn: "Midnight Navy Band",
      cssVar: "--brand-navy",
      hex: "#0D1738",
      share: "10.1%"
    },
    {
      roleZh: "电光蓝紫主按钮色",
      roleEn: "Electric Blurple CTA",
      cssVar: "--brand-accent",
      hex: "#533AFD",
      share: "2.3%"
    },
    {
      roleZh: "深海蓝主墨色",
      roleEn: "Deep Navy Ink",
      cssVar: "--brand-ink",
      hex: "#061B31",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "sohne-var",
      freeAlternative: "Inter",
      size: "48px",
      weight: "300",
      lineHeight: "55.2px (1.15)",
      tracking: "-0.96px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 300; line-height: 1.15; letter-spacing: -0.96px; color: #061B31;"
    },
    {
      level: "H2 Section",
      detectedFamily: "sohne-var",
      freeAlternative: "Inter",
      size: "56px",
      weight: "300",
      lineHeight: "57.68px (1.03)",
      tracking: "-1.4px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 56px; font-weight: 300; line-height: 1.03; letter-spacing: -1.4px; color: #061B31;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "sohne-var",
      freeAlternative: "Inter",
      size: "32px",
      weight: "300",
      lineHeight: "35.2px (1.10)",
      tracking: "-0.64px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 32px; font-weight: 300; line-height: 1.1; letter-spacing: -0.64px; color: #061B31;"
    },
    {
      level: "Body Copy",
      detectedFamily: "sohne-var",
      freeAlternative: "Inter",
      size: "20px",
      weight: "300",
      lineHeight: "28px (1.40)",
      tracking: "-0.2px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 300; line-height: 1.4; letter-spacing: -0.2px; color: #50617A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光蓝紫 4px 主按钮（Get started）",
      targetEn: "4px Electric Blurple CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "width: 148px · height: 48px · bg: #533AFD",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 4px; background: #533AFD; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "白底淡紫框次级钮（Sign up with Google）",
      targetEn: "Lavender-Bordered Secondary CTA",
      radius: "4px",
      border: "1px solid #B9B9F9",
      shadow: "none",
      extra: "width: 218px · height: 48px · bg: #FFFFFF",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 4px; background: #FFFFFF; color: #533AFD; border: 1px solid #B9B9F9;"
    },
    {
      targetZh: "1266px 建筑参考线框容器",
      targetEn: "1266px Structural Grid Container",
      radius: "0px",
      border: "1px solid #E5EDF5",
      shadow: "none",
      extra: "max-width: 1266px · bg: #FFFFFF",
      cssSnippet: "max-width: 1266px; margin: 0 auto; border-inline: 1px solid #E5EDF5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝紫主按钮（Get started）",
      targetEn: "Blurple Primary CTA",
      restBg: "#533AFD",
      restBorder: "#533AFD",
      restColor: "#FFFFFF",
      hoverBg: "#4127E8",
      hoverBorder: "#4127E8",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0.25, 1, 0.5, 1)",
      cssSnippet: ".stripe-cta { background: #533AFD; color: #FFFFFF; border-radius: 4px; transition: background-color 300ms cubic-bezier(0.25,1,0.5,1); }\n.stripe-cta:hover { background: #4127E8; }"
    },
    {
      targetZh: "导航 Contact sales 按钮",
      targetEn: "Nav Contact Sales CTA",
      restBg: "#533AFD",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#362BAA",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "240ms cubic-bezier(0.45, 0.05, 0.55, 0.95)",
      cssSnippet: ".stripe-nav-cta { background: #533AFD; color: #FFFFFF; border-radius: 4px; }\n.stripe-nav-cta:hover { background: #362BAA; }"
    }
  ]
};
