import type { CatalogScrapedData } from "@/core/design-md";

export const elevenlabsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://elevenlabs.io/",
      desktopImg: "/catalog/elevenlabs/pages/home-desktop.jpg",
      mobileImg: "/catalog/elevenlabs/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 46px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 46px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.42
            },
            mobile: {
              topPct: 0,
              heightPct: 5.69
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
              topPct: 0.42,
              heightPct: 23.9
            },
            mobile: {
              topPct: 5.69,
              heightPct: 22.63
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
              topPct: 24.32,
              heightPct: 27.88
            },
            mobile: {
              topPct: 28.32,
              heightPct: 26.41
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
              topPct: 52.2,
              heightPct: 23.9
            },
            mobile: {
              topPct: 54.73,
              heightPct: 22.63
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
              topPct: 76.1,
              heightPct: 23.9
            },
            mobile: {
              topPct: 77.36,
              heightPct: 22.64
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
      url: "https://elevenlabs.io/pricing",
      desktopImg: "/catalog/elevenlabs/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/elevenlabs/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 46px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 46px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.67
            },
            mobile: {
              topPct: 0,
              heightPct: 5.69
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
              topPct: 0.67,
              heightPct: 85.42
            },
            mobile: {
              topPct: 5.69,
              heightPct: 81.11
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
              topPct: 86.8,
              heightPct: 13.2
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
      url: "https://elevenlabs.io/blog",
      desktopImg: "/catalog/elevenlabs/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/elevenlabs/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 46px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 46px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.46
            },
            mobile: {
              topPct: 0,
              heightPct: 5.69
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
              topPct: 0.46,
              heightPct: 85.6
            },
            mobile: {
              topPct: 5.69,
              heightPct: 81.11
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
              topPct: 86.06,
              heightPct: 13.94
            },
            mobile: {
              topPct: 86.8,
              heightPct: 13.2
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
      url: "https://elevenlabs.io/careers",
      desktopImg: "/catalog/elevenlabs/pages/docs-desktop.jpg",
      mobileImg: "/catalog/elevenlabs/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "复用全站统一顶栏",
          layoutEn: "Shared Global Header",
          noteZh: "实测高度 46px，跨页面保持一致导航结构与操作入口。",
          noteEn: "Measured 46px global header consistent across subpages.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.58
            },
            mobile: {
              topPct: 0,
              heightPct: 5.69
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
              topPct: 0.58,
              heightPct: 85.5
            },
            mobile: {
              topPct: 5.69,
              heightPct: 81.11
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
              topPct: 86.08,
              heightPct: 13.92
            },
            mobile: {
              topPct: 86.8,
              heightPct: 13.2
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "elevenlabs-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 46px (y: 62px)",
      img: "/catalog/elevenlabs/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 46px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 46px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "elevenlabs-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 108px)",
      img: "/catalog/elevenlabs/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "elevenlabs-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3074px)",
      img: "/catalog/elevenlabs/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "elevenlabs-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 6149px)",
      img: "/catalog/elevenlabs/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "elevenlabs-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/elevenlabs/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "elevenlabs-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 727px (y: 10133px)",
      img: "/catalog/elevenlabs/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖调近白主画布",
      roleEn: "Warm Near-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FDFCFC",
      share: "45.3%"
    },
    {
      roleZh: "柔砂交互舞台底",
      roleEn: "Warm Sand Stage Surface",
      cssVar: "--brand-surface",
      hex: "#F5F3F1",
      share: "40.4%"
    },
    {
      roleZh: "纯白胶囊与导航底",
      roleEn: "Pure White Pill Surface",
      cssVar: "--brand-panel",
      hex: "#FFFFFF",
      share: "12.1%"
    },
    {
      roleZh: "纯黑主按钮与标题",
      roleEn: "Pure Black Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "1.7%"
    },
    {
      roleZh: "暖灰次级正文色",
      roleEn: "Warm Stone Muted Ink",
      cssVar: "--brand-muted",
      hex: "#777169",
      share: "0.3%"
    },
    {
      roleZh: "极淡结构细线框",
      roleEn: "Light Structural Hairline",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Waldenburg",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "300",
      lineHeight: "48px (1.09)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 300; line-height: 1.09; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Waldenburg",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "300",
      lineHeight: "36px (1.13)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 300; line-height: 1.13; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28.8px (1.60)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.6; color: #777169;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "400",
      lineHeight: "22px (1.69)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.69; color: #777169;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全胶囊主按钮（Sign up）",
      targetEn: "Monochrome Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 36px–40px · bg: #000000 · ink: #FFFFFF",
      cssSnippet: "height: 38px; padding: 0 18px; border-radius: 9999px; background: #000000; color: #FFFFFF; border: 1px solid #000000;"
    },
    {
      targetZh: "3D 音频体验台容器",
      targetEn: "Audio Showcase Stage Container",
      radius: "18px",
      border: "1px solid #EBE8E4",
      shadow: "none",
      extra: "bg: #F5F3F1 · max-width: 1200px",
      cssSnippet: "border-radius: 18px; background: #F5F3F1; border: 1px solid #EBE8E4;"
    },
    {
      targetZh: "白底细框次级与模式胶囊",
      targetEn: "White Outlined Mode Pill",
      radius: "9999px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "height: 36px · bg: #FFFFFF · ink: #000000",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 9999px; background: #FFFFFF; color: #000000; border: 1px solid #E5E5E5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑注册主胶囊",
      targetEn: "Primary Black Pill",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262422",
      hoverBorder: "#262422",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".el-btn-primary { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.el-btn-primary:hover { background: #262422; }"
    },
    {
      targetZh: "白底描边按钮（Log in / Contact sales）",
      targetEn: "Outlined Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#000000",
      hoverBg: "#F5F3F1",
      hoverBorder: "#D2CEC8",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".el-btn-outline { background: #FFFFFF; color: #000000; border: 1px solid #E5E5E5; border-radius: 9999px; transition: background-color 150ms ease; }\n.el-btn-outline:hover { background: #F5F3F1; }"
    },
    {
      targetZh: "音频场景切换标签",
      targetEn: "Audio Category Pill",
      restBg: "#F5F3F1",
      restBorder: "#F5F3F1",
      restColor: "#777169",
      hoverBg: "#FFFFFF",
      hoverBorder: "#E5E5E5",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".el-tab { color: #777169; border-radius: 9999px; transition: all 150ms ease; }\n.el-tab:hover { background: #FFFFFF; color: #000000; }"
    }
  ]
};
