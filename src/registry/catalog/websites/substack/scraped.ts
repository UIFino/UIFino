import type { CatalogScrapedData } from "@/core/design-md";

export const substackScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://substack.com/",
      desktopImg: "/catalog/substack/pages/home-desktop.jpg",
      mobileImg: "/catalog/substack/pages/home-mobile.jpg",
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
              heightPct: 0.82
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
              topPct: 0.82,
              heightPct: 23.8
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
              topPct: 24.62,
              heightPct: 27.77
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
              topPct: 52.39,
              heightPct: 23.8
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
              topPct: 76.19,
              heightPct: 23.81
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
      path: "/onboarding",
      url: "https://substack.com/onboarding",
      desktopImg: "/catalog/substack/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/substack/pages/pricing-mobile.jpg",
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
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /onboarding 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /onboarding.",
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
      id: "changelog",
      titleZh: "更新动态",
      titleEn: "Changelog",
      path: "/note/c-397386986",
      url: "https://substack.com/note/c-397386986",
      desktopImg: "/catalog/substack/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/substack/pages/changelog-mobile.jpg",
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
              heightPct: 0.66
            },
            mobile: {
              topPct: 0,
              heightPct: 1.49
            }
          }
        },
        {
          index: "02",
          nameZh: "更新动态主体内容区",
          nameEn: "Changelog Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /note/c-397386986 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /note/c-397386986.",
          bounds: {
            desktop: {
              topPct: 0.66,
              heightPct: 85.43
            },
            mobile: {
              topPct: 1.49,
              heightPct: 84.72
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
              topPct: 86.21,
              heightPct: 13.79
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "substack-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/substack/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "substack-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/substack/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "substack-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2183px)",
      img: "/catalog/substack/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "substack-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 4366px)",
      img: "/catalog/substack/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "substack-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 820px (/pricing y: 80px)",
      img: "/catalog/substack/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "substack-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 7216px)",
      img: "/catalog/substack/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白阅读主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "96.5%"
    },
    {
      roleZh: "深墨暗色播客浮卡",
      roleEn: "Dark Media Player Card",
      cssVar: "--brand-player",
      hex: "#0E0E10",
      share: "1.0%"
    },
    {
      roleZh: "深炭选定胶囊底色",
      roleEn: "Active Filter Pill",
      cssVar: "--brand-active",
      hex: "#17171A",
      share: "0.9%"
    },
    {
      roleZh: "暖纸米灰次级卡片底",
      roleEn: "Warm Paper Card Tint",
      cssVar: "--brand-surface",
      hex: "#F0ECE6",
      share: "0.6%"
    },
    {
      roleZh: "标志性暖橙品牌强调色",
      roleEn: "Substack Brand Orange",
      cssVar: "--brand-accent",
      hex: "#FF6719",
      share: "0.6%"
    },
    {
      roleZh: "炭灰正文墨色",
      roleEn: "Editorial Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#363737",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Spectral / SF Pro",
      freeAlternative: "Newsreader + Inter",
      size: "48px",
      weight: "700",
      lineHeight: "52px (1.08)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Italic Accent",
      detectedFamily: "Spectral Italic",
      freeAlternative: "Newsreader Italic",
      size: "48px",
      weight: "400",
      lineHeight: "52px (1.08)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-style: italic; font-size: 48px; font-weight: 400; color: #FFFFFF;"
    },
    {
      level: "H3 Note Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "600",
      lineHeight: "24px (1.33)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 600; line-height: 1.33; color: #363737;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "22px (1.47)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 15px; font-weight: 400; line-height: 1.47; color: #363737;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暖橙 8px 顶栏主钮（Join Substack）",
      targetEn: "Substack Orange 8px CTA",
      radius: "8px",
      border: "none",
      shadow: "inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.1)",
      extra: "width: 132px · height: 40px · bg: #FF6719",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 8px; background: #FF6719; color: #FFFFFF; box-shadow: inset 0 1px 0 rgba(255,255,255,0.2);"
    },
    {
      targetZh: "999px 主题分类筛选胶囊（Culture / Technology）",
      targetEn: "999px Topic Filter Pill",
      radius: "999px",
      border: "1px solid #E8E5E0",
      shadow: "none",
      extra: "height: 42px · active bg: #17171A",
      cssSnippet: "height: 42px; padding: 0 16px; border-radius: 999px; border: 1px solid #E8E5E0; color: #777777;"
    },
    {
      targetZh: "暖橙圆角首屏品牌横幅",
      targetEn: "Rounded Orange Hero Banner",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg: linear-gradient(135deg, #FF7A2F, #E8520A)",
      cssSnippet: "border-radius: 16px; background: linear-gradient(135deg, #FF7A2F 0%, #E8520A 100%);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暖橙主注册按钮（Join Substack）",
      targetEn: "Orange Primary CTA",
      restBg: "#FF6719",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#E8560C",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "250ms cubic-bezier(0.19, 1, 0.22, 1)",
      cssSnippet: ".substack-cta { background: #FF6719; color: #FFFFFF; border-radius: 8px; }\n.substack-cta:hover { background: #E8560C; }"
    },
    {
      targetZh: "主题分类筛选胶囊",
      targetEn: "Topic Filter Pill",
      restBg: "transparent",
      restBorder: "#E8E5E0",
      restColor: "#777777",
      hoverBg: "#F7F6F4",
      hoverBorder: "#D0CCC6",
      hoverColor: "#363737",
      transition: "160ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".substack-pill { border-radius: 999px; border: 1px solid #E8E5E0; color: #777777; }\n.substack-pill:hover { background: #F7F6F4; color: #363737; }"
    }
  ]
};
