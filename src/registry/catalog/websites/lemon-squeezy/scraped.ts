import type { CatalogScrapedData } from "@/core/design-md";

export const lemonSqueezyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.lemonsqueezy.com/",
      desktopImg: "/catalog/lemon-squeezy/pages/home-desktop.jpg",
      mobileImg: "/catalog/lemon-squeezy/pages/home-mobile.jpg",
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
              heightPct: 2.31
            },
            mobile: {
              topPct: 0,
              heightPct: 2.62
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
              topPct: 2.31,
              heightPct: 23.45
            },
            mobile: {
              topPct: 2.62,
              heightPct: 23.37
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
              topPct: 25.76,
              heightPct: 27.35
            },
            mobile: {
              topPct: 25.99,
              heightPct: 27.27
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
              topPct: 53.11,
              heightPct: 23.45
            },
            mobile: {
              topPct: 53.26,
              heightPct: 23.37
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
              topPct: 76.56,
              heightPct: 23.44
            },
            mobile: {
              topPct: 76.63,
              heightPct: 23.37
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/help",
      url: "https://www.lemonsqueezy.com/help",
      desktopImg: "/catalog/lemon-squeezy/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/lemon-squeezy/pages/pricing-mobile.jpg",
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
              heightPct: 1.41
            },
            mobile: {
              topPct: 0,
              heightPct: 1.74
            }
          }
        },
        {
          index: "02",
          nameZh: "定价方案主体内容区",
          nameEn: "Pricing Main Content",
          layoutZh: "页首标题 + 核心结构化内容",
          layoutEn: "Page Header + Main Content",
          noteZh: "完整承接 /help 页面的核心信息密度、层级节奏与交互组件。",
          noteEn: "Delivers the core structured layout and interactive modules of /help.",
          bounds: {
            desktop: {
              topPct: 1.41,
              heightPct: 84.79
            },
            mobile: {
              topPct: 1.74,
              heightPct: 84.5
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
              topPct: 86.24,
              heightPct: 13.76
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lemon-squeezy-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/lemon-squeezy/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "lemon-squeezy-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/lemon-squeezy/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "lemon-squeezy-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 775px)",
      img: "/catalog/lemon-squeezy/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "lemon-squeezy-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1550px)",
      img: "/catalog/lemon-squeezy/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "lemon-squeezy-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 80px)",
      img: "/catalog/lemon-squeezy/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "lemon-squeezy-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 2188px)",
      img: "/catalog/lemon-squeezy/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "电光紫主舞台底色",
      roleEn: "Electric Violet Hero",
      cssVar: "--brand-accent",
      hex: "#5423E7",
      share: "61.1%"
    },
    {
      roleZh: "纯净白内容阅读底",
      roleEn: "Pure White Reading Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "35.2%"
    },
    {
      roleZh: "柠檬明黄顶条点缀",
      roleEn: "Lemon Amber Banner",
      cssVar: "--brand-lemon",
      hex: "#FFC233",
      share: "3.0%"
    },
    {
      roleZh: "亮紫序号与文本链接",
      roleEn: "Bright Violet Index",
      cssVar: "--brand-violet-link",
      hex: "#7047EB",
      share: "0.4%"
    },
    {
      roleZh: "深墨炭黑正文墨色",
      roleEn: "Deep Ink Charcoal",
      cssVar: "--brand-ink",
      hex: "#121217",
      share: "0.2%"
    },
    {
      roleZh: "浅紫灰细分割边线",
      roleEn: "Soft Lilac Divider",
      cssVar: "--brand-border",
      hex: "#E5E2F2",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Circular Pro Book",
      freeAlternative: "Plus Jakarta Sans",
      size: "80px",
      weight: "400",
      lineHeight: "80px (1.00)",
      tracking: "-3.2px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 80px; font-weight: 500; line-height: 1.0; letter-spacing: -3.2px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Circular Pro Book",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "400",
      lineHeight: "63.8px (1.14)",
      tracking: "-1.68px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 56px; font-weight: 500; line-height: 1.14; letter-spacing: -1.68px; color: #121217;"
    },
    {
      level: "H3 Question",
      detectedFamily: "Circular Pro Book",
      freeAlternative: "Plus Jakarta Sans",
      size: "26px",
      weight: "400",
      lineHeight: "31.7px (1.22)",
      tracking: "-0.52px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 26px; font-weight: 500; line-height: 1.22; letter-spacing: -0.52px; color: #121217;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "30.6px (1.70)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.7; color: #5B586E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白 40px 胶囊主行动钮（Explore Managed Payments）",
      targetEn: "White 40px Pill Hero CTA",
      radius: "40px",
      border: "none",
      shadow: "none",
      extra: "width: 360px · height: 57px · bg: #FFFFFF",
      cssSnippet: "height: 57px; padding: 0 32px; border-radius: 40px; background: #FFFFFF; color: #121217; font-weight: 500;"
    },
    {
      targetZh: "64px 电光紫通栏导航栏",
      targetEn: "64px Electric Violet Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · bg: #5423E7",
      cssSnippet: "height: 64px; background: #5423E7; color: #FFFFFF;"
    },
    {
      targetZh: "白底编号折叠问答行",
      targetEn: "Numbered FAQ Accordion Row",
      radius: "0px",
      border: "1px solid #E5E2F2 (bottom)",
      shadow: "none",
      extra: "numbered 01–06 in #7047EB",
      cssSnippet: "border-bottom: 1px solid #E5E2F2; padding: 24px 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白大胶囊按钮",
      targetEn: "White Pill Hero CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#121217",
      hoverBg: "#FFC233",
      hoverBorder: "transparent",
      hoverColor: "#121217",
      transition: "100ms ease",
      cssSnippet: ".ls-cta { background: #FFFFFF; color: #121217; border-radius: 40px; transition: background-color 100ms ease; }\n.ls-cta:hover { background: #FFC233; }"
    },
    {
      targetZh: "折叠问答标题行",
      targetEn: "FAQ Accordion Trigger",
      restBg: "#FFFFFF",
      restBorder: "#E5E2F2",
      restColor: "#121217",
      hoverBg: "#F7F5FF",
      hoverBorder: "#7047EB",
      hoverColor: "#5423E7",
      transition: "150ms ease",
      cssSnippet: ".ls-faq:hover { color: #5423E7; }"
    }
  ]
};
