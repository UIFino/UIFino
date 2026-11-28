import type { CatalogScrapedData } from "@/core/design-md";

export const raycastScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.raycast.com/",
      desktopImg: "/catalog/raycast/pages/home-desktop.jpg",
      mobileImg: "/catalog/raycast/pages/home-mobile.jpg",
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
              topPct: 7.11,
              heightPct: 22.29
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
              topPct: 29.4,
              heightPct: 26.01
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
              topPct: 55.41,
              heightPct: 22.29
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
              topPct: 77.7,
              heightPct: 22.3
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
      id: "raycast-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/raycast/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "raycast-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/raycast/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "raycast-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 648px (y: 252px)",
      img: "/catalog/raycast/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "raycast-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 396px (y: 504px)",
      img: "/catalog/raycast/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "raycast-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 820px (/home y: 80px)",
      img: "/catalog/raycast/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "raycast-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 580px (y: 320px)",
      img: "/catalog/raycast/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "深黑曜石主画布",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#07080A",
      share: "52.8%"
    },
    {
      roleZh: "高反差纯白主字钮",
      roleEn: "Pure White Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "20.7%"
    },
    {
      roleZh: "纯黑底景与遮罩",
      roleEn: "Deep Void Backdrop",
      cssVar: "--brand-void",
      hex: "#000000",
      share: "8.9%"
    },
    {
      roleZh: "猩红光柱品牌焦色",
      roleEn: "Crimson Beam Accent",
      cssVar: "--brand-accent",
      hex: "#D72A2A",
      share: "5.8%"
    },
    {
      roleZh: "珊瑚红高光描边",
      roleEn: "Coral Red Rim Accent",
      cssVar: "--brand-coral",
      hex: "#FF6363",
      share: "4.6%"
    },
    {
      roleZh: "石墨面板卡片底",
      roleEn: "Graphite Panel Surface",
      cssVar: "--brand-surface",
      hex: "#111214",
      share: "4.2%"
    },
    {
      roleZh: "暗灰 1px 结构边",
      roleEn: "Dark Structural Border",
      cssVar: "--brand-border",
      hex: "#2F3031",
      share: "3.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "64px",
      weight: "600",
      lineHeight: "70.4px (1.10)",
      tracking: "-1.6px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 600; line-height: 1.1; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "32px",
      weight: "500",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.8px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 32px; font-weight: 500; line-height: 1.2; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "500",
      lineHeight: "28px (1.40)",
      tracking: "0.2px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.4; color: #E2E2E6;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.54; color: #9C9C9D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "高反差纯白下载主钮（Download for Mac）",
      targetEn: "High-Contrast White CTA",
      radius: "10px",
      border: "1px solid rgba(255,255,255,0.9)",
      shadow: "0 8px 28px rgba(0,0,0,0.45)",
      extra: "height: 44px · bg: #FFFFFF · ink: #07080A",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 10px; background: #FFFFFF; color: #07080A; font-weight: 600;"
    },
    {
      targetZh: "深石墨玻璃悬浮顶栏",
      targetEn: "Dark Glass Top Bar",
      radius: "0px",
      border: "1px solid rgba(255,255,255,0.08)",
      shadow: "none",
      extra: "height: 64px · bg: rgba(7,8,10,0.75)",
      cssSnippet: "height: 64px; background: rgba(7,8,10,0.75); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255,255,255,0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白下载主按钮",
      targetEn: "Primary White CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#07080A",
      hoverBg: "#E8E8EC",
      hoverBorder: "#E8E8EC",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".raycast-cta { background: #FFFFFF; color: #07080A; border-radius: 10px; transition: background-color 150ms ease, transform 150ms ease; }\n.raycast-cta:hover { background: #E8E8EC; transform: translateY(-1px); }"
    },
    {
      targetZh: "顶栏导航菜单链接",
      targetEn: "Dark Header Nav Link",
      restBg: "#07080A",
      restBorder: "#07080A",
      restColor: "#9C9C9D",
      hoverBg: "#111214",
      hoverBorder: "#1B1C1E",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".raycast-nav { color: #9C9C9D; transition: color 150ms ease; }\n.raycast-nav:hover { color: #FFFFFF; }"
    }
  ]
};
