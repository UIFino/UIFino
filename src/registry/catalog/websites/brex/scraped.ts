import type { CatalogScrapedData } from "@/core/design-md";

export const brexScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.brex.com/",
      desktopImg: "/catalog/brex/pages/home-desktop.jpg",
      mobileImg: "/catalog/brex/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 60px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 60px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.66
            },
            mobile: {
              topPct: 0,
              heightPct: 7.11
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
              topPct: 0.66,
              heightPct: 23.84
            },
            mobile: {
              topPct: 7.11,
              heightPct: 22.29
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
              topPct: 24.5,
              heightPct: 27.82
            },
            mobile: {
              topPct: 29.4,
              heightPct: 26.01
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
              topPct: 52.32,
              heightPct: 23.84
            },
            mobile: {
              topPct: 55.41,
              heightPct: 22.29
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
              topPct: 76.16,
              heightPct: 23.84
            },
            mobile: {
              topPct: 77.7,
              heightPct: 22.3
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
      url: "https://www.brex.com/pricing",
      desktopImg: "/catalog/brex/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/brex/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 60px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 60px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.25
            },
            mobile: {
              topPct: 0,
              heightPct: 7.11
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
              topPct: 1.25,
              heightPct: 84.93
            },
            mobile: {
              topPct: 7.11,
              heightPct: 79.89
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
              topPct: 86.18,
              heightPct: 13.82
            },
            mobile: {
              topPct: 87,
              heightPct: 13
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "关于我们",
      titleEn: "About",
      path: "/about",
      url: "https://www.brex.com/about",
      desktopImg: "/catalog/brex/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/brex/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 60px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 60px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.28
            },
            mobile: {
              topPct: 0,
              heightPct: 1.02
            }
          }
        },
        {
          index: "02",
          nameZh: "关于我们主体内容区",
          nameEn: "About Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /about 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /about.",
          bounds: {
            desktop: {
              topPct: 1.28,
              heightPct: 84.9
            },
            mobile: {
              topPct: 1.02,
              heightPct: 85.12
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
              topPct: 86.18,
              heightPct: 13.82
            },
            mobile: {
              topPct: 86.14,
              heightPct: 13.86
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
      url: "https://www.brex.com/customers",
      desktopImg: "/catalog/brex/pages/docs-desktop.jpg",
      mobileImg: "/catalog/brex/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 60px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 60px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.71
            },
            mobile: {
              topPct: 0,
              heightPct: 7.11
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
              topPct: 0.71,
              heightPct: 85.39
            },
            mobile: {
              topPct: 7.11,
              heightPct: 79.89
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
              topPct: 87,
              heightPct: 13
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "brex-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 60px (y: 50px)",
      img: "/catalog/brex/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 60px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 60px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "brex-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 110px)",
      img: "/catalog/brex/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "brex-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2565px)",
      img: "/catalog/brex/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "brex-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 5129px)",
      img: "/catalog/brex/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "brex-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/brex/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "brex-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 7550px)",
      img: "/catalog/brex/sections/06-footer.jpg",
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
      share: "63.1%"
    },
    {
      roleZh: "深墨黑公告条与暗带",
      roleEn: "Midnight Obsidian Band",
      cssVar: "--brand-dark",
      hex: "#000710",
      share: "20.6%"
    },
    {
      roleZh: "冷雾灰产品矩阵卡面",
      roleEn: "Cool Mist Card Surface",
      cssVar: "--brand-surface",
      hex: "#F3F3F7",
      share: "16.0%"
    },
    {
      roleZh: "深板岩主标题墨色",
      roleEn: "Deep Slate Ink",
      cssVar: "--brand-ink",
      hex: "#15191E",
      share: "0.1%"
    },
    {
      roleZh: "中灰次级正文色",
      roleEn: "Muted Neutral Ink",
      cssVar: "--brand-muted",
      hex: "#60646C",
      share: "0.1%"
    },
    {
      roleZh: "朱砂橙品牌行动色",
      roleEn: "Vermilion Orange Accent",
      cssVar: "--brand-accent",
      hex: "#FF3D00",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "72px",
      weight: "600",
      lineHeight: "72px (1.00)",
      tracking: "-1.44px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 72px; font-weight: 600; line-height: 1.0; letter-spacing: -1.44px; color: #15191E;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "600",
      lineHeight: "48px (1.00)",
      tracking: "-0.96px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 600; line-height: 1.0; letter-spacing: -0.96px; color: #15191E;"
    },
    {
      level: "H3 Metric",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-1.44px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.0; letter-spacing: -1.44px; color: #FF3D00;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.32px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; letter-spacing: -0.32px; color: #60646C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "朱砂橙 8px 主行动钮（Get started）",
      targetEn: "Vermilion 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · bg: #FF3D00 · ink: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 8px; background: #FF3D00; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "首屏邮箱输入组合条",
      targetEn: "Inline Hero Email Capture",
      radius: "10px",
      border: "1px solid #E4E5EC",
      shadow: "0 2px 8px rgba(21,25,30,0.04)",
      extra: "bg: #FFFFFF · embedded orange CTA",
      cssSnippet: "border-radius: 10px; background: #FFFFFF; border: 1px solid #E4E5EC; padding: 6px;"
    },
    {
      targetZh: "五列冷雾灰核心能力卡片",
      targetEn: "5-Column Cool Mist Bento Card",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "bg: #F3F3F7",
      cssSnippet: "border-radius: 12px; background: #F3F3F7; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱砂橙主钮（Get started）",
      targetEn: "Vermilion Primary CTA",
      restBg: "#FF3D00",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#E03500",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".brex-cta { background: #FF3D00; color: #FFFFFF; border-radius: 8px; }\n.brex-cta:hover { background: #E03500; }"
    },
    {
      targetZh: "顶栏导航菜单项",
      targetEn: "Navbar Dropdown Trigger",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#15191E",
      hoverBg: "#F3F3F7",
      hoverBorder: "transparent",
      hoverColor: "#15191E",
      transition: "150ms ease",
      cssSnippet: ".brex-nav-item { background: transparent; color: #15191E; border-radius: 6px; }\n.brex-nav-item:hover { background: #F3F3F7; }"
    }
  ]
};
