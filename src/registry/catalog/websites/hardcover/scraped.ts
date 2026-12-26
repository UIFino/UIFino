import type { CatalogScrapedData } from "@/core/design-md";

export const hardcoverScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://hardcover.app/",
      desktopImg: "/catalog/hardcover/pages/home-desktop.webp",
      mobileImg: "/catalog/hardcover/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "立体书本首屏与主标",
          nameEn: "Tactile Book Hero Stage",
          layoutZh: "顶栏加首屏",
          layoutEn: "Nav + Hero",
          noteZh: "清透 #FFFFFF / #F9FAFB 底色结合 72px new-spirit 衬线主标“Book smart.”与立体底槽靛蓝按钮。",
          noteEn: "Airy #FFFFFF / #F9FAFB canvas anchoring the 72px new-spirit serif headline 'Book smart.' and tactile 3D-inset indigo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 11.41 },
            mobile: { topPct: 0, heightPct: 9.95 }
          }
        },
        {
          index: "02",
          nameZh: "读者搜索与兴趣发现区",
          nameEn: "Find & Mood Discovery",
          layoutZh: "双栏探索带",
          layoutEn: "Discovery Band",
          noteZh: "轻量化搜索筛选入口与情绪标签卡片，帮助书友快速发现契合当下心境的书籍。",
          noteEn: "Lightweight discovery module with search prompts and reader-curated mood filters.",
          bounds: {
            desktop: { topPct: 11.41, heightPct: 6.15 },
            mobile: { topPct: 9.95, heightPct: 7.27 }
          }
        },
        {
          index: "03",
          nameZh: "热门趋势书架封面墙",
          nameEn: "Trending Bookshelf Carousel",
          layoutZh: "横排书封墙",
          layoutEn: "Cover Shelf",
          noteZh: "高密度彩色实体书封面横向陈列，形成饱满的社区阅读橱窗视觉焦点。",
          noteEn: "Dense horizontal shelf of real book jackets lending vivid color pops against the neutral #F9FAFB backdrop.",
          bounds: {
            desktop: { topPct: 17.56, heightPct: 7.26 },
            mobile: { topPct: 17.22, heightPct: 7.73 }
          }
        },
        {
          index: "04",
          nameZh: "阅读进度与书单追踪",
          nameEn: "Reading Tracker Showcase",
          layoutZh: "功能分栏排",
          layoutEn: "Tracker Split",
          noteZh: "以干净 UI 卡片展示阅读状态、评分笔记与个人书架统计面板。",
          noteEn: "Clean UI preview tiles demonstrating reading-status tracking, notes, and personal shelf statistics.",
          bounds: {
            desktop: { topPct: 24.82, heightPct: 12.69 },
            mobile: { topPct: 24.95, heightPct: 10.92 }
          }
        },
        {
          index: "05",
          nameZh: "书库迁移社区互动与页脚",
          nameEn: "Library Import & Footer",
          layoutZh: "社区加页脚",
          layoutEn: "Social + Footer",
          noteZh: "覆盖 Goodreads 一键导入引导、书友书评讨论墙、主题书单展示以及收尾注册页脚。",
          noteEn: "Covers Goodreads library import, reader discussion feeds, curated lists, closing signup CTA, and clean sitemap footer.",
          bounds: {
            desktop: { topPct: 37.51, heightPct: 62.49 },
            mobile: { topPct: 35.87, heightPct: 64.13 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hc-sec-01",
      index: "01",
      nameZh: "靛蓝厚槽主标首屏区",
      nameEn: "Indigo Tactile Hero",
      selector: "<div>",
      bbox: "1440 × 478px (y: 0px)",
      img: "/catalog/hardcover/sections/01-div.webp",
      noteZh: "72px 复古温和衬线体与带内凹阴影的 #4F46E5 皇家靛蓝按钮营造实体精装书触感。",
      noteEn: "72px friendly serif display paired with a tactile inset-shadow #4F46E5 indigo button evokes a physical hardcover spine."
    },
    {
      id: "hc-sec-02",
      index: "02",
      nameZh: "选书搜索与引导卡片",
      nameEn: "Find Books Search Band",
      selector: "<div>",
      bbox: "1440 × 258px (y: 478px)",
      img: "/catalog/hardcover/sections/02-div.webp",
      noteZh: "精简 1024px 版心托起清晰的搜索与发现指引模块。",
      noteEn: "Focused 1024px reading column framing quick search and reader-curated discovery prompts."
    },
    {
      id: "hc-sec-03",
      index: "03",
      nameZh: "趋势阅读书封陈列架",
      nameEn: "Trending Book Covers",
      selector: "<div>",
      bbox: "1440 × 304px (y: 736px)",
      img: "/catalog/hardcover/sections/03-div.webp",
      noteZh: "紧凑书封排列让丰富出版物艺术本身成为网页最生动的视觉色彩。",
      noteEn: "Tightly paced row of jacket covers lets real publishing artwork supply rich organic color."
    },
    {
      id: "hc-sec-04",
      index: "04",
      nameZh: "个人阅读追踪功能区",
      nameEn: "Book Tracker Preview",
      selector: "<div>",
      bbox: "1440 × 532px (y: 1040px)",
      img: "/catalog/hardcover/sections/04-div.webp",
      noteZh: "以柔和 #E2E8F0 / #F3F4F6 层级承载书架进度与阅读目标追踪卡片。",
      noteEn: "Layered #E2E8F0 and #F3F4F6 surfaces showcase reading statuses, logs, and personal goals."
    },
    {
      id: "hc-sec-05",
      index: "05",
      nameZh: "书库导入与社区书单",
      nameEn: "Library Import & Community",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1572px)",
      img: "/catalog/hardcover/sections/05-div.webp",
      noteZh: "平滑引导老书虫迁移书单并呈现高密度社交讨论与推荐模块。",
      noteEn: "Smooth onboarding migration prompt flowing into vibrant community discussions and book lists."
    }
  ],
  measuredColors: [
    {
      roleZh: "微灰纸面主画布",
      roleEn: "Paper Mist Canvas",
      cssVar: "--hc-canvas",
      hex: "#F9FAFB",
      share: "55.7%"
    },
    {
      roleZh: "浅板岩分层背景",
      roleEn: "Slate Surface Tint",
      cssVar: "--hc-slate",
      hex: "#E2E8F0",
      share: "38.2%"
    },
    {
      roleZh: "皇家靛蓝精装色",
      roleEn: "Hardcover Indigo Accent",
      cssVar: "--hc-indigo",
      hex: "#4F46E5",
      share: "2.5%"
    },
    {
      roleZh: "纯白卡片内表面",
      roleEn: "Pure White Surface",
      cssVar: "--hc-surface",
      hex: "#FFFFFF",
      share: "1.8%"
    },
    {
      roleZh: "浅云灰辅助底色",
      roleEn: "Cloud Elevated Fill",
      cssVar: "--hc-elevated",
      hex: "#F3F4F6",
      share: "1.0%"
    },
    {
      roleZh: "深靛蓝石板正墨",
      roleEn: "Deep Slate Ink",
      cssVar: "--hc-ink",
      hex: "#1E2939",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "new-spirit",
      freeAlternative: "Fraunces",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "0em",
      cssSnippet: "font-family: \"Fraunces\", Georgia, serif; font-size: 72px; font-weight: 400; line-height: 1.0; color: #1E2939;"
    },
    {
      level: "H2 Section",
      detectedFamily: "new-spirit",
      freeAlternative: "Fraunces",
      size: "24px",
      weight: "400",
      lineHeight: "32px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"Fraunces\", Georgia, serif; font-size: 24px; font-weight: 400; line-height: 1.33; color: #1E2939;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "new-spirit",
      freeAlternative: "Fraunces",
      size: "24px",
      weight: "400",
      lineHeight: "32px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"Fraunces\", Georgia, serif; font-size: 24px; font-weight: 400; line-height: 1.33; color: #1E2939;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #545E6E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "立体底槽靛蓝主按钮",
      targetEn: "Tactile 3D Indigo Button",
      radius: "8px",
      border: "1px solid #4F46E5",
      shadow: "inset 0 -4px 0 rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.35), 2px 2px 4px rgba(0,0,0,0.25)",
      extra: "height: 54px · bg: #4F46E5 · ink: #FFFFFF",
      cssSnippet: "background: #4F46E5; color: #FFFFFF; border: 1px solid #4F46E5; border-radius: 8px; height: 54px; padding: 0 16px; box-shadow: inset 0 -4px 0 rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.35);"
    },
    {
      targetZh: "书籍社区细边卡片",
      targetEn: "Book Social Card",
      radius: "12px",
      border: "1px solid #D1D5DB",
      shadow: "0 2px 6px rgba(30, 41, 57, 0.06)",
      extra: "bg: #FFFFFF · 1024px container",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D1D5DB; border-radius: 12px; padding: 16px;"
    },
    {
      targetZh: "书封圆角封面容器",
      targetEn: "Book Jacket Thumbnail",
      radius: "6px",
      border: "1px solid rgba(30, 41, 57, 0.12)",
      shadow: "0 4px 10px rgba(30, 41, 57, 0.12)",
      extra: "aspect: 2/3 cover ratio",
      cssSnippet: "border-radius: 6px; border: 1px solid rgba(30,41,57,0.12); box-shadow: 0 4px 10px rgba(30,41,57,0.12);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "立体底槽靛蓝主按钮（Join Hardcover）",
      targetEn: "Tactile Indigo Primary CTA",
      restBg: "#4F46E5",
      restBorder: "#4F46E5",
      restColor: "#E0E7FF",
      hoverBg: "#4338CA",
      hoverBorder: "#4338CA",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".hc-btn { background: #4F46E5; color: #E0E7FF; border-radius: 8px; transition: all 150ms cubic-bezier(0.4,0,0.2,1); }\n.hc-btn:hover { background: #4338CA; color: #FFFFFF; }"
    },
    {
      targetZh: "热门书封卡片",
      targetEn: "Trending Book Cover Tile",
      restBg: "#FFFFFF",
      restBorder: "#D1D5DB",
      restColor: "#1E2939",
      hoverBg: "#F3F4F6",
      hoverBorder: "#4F46E5",
      hoverColor: "#1E2939",
      transition: "150ms ease",
      cssSnippet: ".hc-book { border: 1px solid #D1D5DB; border-radius: 8px; transition: all 150ms ease; }\n.hc-book:hover { border-color: #4F46E5; }"
    }
  ]
};
