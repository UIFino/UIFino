import type { CatalogScrapedData } from "@/core/design-md";

export const dubScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://dub.co/",
      desktopImg: "/catalog/dub/pages/home-desktop.jpg",
      mobileImg: "/catalog/dub/pages/home-mobile.jpg",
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
      url: "https://dub.co/pricing",
      desktopImg: "/catalog/dub/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/dub/pages/pricing-mobile.jpg",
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
              heightPct: 1.04
            },
            mobile: {
              topPct: 0,
              heightPct: 0.94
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
              topPct: 0.94,
              heightPct: 85.19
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
              topPct: 86.13,
              heightPct: 13.87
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
      url: "https://dub.co/changelog",
      desktopImg: "/catalog/dub/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/dub/pages/changelog-mobile.jpg",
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
              heightPct: 0.64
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
              topPct: 0.64,
              heightPct: 85.45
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
              topPct: 86.09,
              heightPct: 13.91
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
      url: "https://dub.co/docs",
      desktopImg: "/catalog/dub/pages/docs-desktop.jpg",
      mobileImg: "/catalog/dub/pages/docs-mobile.jpg",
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
              heightPct: 1.97
            },
            mobile: {
              topPct: 0,
              heightPct: 1.3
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
              topPct: 1.97,
              heightPct: 84.31
            },
            mobile: {
              topPct: 1.3,
              heightPct: 84.88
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
              topPct: 86.28,
              heightPct: 13.72
            },
            mobile: {
              topPct: 86.18,
              heightPct: 13.82
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dub-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/dub/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "dub-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/dub/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "dub-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/dub/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "dub-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/dub/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "dub-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/dub/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "dub-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 402px (y: 320px)",
      img: "/catalog/dub/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白卡片与顶栏",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "46.2%"
    },
    {
      roleZh: "浅灰白页面主画布",
      roleEn: "Off-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "37.8%"
    },
    {
      roleZh: "1px 结构边框细灰",
      roleEn: "1px Hairline Border",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "6.4%"
    },
    {
      roleZh: "浅中灰次级悬停面",
      roleEn: "Subtle Hover Fill",
      cssVar: "--brand-elevated",
      hex: "#F5F5F5",
      share: "4.4%"
    },
    {
      roleZh: "炭黑主按钮与主墨色",
      roleEn: "Obsidian Primary & Ink",
      cssVar: "--brand-ink",
      hex: "#171717",
      share: "3.9%"
    },
    {
      roleZh: "归因统计琥珀橙高亮",
      roleEn: "Metric Orange Accent",
      cssVar: "--brand-metric",
      hex: "#EA580C",
      share: "1.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "55.2px (1.15)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.15; letter-spacing: -0.02em; color: #171717;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.0; color: #171717;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #525252;"
    },
    {
      level: "Code & Metric",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "24px",
      weight: "500",
      lineHeight: "32px (1.33)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 24px; font-weight: 500; font-variant-numeric: tabular-nums; color: #EA580C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "炭黑 8px 主行动钮（Start for free）",
      targetEn: "Obsidian 8px Primary CTA",
      radius: "8px",
      border: "1px solid #171717",
      shadow: "0 1px 2px rgba(0,0,0,0.08)",
      extra: "height: 40px · bg: #171717 · ink: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 8px; background: #171717; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "白底 1px 细框次级钮（Get a demo）",
      targetEn: "White 1px Bordered Secondary CTA",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "0 1px 2px rgba(0,0,0,0.04)",
      extra: "height: 40px · bg: #FFFFFF · ink: #171717",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 8px; background: #FFFFFF; color: #171717; border: 1px solid #E5E5E5;"
    },
    {
      targetZh: "白底功能切换胶囊标签（Affiliate / Analytics）",
      targetEn: "Feature Switcher Tab Chip",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "0 2px 6px rgba(0,0,0,0.04)",
      extra: "bg: #FFFFFF · 16px colored icon chip",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #E5E5E5; padding: 6px 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑主按钮（Start for free）",
      targetEn: "Obsidian Primary CTA",
      restBg: "#171717",
      restBorder: "#171717",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".dub-cta { background: #171717; color: #FFFFFF; border-radius: 8px; }\n.dub-cta:hover { background: #262626; }"
    },
    {
      targetZh: "白底细框次级钮（Get a demo）",
      targetEn: "White Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#171717",
      hoverBg: "#F5F5F5",
      hoverBorder: "#D4D4D4",
      hoverColor: "#171717",
      transition: "150ms ease",
      cssSnippet: ".dub-secondary { background: #FFFFFF; border: 1px solid #E5E5E5; color: #171717; }\n.dub-secondary:hover { background: #F5F5F5; border-color: #D4D4D4; }"
    }
  ]
};
