import type { CatalogScrapedData } from "@/core/design-md";

export const exaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://exa.ai/",
      desktopImg: "/catalog/exa/pages/home-desktop.jpg",
      mobileImg: "/catalog/exa/pages/home-mobile.jpg",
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
              heightPct: 0.71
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
              topPct: 0.71,
              heightPct: 23.83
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
              topPct: 24.54,
              heightPct: 27.8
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
              topPct: 52.34,
              heightPct: 23.83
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
              topPct: 76.17,
              heightPct: 23.83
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
      url: "https://exa.ai/pricing",
      desktopImg: "/catalog/exa/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/exa/pages/pricing-mobile.jpg",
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
              topPct: 0.85,
              heightPct: 85.27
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
              topPct: 86.12,
              heightPct: 13.88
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
      titleZh: "技术博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://exa.ai/blog",
      desktopImg: "/catalog/exa/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/exa/pages/changelog-mobile.jpg",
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
              heightPct: 0.68
            },
            mobile: {
              topPct: 0,
              heightPct: 7.58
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
              topPct: 0.68,
              heightPct: 85.42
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
              topPct: 86.1,
              heightPct: 13.9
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
      url: "https://exa.ai/docs",
      desktopImg: "/catalog/exa/pages/docs-desktop.jpg",
      mobileImg: "/catalog/exa/pages/docs-mobile.jpg",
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
              heightPct: 3.36
            },
            mobile: {
              topPct: 0,
              heightPct: 2.45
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
              topPct: 3.36,
              heightPct: 83.11
            },
            mobile: {
              topPct: 2.45,
              heightPct: 83.89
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
              topPct: 86.47,
              heightPct: 13.53
            },
            mobile: {
              topPct: 86.34,
              heightPct: 13.66
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "exa-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/exa/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "exa-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/exa/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "exa-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2531px)",
      img: "/catalog/exa/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "exa-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 5062px)",
      img: "/catalog/exa/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "exa-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/exa/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "exa-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 7615px)",
      img: "/catalog/exa/sections/06-footer.jpg",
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
      share: "67.2%"
    },
    {
      roleZh: "暖米浅灰辅助底",
      roleEn: "Warm Paper Surface",
      cssVar: "--brand-surface",
      hex: "#FAF9F7",
      share: "13.2%"
    },
    {
      roleZh: "深炭黑评测对照带",
      roleEn: "Charcoal Benchmark Band",
      cssVar: "--brand-dark-band",
      hex: "#181815",
      share: "9.6%"
    },
    {
      roleZh: "高纯钴蓝数据焦点",
      roleEn: "Cobalt Blue Accent",
      cssVar: "--brand-accent",
      hex: "#0137E1",
      share: "5.4%"
    },
    {
      roleZh: "纯黑主按钮与标题",
      roleEn: "Pure Black Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "2.4%"
    },
    {
      roleZh: "浅灰细框网格线",
      roleEn: "Crisp Grid Border",
      cssVar: "--brand-border",
      hex: "#E4E2DF",
      share: "2.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Arizona",
      freeAlternative: "Newsreader",
      size: "63.2px",
      weight: "400",
      lineHeight: "66px (1.04)",
      tracking: "-1.9px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 63px; font-weight: 400; line-height: 1.04; letter-spacing: -0.03em; color: #101321;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Arizona",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "52.8px (1.10)",
      tracking: "-1.44px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1.1; letter-spacing: -0.03em; color: #101321;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ABCDiatype",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "26px (1.44)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.44; color: #444444;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16.8px (1.40)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.4; color: #0137E1;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "4px 纯黑主行动按钮（Try API for free）",
      targetEn: "4px Solid Black Primary CTA",
      radius: "4px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 40px · bg: #000000 · ink: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 4px; background: #000000; color: #FFFFFF; border: 1px solid #000000;"
    },
    {
      targetZh: "API 演练窗与客户网格卡",
      targetEn: "API Playground & Grid Card",
      radius: "8px",
      border: "1px solid #E4E2DF",
      shadow: "0 4px 20px rgba(16,19,33,0.04)",
      extra: "bg: #FFFFFF · max-width: 1280px",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #E4E2DF;"
    },
    {
      targetZh: "钴蓝提交箭头方块",
      targetEn: "Cobalt Submit Icon Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "bg: #0137E1 · ink: #FFFFFF",
      cssSnippet: "width: 32px; height: 32px; border-radius: 6px; background: #0137E1; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主按钮（Try API for free）",
      targetEn: "Black Primary CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#1F2230",
      hoverBorder: "#1F2230",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".exa-cta { background: #000000; color: #FFFFFF; border-radius: 4px; transition: background-color 150ms ease; }\n.exa-cta:hover { background: #1F2230; }"
    },
    {
      targetZh: "钴蓝演练窗执行按钮",
      targetEn: "Cobalt Query Submit",
      restBg: "#0137E1",
      restBorder: "#0137E1",
      restColor: "#FFFFFF",
      hoverBg: "#002BB3",
      hoverBorder: "#002BB3",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".exa-run { background: #0137E1; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.exa-run:hover { background: #002BB3; }"
    }
  ]
};
