import type { CatalogScrapedData } from "@/core/design-md";

export const flightyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://flighty.com/",
      desktopImg: "/catalog/flighty/pages/home-desktop.jpg",
      mobileImg: "/catalog/flighty/pages/home-mobile.jpg",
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
      id: "flighty-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/flighty/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "flighty-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 800px (y: 64px)",
      img: "/catalog/flighty/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "flighty-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 720px (y: 896px)",
      img: "/catalog/flighty/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "flighty-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 720px (y: 1664px)",
      img: "/catalog/flighty/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "flighty-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 720px (/home y: 2176px)",
      img: "/catalog/flighty/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "flighty-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 540px (y: 2660px)",
      img: "/catalog/flighty/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "首屏与真机展示纯白画布",
      roleEn: "Hero Pure White",
      cssVar: "--brand-c1",
      hex: "#FFFFFF",
      share: "59.2%"
    },
    {
      roleZh: "中段暗黑特性与航线雷达底色",
      roleEn: "Cockpit Midnight",
      cssVar: "--brand-c2",
      hex: "#05010D",
      share: "24.4%"
    },
    {
      roleZh: "深色区高密数据卡片表面",
      roleEn: "Obsidian Surface",
      cssVar: "--brand-c3",
      hex: "#0D0A14",
      share: "2.9%"
    },
    {
      roleZh: "航电地图与夜间仪表盘衬底",
      roleEn: "Deep Radar Navy",
      cssVar: "--brand-c4",
      hex: "#010A1A",
      share: "2.9%"
    },
    {
      roleZh: "顶部发布横幅与核心链接高亮",
      roleEn: "Signal Cobalt",
      cssVar: "--brand-c5",
      hex: "#032AFF",
      share: "0.7%"
    },
    {
      roleZh: "延误预警与紧急航班变动标签",
      roleEn: "Delay Alert Red",
      cssVar: "--brand-c6",
      hex: "#C91A1A",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SF Pro Display / system-ui",
      freeAlternative: "Inter",
      size: "65px",
      weight: "700",
      lineHeight: "78px",
      tracking: "-1px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 65px; font-weight: 700; line-height: 78px; letter-spacing: -1px; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "SF Pro Display / system-ui",
      freeAlternative: "Inter",
      size: "56px",
      weight: "700",
      lineHeight: "56px",
      tracking: "-0.28px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 56px; font-weight: 700; line-height: 56px; letter-spacing: -0.28px; color: #FFFFFF;"
    },
    {
      level: "H3 Feature",
      detectedFamily: "SF Pro Display / system-ui",
      freeAlternative: "Inter",
      size: "44px",
      weight: "700",
      lineHeight: "48.4px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 44px; font-weight: 700; line-height: 48.4px; letter-spacing: 0px; color: #FFFFFF;"
    },
    {
      level: "Banner / Meta",
      detectedFamily: "SF Pro Text / system-ui",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "16.8px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 500; line-height: 16.8px; letter-spacing: 0px; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部 39px 钴蓝公告条叠接 64px 居中极简导航",
      targetEn: "Top Utility Bar",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "39px announcement strip + 64px centered nav · max-w 1200px",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 39px announcement strip + 64px centered nav · max-w 1200px */"
    },
    {
      targetZh: "真机前方悬浮圆润深色分段胶囊，当前态以琥珀金高亮",
      targetEn: "Floating Stage Dock",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "9999px pill container · dark #16131F · active gold pill",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 9999px pill container · dark #16131F · active gold pill */"
    },
    {
      targetZh: "18px 圆角浅白通知卡片错落排布于真机两侧",
      targetEn: "Alert Stream Cards",
      radius: "18px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "18px radius · white frosted cards · hairline elevation",
      cssSnippet: "border-radius: 18px; border: 1px solid transparent; /* 18px radius · white frosted cards · hairline elevation */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "悬停或切换阶段时由暗灰文字切为高饱和琥珀金实心胶囊",
      targetEn: "Stage Dock Pill",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#C9C9C9",
      hoverBg: "#FFCA28",
      hoverBorder: "transparent",
      hoverColor: "#05010D",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".flighty-interactive { background: transparent; border-color: transparent; color: #C9C9C9; transition: all 180ms ease; }\n.flighty-interactive:hover { background: #FFCA28; border-color: transparent; color: #05010D; }"
    },
    {
      targetZh: "导航项悬停提升至纯黑高对比",
      targetEn: "Nav Item",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#52525B",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".flighty-interactive { background: transparent; border-color: transparent; color: #52525B; transition: all 180ms ease; }\n.flighty-interactive:hover { background: transparent; border-color: transparent; color: #000000; }"
    }
  ]
};
