import type { CatalogScrapedData } from "@/core/design-md";

export const cursorScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1300px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://cursor.com/",
      desktopImg: "/catalog/cursor/pages/home-desktop.jpg",
      mobileImg: "/catalog/cursor/pages/home-mobile.jpg",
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
              heightPct: 0.63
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
              topPct: 0.63,
              heightPct: 23.85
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
              topPct: 24.48,
              heightPct: 27.82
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
              topPct: 52.3,
              heightPct: 23.85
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
              topPct: 76.15,
              heightPct: 23.85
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
      url: "https://cursor.com/pricing",
      desktopImg: "/catalog/cursor/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/cursor/pages/pricing-mobile.jpg",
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
              heightPct: 0.85
            },
            mobile: {
              topPct: 0,
              heightPct: 1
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
              topPct: 0.85,
              heightPct: 85.27
            },
            mobile: {
              topPct: 1,
              heightPct: 85.14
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
              topPct: 86.12,
              heightPct: 13.88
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
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://cursor.com/changelog",
      desktopImg: "/catalog/cursor/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/cursor/pages/changelog-mobile.jpg",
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
              heightPct: 0.51
            },
            mobile: {
              topPct: 0,
              heightPct: 6.16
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
              topPct: 0.51,
              heightPct: 85.56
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
              topPct: 86.07,
              heightPct: 13.93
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
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://cursor.com/docs",
      desktopImg: "/catalog/cursor/pages/docs-desktop.jpg",
      mobileImg: "/catalog/cursor/pages/docs-mobile.jpg",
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
              heightPct: 6.16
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
              topPct: 5.78,
              heightPct: 81.03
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
              topPct: 86.81,
              heightPct: 13.19
            },
            mobile: {
              topPct: 86.86,
              heightPct: 13.14
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cursor-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 52px (y: 0px)",
      img: "/catalog/cursor/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 52px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 52px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "cursor-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 52px)",
      img: "/catalog/cursor/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "cursor-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2296px)",
      img: "/catalog/cursor/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "cursor-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 4591px)",
      img: "/catalog/cursor/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "cursor-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/cursor/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "cursor-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 526px (y: 7673px)",
      img: "/catalog/cursor/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖石米白主画布",
      roleEn: "Warm Stone Canvas",
      cssVar: "--brand-canvas",
      hex: "#F7F7F4",
      share: "53.2%"
    },
    {
      roleZh: "浅砂卡片容器底",
      roleEn: "Soft Sand Card Surface",
      cssVar: "--brand-surface",
      hex: "#F2F1ED",
      share: "38.9%"
    },
    {
      roleZh: "暖灰分隔与景深边",
      roleEn: "Warm Taupe Border",
      cssVar: "--brand-border",
      hex: "#D9D5CF",
      share: "2.0%"
    },
    {
      roleZh: "深炭褐正文与主钮",
      roleEn: "Deep Espresso Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#26251E",
      share: "2.6%"
    },
    {
      roleZh: "亮白内窗内容底",
      roleEn: "Crisp Window Interior",
      cssVar: "--brand-panel",
      hex: "#FCFCFC",
      share: "1.3%"
    },
    {
      roleZh: "焦橙色链接强调",
      roleEn: "Burnt Orange Link Accent",
      cssVar: "--brand-accent",
      hex: "#F54E00",
      share: "1.0%"
    },
    {
      roleZh: "松林绿状态细框",
      roleEn: "Forest Green Status Accent",
      cssVar: "--brand-status",
      hex: "#34785C",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "CursorGothic",
      freeAlternative: "Inter",
      size: "26px",
      weight: "400",
      lineHeight: "32.5px (1.25)",
      tracking: "-0.325px (-0.012em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 26px; font-weight: 400; line-height: 1.25; letter-spacing: -0.012em; color: #26251E;"
    },
    {
      level: "H2 Section",
      detectedFamily: "CursorGothic",
      freeAlternative: "Inter",
      size: "72px",
      weight: "400",
      lineHeight: "79.2px (1.10)",
      tracking: "-2.16px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 72px; font-weight: 400; line-height: 1.1; letter-spacing: -0.03em; color: #26251E;"
    },
    {
      level: "Body Copy",
      detectedFamily: "CursorGothic",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0.08px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #6B685E;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "berkeleyMono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18.6px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.43; color: #26251E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭胶囊主按钮（Download for macOS）",
      targetEn: "Espresso Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #26251E",
      shadow: "none",
      extra: "bg: #26251E · ink: #F7F7F4",
      cssSnippet: "padding: 10px 18px; border-radius: 9999px; background: #26251E; color: #F7F7F4; border: 1px solid #26251E;"
    },
    {
      targetZh: "暖砂客户徽标与特性卡",
      targetEn: "Warm Sand Bento & Logo Card",
      radius: "10px",
      border: "1px solid rgba(38,37,30,0.06)",
      shadow: "none",
      extra: "bg: #F2F1ED · max-width: 1300px",
      cssSnippet: "border-radius: 10px; background: #F2F1ED; border: 1px solid rgba(38,37,30,0.06);"
    },
    {
      targetZh: "极简 52px 通栏顶栏",
      targetEn: "52px Minimal Top Navbar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 52px · bg: #F7F7F4",
      cssSnippet: "height: 52px; background: #F7F7F4; max-width: 1300px; margin: 0 auto;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭下载主胶囊",
      targetEn: "Primary Download Pill",
      restBg: "#26251E",
      restBorder: "#26251E",
      restColor: "#F7F7F4",
      hoverBg: "#3D3B32",
      hoverBorder: "#3D3B32",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".cursor-cta { background: #26251E; color: #F7F7F4; border-radius: 9999px; transition: background-color 150ms ease; }\n.cursor-cta:hover { background: #3D3B32; }"
    },
    {
      targetZh: "次级浅砂按钮（Request a demo）",
      targetEn: "Secondary Sand Pill",
      restBg: "#EBEAE5",
      restBorder: "#D9D5CF",
      restColor: "#26251E",
      hoverBg: "#E2E0D9",
      hoverBorder: "#C6C2BA",
      hoverColor: "#141414",
      transition: "150ms ease",
      cssSnippet: ".cursor-sec { background: #EBEAE5; color: #26251E; border-radius: 9999px; transition: background-color 150ms ease; }\n.cursor-sec:hover { background: #E2E0D9; }"
    },
    {
      targetZh: "顶栏导航菜单链接",
      targetEn: "Header Navigation Link",
      restBg: "#F7F7F4",
      restBorder: "#F7F7F4",
      restColor: "#6B685E",
      hoverBg: "#F2F1ED",
      hoverBorder: "#F2F1ED",
      hoverColor: "#26251E",
      transition: "150ms ease",
      cssSnippet: ".cursor-nav { color: #6B685E; transition: color 150ms ease; }\n.cursor-nav:hover { color: #26251E; }"
    }
  ]
};
