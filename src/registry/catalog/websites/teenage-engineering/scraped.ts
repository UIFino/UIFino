import type { CatalogScrapedData } from "@/core/design-md";

export const teenageEngineeringScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://teenage.engineering/",
      desktopImg: "/catalog/teenage-engineering/pages/home-desktop.webp",
      mobileImg: "/catalog/teenage-engineering/pages/home-mobile.webp",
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
              heightPct: 7.61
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
              heightPct: 23.02
            },
            mobile: {
              topPct: 7.61,
              heightPct: 22.86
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
              topPct: 30.13,
              heightPct: 26.86
            },
            mobile: {
              topPct: 30.47,
              heightPct: 26.67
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
              topPct: 56.99,
              heightPct: 23.02
            },
            mobile: {
              topPct: 57.14,
              heightPct: 22.86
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
              topPct: 80.01,
              heightPct: 19.99
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "teenage-engineering-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/teenage-engineering/sections/01-header.webp",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "teenage-engineering-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 800px (y: 64px)",
      img: "/catalog/teenage-engineering/sections/02-hero.webp",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "teenage-engineering-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/teenage-engineering/sections/03-section.webp",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "teenage-engineering-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 432px (y: 468px)",
      img: "/catalog/teenage-engineering/sections/04-section.webp",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "teenage-engineering-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 420px (/home y: 480px)",
      img: "/catalog/teenage-engineering/sections/05-pricing-tiers.webp",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "teenage-engineering-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 540px (y: 360px)",
      img: "/catalog/teenage-engineering/sections/06-footer.webp",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "全屏真空纯黑主画布",
      roleEn: "Void Pure Black",
      cssVar: "--brand-c1",
      hex: "#000000",
      share: "100.0%"
    },
    {
      roleZh: "导航文字与 1px 工业线框图标",
      roleEn: "Schematic White",
      cssVar: "--brand-c2",
      hex: "#F1F2F2",
      share: "—"
    },
    {
      roleZh: "二级子菜单与技术注解文字",
      roleEn: "Aluminum Gray",
      cssVar: "--brand-c3",
      hex: "#D1D3D4",
      share: "—"
    },
    {
      roleZh: "品牌点缀色与激活工程高亮",
      roleEn: "Industrial Orange",
      cssVar: "--brand-c4",
      hex: "#E1560D",
      share: "—"
    }
  ],
  measuredTypography: [
    {
      level: "Index Primary",
      detectedFamily: "te-20",
      freeAlternative: "Space Grotesk",
      size: "19.1px",
      weight: "100",
      lineHeight: "22px",
      tracking: "0px",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 19.1px; font-weight: 100; line-height: 22px; letter-spacing: 0px; color: #F1F2F2;"
    },
    {
      level: "Sub-Directory",
      detectedFamily: "te-20",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "300",
      lineHeight: "16px",
      tracking: "0px",
      cssSnippet: "font-family: \"IBM Plex Mono\", sans-serif; font-size: 13px; font-weight: 300; line-height: 16px; letter-spacing: 0px; color: #D1D3D4;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏居中 6 列等宽工业目录条，全直角 0px 几何",
      targetEn: "Horizontal Index Grid",
      radius: "0px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "100vh centered 6-column schematic strip · 0px radius",
      cssSnippet: "border-radius: 0px; border: 1px solid transparent; /* 100vh centered 6-column schematic strip · 0px radius */"
    },
    {
      targetZh: "1px 等粗工业线框图标与全小写分类严格顶线对齐",
      targetEn: "Wireframe Pictograms",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "1px crisp vector stroke · matched x-height alignment",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 1px crisp vector stroke · matched x-height alignment */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "目录项悬停瞬切工业橙高亮，无多余弹性缓动",
      targetEn: "Directory Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#F1F2F2",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#E1560D",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".teenage-engineering-interactive { background: transparent; border-color: transparent; color: #F1F2F2; transition: all 180ms ease; }\n.teenage-engineering-interactive:hover { background: transparent; border-color: transparent; color: #E1560D; }"
    }
  ]
};
