import type { CatalogScrapedData } from "@/core/design-md";

export const hashnodeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://hashnode.com/",
      desktopImg: "/catalog/hashnode/pages/home-desktop.jpg",
      mobileImg: "/catalog/hashnode/pages/home-mobile.jpg",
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
              heightPct: 4.44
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
              topPct: 4.44,
              heightPct: 22.93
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
              topPct: 27.37,
              heightPct: 26.76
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
              topPct: 54.13,
              heightPct: 22.93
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
              topPct: 77.06,
              heightPct: 22.94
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
      id: "hashnode-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/hashnode/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "hashnode-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 800px (y: 64px)",
      img: "/catalog/hashnode/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "hashnode-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 720px (y: 403px)",
      img: "/catalog/hashnode/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "hashnode-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 691px (y: 749px)",
      img: "/catalog/hashnode/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "hashnode-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 461px (/home y: 979px)",
      img: "/catalog/hashnode/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "hashnode-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 540px (y: 900px)",
      img: "/catalog/hashnode/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "页面底层、左侧图标栏与浮动白卡底色",
      roleEn: "Outer Pure White",
      cssVar: "--brand-c1",
      hex: "#FFFFFF",
      share: "58.0%"
    },
    {
      roleZh: "首屏大圆角氛围底板柔和渐变",
      roleEn: "Hero Ice-Blue Wash",
      cssVar: "--brand-c2",
      hex: "#E6EEFF",
      share: "32.0%"
    },
    {
      roleZh: "首行 88px 大标与主胶囊按钮底色",
      roleEn: "Primary Obsidian Ink",
      cssVar: "--brand-c3",
      hex: "#0F172A",
      share: "—"
    },
    {
      roleZh: "第二行对比标题、副说明与作者元数据",
      roleEn: "Secondary Slate Ink",
      cssVar: "--brand-c4",
      hex: "#64748B",
      share: "—"
    },
    {
      roleZh: "编辑器悬浮 AI Rephrase 富文本工具条",
      roleEn: "Toolbar Charcoal",
      cssVar: "--brand-c5",
      hex: "#18181B",
      share: "—"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "88px",
      weight: "600",
      lineHeight: "91.5px",
      tracking: "-3.96px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 88px; font-weight: 600; line-height: 91.5px; letter-spacing: -3.96px; color: #0F172A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "56px",
      weight: "600",
      lineHeight: "60px",
      tracking: "-1.68px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 56px; font-weight: 600; line-height: 60px; letter-spacing: -1.68px; color: #0F172A;"
    },
    {
      level: "H3 Card",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "28px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 20px; font-weight: 600; line-height: 28px; letter-spacing: 0px; color: #0F172A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "56px 饱满高度的炭黑大胶囊按钮，居中锚定首屏转化",
      targetEn: "Primary Pill CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "241px × 56px · bg #111827 · radius 9999px",
      cssSnippet: "border-radius: 9999px; border: 1px solid transparent; /* 241px × 56px · bg #111827 · radius 9999px */"
    },
    {
      targetZh: "编辑器内嵌 28px 高、6px 圆角 Rich / Markdown 轻量切换器",
      targetEn: "Mode Toggle Tabs",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "28px height · radius 6px · Rich / Markdown switch",
      cssSnippet: "border-radius: 6px; border: 1px solid transparent; /* 28px height · radius 6px · Rich / Markdown switch */"
    },
    {
      targetZh: "8px 圆角深色悬浮编辑栏强化沉浸写作质感",
      targetEn: "Floating Editor Bar",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "32px height · dark #18181B · radius 8px",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 32px height · dark #18181B · radius 8px */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "悬停略提亮炭黑底色并伴随右箭头轻位移",
      targetEn: "Primary CTA Pill",
      restBg: "#111827",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#1E293B",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".hashnode-interactive { background: #111827; border-color: transparent; color: #FFFFFF; transition: all 180ms ease; }\n.hashnode-interactive:hover { background: #1E293B; border-color: transparent; color: #FFFFFF; }"
    },
    {
      targetZh: "侧轨图标悬停出现柔和圆角灰底与深墨高亮",
      targetEn: "Left Rail Icon",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#64748B",
      hoverBg: "#F1F5F9",
      hoverBorder: "transparent",
      hoverColor: "#0F172A",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".hashnode-interactive { background: transparent; border-color: transparent; color: #64748B; transition: all 180ms ease; }\n.hashnode-interactive:hover { background: #F1F5F9; border-color: transparent; color: #0F172A; }"
    }
  ]
};
