import type { CatalogScrapedData } from "@/core/design-md";

export const midjourneyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.midjourney.com/home",
      desktopImg: "/catalog/midjourney/pages/home-desktop.webp",
      mobileImg: "/catalog/midjourney/pages/home-mobile.webp",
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
              heightPct: 10.67
            },
            mobile: {
              topPct: 0,
              heightPct: 3.47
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
              topPct: 10.67,
              heightPct: 21.89
            },
            mobile: {
              topPct: 3.47,
              heightPct: 24.32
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
              topPct: 32.56,
              heightPct: 25.54
            },
            mobile: {
              topPct: 27.79,
              heightPct: 28.38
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
              topPct: 58.1,
              heightPct: 21.89
            },
            mobile: {
              topPct: 56.17,
              heightPct: 24.32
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
              topPct: 79.99,
              heightPct: 20.01
            },
            mobile: {
              topPct: 80.49,
              heightPct: 19.51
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
      url: "https://www.midjourney.com/careers",
      desktopImg: "/catalog/midjourney/pages/docs-desktop.webp",
      mobileImg: "/catalog/midjourney/pages/docs-mobile.webp",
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
              heightPct: 3.84
            },
            mobile: {
              topPct: 0,
              heightPct: 3.47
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
              topPct: 3.84,
              heightPct: 76.16
            },
            mobile: {
              topPct: 3.47,
              heightPct: 77.03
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
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80.5,
              heightPct: 19.5
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "midjourney-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 96px (y: 0px)",
      img: "/catalog/midjourney/sections/01-header.webp",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "midjourney-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/midjourney/sections/02-hero.webp",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "midjourney-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 661px)",
      img: "/catalog/midjourney/sections/03-section.webp",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "midjourney-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1323px)",
      img: "/catalog/midjourney/sections/04-section.webp",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "midjourney-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/docs y: 80px)",
      img: "/catalog/midjourney/sections/05-pricing-tiers.webp",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "midjourney-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 1782px)",
      img: "/catalog/midjourney/sections/06-footer.webp",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "深午夜靛黑主画布",
      roleEn: "Deep Midnight Indigo Canvas",
      cssVar: "--brand-canvas",
      hex: "#06051D",
      share: "98.5%"
    },
    {
      roleZh: "星蓝线框与画格边",
      roleEn: "Slate Blue Grid Border",
      cssVar: "--brand-border",
      hex: "#314062",
      share: "1.0%"
    },
    {
      roleZh: "深海蓝暗卡底色",
      roleEn: "Deep Navy Card Surface",
      cssVar: "--brand-surface",
      hex: "#0F1C36",
      share: "0.2%"
    },
    {
      roleZh: "暗紫罗兰悬浮坞底",
      roleEn: "Plum Glass Action Tint",
      cssVar: "--brand-elevated",
      hex: "#2D0E36",
      share: "0.2%"
    },
    {
      roleZh: "冰晶蓝链接高亮色",
      roleEn: "Ice Cyan Accent Ink",
      cssVar: "--brand-accent",
      hex: "#63B3ED",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "30px",
      weight: "400",
      lineHeight: "48.75px (1.63)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 30px; font-weight: 400; line-height: 1.63; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "26px (1.63)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 16px; font-weight: 400; line-height: 1.63; color: #EBF8FF;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.57; color: #63B3ED;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏悬浮三钮胶囊坞",
      targetEn: "Floating Pill Action Dock",
      radius: "9999px",
      border: "1px solid #314062",
      shadow: "0 8px 32px rgba(6,5,29,0.6)",
      extra: "height: 42px · dark tinted translucent pills",
      cssSnippet: "height: 42px; padding: 0 18px; border-radius: 9999px; background: rgba(15,28,54,0.75); border: 1px solid #314062; color: #EBF8FF;"
    },
    {
      targetZh: "4×2 蓝光点阵艺术方格",
      targetEn: "4x2 Stipple Art Tile",
      radius: "8px",
      border: "1px solid #314062",
      shadow: "none",
      extra: "aspect-ratio: 1/1 · bg: #0F1C36",
      cssSnippet: "border-radius: 8px; background: #0F1C36; border: 1px solid #314062;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "悬浮行动胶囊（Sign up / Log in / Explore）",
      targetEn: "Floating Dock Pill",
      restBg: "#0F1C36",
      restBorder: "#314062",
      restColor: "#EBF8FF",
      hoverBg: "#1D2A4A",
      hoverBorder: "#63B3ED",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".mj-pill { background: #0F1C36; border: 1px solid #314062; color: #EBF8FF; border-radius: 9999px; transition: all 180ms ease; }\n.mj-pill:hover { background: #1D2A4A; border-color: #63B3ED; color: #FFFFFF; }"
    },
    {
      targetZh: "等宽文本超链接",
      targetEn: "Monospace Prose Link",
      restBg: "#06051D",
      restBorder: "#06051D",
      restColor: "#63B3ED",
      hoverBg: "#0F1C36",
      hoverBorder: "#63B3ED",
      hoverColor: "#EBF8FF",
      transition: "150ms ease",
      cssSnippet: ".mj-link { color: #63B3ED; text-decoration: underline; transition: color 150ms ease; }\n.mj-link:hover { color: #EBF8FF; }"
    }
  ]
};
