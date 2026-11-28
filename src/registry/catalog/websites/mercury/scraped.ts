import type { CatalogScrapedData } from "@/core/design-md";

export const mercuryScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://mercury.com/",
      desktopImg: "/catalog/mercury/pages/home-desktop.jpg",
      mobileImg: "/catalog/mercury/pages/home-mobile.jpg",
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
      path: "/pricing",
      url: "https://mercury.com/pricing",
      desktopImg: "/catalog/mercury/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/mercury/pages/pricing-mobile.jpg",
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
              heightPct: 1.01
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
              topPct: 1.01,
              heightPct: 85.13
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
              topPct: 86.14,
              heightPct: 13.86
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
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/releases",
      url: "https://mercury.com/releases",
      desktopImg: "/catalog/mercury/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/mercury/pages/changelog-mobile.jpg",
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
              heightPct: 0.79
            },
            mobile: {
              topPct: 0,
              heightPct: 8.53
            }
          }
        },
        {
          index: "02",
          nameZh: "更新日志主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /releases 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /releases.",
          bounds: {
            desktop: {
              topPct: 0.79,
              heightPct: 85.32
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
    },
    {
      id: "docs",
      titleZh: "产品特性",
      titleEn: "Product",
      path: "/personal-banking",
      url: "https://mercury.com/personal-banking",
      desktopImg: "/catalog/mercury/pages/docs-desktop.jpg",
      mobileImg: "/catalog/mercury/pages/docs-mobile.jpg",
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
          nameZh: "产品特性主体内容区",
          nameEn: "Product Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /personal-banking 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /personal-banking.",
          bounds: {
            desktop: {
              topPct: 8,
              heightPct: 79.12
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
              topPct: 87.12,
              heightPct: 12.88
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
      id: "mercury-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/mercury/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 72px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 72px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "mercury-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 72px)",
      img: "/catalog/mercury/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "mercury-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/mercury/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "mercury-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/mercury/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "mercury-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/mercury/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "mercury-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/mercury/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "黑曜靛深色主画布",
      roleEn: "Obsidian Indigo Canvas",
      cssVar: "--brand-canvas",
      hex: "#171721",
      share: "93.5%"
    },
    {
      roleZh: "深靛灰一级卡片面",
      roleEn: "Deep Indigo Surface",
      cssVar: "--brand-surface",
      hex: "#1E1E2A",
      share: "5.6%"
    },
    {
      roleZh: "浮层面板次级深灰",
      roleEn: "Elevated Panel Surface",
      cssVar: "--brand-elevated",
      hex: "#272735",
      share: "0.3%"
    },
    {
      roleZh: "雾灰蓝细边框与次级钮",
      roleEn: "Muted Slate Border",
      cssVar: "--brand-border",
      hex: "#AFB2CE",
      share: "0.2%"
    },
    {
      roleZh: "象牙白主文本墨色",
      roleEn: "Alabaster Ink",
      cssVar: "--brand-ink",
      hex: "#EDEDF3",
      share: "0.2%"
    },
    {
      roleZh: "钴蓝胶囊主行动色",
      roleEn: "Cobalt Pill Primary",
      cssVar: "--brand-accent",
      hex: "#5266EB",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "arcadiaDisplay",
      freeAlternative: "Plus Jakarta Sans",
      size: "49.3px",
      weight: "480",
      lineHeight: "54.3px (1.10)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 49px; font-weight: 500; line-height: 1.1; color: #EDEDF3;"
    },
    {
      level: "H2 Section",
      detectedFamily: "arcadiaDisplay",
      freeAlternative: "Plus Jakarta Sans",
      size: "42px",
      weight: "480",
      lineHeight: "48.3px (1.15)",
      tracking: "0.42px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 42px; font-weight: 500; line-height: 1.15; letter-spacing: 0.42px; color: #EDEDF3;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "arcadia",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #EDEDF3;"
    },
    {
      level: "Body Copy",
      detectedFamily: "arcadia",
      freeAlternative: "Inter",
      size: "18px",
      weight: "480",
      lineHeight: "24.3px (1.35)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.35; color: #C3C3CC;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钴蓝全圆角主开户按钮（Open account）",
      targetEn: "Cobalt Pill Primary CTA",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "width: 146px · height: 40px · bg: #5266EB",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 32px; background: #5266EB; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "半透明雾面次级胶囊钮（Contact sales）",
      targetEn: "Frosted Pill Secondary CTA",
      radius: "40px",
      border: "1px solid rgba(175,178,206,0.35)",
      shadow: "none",
      extra: "width: 147px · height: 40px · backdrop blur",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 40px; background: rgba(175,178,206,0.22); color: #EDEDF3; border: 1px solid rgba(175,178,206,0.35);"
    },
    {
      targetZh: "72px 黑曜靛全局顶栏",
      targetEn: "72px Obsidian Header Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 72px · bg: #171721",
      cssSnippet: "height: 72px; background: #171721; color: #EDEDF3;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主按钮（Open account）",
      targetEn: "Cobalt Primary CTA",
      restBg: "#5266EB",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#4355D6",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".mercury-cta { background: #5266EB; color: #FFFFFF; border-radius: 32px; transition: background-color 300ms cubic-bezier(0,0,0.2,1); }\n.mercury-cta:hover { background: #4355D6; }"
    },
    {
      targetZh: "磨砂次级按钮（Contact sales）",
      targetEn: "Frosted Secondary CTA",
      restBg: "rgba(175,178,206,0.22)",
      restBorder: "rgba(175,178,206,0.35)",
      restColor: "#EDEDF3",
      hoverBg: "rgba(175,178,206,0.34)",
      hoverBorder: "#AFB2CE",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".mercury-ghost { background: rgba(175,178,206,0.22); color: #EDEDF3; border: 1px solid rgba(175,178,206,0.35); border-radius: 40px; }\n.mercury-ghost:hover { background: rgba(175,178,206,0.34); }"
    }
  ]
};
