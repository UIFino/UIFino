import type { CatalogScrapedData } from "@/core/design-md";

export const nothingScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://nothing.tech/",
      desktopImg: "/catalog/nothing/pages/home-desktop.jpg",
      mobileImg: "/catalog/nothing/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 95px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 95px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.97
            },
            mobile: {
              topPct: 0,
              heightPct: 11.26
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
              topPct: 2.97,
              heightPct: 25.31
            },
            mobile: {
              topPct: 11.26,
              heightPct: 21.71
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
              topPct: 28.28,
              heightPct: 29.53
            },
            mobile: {
              topPct: 32.97,
              heightPct: 25.33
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
              topPct: 57.81,
              heightPct: 25.31
            },
            mobile: {
              topPct: 58.3,
              heightPct: 21.71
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
              topPct: 83.12,
              heightPct: 16.88
            },
            mobile: {
              topPct: 80.01,
              heightPct: 19.99
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nothing-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 95px (y: 0px)",
      img: "/catalog/nothing/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 95px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 95px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "nothing-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 800px (y: 95px)",
      img: "/catalog/nothing/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "nothing-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 720px (y: 896px)",
      img: "/catalog/nothing/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "nothing-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 720px (y: 1664px)",
      img: "/catalog/nothing/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "nothing-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 720px (/home y: 2176px)",
      img: "/catalog/nothing/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "nothing-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 540px (y: 2660px)",
      img: "/catalog/nothing/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "品类货架区与整体浅色主画布",
      roleEn: "Industrial Shelf Gray",
      cssVar: "--brand-c1",
      hex: "#F4F4F4",
      share: "48.7%"
    },
    {
      roleZh: "硬件金属纹理与次级说明文字",
      roleEn: "Graphite Steel",
      cssVar: "--brand-c2",
      hex: "#595A5A",
      share: "21.5%"
    },
    {
      roleZh: "首屏与预约等待段纯黑高对比底板",
      roleEn: "Macro Studio Black",
      cssVar: "--brand-c3",
      hex: "#000000",
      share: "20.3%"
    },
    {
      roleZh: "顶部悬浮导航条底色与细框分隔线",
      roleEn: "Machined Border Gray",
      cssVar: "--brand-c4",
      hex: "#D8D9D9",
      share: "8.3%"
    },
    {
      roleZh: "衬线标题、导航文案与按钮文字",
      roleEn: "Pure Ink Black",
      cssVar: "--brand-c5",
      hex: "#040404",
      share: "0.2%"
    },
    {
      roleZh: "顶部促销公告条与硬件高亮焦点",
      roleEn: "Industrial Signal Yellow",
      cssVar: "--brand-c6",
      hex: "#FFC700",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "NType82-Regular",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "48px",
      tracking: "0px",
      cssSnippet: "font-family: \"Newsreader\", sans-serif; font-size: 48px; font-weight: 400; line-height: 48px; letter-spacing: 0px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "NType82-Regular",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "48px",
      tracking: "0px",
      cssSnippet: "font-family: \"Newsreader\", sans-serif; font-size: 48px; font-weight: 400; line-height: 48px; letter-spacing: 0px; color: #040404;"
    },
    {
      level: "H3 Product Card",
      detectedFamily: "NType82-Regular",
      freeAlternative: "Newsreader",
      size: "24px",
      weight: "400",
      lineHeight: "26.4px",
      tracking: "0px",
      cssSnippet: "font-family: \"Newsreader\", sans-serif; font-size: 24px; font-weight: 400; line-height: 26.4px; letter-spacing: 0px; color: #040404;"
    },
    {
      level: "Dot-Matrix Eyebrow",
      detectedFamily: "Ndot-Bold",
      freeAlternative: "Space Mono",
      size: "20px",
      weight: "500",
      lineHeight: "20px",
      tracking: "0.04em",
      cssSnippet: "font-family: \"Space Mono\", sans-serif; font-size: 20px; font-weight: 500; line-height: 20px; letter-spacing: 0.04em; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部居中悬浮工业灰导航条配警示黄细公告条",
      targetEn: "Floating Top Nav",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "95px combined top zone · centered gray nav strip + yellow bar",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 95px combined top zone · centered gray nav strip + yellow bar */"
    },
    {
      targetZh: "40px 高度、4px 微圆角纯白硬朗矩形主钮",
      targetEn: "Machined CTA Button",
      radius: "4px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "114px × 40px · bg #FFFFFF · text #040404 · radius 4px",
      cssSnippet: "border-radius: 4px; border: 1px solid transparent; /* 114px × 40px · bg #FFFFFF · text #040404 · radius 4px */"
    },
    {
      targetZh: "四列等宽冷灰产品货架配左下角下划线等宽品类链接",
      targetEn: "4-Col Category Shelf",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "4-column equal product tiles · flat cool gray fill · mono link",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 4-column equal product tiles · flat cool gray fill · mono link */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "悬停微暗至工业浅灰并推动右侧细箭头轻移",
      targetEn: "SHOP NOW Button",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#040404",
      hoverBg: "#EAEAEA",
      hoverBorder: "transparent",
      hoverColor: "#040404",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".nothing-interactive { background: #FFFFFF; border-color: transparent; color: #040404; transition: all 180ms ease; }\n.nothing-interactive:hover { background: #EAEAEA; border-color: transparent; color: #040404; }"
    },
    {
      targetZh: "悬停产品图轻幅微放大，保持工业棚拍干净边界",
      targetEn: "Category Tile",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#111827",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#111827",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".nothing-interactive { background: transparent; border-color: transparent; color: #111827; transition: all 180ms ease; }\n.nothing-interactive:hover { background: transparent; border-color: transparent; color: #111827; }"
    }
  ]
};
