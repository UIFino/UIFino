import type { CatalogScrapedData } from "@/core/design-md";

export const polarScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://polar.sh/",
      desktopImg: "/catalog/polar/pages/home-desktop.jpg",
      mobileImg: "/catalog/polar/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 72px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 72px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 8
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
              topPct: 8,
              heightPct: 22.08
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
              topPct: 30.08,
              heightPct: 25.76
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
              topPct: 55.84,
              heightPct: 22.08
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
              topPct: 77.92,
              heightPct: 22.08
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
      path: "/resources/pricing",
      url: "https://polar.sh/resources/pricing",
      desktopImg: "/catalog/polar/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/polar/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 72px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 72px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.65
            },
            mobile: {
              topPct: 0,
              heightPct: 1.1
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /resources/pricing 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /resources/pricing.",
          bounds: {
            desktop: {
              topPct: 1.65,
              heightPct: 84.58
            },
            mobile: {
              topPct: 1.1,
              heightPct: 85.05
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
              topPct: 86.23,
              heightPct: 13.77
            },
            mobile: {
              topPct: 86.15,
              heightPct: 13.85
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
      url: "https://polar.sh/blog",
      desktopImg: "/catalog/polar/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/polar/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 72px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 72px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.55
            },
            mobile: {
              topPct: 0,
              heightPct: 1.7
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
              topPct: 2.55,
              heightPct: 83.81
            },
            mobile: {
              topPct: 1.7,
              heightPct: 84.54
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
              topPct: 86.36,
              heightPct: 13.64
            },
            mobile: {
              topPct: 86.24,
              heightPct: 13.76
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
      url: "https://polar.sh/docs",
      desktopImg: "/catalog/polar/pages/docs-desktop.jpg",
      mobileImg: "/catalog/polar/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 72px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 72px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.7
            },
            mobile: {
              topPct: 0,
              heightPct: 1.72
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
              topPct: 2.7,
              heightPct: 83.68
            },
            mobile: {
              topPct: 1.72,
              heightPct: 84.52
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
              topPct: 86.38,
              heightPct: 13.62
            },
            mobile: {
              topPct: 86.24,
              heightPct: 13.76
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "polar-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/polar/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 72px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 72px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "polar-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 72px)",
      img: "/catalog/polar/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "polar-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/polar/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "polar-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/polar/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "polar-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/polar/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "polar-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/polar/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "黑曜主画布",
      roleEn: "Obsidian Canvas",
      cssVar: "--brand-canvas",
      hex: "#090909",
      share: "80.5%"
    },
    {
      roleZh: "哑光炭黑卡片面",
      roleEn: "Matte Carbon Surface",
      cssVar: "--brand-surface",
      hex: "#111111",
      share: "19.0%"
    },
    {
      roleZh: "纯白主钮与高亮标题",
      roleEn: "Pure White Ink & Pill",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.2%"
    },
    {
      roleZh: "中灰副标题与正文",
      roleEn: "Neutral Gray Muted Ink",
      cssVar: "--brand-muted",
      hex: "#858585",
      share: "0.1%"
    },
    {
      roleZh: "深灰次级面板面",
      roleEn: "Elevated Dark Surface",
      cssVar: "--brand-elevated",
      hex: "#212121",
      share: "0.1%"
    },
    {
      roleZh: "暗炭细分隔边线",
      roleEn: "Carbon Hairline Border",
      cssVar: "--brand-border",
      hex: "#242424",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "PP Neue Montreal",
      freeAlternative: "Inter",
      size: "36px",
      weight: "400",
      lineHeight: "45px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 36px; font-weight: 400; line-height: 1.25; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "PP Neue Montreal",
      freeAlternative: "Inter",
      size: "48px",
      weight: "400",
      lineHeight: "60px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 400; line-height: 1.25; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "PP Neue Montreal",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "33px (1.38)",
      tracking: "0.24px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 24px; font-weight: 400; line-height: 1.38; letter-spacing: 0.24px; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "PP Neue Montreal",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "27.5px (1.38)",
      tracking: "0.24px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.38; color: #858585;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白全圆角胶囊主钮（Get Started）",
      targetEn: "Stark White Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · bg: #FFFFFF · ink: #090909",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 9999px; background: #FFFFFF; color: #090909; font-weight: 500;"
    },
    {
      targetZh: "哑光暗炭产品展示槽",
      targetEn: "Matte Carbon Showcase Well",
      radius: "12px",
      border: "1px solid #242424",
      shadow: "none",
      extra: "bg: #111111",
      cssSnippet: "border-radius: 12px; background: #111111; border: 1px solid #242424;"
    },
    {
      targetZh: "72px 极简黑底顶栏",
      targetEn: "72px Obsidian Header Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 72px · bg: #090909",
      cssSnippet: "height: 72px; background: #090909; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白胶囊主钮（Get Started）",
      targetEn: "White Pill Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#090909",
      hoverBg: "#E5E5E5",
      hoverBorder: "transparent",
      hoverColor: "#090909",
      transition: "150ms ease",
      cssSnippet: ".polar-cta { background: #FFFFFF; color: #090909; border-radius: 9999px; transition: background-color 150ms ease; }\n.polar-cta:hover { background: #E5E5E5; }"
    },
    {
      targetZh: "顶栏暗灰文字链接",
      targetEn: "Header Muted Nav Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#858585",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".polar-nav-link { color: #858585; transition: color 150ms ease; }\n.polar-nav-link:hover { color: #FFFFFF; }"
    }
  ]
};
