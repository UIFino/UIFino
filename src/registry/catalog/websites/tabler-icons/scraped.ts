import type { CatalogScrapedData } from "@/core/design-md";

export const tablerIconsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://tabler.io/",
      desktopImg: "/catalog/tabler-icons/pages/home-desktop.jpg",
      mobileImg: "/catalog/tabler-icons/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与蓝标单行顶栏",
          nameEn: "Announcement & Top Navbar",
          layoutZh: "公告加顶栏",
          layoutEn: "Strip + Bar",
          noteZh: "高度 101px（含顶部发布条，桌面与移动一致），#FFFFFF 清爽底板左置 Tabler 蓝标，右配下载与定价按钮。",
          noteEn: "101px announcement strip plus clean #FFFFFF top navbar carrying the Tabler blue mark and utility links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.85 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "后台组件库主标与仪表盘样机",
          nameEn: "Dashboard Hero & Live Preview",
          layoutZh: "居中加样机",
          layoutEn: "Hero + Preview",
          noteZh: "48px 紧凑粗体无衬线搭配标志性 #066FD1 蓝钮与高保真多组件管理后台界面截图。",
          noteEn: "Crisp 48px bold display heading with #066FD1 primary action over a detailed multi-widget admin dashboard preview.",
          bounds: {
            desktop: { topPct: 0.85, heightPct: 13.73 },
            mobile: { topPct: 0.48, heightPct: 8.26 }
          }
        },
        {
          index: "03",
          nameZh: "多演示视图特性与计划对比",
          nameEn: "Demos, Features & Pricing Cards",
          layoutZh: "多栏卡片流",
          layoutEn: "Feature Grid",
          noteZh: "在 #FAFAFA 与 #FFFFFF 交替底面上展示多套后台主题演示、图标与插画体系及清晰付费档位。",
          noteEn: "Alternating #FAFAFA and #FFFFFF sections covering live demos, icon packs, illustrations, and transparent plans.",
          bounds: {
            desktop: { topPct: 14.58, heightPct: 33.68 },
            mobile: { topPct: 8.74, heightPct: 34.49 }
          }
        },
        {
          index: "04",
          nameZh: "深色主题演示与多栏页脚",
          nameEn: "Dark Theme Showcase & Footer",
          layoutZh: "暗带加页脚",
          layoutEn: "Dark + Footer",
          noteZh: "切入 #262626 深色后台预览证明双模支持，收束于更新动态卡片与完整多栏产品页脚。",
          noteEn: "High-contrast #262626 dark-mode admin showcase flowing into release highlights and a clean sitemap footer.",
          bounds: {
            desktop: { topPct: 48.26, heightPct: 51.74 },
            mobile: { topPct: 43.23, heightPct: 56.77 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://tabler.io/pricing",
      desktopImg: "/catalog/tabler-icons/pages/pricing-desktop.webp",
      mobileImg: "/catalog/tabler-icons/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与顶栏导航",
          nameEn: "Announcement & Navbar",
          layoutZh: "公告加顶栏",
          layoutEn: "Strip + Bar",
          noteZh: "复用首页 101px 公告条与导航栏，保证全站统一视觉节奏。",
          noteEn: "Shared 101px announcement strip and navigation bar across marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.62 },
            mobile: { topPct: 0, heightPct: 0.93 }
          }
        },
        {
          index: "02",
          nameZh: "买断包与单品订阅矩阵",
          nameEn: "Pro Bundle & Pack Comparison",
          layoutZh: "方案加对照",
          layoutEn: "Plans + Matrix",
          noteZh: "突出一次性买断 Pro Bundle、图标插画分拆包以及 Free vs Premium 清晰对照表。",
          noteEn: "Highlights the Pro Bundle pack, modular assets, and hairline Free vs. Premium comparison matrix.",
          bounds: {
            desktop: { topPct: 1.62, heightPct: 54.61 },
            mobile: { topPct: 0.93, heightPct: 61.44 }
          }
        },
        {
          index: "03",
          nameZh: "口碑评价 FAQ 与页脚",
          nameEn: "Reviews, FAQ & Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "罗列全球开发者评价与买断授权 FAQ，底端收束于整洁页脚。",
          noteEn: "Global developer endorsements and license FAQs anchored by a tidy sitemap footer.",
          bounds: {
            desktop: { topPct: 56.23, heightPct: 43.77 },
            mobile: { topPct: 62.37, heightPct: 37.63 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://tabler.io/changelog",
      desktopImg: "/catalog/tabler-icons/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/tabler-icons/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与顶栏导航",
          nameEn: "Announcement & Navbar",
          layoutZh: "公告加顶栏",
          layoutEn: "Strip + Bar",
          noteZh: "复用首页 101px 公告条与导航栏。",
          noteEn: "Shared 101px announcement strip and navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 0.77 }
          }
        },
        {
          index: "02",
          nameZh: "图标与组件版本时间轴",
          nameEn: "Release Notes Timeline",
          layoutZh: "纵向版本流",
          layoutEn: "Release Feed",
          noteZh: "按版本号清晰列出 Tabler UI 与 Tabler Icons 每次新增图标矩阵和修复细节，底部收束页脚。",
          noteEn: "Chronological release cards detailing new icon batches and UI refinements down to the footer.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 98.96 },
            mobile: { topPct: 0.77, heightPct: 99.23 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "使用指南",
      titleEn: "Guides",
      path: "/guides",
      url: "https://tabler.io/guides",
      desktopImg: "/catalog/tabler-icons/pages/docs-desktop.jpg",
      mobileImg: "/catalog/tabler-icons/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与顶栏导航",
          nameEn: "Announcement & Navbar",
          layoutZh: "公告加顶栏",
          layoutEn: "Strip + Bar",
          noteZh: "复用首页 101px 公告条与导航栏。",
          noteEn: "Shared 101px announcement strip and navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.16 },
            mobile: { topPct: 0, heightPct: 0.69 }
          }
        },
        {
          index: "02",
          nameZh: "设计指南图文目录墙",
          nameEn: "Illustrated Guides Grid",
          layoutZh: "双列图文卡",
          layoutEn: "Guides Grid",
          noteZh: "蓝白精致插画卡片系统整理管理后台、图表、表单与主题切换实践。",
          noteEn: "Clean blue-and-white illustrated guide tiles covering dashboards, charts, forms, and theming.",
          bounds: {
            desktop: { topPct: 1.16, heightPct: 92.48 },
            mobile: { topPct: 0.69, heightPct: 89.74 }
          }
        },
        {
          index: "03",
          nameZh: "下载引导与底部页脚",
          nameEn: "Download Strip & Footer",
          layoutZh: "引导加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "简洁收尾于下载引导条与多栏文档站点页脚。",
          noteEn: "Tidy download prompt above the structured multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 93.64, heightPct: 6.36 },
            mobile: { topPct: 90.43, heightPct: 9.57 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tb-sec-01",
      index: "01",
      nameZh: "发布公告条与导航顶栏",
      nameEn: "Announcement & Top Navbar",
      selector: "<header>",
      bbox: "1440 × 101px (y: 0px)",
      img: "/catalog/tabler-icons/sections/01-header.webp",
      noteZh: "101px 高蓝色公告条与清爽白底顶栏组合，层次利落清晰。",
      noteEn: "101px blue release strip crowning the crisp white navigation bar."
    },
    {
      id: "tb-sec-02",
      index: "02",
      nameZh: "仪表盘主标与核心按钮",
      nameEn: "Admin UI Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 101px)",
      img: "/catalog/tabler-icons/sections/02-header.webp",
      noteZh: "48px 粗体几何标题配微立体内高光 #066FD1 蓝钮，直接呈现真实 UI 画面。",
      noteEn: "Bold 48px headline with beveled #066FD1 button crowning realistic admin components."
    },
    {
      id: "tb-sec-03",
      index: "03",
      nameZh: "现代设计原则三列简介",
      nameEn: "Modern Design Highlights",
      selector: "<div>",
      bbox: "1440 × 583px (y: 1154px)",
      img: "/catalog/tabler-icons/sections/03-div.webp",
      noteZh: "简洁细线图标搭配 14px 正文高效概括组件库设计优势。",
      noteEn: "Crisp outline icons paired with scannable 14px copy outlining core UI principles."
    },
    {
      id: "tb-sec-04",
      index: "04",
      nameZh: "多套管理后台演示橱窗",
      nameEn: "Multiple Dashboard Demos",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1737px)",
      img: "/catalog/tabler-icons/sections/04-div.webp",
      noteZh: "紧凑栅格展示垂直侧栏、顶栏导航、Fluid 宽屏等真实布局范例。",
      noteEn: "Compact gallery previewing sidebar, top-nav, boxed, and fluid dashboard templates."
    },
    {
      id: "tb-sec-05",
      index: "05",
      nameZh: "工程级核心特性网格",
      nameEn: "Top-Notch UI Features",
      selector: "<div>",
      bbox: "1440 × 763px (y: 2789px)",
      img: "/catalog/tabler-icons/sections/05-div.webp",
      noteZh: "规整 1px #E5E5E5 细边卡片系统呈现图标、RTL、无障碍与 Sass 变量能力。",
      noteEn: "Structured #E5E5E5 bordered tiles highlighting icons, RTL, accessibility, and theming."
    },
    {
      id: "tb-sec-06",
      index: "06",
      nameZh: "透明定价方案卡片区",
      nameEn: "Admin Template Pricing",
      selector: "<div>",
      bbox: "1440 × 840px (y: 3552px)",
      img: "/catalog/tabler-icons/sections/06-div.webp",
      noteZh: "高对比蓝边主推方案清晰区隔免费开源与专业买断版。",
      noteEn: "Crisp #066FD1-highlighted tier cleanly separating open-source core from Pro bundles."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白组件主画布",
      roleEn: "Pure UI White Canvas",
      cssVar: "--tb-canvas",
      hex: "#FFFFFF",
      share: "59.0%"
    },
    {
      roleZh: "浅雾灰交替底面色",
      roleEn: "Mist Band Surface",
      cssVar: "--tb-surface",
      hex: "#FAFAFA",
      share: "33.8%"
    },
    {
      roleZh: "深炭灰暗模式演示",
      roleEn: "Charcoal Dark Surface",
      cssVar: "--tb-dark",
      hex: "#262626",
      share: "6.5%"
    },
    {
      roleZh: "Tabler 工程钴蓝主",
      roleEn: "Tabler Cobalt Blue",
      cssVar: "--tb-blue",
      hex: "#066FD1",
      share: "0.6%"
    },
    {
      roleZh: "中性细灰卡片边框",
      roleEn: "Crisp Hairline Border",
      cssVar: "--tb-border",
      hex: "#E5E5E5",
      share: "0.5%"
    },
    {
      roleZh: "深墨正文字体主色",
      roleEn: "Primary Heading Ink",
      cssVar: "--tb-ink",
      hex: "#171717",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "56px (1.17)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.17; letter-spacing: -0.025em; color: #171717;"
    },
    {
      level: "H2 Section",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "28px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 600; line-height: 1.4; color: #171717;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "16px",
      weight: "600",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 600; line-height: 1.5; color: #171717;"
    },
    {
      level: "Body Copy",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #5B5B5B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "微高光钴蓝主按钮",
      targetEn: "Beveled Cobalt Primary CTA",
      radius: "6px",
      border: "1px solid #0460B6",
      shadow: "inset 0 1px 0 rgba(255,255,255,0.22), 0 1px 2px rgba(0,0,0,0.06)",
      extra: "height: 40px · bg: #066FD1 · ink: #FAFAFA",
      cssSnippet: "background: #066FD1; color: #FAFAFA; border: 1px solid #0460B6; border-radius: 6px; height: 40px; padding: 0 16px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.22);"
    },
    {
      targetZh: "细灰系统组件卡片",
      targetEn: "Hairline Component Card",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "0 1px 2px rgba(0,0,0,0.04)",
      extra: "bg: #FFFFFF · 1200px container",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 8px; padding: 20px;"
    },
    {
      targetZh: "主推钴蓝描边定价卡",
      targetEn: "Highlighted Pricing Frame",
      radius: "8px",
      border: "1px solid #066FD1",
      shadow: "0 4px 16px rgba(6, 111, 209, 0.08)",
      extra: "bg: #FFFFFF · crisp hierarchy",
      cssSnippet: "background: #FFFFFF; border: 1px solid #066FD1; border-radius: 8px; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "工程钴蓝主按钮",
      targetEn: "Cobalt Primary Action",
      restBg: "#066FD1",
      restBorder: "#0460B6",
      restColor: "#FAFAFA",
      hoverBg: "#055CB0",
      hoverBorder: "#044C91",
      hoverColor: "#FFFFFF",
      transition: "150ms ease-in-out",
      cssSnippet: ".tb-btn { background: #066FD1; border: 1px solid #0460B6; color: #FAFAFA; border-radius: 6px; transition: all 150ms ease; }\n.tb-btn:hover { background: #055CB0; }"
    },
    {
      targetZh: "组件库细边卡片",
      targetEn: "Component Tile",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#171717",
      hoverBg: "#FAFAFA",
      hoverBorder: "#066FD1",
      hoverColor: "#171717",
      transition: "150ms ease-in-out",
      cssSnippet: ".tb-card { background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 8px; transition: all 150ms ease; }\n.tb-card:hover { background: #FAFAFA; border-color: #066FD1; }"
    }
  ]
};
