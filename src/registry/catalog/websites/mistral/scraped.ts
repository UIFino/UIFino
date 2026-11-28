import type { CatalogScrapedData } from "@/core/design-md";

export const mistralScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://mistral.ai/",
      desktopImg: "/catalog/mistral/pages/home-desktop.jpg",
      mobileImg: "/catalog/mistral/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 49px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 49px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.78
            },
            mobile: {
              topPct: 0,
              heightPct: 0.69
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
              topPct: 0.78,
              heightPct: 23.81
            },
            mobile: {
              topPct: 0.69,
              heightPct: 23.83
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
              topPct: 24.59,
              heightPct: 27.78
            },
            mobile: {
              topPct: 24.52,
              heightPct: 27.81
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
              topPct: 52.37,
              heightPct: 23.81
            },
            mobile: {
              topPct: 52.33,
              heightPct: 23.83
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
              topPct: 76.18,
              heightPct: 23.82
            },
            mobile: {
              topPct: 76.16,
              heightPct: 23.84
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
      url: "https://mistral.ai/pricing",
      desktopImg: "/catalog/mistral/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/mistral/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 49px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 49px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.82
            },
            mobile: {
              topPct: 0,
              heightPct: 5.81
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
              topPct: 0.82,
              heightPct: 85.29
            },
            mobile: {
              topPct: 5.81,
              heightPct: 81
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
              topPct: 86.81,
              heightPct: 13.19
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "技术博客",
      titleEn: "Blog",
      path: "/news",
      url: "https://mistral.ai/news",
      desktopImg: "/catalog/mistral/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/mistral/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 49px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 49px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.48
            },
            mobile: {
              topPct: 0,
              heightPct: 0.76
            }
          }
        },
        {
          index: "02",
          nameZh: "技术博客主体内容区",
          nameEn: "Blog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /news 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /news.",
          bounds: {
            desktop: {
              topPct: 1.48,
              heightPct: 84.73
            },
            mobile: {
              topPct: 0.76,
              heightPct: 85.35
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
              topPct: 86.21,
              heightPct: 13.79
            },
            mobile: {
              topPct: 86.11,
              heightPct: 13.89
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
      url: "https://mistral.ai/customers",
      desktopImg: "/catalog/mistral/pages/docs-desktop.jpg",
      mobileImg: "/catalog/mistral/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 49px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 49px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 5.44
            },
            mobile: {
              topPct: 0,
              heightPct: 5.81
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
              topPct: 5.44,
              heightPct: 81.32
            },
            mobile: {
              topPct: 5.81,
              heightPct: 81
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
              topPct: 86.76,
              heightPct: 13.24
            },
            mobile: {
              topPct: 86.81,
              heightPct: 13.19
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mistral-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 49px (y: 0px)",
      img: "/catalog/mistral/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 49px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 49px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "mistral-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 49px)",
      img: "/catalog/mistral/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "mistral-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1757px)",
      img: "/catalog/mistral/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "mistral-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3513px)",
      img: "/catalog/mistral/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "mistral-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/mistral/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "mistral-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 611px (y: 5407px)",
      img: "/catalog/mistral/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米白主画布",
      roleEn: "Warm Cream Canvas",
      cssVar: "--brand-canvas",
      hex: "#FBFBF8",
      share: "85.5%"
    },
    {
      roleZh: "浅砂次级格栅底",
      roleEn: "Warm Sand Grid Surface",
      cssVar: "--brand-surface",
      hex: "#F5F4EF",
      share: "7.4%"
    },
    {
      roleZh: "深靛墨主字与暗带",
      roleEn: "Deep Indigo Ink & Dark Band",
      cssVar: "--brand-ink",
      hex: "#151524",
      share: "3.6%"
    },
    {
      roleZh: "像素朱橙主强调",
      roleEn: "Pixel Vermilion Accent",
      cssVar: "--brand-accent",
      hex: "#FF5229",
      share: "0.9%"
    },
    {
      roleZh: "像素亮琥珀色阶",
      roleEn: "Pixel Amber Step",
      cssVar: "--brand-amber",
      hex: "#FF8204",
      share: "0.8%"
    },
    {
      roleZh: "像素烈焰红色阶",
      roleEn: "Pixel Flame Red Step",
      cssVar: "--brand-red",
      hex: "#E51300",
      share: "0.6%"
    },
    {
      roleZh: "暖灰 1px 网格线",
      roleEn: "1px Warm Grid Hairline",
      cssVar: "--brand-border",
      hex: "#E4E3DE",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ALTMistral",
      freeAlternative: "Space Grotesk",
      size: "56px",
      weight: "500",
      lineHeight: "60px (1.07)",
      tracking: "-0.56px (-0.01em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.07; letter-spacing: -0.01em; color: #151524;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ALTMistral",
      freeAlternative: "Space Grotesk",
      size: "40px",
      weight: "500",
      lineHeight: "46px (1.15)",
      tracking: "-0.4px (-0.01em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.15; letter-spacing: -0.01em; color: #151524;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "-0.4px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #585866;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19px (1.46)",
      tracking: "0.01em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.46; color: #151524;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶栏直角黑底主按钮（Start building）",
      targetEn: "Flush Sharp Black CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 49px · bg: #07070B · ink: #FBFBF8",
      cssSnippet: "height: 49px; padding: 0 20px; border-radius: 0px; background: #07070B; color: #FBFBF8;"
    },
    {
      targetZh: "1px 细线徽标与内容格",
      targetEn: "1px Hairline Grid Cell",
      radius: "0px",
      border: "1px solid #E4E3DE",
      shadow: "none",
      extra: "bg: #FBFBF8 · container: 1024px",
      cssSnippet: "border-radius: 0px; background: #FBFBF8; border: 1px solid #E4E3DE;"
    },
    {
      targetZh: "紧凑 49px 网格顶栏",
      targetEn: "49px Swiss Grid Navbar",
      radius: "0px",
      border: "1px solid #E4E3DE",
      shadow: "none",
      extra: "height: 49px · bg: #FBFBF8",
      cssSnippet: "height: 49px; background: #FBFBF8; border-bottom: 1px solid #E4E3DE;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶栏主按钮（Start building）",
      targetEn: "Top Bar Primary CTA",
      restBg: "#07070B",
      restBorder: "#07070B",
      restColor: "#FBFBF8",
      hoverBg: "#FF5229",
      hoverBorder: "#FF5229",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".mistral-cta { background: #07070B; color: #FBFBF8; transition: background-color 150ms ease; }\n.mistral-cta:hover { background: #FF5229; }"
    },
    {
      targetZh: "顶栏次级入口（Get in touch）",
      targetEn: "Top Bar Secondary CTA",
      restBg: "#FBFBF8",
      restBorder: "#E4E3DE",
      restColor: "#151524",
      hoverBg: "#F5F4EF",
      hoverBorder: "#151524",
      hoverColor: "#07070B",
      transition: "150ms ease",
      cssSnippet: ".mistral-sec { background: #FBFBF8; color: #151524; border-left: 1px solid #E4E3DE; transition: background-color 150ms ease; }\n.mistral-sec:hover { background: #F5F4EF; }"
    }
  ]
};
