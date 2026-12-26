import type { CatalogScrapedData } from "@/core/design-md";

export const tavilyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "官网首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.tavily.com/",
      desktopImg: "/catalog/tavily/pages/home-desktop.webp",
      mobileImg: "/catalog/tavily/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "暖米白底色配 10% 底边细线，左置黑色品牌字标，右侧胶囊联系按钮。",
          noteEn: "Warm cream bar with hairline rule, dark wordmark, and pill Contact button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.64 },
            mobile: { topPct: 0, heightPct: 0.8 }
          }
        },
        {
          index: "02",
          nameZh: "自然风光首屏",
          nameEn: "Scenic Hero",
          layoutZh: "全幅摄影叠字",
          layoutEn: "Photo + Type",
          noteZh: "宽幅山川云海摄影承托纯白 80px 主句与轻量搜索控制台浮窗。",
          noteEn: "Wide scenic vista frames crisp white 80px copy and search console preview.",
          bounds: {
            desktop: { topPct: 1.64, heightPct: 11.26 },
            mobile: { topPct: 0.8, heightPct: 8.4 }
          }
        },
        {
          index: "03",
          nameZh: "生态背书与特性",
          nameEn: "Logos & Features",
          layoutZh: "标墙接双栏",
          layoutEn: "Logos + 2-Col",
          noteZh: "客户标识横排后切入极简细线分隔的开发者特性与企业合规卡片。",
          noteEn: "Partner logo bar flows into hairline-divided developer feature rows.",
          bounds: {
            desktop: { topPct: 12.9, heightPct: 26.1 },
            mobile: { topPct: 9.2, heightPct: 20.8 }
          }
        },
        {
          index: "04",
          nameZh: "安全徽章与证言",
          nameEn: "Security & Quote",
          layoutZh: "图文引用带",
          layoutEn: "Quote Split",
          noteZh: "展示安全认证标识、客户人像引述与 100% 生产准确率指标。",
          noteEn: "Security certifications lead into portrait testimonial and 100% metric.",
          bounds: {
            desktop: { topPct: 39, heightPct: 15 },
            mobile: { topPct: 30, heightPct: 18 }
          }
        },
        {
          index: "05",
          nameZh: "研究驱动与数据",
          nameEn: "Research & Scale",
          layoutZh: "三列数据卡",
          layoutEn: "3-Col Metrics",
          noteZh: "实时检索场景卡片衔接 99.99% 可用性与 180ms 延迟三栏数据条。",
          noteEn: "Search workflow visuals pair with 99.99% uptime and 180ms latency stats.",
          bounds: {
            desktop: { topPct: 54, heightPct: 23 },
            mobile: { topPct: 48, heightPct: 24 }
          }
        },
        {
          index: "06",
          nameZh: "实战演示与行动带",
          nameEn: "Action & CTA",
          layoutZh: "卡片接摄影",
          layoutEn: "Cards + Photo",
          noteZh: "互动示例卡片下方衔接林间晨雾摄影横幅与开始使用引导。",
          noteEn: "Interactive demo cards conclude with woodland CTA photography band.",
          bounds: {
            desktop: { topPct: 77, heightPct: 15 },
            mobile: { topPct: 72, heightPct: 16 }
          }
        },
        {
          index: "07",
          nameZh: "极简品牌页脚",
          nameEn: "Site Footer",
          layoutZh: "多列矩阵",
          layoutEn: "Multi-Col Grid",
          noteZh: "延续暖米纸质底色，清爽排列产品、资源、开发者与合规入口。",
          noteEn: "Warm cream multi-column footer indexing docs, resources, and legal links.",
          bounds: {
            desktop: { topPct: 92, heightPct: 8 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案页",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.tavily.com/pricing",
      desktopImg: "/catalog/tavily/pages/pricing-desktop.webp",
      mobileImg: "/catalog/tavily/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持一致暖米底细线顶栏与右侧操作入口。",
          noteEn: "Consistent warm cream hairline navbar with action pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.9 },
            mobile: { topPct: 0, heightPct: 1.5 }
          }
        },
        {
          index: "02",
          nameZh: "四栏定价阶梯",
          nameEn: "Pricing Tiers",
          layoutZh: "四列等高",
          layoutEn: "4-Col Equal",
          noteZh: "清晰罗列 Free、Pay-as-you-go、Bootstrap 与 Enterprise 四档方案。",
          noteEn: "Free, usage-based, startup, and enterprise plans lined on equal grid.",
          bounds: {
            desktop: { topPct: 2.9, heightPct: 35.1 },
            mobile: { topPct: 1.5, heightPct: 52.5 }
          }
        },
        {
          index: "03",
          nameZh: "常见问答列表",
          nameEn: "FAQ Accordion",
          layoutZh: "左右双栏",
          layoutEn: "2-Col FAQ",
          noteZh: "左置标题右铺极简细线分隔折叠问答。",
          noteEn: "Left title pairs with hairline-divided collapsible answers.",
          bounds: {
            desktop: { topPct: 38, heightPct: 18 },
            mobile: { topPct: 54, heightPct: 15 }
          }
        },
        {
          index: "04",
          nameZh: "风光转化横幅",
          nameEn: "Scenic CTA",
          layoutZh: "全幅摄影叠字",
          layoutEn: "Photo + Type",
          noteZh: "林海自然摄影承托纯白召唤文案与注册入口。",
          noteEn: "Forest vista frames white closing callout and signup CTA.",
          bounds: {
            desktop: { topPct: 56, heightPct: 22 },
            mobile: { topPct: 69, heightPct: 9 }
          }
        },
        {
          index: "05",
          nameZh: "极简品牌页脚",
          nameEn: "Site Footer",
          layoutZh: "多列矩阵",
          layoutEn: "Multi-Col Grid",
          noteZh: "沿用首页暖米底多列导航结构。",
          noteEn: "Matches home multi-column footer on warm cream.",
          bounds: {
            desktop: { topPct: 78, heightPct: 22 },
            mobile: { topPct: 78, heightPct: 22 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "产品与生态页",
      titleEn: "Product",
      path: "/product",
      url: "https://www.tavily.com/product",
      desktopImg: "/catalog/tavily/pages/features-desktop.webp",
      mobileImg: "/catalog/tavily/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "统一暖米细线导航栏与品牌字标。",
          noteEn: "Unified warm cream hairline header and wordmark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.9 },
            mobile: { topPct: 0, heightPct: 1.3 }
          }
        },
        {
          index: "02",
          nameZh: "产品主视觉区",
          nameEn: "Product Hero",
          layoutZh: "全幅摄影叠字",
          layoutEn: "Photo + Type",
          noteZh: "延续首页标志性山川摄影与居中白字主标。",
          noteEn: "Reprises signature scenic horizon hero with centered white type.",
          bounds: {
            desktop: { topPct: 1.9, heightPct: 23.1 },
            mobile: { topPct: 1.3, heightPct: 23.7 }
          }
        },
        {
          index: "03",
          nameZh: "核心检索特性",
          nameEn: "Core Specs",
          layoutZh: "双栏卡片",
          layoutEn: "2-Col Cards",
          noteZh: "清晰拆解实时搜索与智能体上下文抽取能力。",
          noteEn: "Breaks down real-time search and agent extraction APIs.",
          bounds: {
            desktop: { topPct: 25, heightPct: 13 },
            mobile: { topPct: 25, heightPct: 14 }
          }
        },
        {
          index: "04",
          nameZh: "生态合作彩砖墙",
          nameEn: "Partner Tiles",
          layoutZh: "柔和渐变网格",
          layoutEn: "Pastel Tile Grid",
          noteZh: "粉彩、薄荷与蔚蓝渐变砖块有序陈列主流 AI 框架合作伙伴。",
          noteEn: "Soft pastel gradient tiles organize ecosystem AI framework partners.",
          bounds: {
            desktop: { topPct: 38, heightPct: 30 },
            mobile: { topPct: 39, heightPct: 35 }
          }
        },
        {
          index: "05",
          nameZh: "风光转化横幅",
          nameEn: "Scenic CTA",
          layoutZh: "全幅摄影叠字",
          layoutEn: "Photo + Type",
          noteZh: "全幅自然摄影承接开发者 API 接入引导。",
          noteEn: "Full-width landscape banner leads developers to API onboarding.",
          bounds: {
            desktop: { topPct: 68, heightPct: 16 },
            mobile: { topPct: 74, heightPct: 9 }
          }
        },
        {
          index: "06",
          nameZh: "极简品牌页脚",
          nameEn: "Site Footer",
          layoutZh: "多列矩阵",
          layoutEn: "Multi-Col Grid",
          noteZh: "统一暖米白多列站点地图。",
          noteEn: "Unified warm cream multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 84, heightPct: 16 },
            mobile: { topPct: 83, heightPct: 17 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "暖米白顶栏",
      nameEn: "Cream Navbar",
      selector: "<header>",
      bbox: "1440 × 115px (y: 0px)",
      img: "/catalog/tavily/sections/01-header.webp",
      noteZh: "温暖米白底配微弱 10% 底边线，简洁陈列核心导航与联系入口。",
      noteEn: "Warm cream header with delicate hairline rule and clean navigation links."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "山川摄影首屏",
      nameEn: "Scenic Hero",
      selector: "<div>",
      bbox: "1440 × 839px (y: 115px)",
      img: "/catalog/tavily/sections/02-div.webp",
      noteZh: "自然光影摄影叠白字大标题与半透明搜索栏演示窗口。",
      noteEn: "Natural landscape backdrop supporting white hero type and search bar UI."
    },
    {
      id: "logos",
      index: "03",
      nameZh: "客户标识横带",
      nameEn: "Logo Strip",
      selector: "<div>",
      bbox: "1440 × 289px (y: 954px)",
      img: "/catalog/tavily/sections/03-div.webp",
      noteZh: "清爽留白水平展示核心 AI 与云平台客户标志。",
      noteEn: "Airy horizontal strip displaying leading AI and enterprise logos."
    },
    {
      id: "intro",
      index: "04",
      nameZh: "开发者定位引言",
      nameEn: "Developer Intro",
      selector: "<div>",
      bbox: "1440 × 262px (y: 1243px)",
      img: "/catalog/tavily/sections/04-div.webp",
      noteZh: "左对齐紧凑标题清晰定调面向开发者的企业级定位。",
      noteEn: "Left-aligned section header framing developer and enterprise readiness."
    },
    {
      id: "feature-a",
      index: "05",
      nameZh: "实时检索特性卡",
      nameEn: "Search Feature",
      selector: "<article>",
      bbox: "1440 × 416px (y: 1505px)",
      img: "/catalog/tavily/sections/05-article.webp",
      noteZh: "极简细线框呈现单条检索接口能力与清晰配图。",
      noteEn: "Hairline-framed article presenting real-time search API capabilities."
    },
    {
      id: "feature-b",
      index: "06",
      nameZh: "精准引用特性卡",
      nameEn: "Citation Feature",
      selector: "<article>",
      bbox: "1440 × 416px (y: 1921px)",
      img: "/catalog/tavily/sections/06-article.webp",
      noteZh: "统一栅格比例延续低噪音说明排版。",
      noteEn: "Consistent grid cadence continuing calm technical documentation tone."
    }
  ],
  measuredColors: [
    { roleZh: "暖米纸质底色", roleEn: "Warm Cream", cssVar: "--bg-cream", hex: "#FFFCF6", share: "66.1%" },
    { roleZh: "次级米黄画布", roleEn: "Canvas Alt", cssVar: "--bg-canvas", hex: "#FEFCF5", share: "26.5%" },
    { roleZh: "中性浅灰表层", roleEn: "Surface Mist", cssVar: "--bg-surface", hex: "#F7F7F5", share: "4.2%" },
    { roleZh: "炭黑主行动色", roleEn: "Charcoal CTA", cssVar: "--accent-dark", hex: "#1F1E1E", share: "1.8%" },
    { roleZh: "深棕黑正文字", roleEn: "Primary Ink", cssVar: "--text-ink", hex: "#3C3A39", share: "—" },
    { roleZh: "微透细线边框", roleEn: "Hairline Border", cssVar: "--border-line", hex: "#E2DED5", share: "—" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "80px",
      weight: "500",
      lineHeight: "80px",
      tracking: "-1.5px",
      cssSnippet: "font: 500 80px/1 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "42px",
      weight: "500",
      lineHeight: "46.2px",
      tracking: "normal",
      cssSnippet: "font: 500 42px/1.1 'Inter', sans-serif;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "28.8px",
      tracking: "normal",
      cssSnippet: "font: 500 24px/1.2 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "18.2px",
      tracking: "normal",
      cssSnippet: "font: 400 14px/1.3 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Suisse Intl Mono",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "500",
      lineHeight: "14px",
      tracking: "normal",
      cssSnippet: "font: 500 14px/1 'IBM Plex Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部导航栏",
      targetEn: "Header Bar",
      radius: "0px",
      border: "1px solid rgba(60,58,57,0.1)",
      shadow: "none",
      extra: "height: 77px",
      cssSnippet: "height: 77px; background: #FFFCF6; border-bottom: 1px solid rgba(60,58,57,0.1);"
    },
    {
      targetZh: "联系胶囊按钮",
      targetEn: "Contact Pill",
      radius: "999px",
      border: "0px none",
      shadow: "none",
      extra: "height: 36px",
      cssSnippet: "height: 36px; border-radius: 999px; background: #FFFCF6; color: #3C3A39;"
    },
    {
      targetZh: "特性细线卡片",
      targetEn: "Feature Card",
      radius: "6px",
      border: "1px solid rgba(11,9,7,0.1)",
      shadow: "none",
      cssSnippet: "border-radius: 6px; border: 1px solid rgba(11,9,7,0.1); background: #FFFCF6;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "导航文字按钮",
      targetEn: "Nav Action Link",
      restBg: "#FFFCF6",
      restBorder: "none",
      restColor: "#3C3A39",
      hoverBg: "#F0ECE3",
      hoverBorder: "none",
      hoverColor: "#0B0907",
      transition: "background 0.2s, color 0.2s",
      cssSnippet: "transition: background 0.2s, color 0.2s; &:hover { background: #F0ECE3; color: #0B0907; }"
    },
    {
      targetZh: "炭黑主行动按钮",
      targetEn: "Primary Dark CTA",
      restBg: "#1F1E1E",
      restBorder: "1px solid #1F1E1E",
      restColor: "#FFFCF6",
      hoverBg: "#3C3A39",
      hoverBorder: "1px solid #3C3A39",
      hoverColor: "#FFFFFF",
      transition: "background 0.2s ease",
      cssSnippet: "transition: background 0.2s ease; &:hover { background: #3C3A39; }"
    }
  ]
};
