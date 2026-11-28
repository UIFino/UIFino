import type { CatalogScrapedData } from "@/core/design-md";

export const calComScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://cal.com/",
      desktopImg: "/catalog/cal-com/pages/home-desktop.jpg",
      mobileImg: "/catalog/cal-com/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 64px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 64px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 7.11
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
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
              topPct: 7.11,
              heightPct: 22.29
            },
            mobile: {
              topPct: 7.58,
              heightPct: 22.18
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
              topPct: 29.4,
              heightPct: 26.01
            },
            mobile: {
              topPct: 29.76,
              heightPct: 25.88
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
              topPct: 55.41,
              heightPct: 22.29
            },
            mobile: {
              topPct: 55.64,
              heightPct: 22.18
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
              topPct: 77.7,
              heightPct: 22.3
            },
            mobile: {
              topPct: 77.82,
              heightPct: 22.18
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
      url: "https://cal.com/pricing",
      desktopImg: "/catalog/cal-com/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/cal-com/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 64px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 64px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.77
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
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
              topPct: 0.77,
              heightPct: 85.34
            },
            mobile: {
              topPct: 7.58,
              heightPct: 79.48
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
              topPct: 87.06,
              heightPct: 12.94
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
      url: "https://cal.com/changelog",
      desktopImg: "/catalog/cal-com/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/cal-com/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 64px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 64px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 7.11
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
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
              topPct: 7.11,
              heightPct: 79.89
            },
            mobile: {
              topPct: 7.58,
              heightPct: 79.48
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
              topPct: 87,
              heightPct: 13
            },
            mobile: {
              topPct: 87.06,
              heightPct: 12.94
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
      url: "https://cal.com/docs",
      desktopImg: "/catalog/cal-com/pages/docs-desktop.jpg",
      mobileImg: "/catalog/cal-com/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 64px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 64px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.23
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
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
              topPct: 1.23,
              heightPct: 84.94
            },
            mobile: {
              topPct: 7.58,
              heightPct: 79.48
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
              topPct: 86.17,
              heightPct: 13.83
            },
            mobile: {
              topPct: 87.06,
              heightPct: 12.94
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cal-com-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/cal-com/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "cal-com-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 836px (y: 64px)",
      img: "/catalog/cal-com/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "cal-com-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/cal-com/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "cal-com-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/cal-com/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "cal-com-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/cal-com/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "cal-com-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/cal-com/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白极简主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "54.2%"
    },
    {
      roleZh: "浅灰微件与卡片底",
      roleEn: "Cool Light Gray Surface",
      cssVar: "--brand-surface",
      hex: "#F3F4F6",
      share: "35.2%"
    },
    {
      roleZh: "纯黑重音与图标色",
      roleEn: "Deep Black Accent",
      cssVar: "--brand-accent",
      hex: "#111111",
      share: "8.5%"
    },
    {
      roleZh: "深炭正文与主按钮",
      roleEn: "Charcoal Ink & Primary CTA",
      cssVar: "--brand-ink",
      hex: "#242424",
      share: "1.1%"
    },
    {
      roleZh: "暖纸微调辅助面",
      roleEn: "Warm Paper Tint",
      cssVar: "--brand-elevated",
      hex: "#FBFAF7",
      share: "0.5%"
    },
    {
      roleZh: "冷灰 1px 细框边",
      roleEn: "Crisp 1px Border",
      cssVar: "--brand-border",
      hex: "#E5E7EB",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "calSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "80px",
      weight: "700",
      lineHeight: "86.4px (1.08)",
      tracking: "-0.8px (-0.01em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 80px; font-weight: 700; line-height: 1.08; letter-spacing: -0.01em; color: #242424;"
    },
    {
      level: "H2 Section",
      detectedFamily: "calSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "52px",
      weight: "700",
      lineHeight: "56px (1.08)",
      tracking: "-0.5px (-0.01em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 52px; font-weight: 700; line-height: 1.08; letter-spacing: -0.01em; color: #242424;"
    },
    {
      level: "Body Copy",
      detectedFamily: "calSans",
      freeAlternative: "Inter",
      size: "20px",
      weight: "500",
      lineHeight: "28px (1.40)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.4; color: #5F6570;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.5; color: #242424;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭 14px 大尺寸主按钮（Sign up with Google）",
      targetEn: "14px Charcoal Primary OAuth CTA",
      radius: "14px",
      border: "1px solid #242424",
      shadow: "none",
      extra: "height: 64px · bg: #242424 · ink: #FFFFFF",
      cssSnippet: "height: 64px; padding: 0 28px; border-radius: 14px; background: #242424; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "纯白细框次级按钮（Sign up with Microsoft）",
      targetEn: "14px White Outlined OAuth CTA",
      radius: "14px",
      border: "1px solid #E5E7EB",
      shadow: "0 1px 2px rgba(0,0,0,0.04)",
      extra: "height: 64px · bg: #FFFFFF · ink: #242424",
      cssSnippet: "height: 64px; padding: 0 28px; border-radius: 14px; background: #FFFFFF; color: #242424; border: 1px solid #E5E7EB;"
    },
    {
      targetZh: "发布公告眉标胶囊（NEW Cal.com launches v7）",
      targetEn: "Release Announcement Badge",
      radius: "8px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "height: 32px · bg: #FFFFFF",
      cssSnippet: "height: 32px; padding: 0 12px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E5E7EB; color: #242424;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭主按钮（Sign up with Google）",
      targetEn: "Primary OAuth CTA",
      restBg: "#242424",
      restBorder: "#242424",
      restColor: "#FFFFFF",
      hoverBg: "#111111",
      hoverBorder: "#111111",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".cal-cta { background: #242424; color: #FFFFFF; border-radius: 14px; transition: background-color 150ms ease; }\n.cal-cta:hover { background: #111111; }"
    },
    {
      targetZh: "白底描边按钮（Sign up with Microsoft）",
      targetEn: "Secondary OAuth CTA",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#242424",
      hoverBg: "#F3F4F6",
      hoverBorder: "#D1D5DB",
      hoverColor: "#111111",
      transition: "150ms ease",
      cssSnippet: ".cal-sec { background: #FFFFFF; color: #242424; border: 1px solid #E5E7EB; border-radius: 14px; transition: all 150ms ease; }\n.cal-sec:hover { background: #F3F4F6; border-color: #D1D5DB; }"
    }
  ]
};
