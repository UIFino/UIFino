import type { CatalogScrapedData } from "@/core/design-md";

export const craftScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.craft.do/",
      desktopImg: "/catalog/craft/pages/home-desktop.jpg",
      mobileImg: "/catalog/craft/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 52px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 52px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.47
            },
            mobile: {
              topPct: 0,
              heightPct: 6.16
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
              topPct: 0.47,
              heightPct: 23.89
            },
            mobile: {
              topPct: 6.16,
              heightPct: 22.52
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
              topPct: 24.36,
              heightPct: 27.87
            },
            mobile: {
              topPct: 28.68,
              heightPct: 26.28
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
              topPct: 52.23,
              heightPct: 23.89
            },
            mobile: {
              topPct: 54.96,
              heightPct: 22.52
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
              topPct: 76.12,
              heightPct: 23.88
            },
            mobile: {
              topPct: 77.48,
              heightPct: 22.52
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
      url: "https://www.craft.do/pricing",
      desktopImg: "/catalog/craft/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/craft/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 52px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 52px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.64
            },
            mobile: {
              topPct: 0,
              heightPct: 6.16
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
              topPct: 0.64,
              heightPct: 85.45
            },
            mobile: {
              topPct: 6.16,
              heightPct: 80.7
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
              topPct: 86.09,
              heightPct: 13.91
            },
            mobile: {
              topPct: 86.86,
              heightPct: 13.14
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
      url: "https://www.craft.do/blog",
      desktopImg: "/catalog/craft/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/craft/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 52px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 52px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.64
            },
            mobile: {
              topPct: 0,
              heightPct: 6.16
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
              topPct: 0.64,
              heightPct: 85.45
            },
            mobile: {
              topPct: 6.16,
              heightPct: 80.7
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
              topPct: 86.09,
              heightPct: 13.91
            },
            mobile: {
              topPct: 86.86,
              heightPct: 13.14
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
      url: "https://www.craft.do/careers",
      desktopImg: "/catalog/craft/pages/docs-desktop.jpg",
      mobileImg: "/catalog/craft/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 52px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 52px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 5.78
            },
            mobile: {
              topPct: 0,
              heightPct: 1.49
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
              topPct: 5.78,
              heightPct: 81.03
            },
            mobile: {
              topPct: 1.49,
              heightPct: 84.72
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
              topPct: 86.81,
              heightPct: 13.19
            },
            mobile: {
              topPct: 86.21,
              heightPct: 13.79
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "craft-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 52px (y: 72px)",
      img: "/catalog/craft/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 52px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 52px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "craft-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 124px)",
      img: "/catalog/craft/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "craft-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3089px)",
      img: "/catalog/craft/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "craft-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 6178px)",
      img: "/catalog/craft/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "craft-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/craft/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "craft-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 563px (y: 10453px)",
      img: "/catalog/craft/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖奶油纸张主画布",
      roleEn: "Warm Cream Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FCF9F7",
      share: "23.0%"
    },
    {
      roleZh: "纯白窗口与悬浮栏",
      roleEn: "Pure White Window Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "20.1%"
    },
    {
      roleZh: "纯墨黑标题与主钮",
      roleEn: "Ink Black Text & Pill CTA",
      cssVar: "--brand-ink",
      hex: "#030302",
      share: "12.2%"
    },
    {
      roleZh: "淡晴空剪纸蓝底",
      roleEn: "Pastel Sky Paper Blue",
      cssVar: "--brand-sky",
      hex: "#B8CAF5",
      share: "11.9%"
    },
    {
      roleZh: "柔灰次级模块底",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-elevated",
      hex: "#F7F7F7",
      share: "9.0%"
    },
    {
      roleZh: "薄荷手账卡片绿",
      roleEn: "Pastel Mint Card Accent",
      cssVar: "--brand-mint",
      hex: "#9BD8A9",
      share: "7.8%"
    },
    {
      roleZh: "暖鹅黄贴纸点缀",
      roleEn: "Butter Yellow Paper Accent",
      cssVar: "--brand-yellow",
      hex: "#FDE99B",
      share: "6.7%"
    },
    {
      roleZh: "交互亮蓝链接焦色",
      roleEn: "Interactive Bright Blue",
      cssVar: "--brand-accent",
      hex: "#0087FF",
      share: "9.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Untitled Serif",
      freeAlternative: "Newsreader",
      size: "66px",
      weight: "400",
      lineHeight: "66px (1.00)",
      tracking: "-1.98px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 66px; font-weight: 400; line-height: 1.0; letter-spacing: -0.03em; color: #030302;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Untitled Serif",
      freeAlternative: "Newsreader",
      size: "56px",
      weight: "400",
      lineHeight: "61.6px (1.10)",
      tracking: "-1.68px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 56px; font-weight: 400; line-height: 1.1; letter-spacing: -0.03em; color: #030302;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Untitled Serif",
      freeAlternative: "Newsreader",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "-0.6px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #1F2225;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 13px; font-weight: 500; line-height: 1.38; color: #5C5B57;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "悬浮纯白胶囊顶栏与纯黑主钮",
      targetEn: "Floating Pill Navbar & Black CTA",
      radius: "9999px",
      border: "1px solid rgba(3,3,2,0.08)",
      shadow: "0 6px 24px rgba(3,3,2,0.08)",
      extra: "height: 52px (bar) / 36px (CTA) · bg: #FFFFFF / #030302",
      cssSnippet: "height: 52px; padding: 0 12px 0 20px; border-radius: 9999px; background: rgba(255,255,255,0.92); box-shadow: 0 6px 24px rgba(3,3,2,0.08);"
    },
    {
      targetZh: "24px 大圆角剪纸首屏舞台",
      targetEn: "24px Collage Hero Stage",
      radius: "24px",
      border: "none",
      shadow: "0 16px 48px rgba(3,3,2,0.08)",
      extra: "bg: #B8CAF5 pastel collage",
      cssSnippet: "border-radius: 24px; overflow: hidden; box-shadow: 0 16px 48px rgba(3,3,2,0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯墨黑胶囊主钮（Try Craft Free）",
      targetEn: "Ink Black Primary Pill",
      restBg: "#030302",
      restBorder: "#030302",
      restColor: "#FFFFFF",
      hoverBg: "#242422",
      hoverBorder: "#242422",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".craft-cta { background: #030302; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.craft-cta:hover { background: #242422; }"
    },
    {
      targetZh: "浅天蓝柔雾体验按钮",
      targetEn: "Frosted Hero Pill CTA",
      restBg: "#E6F0FA",
      restBorder: "#FFFFFF",
      restColor: "#030302",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#0087FF",
      transition: "150ms ease",
      cssSnippet: ".craft-hero-btn { background: rgba(255,255,255,0.75); color: #030302; border-radius: 9999px; transition: all 150ms ease; }\n.craft-hero-btn:hover { background: #FFFFFF; }"
    }
  ]
};
