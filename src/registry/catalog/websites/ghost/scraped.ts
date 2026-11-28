import type { CatalogScrapedData } from "@/core/design-md";

export const ghostScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1400px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ghost.org/",
      desktopImg: "/catalog/ghost/pages/home-desktop.jpg",
      mobileImg: "/catalog/ghost/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 94px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 94px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 10.44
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
              topPct: 10.44,
              heightPct: 21.49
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
              topPct: 31.93,
              heightPct: 25.08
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
              topPct: 57.01,
              heightPct: 21.49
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
              topPct: 78.5,
              heightPct: 21.5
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
      url: "https://ghost.org/pricing",
      desktopImg: "/catalog/ghost/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/ghost/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 94px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 94px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.56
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
              topPct: 1.56,
              heightPct: 84.66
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
              topPct: 86.22,
              heightPct: 13.78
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
      path: "/changelog",
      url: "https://ghost.org/changelog",
      desktopImg: "/catalog/ghost/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/ghost/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 94px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 94px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 4.35
            },
            mobile: {
              topPct: 0,
              heightPct: 1.49
            }
          }
        },
        {
          index: "02",
          nameZh: "更新日志主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /changelog 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /changelog.",
          bounds: {
            desktop: {
              topPct: 4.35,
              heightPct: 82.26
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
              topPct: 86.61,
              heightPct: 13.39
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
      id: "docs",
      titleZh: "产品特性",
      titleEn: "Product",
      path: "/creators",
      url: "https://ghost.org/creators",
      desktopImg: "/catalog/ghost/pages/docs-desktop.jpg",
      mobileImg: "/catalog/ghost/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 94px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 94px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.05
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
          noteZh: "完整承接 /creators 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /creators.",
          bounds: {
            desktop: {
              topPct: 1.05,
              heightPct: 85.1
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
    }
  ],
  sections: [
    {
      id: "ghost-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 94px (y: 0px)",
      img: "/catalog/ghost/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 94px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 94px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "ghost-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 806px (y: 94px)",
      img: "/catalog/ghost/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "ghost-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/ghost/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "ghost-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/ghost/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "ghost-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/ghost/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "ghost-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/ghost/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白编辑主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "44.2%"
    },
    {
      roleZh: "深炭黑后台与主钮",
      roleEn: "Obsidian Dashboard & CTA",
      cssVar: "--brand-dark",
      hex: "#15171A",
      share: "24.0%"
    },
    {
      roleZh: "深海蓝暗色叙事带",
      roleEn: "Deep Slate Feature Band",
      cssVar: "--brand-slate",
      hex: "#0F172A",
      share: "14.8%"
    },
    {
      roleZh: "浅板岩次级底色",
      roleEn: "Soft Slate Tint",
      cssVar: "--brand-elevated",
      hex: "#E2E8F0",
      share: "13.5%"
    },
    {
      roleZh: "樱粉创作者点缀带",
      roleEn: "Editorial Pink Band",
      cssVar: "--brand-pink",
      hex: "#F8B1E2",
      share: "2.5%"
    },
    {
      roleZh: "明黄版本发布胶囊",
      roleEn: "Amber Launch Pill",
      cssVar: "--brand-amber",
      hex: "#FEC137",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "96px",
      weight: "700",
      lineHeight: "96px (1.00)",
      tracking: "-2.4px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 96px; font-weight: 700; line-height: 1.0; letter-spacing: -2.4px; color: #112220;"
    },
    {
      level: "H2 Metric",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "72px",
      weight: "700",
      lineHeight: "72px (1.00)",
      tracking: "-1.8px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.0; color: #FFFFFF;"
    },
    {
      level: "H3 Section",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "36px (1.00)",
      tracking: "-0.7px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 36px; font-weight: 700; line-height: 1.0; color: #112220;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #64748B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑 6px 主注册钮（Get Started — free）",
      targetEn: "Obsidian 6px Primary CTA",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "0 2px 6px rgba(0,0,0,0.03)",
      extra: "width: 166px · height: 39px · bg: #15171A",
      cssSnippet: "height: 39px; padding: 0 16px; border-radius: 6px; background: #15171A; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "明黄全圆角发布徽章（Just launched: Ghost 6.0）",
      targetEn: "Amber Full-Pill Launch Badge",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "width: 242px · height: 39px · bg: #FEC137 · ink: #000000",
      cssSnippet: "height: 39px; padding: 0 18px; border-radius: 9999px; background: #FEC137; color: #000000; font-weight: 600;"
    },
    {
      targetZh: "暗炭黑创作者分析后台窗体",
      targetEn: "Dark Creator Analytics Frame",
      radius: "14px",
      border: "1px solid #2D333D",
      shadow: "0 24px 60px rgba(0,0,0,0.18)",
      extra: "bg: #15171A · tabular KPI cards",
      cssSnippet: "border-radius: 14px; background: #15171A; border: 1px solid #2D333D; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭黑 6px 主钮",
      targetEn: "Obsidian Primary CTA",
      restBg: "#15171A",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#272A30",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ghost-cta { background: #15171A; color: #FFFFFF; border-radius: 6px; }\n.ghost-cta:hover { background: #272A30; }"
    },
    {
      targetZh: "明黄版本胶囊徽章",
      targetEn: "Amber Release Pill",
      restBg: "#FEC137",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#F5B31C",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ghost-pill { background: #FEC137; color: #000000; border-radius: 9999px; }\n.ghost-pill:hover { background: #F5B31C; }"
    }
  ]
};
