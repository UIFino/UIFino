import type { CatalogScrapedData } from "@/core/design-md";

export const framerScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.framer.com/",
      desktopImg: "/catalog/framer/pages/home-desktop.jpg",
      mobileImg: "/catalog/framer/pages/home-mobile.jpg",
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
      url: "https://www.framer.com/pricing",
      desktopImg: "/catalog/framer/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/framer/pages/pricing-mobile.jpg",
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
              heightPct: 0.78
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
              topPct: 0.78,
              heightPct: 85.33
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
      titleZh: "技术博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://www.framer.com/blog",
      desktopImg: "/catalog/framer/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/framer/pages/changelog-mobile.jpg",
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
          nameZh: "技术博客主体内容区",
          nameEn: "Blog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /blog 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /blog.",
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
      titleZh: "产品特性",
      titleEn: "Product",
      path: "/careers",
      url: "https://www.framer.com/careers",
      desktopImg: "/catalog/framer/pages/docs-desktop.jpg",
      mobileImg: "/catalog/framer/pages/docs-mobile.jpg",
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
              heightPct: 1.96
            },
            mobile: {
              topPct: 0,
              heightPct: 1.27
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
              topPct: 1.96,
              heightPct: 84.31
            },
            mobile: {
              topPct: 1.27,
              heightPct: 84.91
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
              topPct: 86.27,
              heightPct: 13.73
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
      id: "framer-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/framer/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "framer-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/framer/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "framer-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/framer/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "framer-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/framer/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "framer-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/framer/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "framer-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/framer/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "绝对纯黑主画布",
      roleEn: "Pitch Black Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "71.0%"
    },
    {
      roleZh: "暗炭一级模块面",
      roleEn: "Obsidian Surface",
      cssVar: "--brand-surface",
      hex: "#111111",
      share: "19.7%"
    },
    {
      roleZh: "次级浮层面板面",
      roleEn: "Elevated Carbon Panel",
      cssVar: "--brand-elevated",
      hex: "#171717",
      share: "4.6%"
    },
    {
      roleZh: "电光蓝画布焦点色",
      roleEn: "Electric Blue Accent",
      cssVar: "--brand-accent",
      hex: "#0099FF",
      share: "2.1%"
    },
    {
      roleZh: "纯白标题与主钮底",
      roleEn: "Pure White Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "1.6%"
    },
    {
      roleZh: "中性灰副文墨色",
      roleEn: "Muted Neutral Gray",
      cssVar: "--brand-muted",
      hex: "#999999",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GT Walsheim Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "54px",
      weight: "500",
      lineHeight: "54px (1.00)",
      tracking: "-2.16px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 54px; font-weight: 500; line-height: 1.0; letter-spacing: -2.16px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GT Walsheim Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "54px",
      weight: "500",
      lineHeight: "54px (1.00)",
      tracking: "-2.16px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 54px; font-weight: 500; line-height: 1.0; letter-spacing: -2.16px; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "24.3px (1.35)",
      tracking: "-0.2px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.35; letter-spacing: -0.2px; color: #999999;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "16.9px (1.30)",
      tracking: "-0.01px",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白 8px 主行动钮（Get started for free）",
      targetEn: "White 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "width: 148px · height: 34px · bg: #FFFFFF · ink: #050505",
      cssSnippet: "height: 34px; padding: 0 14px; border-radius: 8px; background: #FFFFFF; color: #050505; font-weight: 500;"
    },
    {
      targetZh: "电光蓝发光 AI 画布聚焦框",
      targetEn: "Electric-Blue Luminous Prompt Frame",
      radius: "16px",
      border: "1.5px solid #0099FF",
      shadow: "0 0 40px rgba(0,153,255,0.45)",
      extra: "bg: #0A0E24 · active design-agent frame",
      cssSnippet: "border-radius: 16px; border: 1.5px solid #0099FF; box-shadow: 0 0 40px rgba(0,153,255,0.45);"
    },
    {
      targetZh: "64px 纯黑通栏顶栏",
      targetEn: "64px Obsidian Top Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · bg: #000000",
      cssSnippet: "height: 64px; background: #000000; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白 8px 主行动钮",
      targetEn: "White Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#050505",
      hoverBg: "#E5E5E5",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".framer-cta { background: #FFFFFF; color: #050505; border-radius: 8px; }\n.framer-cta:hover { background: #E5E5E5; }"
    },
    {
      targetZh: "电光蓝画布选中态",
      targetEn: "Electric Blue Active Border",
      restBg: "#111111",
      restBorder: "#242424",
      restColor: "#FFFFFF",
      hoverBg: "#171717",
      hoverBorder: "#0099FF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".framer-card { background: #111111; border: 1px solid #242424; }\n.framer-card:hover { border-color: #0099FF; }"
    }
  ]
};
