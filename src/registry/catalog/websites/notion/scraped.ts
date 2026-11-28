import type { CatalogScrapedData } from "@/core/design-md";

export const notionScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.notion.com/",
      desktopImg: "/catalog/notion/pages/home-desktop.jpg",
      mobileImg: "/catalog/notion/pages/home-mobile.jpg",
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
              heightPct: 1.34
            },
            mobile: {
              topPct: 0,
              heightPct: 1.41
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
              topPct: 1.34,
              heightPct: 23.68
            },
            mobile: {
              topPct: 1.41,
              heightPct: 23.66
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
              topPct: 25.02,
              heightPct: 27.62
            },
            mobile: {
              topPct: 25.07,
              heightPct: 27.61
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
              topPct: 52.64,
              heightPct: 23.68
            },
            mobile: {
              topPct: 52.68,
              heightPct: 23.66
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
              topPct: 76.32,
              heightPct: 23.68
            },
            mobile: {
              topPct: 76.34,
              heightPct: 23.66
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
      url: "https://www.notion.com/pricing",
      desktopImg: "/catalog/notion/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/notion/pages/pricing-mobile.jpg",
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
              heightPct: 0.85
            },
            mobile: {
              topPct: 0,
              heightPct: 1.06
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
              topPct: 1.06,
              heightPct: 85.09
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
              topPct: 86.15,
              heightPct: 13.85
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
      url: "https://www.notion.com/releases",
      desktopImg: "/catalog/notion/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/notion/pages/changelog-mobile.jpg",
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
          noteZh: "完整承接 /releases 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /releases.",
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
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://www.notion.com/customers",
      desktopImg: "/catalog/notion/pages/docs-desktop.jpg",
      mobileImg: "/catalog/notion/pages/docs-mobile.jpg",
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
              heightPct: 1.65
            },
            mobile: {
              topPct: 0,
              heightPct: 0.95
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
              topPct: 1.65,
              heightPct: 84.58
            },
            mobile: {
              topPct: 0.95,
              heightPct: 85.18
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
              topPct: 86.13,
              heightPct: 13.87
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "notion-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/notion/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "notion-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/notion/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "notion-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1340px)",
      img: "/catalog/notion/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "notion-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2681px)",
      img: "/catalog/notion/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "notion-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/notion/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "notion-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 407px (y: 4380px)",
      img: "/catalog/notion/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯粹纸白主画布",
      roleEn: "Pure Paper White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "92.6%"
    },
    {
      roleZh: "暖石次级按钮与卡",
      roleEn: "Warm Stone Surface",
      cssVar: "--brand-surface",
      hex: "#F6F5F4",
      share: "5.5%"
    },
    {
      roleZh: "柔砂浅灰分层底",
      roleEn: "Soft Sand Elevated",
      cssVar: "--brand-elevated",
      hex: "#F5F4F2",
      share: "1.4%"
    },
    {
      roleZh: "纯墨黑主字与主钮",
      roleEn: "Pure Black Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "0.5%"
    },
    {
      roleZh: "暖灰次级正文色",
      roleEn: "Warm Muted Gray Ink",
      cssVar: "--brand-muted",
      hex: "#6F6E69",
      share: "0.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Die Grotesk",
      freeAlternative: "Inter",
      size: "80px",
      weight: "500",
      lineHeight: "80px (1.00)",
      tracking: "-2.4px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 80px; font-weight: 500; line-height: 1.0; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Die Grotesk",
      freeAlternative: "Inter",
      size: "56px",
      weight: "500",
      lineHeight: "60px (1.07)",
      tracking: "-1.6px (-0.028em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.07; letter-spacing: -0.028em; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Die Grotesk",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #6F6E69;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.54; color: #6F6E69;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全胶囊主钮（Get Notion free）",
      targetEn: "Solid Black Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 44px · bg: #000000 · ink: #FFFFFF",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 9999px; background: #000000; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "暖石次级胶囊（Request a demo）",
      targetEn: "Warm Stone Secondary Pill",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · bg: #F6F5F4 · ink: #000000",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 9999px; background: #F6F5F4; color: #000000; font-weight: 500;"
    },
    {
      targetZh: "油画首屏实景窗口容器",
      targetEn: "Hero Workspace Frame",
      radius: "16px",
      border: "1px solid #E6E6E3",
      shadow: "0 12px 40px rgba(0,0,0,0.08)",
      extra: "max-width: 1200px",
      cssSnippet: "border-radius: 16px; border: 1px solid #E6E6E3; box-shadow: 0 12px 40px rgba(0,0,0,0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主胶囊（Get Notion free）",
      targetEn: "Primary Black Pill",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".notion-cta { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.notion-cta:hover { background: #262626; }"
    },
    {
      targetZh: "暖石次级胶囊（Request a demo）",
      targetEn: "Secondary Stone Pill",
      restBg: "#F6F5F4",
      restBorder: "#F6F5F4",
      restColor: "#000000",
      hoverBg: "#EAE9E6",
      hoverBorder: "#EAE9E6",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".notion-sec { background: #F6F5F4; color: #000000; border-radius: 9999px; transition: background-color 150ms ease; }\n.notion-sec:hover { background: #EAE9E6; }"
    }
  ]
};
