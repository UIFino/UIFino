import type { CatalogScrapedData } from "@/core/design-md";

export const airbnbScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.airbnb.com/",
      desktopImg: "/catalog/airbnb/pages/home-desktop.jpg",
      mobileImg: "/catalog/airbnb/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 96px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 96px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 4.2
            },
            mobile: {
              topPct: 0,
              heightPct: 1.71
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
              topPct: 4.2,
              heightPct: 22.99
            },
            mobile: {
              topPct: 1.71,
              heightPct: 23.59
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
              topPct: 27.19,
              heightPct: 26.82
            },
            mobile: {
              topPct: 25.3,
              heightPct: 27.52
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
              topPct: 54.01,
              heightPct: 22.99
            },
            mobile: {
              topPct: 52.82,
              heightPct: 23.59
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
              topPct: 77,
              heightPct: 23
            },
            mobile: {
              topPct: 76.41,
              heightPct: 23.59
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/homes",
      url: "https://www.airbnb.com/homes",
      desktopImg: "/catalog/airbnb/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/airbnb/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 96px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 96px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.97
            },
            mobile: {
              topPct: 0,
              heightPct: 1.78
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /homes 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /homes.",
          bounds: {
            desktop: {
              topPct: 2.97,
              heightPct: 83.45
            },
            mobile: {
              topPct: 1.78,
              heightPct: 84.47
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
              topPct: 86.42,
              heightPct: 13.58
            },
            mobile: {
              topPct: 86.25,
              heightPct: 13.75
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新动态",
      titleEn: "Changelog",
      path: "/hotels",
      url: "https://www.airbnb.com/hotels",
      desktopImg: "/catalog/airbnb/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/airbnb/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 96px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 96px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 3.02
            },
            mobile: {
              topPct: 0,
              heightPct: 2.07
            }
          }
        },
        {
          index: "02",
          nameZh: "更新动态主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /hotels 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /hotels.",
          bounds: {
            desktop: {
              topPct: 3.02,
              heightPct: 83.4
            },
            mobile: {
              topPct: 2.07,
              heightPct: 84.22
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
              topPct: 86.42,
              heightPct: 13.58
            },
            mobile: {
              topPct: 86.29,
              heightPct: 13.71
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
      url: "https://www.airbnb.com/careers",
      desktopImg: "/catalog/airbnb/pages/docs-desktop.jpg",
      mobileImg: "/catalog/airbnb/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 96px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 96px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.96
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
          noteZh: "完整承接 /careers 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /careers.",
          bounds: {
            desktop: {
              topPct: 1.96,
              heightPct: 84.31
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
              topPct: 86.27,
              heightPct: 13.73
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
      id: "airbnb-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 96px (y: 76px)",
      img: "/catalog/airbnb/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 96px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 96px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "airbnb-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 172px)",
      img: "/catalog/airbnb/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "airbnb-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 640px)",
      img: "/catalog/airbnb/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "airbnb-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1280px)",
      img: "/catalog/airbnb/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "airbnb-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/airbnb/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "airbnb-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 741px (y: 1545px)",
      img: "/catalog/airbnb/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "主页面与卡片网格画布",
      roleEn: "Canvas Pure White",
      cssVar: "--brand-c1",
      hex: "#FFFFFF",
      share: "60.0%"
    },
    {
      roleZh: "页脚与柔和分区容器底色",
      roleEn: "Surface Warm Gray",
      cssVar: "--brand-c2",
      hex: "#F7F7F7",
      share: "30.6%"
    },
    {
      roleZh: "胶囊搜索栏描边与分区细线",
      roleEn: "Hairline Border",
      cssVar: "--brand-c3",
      hex: "#DDDDDD",
      share: "4.8%"
    },
    {
      roleZh: "顶部 AI 搜索切换提示条",
      roleEn: "Top Promo Charcoal",
      cssVar: "--brand-c4",
      hex: "#282828",
      share: "3.0%"
    },
    {
      roleZh: "主标题、地名与价格强对比文字",
      roleEn: "Primary Ink",
      cssVar: "--brand-c5",
      hex: "#222222",
      share: "—"
    },
    {
      roleZh: "副文案、分类说明与页脚辅助链接",
      roleEn: "Muted Ink",
      cssVar: "--brand-c6",
      hex: "#6C6C6C",
      share: "—"
    },
    {
      roleZh: "圆形搜索主按钮与核心交互高亮",
      roleEn: "Rausch Brand Accent",
      cssVar: "--brand-c7",
      hex: "#DA1249",
      share: "—"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Airbnb Cereal VF",
      freeAlternative: "Plus Jakarta Sans",
      size: "22px",
      weight: "500",
      lineHeight: "26px",
      tracking: "-0.44px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 22px; font-weight: 500; line-height: 26px; letter-spacing: -0.44px; color: #222222;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Airbnb Cereal VF",
      freeAlternative: "Plus Jakarta Sans",
      size: "14px",
      weight: "500",
      lineHeight: "18px",
      tracking: "0px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 14px; font-weight: 500; line-height: 18px; letter-spacing: 0px; color: #222222;"
    },
    {
      level: "Body / Meta",
      detectedFamily: "Airbnb Cereal VF",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "0px",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 14px; font-weight: 400; line-height: 20px; letter-spacing: 0px; color: #6C6C6C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部保留 96px 白色主导航与居中大胶囊搜索栏",
      targetEn: "Header Nav",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "96px height · centered category icons + pill search bar",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 96px height · centered category icons + pill search bar */"
    },
    {
      targetZh: "实拍卡片采用 16px–20px 圆角，无外框直接落于纯白画布",
      targetEn: "Listing Card Photo",
      radius: "20px",
      border: "less on #FFFFFF",
      shadow: "none",
      extra: "16px–20px radius · 1:1 / 4:3 crop · borderless on #FFFFFF",
      cssSnippet: "border-radius: 20px; border: less on #FFFFFF; /* 16px–20px radius · 1:1 / 4:3 crop · borderless on #FFFFFF */"
    },
    {
      targetZh: "浅灰 #F7F7F7 宽幅页脚承载灵感目的地与三栏支持导航",
      targetEn: "Footer Matrix",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "741px height · #F7F7F7 surface · 6-col getaways + 3-col links",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 741px height · #F7F7F7 surface · 6-col getaways + 3-col links */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "胶囊分段悬停呈浅灰高亮并保持圆角贴合",
      targetEn: "Search Pill Segment",
      restBg: "#FFFFFF",
      restBorder: "#DDDDDD",
      restColor: "#111827",
      hoverBg: "#EBEBEB",
      hoverBorder: "#DDDDDD",
      hoverColor: "#111827",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".airbnb-interactive { background: #FFFFFF; border-color: #DDDDDD; color: #111827; transition: all 180ms ease; }\n.airbnb-interactive:hover { background: #EBEBEB; border-color: #DDDDDD; color: #111827; }"
    },
    {
      targetZh: "圆形搜索主钮悬停加深 Rausch 珊瑚红",
      targetEn: "Primary Search CTA",
      restBg: "#FF385C",
      restBorder: "transparent",
      restColor: "#111827",
      hoverBg: "#C11042",
      hoverBorder: "transparent",
      hoverColor: "#111827",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".airbnb-interactive { background: #FF385C; border-color: transparent; color: #111827; transition: all 180ms ease; }\n.airbnb-interactive:hover { background: #C11042; border-color: transparent; color: #111827; }"
    }
  ]
};
