import type { CatalogScrapedData } from "@/core/design-md";

export const daylightComputerScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://daylightcomputer.com/",
      desktopImg: "/catalog/daylight-computer/pages/home-desktop.jpg",
      mobileImg: "/catalog/daylight-computer/pages/home-mobile.jpg",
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
              heightPct: 2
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
              topPct: 2,
              heightPct: 23.52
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
              topPct: 25.52,
              heightPct: 27.44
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
              topPct: 52.96,
              heightPct: 23.52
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
              topPct: 76.48,
              heightPct: 23.52
            },
            mobile: {
              topPct: 77.82,
              heightPct: 22.18
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "daylight-computer-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/daylight-computer/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "daylight-computer-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 800px (y: 64px)",
      img: "/catalog/daylight-computer/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "daylight-computer-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 720px (y: 896px)",
      img: "/catalog/daylight-computer/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "daylight-computer-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 720px (y: 1664px)",
      img: "/catalog/daylight-computer/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "daylight-computer-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 720px (/home y: 2176px)",
      img: "/catalog/daylight-computer/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "daylight-computer-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 540px (y: 2660px)",
      img: "/catalog/daylight-computer/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "自然光摄影基底、深色主字与按钮墨色",
      roleEn: "Deep Forest Olive",
      cssVar: "--brand-c1",
      hex: "#18190F",
      share: "65.5%"
    },
    {
      roleZh: "叙事正文画布与温暖纸感卡片表面",
      roleEn: "Sunlit Paper Cream",
      cssVar: "--brand-c2",
      hex: "#FAF5F2",
      share: "24.7%"
    },
    {
      roleZh: "暖调卡片描边与温柔区块分隔线",
      roleEn: "Soft Sand Border",
      cssVar: "--brand-c3",
      hex: "#E8DED8",
      share: "1.5%"
    },
    {
      roleZh: "ORDER NOW 订购主钮与视频播放焦点",
      roleEn: "Daylight Amber CTA",
      cssVar: "--brand-c4",
      hex: "#FF9D00",
      share: "1.3%"
    },
    {
      roleZh: "首屏摄影叠层标题与订阅浮窗底色",
      roleEn: "Pure Highlight White",
      cssVar: "--brand-c5",
      hex: "#FFFFFF",
      share: "2.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ABC Arizona Flare",
      freeAlternative: "Instrument Serif",
      size: "60px",
      weight: "300",
      lineHeight: "60px",
      tracking: "-4.2px",
      cssSnippet: "font-family: \"Instrument Serif\", sans-serif; font-size: 60px; font-weight: 300; line-height: 60px; letter-spacing: -4.2px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ABC Arizona Flare",
      freeAlternative: "Instrument Serif",
      size: "60px",
      weight: "300",
      lineHeight: "58.2px",
      tracking: "-4.2px",
      cssSnippet: "font-family: \"Instrument Serif\", sans-serif; font-size: 60px; font-weight: 300; line-height: 58.2px; letter-spacing: -4.2px; color: #17190F;"
    },
    {
      level: "H3 Floating Card",
      detectedFamily: "ABC Arizona Flare",
      freeAlternative: "DM Sans",
      size: "27.4px",
      weight: "500",
      lineHeight: "34.3px",
      tracking: "-1.92px",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 27.4px; font-weight: 500; line-height: 34.3px; letter-spacing: -1.92px; color: #18190F;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "47px 高度、8px 柔和圆角日光琥珀橙订购主钮",
      targetEn: "Primary Amber CTA",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "132px × 47px · bg #FF9D00 · text #18190F · radius 8px",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 132px × 47px · bg #FF9D00 · text #18190F · radius 8px */"
    },
    {
      targetZh: "右上角悬浮暖米白导航组合卡，收纳链接、主钮与 Kids 预告",
      targetEn: "Floating Corner Nav Card",
      radius: "12px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "top-right docked · #FAF5F2 frosted card · 12px radius",
      cssSnippet: "border-radius: 12px; border: 1px solid transparent; /* top-right docked · #FAF5F2 frosted card · 12px radius */"
    },
    {
      targetZh: "16px 大圆角摄影画框内嵌于暖纸画布之中",
      targetEn: "Hero Photo Frame",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "16px outer radius · edge inset framing over #FAF5F2",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 16px outer radius · edge inset framing over #FAF5F2 */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "订购按钮悬停略微加深琥珀色阶并保持清晰墨绿字色",
      targetEn: "ORDER NOW Button",
      restBg: "#FF9D00",
      restBorder: "transparent",
      restColor: "#18190F",
      hoverBg: "#F09000",
      hoverBorder: "transparent",
      hoverColor: "#18190F",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".daylight-computer-interactive { background: #FF9D00; border-color: transparent; color: #18190F; transition: all 180ms ease; }\n.daylight-computer-interactive:hover { background: #F09000; border-color: transparent; color: #18190F; }"
    },
    {
      targetZh: "导航文字悬停轻盈提亮至满不透明度",
      targetEn: "Corner Nav Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#17190F",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#17190F",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".daylight-computer-interactive { background: transparent; border-color: transparent; color: #17190F; transition: all 180ms ease; }\n.daylight-computer-interactive:hover { background: transparent; border-color: transparent; color: #17190F; }"
    }
  ]
};
