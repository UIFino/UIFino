import type { CatalogScrapedData } from "@/core/design-md";

export const wiseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://wise.com/",
      desktopImg: "/catalog/wise/pages/home-desktop.jpg",
      mobileImg: "/catalog/wise/pages/home-mobile.jpg",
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
              heightPct: 0.71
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
              topPct: 0.71,
              heightPct: 23.83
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
              topPct: 24.54,
              heightPct: 27.8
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
              topPct: 52.34,
              heightPct: 23.83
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
              topPct: 76.17,
              heightPct: 23.83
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
      path: "/us/pricing",
      url: "https://wise.com/us/pricing",
      desktopImg: "/catalog/wise/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/wise/pages/pricing-mobile.jpg",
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
              heightPct: 1.19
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
          noteZh: "完整承接 /us/pricing 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /us/pricing.",
          bounds: {
            desktop: {
              topPct: 1.19,
              heightPct: 84.98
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
              topPct: 86.17,
              heightPct: 13.83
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
      titleZh: "更新动态",
      titleEn: "Changelog",
      path: "/us/account",
      url: "https://wise.com/us/account",
      desktopImg: "/catalog/wise/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/wise/pages/changelog-mobile.jpg",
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
          nameZh: "更新动态主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /us/account 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /us/account.",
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
    },
    {
      id: "docs",
      titleZh: "企业方案",
      titleEn: "Enterprise",
      path: "/us/business",
      url: "https://wise.com/us/business",
      desktopImg: "/catalog/wise/pages/docs-desktop.jpg",
      mobileImg: "/catalog/wise/pages/docs-mobile.jpg",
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
          nameZh: "企业方案主体内容区",
          nameEn: "Enterprise Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /us/business 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /us/business.",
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
    }
  ],
  sections: [
    {
      id: "wise-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 76px (y: 20px)",
      img: "/catalog/wise/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 76px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 76px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "wise-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 96px)",
      img: "/catalog/wise/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "wise-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3009px)",
      img: "/catalog/wise/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "wise-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 6018px)",
      img: "/catalog/wise/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "wise-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/wise/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "wise-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 9352px)",
      img: "/catalog/wise/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白特性阅读画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "45.1%"
    },
    {
      roleZh: "深森林绿主墨与暗带",
      roleEn: "Deep Forest Green",
      cssVar: "--brand-forest",
      hex: "#163300",
      share: "31.8%"
    },
    {
      roleZh: "活力亮绿首屏与主钮",
      roleEn: "Bright Lime Brand",
      cssVar: "--brand-accent",
      hex: "#9FE870",
      share: "18.2%"
    },
    {
      roleZh: "深墨黑辅助正文色",
      roleEn: "Content Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#0E0F0C",
      share: "4.5%"
    },
    {
      roleZh: "暖灰次级说明文字",
      roleEn: "Muted Slate Text",
      cssVar: "--brand-muted",
      hex: "#454745",
      share: "0.2%"
    },
    {
      roleZh: "浅嫩绿徽标底色",
      roleEn: "Soft Lime Badge Tint",
      cssVar: "--brand-soft",
      hex: "#E2F6D5",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Wise Sans",
      freeAlternative: "Outfit ExtraBold",
      size: "88.5px",
      weight: "800",
      lineHeight: "77.4px (0.875)",
      tracking: "normal",
      cssSnippet: "font-family: \"Outfit\", sans-serif; font-size: 88px; font-weight: 800; line-height: 0.88; text-transform: uppercase; color: #163300;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Wise Sans",
      freeAlternative: "Outfit ExtraBold",
      size: "88.5px",
      weight: "800",
      lineHeight: "77.4px (0.875)",
      tracking: "normal",
      cssSnippet: "font-family: \"Outfit\", sans-serif; font-size: 88px; font-weight: 800; line-height: 0.88; text-transform: uppercase; color: #0E0F0C;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Wise Sans",
      freeAlternative: "Outfit ExtraBold",
      size: "40px",
      weight: "800",
      lineHeight: "34px (0.85)",
      tracking: "normal",
      cssSnippet: "font-family: \"Outfit\", sans-serif; font-size: 40px; font-weight: 800; line-height: 0.85; text-transform: uppercase; color: #9FE870;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "28px (1.40)",
      tracking: "-0.1px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 600; line-height: 1.4; letter-spacing: -0.1px; color: #163300;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深森绿全圆角主注册钮（Sign up）",
      targetEn: "Forest Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "width: 200px · height: 48px · bg: #163300 · ink: #9FE870",
      cssSnippet: "height: 48px; padding: 0 32px; border-radius: 9999px; background: #163300; color: #9FE870; font-weight: 600;"
    },
    {
      targetZh: "亮绿全圆角汇款按钮（Send money）",
      targetEn: "Bright Lime Send CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · bg: #9FE870 · ink: #163300",
      cssSnippet: "height: 48px; width: 100%; border-radius: 9999px; background: #9FE870; color: #163300; font-weight: 600;"
    },
    {
      targetZh: "首屏实时汇率换算大卡",
      targetEn: "Hero Live FX Calculator Card",
      radius: "28px",
      border: "none",
      shadow: "0 20px 44px rgba(22,51,0,0.14)",
      extra: "bg: #FFFFFF · top dark forest header",
      cssSnippet: "border-radius: 28px; background: #FFFFFF; box-shadow: 0 20px 44px rgba(22,51,0,0.14); overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深森绿胶囊主钮（Sign up）",
      targetEn: "Forest Pill Primary CTA",
      restBg: "#163300",
      restBorder: "transparent",
      restColor: "#9FE870",
      hoverBg: "#0F2400",
      hoverBorder: "transparent",
      hoverColor: "#B7F28E",
      transition: "150ms ease-in-out",
      cssSnippet: ".wise-forest-cta { background: #163300; color: #9FE870; border-radius: 9999px; transition: background-color 150ms ease-in-out; }\n.wise-forest-cta:hover { background: #0F2400; }"
    },
    {
      targetZh: "亮绿汇款主钮（Send money）",
      targetEn: "Bright Lime Send CTA",
      restBg: "#9FE870",
      restBorder: "transparent",
      restColor: "#163300",
      hoverBg: "#80E142",
      hoverBorder: "transparent",
      hoverColor: "#163300",
      transition: "150ms ease-in-out",
      cssSnippet: ".wise-lime-cta { background: #9FE870; color: #163300; border-radius: 9999px; }\n.wise-lime-cta:hover { background: #80E142; }"
    }
  ]
};
