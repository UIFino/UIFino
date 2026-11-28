import type { CatalogScrapedData } from "@/core/design-md";

export const lumaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://luma.com/",
      desktopImg: "/catalog/luma/pages/home-desktop.jpg",
      mobileImg: "/catalog/luma/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 58px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 58px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.99
            },
            mobile: {
              topPct: 0,
              heightPct: 1.93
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
              topPct: 1.99,
              heightPct: 23.52
            },
            mobile: {
              topPct: 1.93,
              heightPct: 23.54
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
              topPct: 25.51,
              heightPct: 27.44
            },
            mobile: {
              topPct: 25.47,
              heightPct: 27.46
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
              topPct: 52.95,
              heightPct: 23.52
            },
            mobile: {
              topPct: 52.93,
              heightPct: 23.54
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
              topPct: 76.47,
              heightPct: 23.53
            },
            mobile: {
              topPct: 76.47,
              heightPct: 23.53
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
      url: "https://luma.com/pricing",
      desktopImg: "/catalog/luma/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/luma/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 58px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 58px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.64
            },
            mobile: {
              topPct: 0,
              heightPct: 1.76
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
              topPct: 2.64,
              heightPct: 83.73
            },
            mobile: {
              topPct: 1.76,
              heightPct: 84.49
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
              topPct: 86.37,
              heightPct: 13.63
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
      path: "/signin",
      url: "https://luma.com/signin",
      desktopImg: "/catalog/luma/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/luma/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 58px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 58px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 6.44
            },
            mobile: {
              topPct: 0,
              heightPct: 6.87
            }
          }
        },
        {
          index: "02",
          nameZh: "更新动态主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /signin 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /signin.",
          bounds: {
            desktop: {
              topPct: 6.44,
              heightPct: 80.46
            },
            mobile: {
              topPct: 6.87,
              heightPct: 80.09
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
              topPct: 86.9,
              heightPct: 13.1
            },
            mobile: {
              topPct: 86.96,
              heightPct: 13.04
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "产品特性",
      titleEn: "Product",
      path: "/jlnifjub",
      url: "https://luma.com/jlnifjub",
      desktopImg: "/catalog/luma/pages/docs-desktop.jpg",
      mobileImg: "/catalog/luma/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 58px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 58px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.89
            },
            mobile: {
              topPct: 0,
              heightPct: 1.85
            }
          }
        },
        {
          index: "02",
          nameZh: "产品特性主体内容区",
          nameEn: "Product Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /jlnifjub 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /jlnifjub.",
          bounds: {
            desktop: {
              topPct: 2.89,
              heightPct: 83.51
            },
            mobile: {
              topPct: 1.85,
              heightPct: 84.41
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
              topPct: 86.4,
              heightPct: 13.6
            },
            mobile: {
              topPct: 86.26,
              heightPct: 13.74
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "luma-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 58px (y: 0px)",
      img: "/catalog/luma/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 58px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 58px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "luma-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 58px)",
      img: "/catalog/luma/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "luma-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 815px)",
      img: "/catalog/luma/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "luma-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1629px)",
      img: "/catalog/luma/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "luma-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/luma/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "luma-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 186px (y: 2723px)",
      img: "/catalog/luma/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白活动画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "84.9%"
    },
    {
      roleZh: "炭黑主钮与主标题墨",
      roleEn: "Charcoal Ink & Pill",
      cssVar: "--brand-ink",
      hex: "#151515",
      share: "11.5%"
    },
    {
      roleZh: "柔和浅灰卡片与顶钮",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-surface",
      hex: "#F8F8F8",
      share: "2.0%"
    },
    {
      roleZh: "洋红琥珀标题渐变点睛",
      roleEn: "Magenta-Amber Accent",
      cssVar: "--brand-accent",
      hex: "#E13880",
      share: "0.8%"
    },
    {
      roleZh: "森林绿城市选择器",
      roleEn: "City Switcher Green",
      cssVar: "--brand-city",
      hex: "#538F21",
      share: "0.4%"
    },
    {
      roleZh: "极淡 1px 社区卡边框",
      roleEn: "Subtle Card Border",
      cssVar: "--brand-border",
      hex: "#EBEBEB",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SF Pro / Inter",
      freeAlternative: "Inter",
      size: "80px",
      weight: "500",
      lineHeight: "73.6px (0.92)",
      tracking: "-0.8px",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 80px; font-weight: 500; line-height: 0.92; letter-spacing: -0.8px; color: #151515;"
    },
    {
      level: "H2 Section",
      detectedFamily: "SF Pro / Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "24px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 20px; font-weight: 600; line-height: 1.2; color: #151515;"
    },
    {
      level: "H3 Closing",
      detectedFamily: "SF Pro / Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "500",
      lineHeight: "48px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.2; color: #151515;"
    },
    {
      level: "Body Copy",
      detectedFamily: "SF Pro / Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5; color: #757575;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑多层弥散阴影胶囊主钮（Create Your First Event）",
      targetEn: "Elevated Obsidian Pill CTA",
      radius: "100px",
      border: "2px solid transparent",
      shadow: "0 17px 14px rgba(0,0,0,0.05), 0 35px 29px rgba(0,0,0,0.06)",
      extra: "width: 235px · height: 45px · bg: #151515",
      cssSnippet: "height: 45px; padding: 0 24px; border-radius: 100px; background: #151515; color: #FFFFFF; box-shadow: 0 17px 14px rgba(0,0,0,0.05);"
    },
    {
      targetZh: "1:1 圆角活动海报图卡",
      targetEn: "1:1 Rounded Event Poster",
      radius: "12px",
      border: "1px solid rgba(0,0,0,0.06)",
      shadow: "0 8px 20px rgba(0,0,0,0.06)",
      extra: "aspect-ratio: 1 / 1",
      cssSnippet: "aspect-ratio: 1 / 1; border-radius: 12px; border: 1px solid rgba(0,0,0,0.06);"
    },
    {
      targetZh: "全球社区四列极简白卡",
      targetEn: "Global Community White Card",
      radius: "14px",
      border: "1px solid #EBEBEB",
      shadow: "none",
      extra: "bg: #FFFFFF · 40px rounded icon + 3-line summary",
      cssSnippet: "border-radius: 14px; background: #FFFFFF; border: 1px solid #EBEBEB; padding: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "Create Your First Event 主钮",
      targetEn: "Primary Event Pill CTA",
      restBg: "#151515",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".luma-cta { background: #151515; color: #FFFFFF; border-radius: 100px; transition: background-color 300ms cubic-bezier(0.4,0,0.2,1); }\n.luma-cta:hover { background: #333333; }"
    },
    {
      targetZh: "城市切换器（Los Angeles）",
      targetEn: "City Selector Accent",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#538F21",
      hoverBg: "#F2F8EC",
      hoverBorder: "transparent",
      hoverColor: "#3D6C17",
      transition: "200ms ease",
      cssSnippet: ".luma-city { color: #538F21; border-radius: 8px; }\n.luma-city:hover { background: #F2F8EC; }"
    }
  ]
};
