import type { CatalogScrapedData } from "@/core/design-md";

export const plainScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.plain.com/",
      desktopImg: "/catalog/plain/pages/home-desktop.jpg",
      mobileImg: "/catalog/plain/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "左品牌标中导航右行动钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 72px，顶部核心品牌标识、主导航链接与行动按钮布局清晰。",
          noteEn: "Measured 72px top navigation bar with brand mark, primary links, and CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.12
            },
            mobile: {
              topPct: 0,
              heightPct: 13.33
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
              topPct: 2.12,
              heightPct: 25.9
            },
            mobile: {
              topPct: 13.33,
              heightPct: 21.05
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
              topPct: 28.02,
              heightPct: 30.2
            },
            mobile: {
              topPct: 34.38,
              heightPct: 24.56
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
              topPct: 58.22,
              heightPct: 25.9
            },
            mobile: {
              topPct: 58.94,
              heightPct: 21.05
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
              topPct: 84.12,
              heightPct: 15.88
            },
            mobile: {
              topPct: 79.99,
              heightPct: 20.01
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "plain-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/plain/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 72px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 72px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "plain-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 72px)",
      img: "/catalog/plain/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "plain-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2480px)",
      img: "/catalog/plain/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "plain-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 4960px)",
      img: "/catalog/plain/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "plain-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 820px (/home y: 6500px)",
      img: "/catalog/plain/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "plain-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 8276px)",
      img: "/catalog/plain/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "75.4%"
    },
    {
      roleZh: "深酒红叙事板块底",
      roleEn: "Oxblood Feature Band",
      cssVar: "--brand-oxblood",
      hex: "#28060E",
      share: "9.1%"
    },
    {
      roleZh: "深松绿主按钮与暗带",
      roleEn: "Deep Forest Primary",
      cssVar: "--brand-primary",
      hex: "#193227",
      share: "8.8%"
    },
    {
      roleZh: "暖石浅灰卡片底",
      roleEn: "Warm Stone Surface",
      cssVar: "--brand-surface",
      hex: "#F7F5F3",
      share: "6.3%"
    },
    {
      roleZh: "炭松绿主文字墨色",
      roleEn: "Pine Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#252D2A",
      share: "0.2%"
    },
    {
      roleZh: "翡翠绿品牌点缀色",
      roleEn: "Emerald Signal Accent",
      cssVar: "--brand-accent",
      hex: "#1AD379",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ABC Favorit Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "52.8px (1.10)",
      tracking: "-1px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.1; letter-spacing: -1px; color: #252D2A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ABC Favorit Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "38px",
      weight: "500",
      lineHeight: "44px (1.16)",
      tracking: "-0.75px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 38px; font-weight: 500; line-height: 1.16; letter-spacing: -0.75px; color: #252D2A;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "ABC Favorit Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "500",
      lineHeight: "36px (1.13)",
      tracking: "-0.9px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 32px; font-weight: 500; line-height: 1.13; letter-spacing: -0.9px; color: #252D2A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ABC Favorit Regular",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "24px (1.33)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.33; color: #252D2A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深松绿全圆角胶囊主按钮（BOOK A DEMO）",
      targetEn: "Forest Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #193227",
      shadow: "none",
      extra: "height: 40px · uppercase · bg: #193227",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 9999px; background: #193227; color: #FFFFFF; text-transform: uppercase; font-size: 12px;"
    },
    {
      targetZh: "1px 细描边次级胶囊钮（TRY FOR FREE）",
      targetEn: "Outlined Pill Secondary CTA",
      radius: "9999px",
      border: "1px solid #193227",
      shadow: "none",
      extra: "height: 40px · bg: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 9999px; background: #FFFFFF; color: #193227; border: 1px solid #193227;"
    },
    {
      targetZh: "叠层 Sidekick 工单会话浮卡",
      targetEn: "Layered Support Thread Card",
      radius: "12px",
      border: "1px solid #E8E6E1",
      shadow: "0 20px 50px -15px rgba(10,36,20,0.14)",
      extra: "bg: #FFFFFF",
      cssSnippet: "border-radius: 12px; background: #FFFFFF; border: 1px solid #E8E6E1; box-shadow: 0 20px 50px -15px rgba(10,36,20,0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深松绿胶囊主钮",
      targetEn: "Forest Primary Pill",
      restBg: "#193227",
      restBorder: "#193227",
      restColor: "#FFFFFF",
      hoverBg: "#1B6646",
      hoverBorder: "#1B6646",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".plain-cta { background: #193227; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.plain-cta:hover { background: #1B6646; }"
    },
    {
      targetZh: "白底描边次级钮",
      targetEn: "Outlined Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#193227",
      restColor: "#193227",
      hoverBg: "#F7F5F3",
      hoverBorder: "#193227",
      hoverColor: "#0A2414",
      transition: "150ms ease",
      cssSnippet: ".plain-outline { background: #FFFFFF; color: #193227; border: 1px solid #193227; border-radius: 9999px; }\n.plain-outline:hover { background: #F7F5F3; }"
    }
  ]
};
