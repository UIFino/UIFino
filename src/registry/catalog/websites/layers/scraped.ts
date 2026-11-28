import type { CatalogScrapedData } from "@/core/design-md";

export const layersScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://layers.to/",
      desktopImg: "/catalog/layers/pages/home-desktop.jpg",
      mobileImg: "/catalog/layers/pages/home-mobile.jpg",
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
      id: "layers-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/layers/sections/01-header.jpg",
      nameZh: "通栏顶栏导航",
      nameEn: "Top Navigation Header",
      noteZh: "实测高度 64px，清晰组织品牌标识、主导航菜单与核心转化按钮。",
      noteEn: "Measured 64px top bar organizing logo mark, navigation links, and primary CTA."
    },
    {
      id: "layers-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 800px (y: 64px)",
      img: "/catalog/layers/sections/02-hero.jpg",
      nameZh: "首屏标题与产品舞台",
      nameEn: "Hero Headline & Product Stage",
      noteZh: "首屏以高对比排版、副标题与核心交互画面建立第一眼品牌辨识度。",
      noteEn: "Establishes brand identity above the fold with display typography and product visual."
    },
    {
      id: "layers-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 720px (y: 896px)",
      img: "/catalog/layers/sections/03-section.jpg",
      nameZh: "核心功能矩阵与演示区",
      nameEn: "Core Capabilities & Demo Section",
      noteZh: "通过网格卡片与实景界面模块清晰拆解核心工作流与技术优势。",
      noteEn: "Breaks down core workflows with structured grids and live product frames."
    },
    {
      id: "layers-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 720px (y: 1664px)",
      img: "/catalog/layers/sections/04-section.jpg",
      nameZh: "生态集成与客户验证区",
      nameEn: "Ecosystem & Customer Proof Section",
      noteZh: "以标杆案例、技术架构或集成矩阵强化产品可信度与节奏变化。",
      noteEn: "Reinforces credibility through customer proof, benchmarks, or integrations."
    },
    {
      id: "layers-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 720px (/home y: 2176px)",
      img: "/catalog/layers/sections/05-pricing-tiers.jpg",
      nameZh: "方案对比与子页结构",
      nameEn: "Pricing & Subpage Architecture",
      noteZh: "透明展示套餐梯度或核心子页内容层级，维持全站一致的组件几何规范。",
      noteEn: "Presents plan tiers or key subpage hierarchy with consistent component geometry."
    },
    {
      id: "layers-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 540px (y: 2660px)",
      img: "/catalog/layers/sections/06-footer.jpg",
      nameZh: "多列目录与品牌页脚",
      nameEn: "Multi-Column Sitemap Footer",
      noteZh: "以结构化链接矩阵、社交入口与法律声明收束整页阅读动线。",
      noteEn: "Concludes the page with organized sitemap columns and brand links."
    }
  ],
  measuredColors: [
    {
      roleZh: "侧栏、筛选区与瀑布流主画布",
      roleEn: "Canvas Pure White",
      cssVar: "--brand-c1",
      hex: "#FFFFFF",
      share: "79.2%"
    },
    {
      roleZh: "深色界面作品缩略图高对比占比",
      roleEn: "Shot Showcase Dark",
      cssVar: "--brand-c2",
      hex: "#000000",
      share: "19.3%"
    },
    {
      roleZh: "顶部分类标签块与搜索输入框浅底",
      roleEn: "Filter Chip Gray",
      cssVar: "--brand-c3",
      hex: "#F3F4F6",
      share: "1.4%"
    },
    {
      roleZh: "Join for free 主行动按钮与主墨色",
      roleEn: "Obsidian Primary CTA",
      cssVar: "--brand-c4",
      hex: "#030712",
      share: "0.1%"
    },
    {
      roleZh: "导航条目与标签文案默认字色",
      roleEn: "Slate Secondary Ink",
      cssVar: "--brand-c5",
      hex: "#374151",
      share: "—"
    },
    {
      roleZh: "岗位发布时间、次级导航与版权细字",
      roleEn: "Muted Meta Ink",
      cssVar: "--brand-c6",
      hex: "#6B7280",
      share: "—"
    }
  ],
  measuredTypography: [
    {
      level: "Section Heading",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "13px",
      weight: "600",
      lineHeight: "20px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 13px; font-weight: 600; line-height: 20px; letter-spacing: 0px; color: #111827;"
    },
    {
      level: "Nav & Filter Body",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 20px; letter-spacing: 0px; color: #374151;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "32px 紧凑高度炭黑实心主钮，配 6px 利落小圆角",
      targetEn: "Primary Button",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "102px × 32px · bg #030712 · radius 6px",
      cssSnippet: "border-radius: 6px; border: 1px solid transparent; /* 102px × 32px · bg #030712 · radius 6px */"
    },
    {
      targetZh: "顶部分类筛选块高度 32px、6px 圆角浅灰底",
      targetEn: "Category Tag Chip",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "32px height · bg #F3F4F6 · radius 6px",
      cssSnippet: "border-radius: 6px; border: 1px solid transparent; /* 32px height · bg #F3F4F6 · radius 6px */"
    },
    {
      targetZh: "12px 紧凑栅格间距承载三列 10px 圆角作品卡片",
      targetEn: "3-Col Shot Masonry",
      radius: "8px",
      border: "",
      shadow: "none",
      extra: "10px card radius · 1px #E5E7EB border · tight 12px gutter",
      cssSnippet: "border-radius: 8px; border: ; /* 10px card radius · 1px #E5E7EB border · tight 12px gutter */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "分类标签悬停略微加深灰底并提升字色对比",
      targetEn: "Filter Chip",
      restBg: "#F3F4F6",
      restBorder: "transparent",
      restColor: "#374151",
      hoverBg: "#E5E7EB",
      hoverBorder: "transparent",
      hoverColor: "#030712",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".layers-interactive { background: #F3F4F6; border-color: transparent; color: #374151; transition: all 180ms ease; }\n.layers-interactive:hover { background: #E5E7EB; border-color: transparent; color: #030712; }"
    },
    {
      targetZh: "作品卡片悬停浮现轻量作者与快捷操作层",
      targetEn: "Design Shot Tile",
      restBg: "transparent",
      restBorder: "#E5E7EB",
      restColor: "#111827",
      hoverBg: "transparent",
      hoverBorder: "#E5E7EB",
      hoverColor: "#111827",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".layers-interactive { background: transparent; border-color: #E5E7EB; color: #111827; transition: all 180ms ease; }\n.layers-interactive:hover { background: transparent; border-color: #E5E7EB; color: #111827; }"
    }
  ]
};
