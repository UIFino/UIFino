import type { CatalogScrapedData } from "@/core/design-md";

export const rampScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ramp.com/",
      desktopImg: "/catalog/ramp/pages/home-desktop.jpg",
      mobileImg: "/catalog/ramp/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 102px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 102px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 11.33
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
              topPct: 11.33,
              heightPct: 21.28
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
              topPct: 32.61,
              heightPct: 24.83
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
              topPct: 57.44,
              heightPct: 21.28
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
              topPct: 78.72,
              heightPct: 21.28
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
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://ramp.com/customers",
      desktopImg: "/catalog/ramp/pages/docs-desktop.jpg",
      mobileImg: "/catalog/ramp/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 102px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 102px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.41
            },
            mobile: {
              topPct: 0,
              heightPct: 8.53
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
              topPct: 1.41,
              heightPct: 84.79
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
              topPct: 86.2,
              heightPct: 13.8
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
      id: "ramp-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 102px (y: 0px)",
      img: "/catalog/ramp/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 102px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 102px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "ramp-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 798px (y: 102px)",
      img: "/catalog/ramp/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "ramp-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/ramp/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "ramp-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/ramp/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "ramp-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/docs y: 80px)",
      img: "/catalog/ramp/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "ramp-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/ramp/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "微点阵纯白画布",
      roleEn: "Dot-Grid White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "72.1%"
    },
    {
      roleZh: "暖石产品舞台面",
      roleEn: "Warm Stone Stage",
      cssVar: "--brand-surface",
      hex: "#F4F2EF",
      share: "15.3%"
    },
    {
      roleZh: "深炭黑墨色与顶条",
      roleEn: "Obsidian Ink & Ribbon",
      cssVar: "--brand-ink",
      hex: "#1F1F1D",
      share: "6.9%"
    },
    {
      roleZh: "炭灰次级按钮底",
      roleEn: "Charcoal Secondary Fill",
      cssVar: "--brand-charcoal",
      hex: "#212121",
      share: "5.2%"
    },
    {
      roleZh: "柠檬黄绿主行动色",
      roleEn: "Chartreuse Primary CTA",
      cssVar: "--brand-accent",
      hex: "#E4F222",
      share: "0.3%"
    },
    {
      roleZh: "暖浅石 1px 边框",
      roleEn: "Warm Stone Border",
      cssVar: "--brand-border",
      hex: "#E5E3DD",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lausanne",
      freeAlternative: "Inter",
      size: "64px",
      weight: "400",
      lineHeight: "64px (1.00)",
      tracking: "-0.01px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 64px; font-weight: 400; line-height: 1.0; color: #1F1F1D;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Lausanne",
      freeAlternative: "Inter",
      size: "48px",
      weight: "400",
      lineHeight: "50px (1.04)",
      tracking: "-0.01px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 400; line-height: 1.04; color: #1F1F1D;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Lausanne",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "28px (1.17)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 24px; font-weight: 400; line-height: 1.17; color: #1F1F1D;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Lausanne",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "26px (1.30)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.3; color: #666560;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "柠檬黄绿 6px 主行动钮（Get started for free）",
      targetEn: "Chartreuse 6px Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · bg: #E4F222 · ink: #1F1F1D",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 6px; background: #E4F222; color: #1F1F1D; font-weight: 500;"
    },
    {
      targetZh: "深炭黑导航主钮（Get started）",
      targetEn: "Obsidian Nav CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · bg: #1F1F1D · ink: #FFFFFF",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 6px; background: #1F1F1D; color: #FFFFFF;"
    },
    {
      targetZh: "暖石产品演示画板容器",
      targetEn: "Warm Stone Product Stage",
      radius: "12px",
      border: "1px solid #E5E3DD",
      shadow: "none",
      extra: "bg: #F4F2EF",
      cssSnippet: "border-radius: 12px; background: #F4F2EF; border: 1px solid #E5E3DD;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "柠檬黄绿主按钮",
      targetEn: "Chartreuse Primary CTA",
      restBg: "#E4F222",
      restBorder: "transparent",
      restColor: "#1F1F1D",
      hoverBg: "#D4E318",
      hoverBorder: "transparent",
      hoverColor: "#1F1F1D",
      transition: "160ms ease",
      cssSnippet: ".ramp-cta { background: #E4F222; color: #1F1F1D; border-radius: 6px; }\n.ramp-cta:hover { background: #D4E318; }"
    },
    {
      targetZh: "白底 Sign in 轻钮",
      targetEn: "Light Sign In Button",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#1F1F1D",
      hoverBg: "#F4F2EF",
      hoverBorder: "#E5E3DD",
      hoverColor: "#1F1F1D",
      transition: "150ms ease",
      cssSnippet: ".ramp-signin { background: #FFFFFF; color: #1F1F1D; border-radius: 6px; }\n.ramp-signin:hover { background: #F4F2EF; }"
    }
  ]
};
