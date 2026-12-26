import type { CatalogScrapedData } from "@/core/design-md";

export const circleSoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://circle.so/",
      desktopImg: "/catalog/circle-so/pages/home-desktop.jpg",
      mobileImg: "/catalog/circle-so/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗夜透明吸顶导航栏",
          nameEn: "Dark Minimal Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 68px，纯黑底承托 Circle 标志与蓝色圆点、极简频道链接与高反差操作按钮。",
          noteEn: "68px obsidian bar showcasing the Circle wordmark, signature cobalt dot, and crisp navigation controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "电影感创作者人像首屏",
          nameEn: "Cinematic Creator Hero",
          layoutZh: "居中加人像",
          layoutEn: "Hero + Portraits",
          noteZh: "纯黑画布（#040404）呈现核心定位文案与真实社区主理人竖版肖像横排矩阵。",
          noteEn: "Pure black stage (#040404) pairing headline copy with a crisp row of authentic creator portrait cards.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 14.21 },
            mobile: { topPct: 0.47, heightPct: 13.17 }
          }
        },
        {
          index: "03",
          nameZh: "三支柱模块与交易规模",
          nameEn: "Pillars & Revenue KPIs",
          layoutZh: "三列加指标",
          layoutEn: "3-Col + KPI",
          noteZh: "72px 紧凑大标题领衔社区、课程与教练三大场景，下方以巨幅等宽感数字高亮交易额。",
          noteEn: "72px tight-tracked heading introducing Community, Learning, and Coaching above oversized creator revenue KPIs.",
          bounds: {
            desktop: { topPct: 14.85, heightPct: 23.44 },
            mobile: { topPct: 13.64, heightPct: 24.01 }
          }
        },
        {
          index: "04",
          nameZh: "彩色渐变章节与 AI 展示",
          nameEn: "Color-Coded Feature Chapters",
          layoutZh: "深色章节块",
          layoutEn: "Tinted Chapters",
          noteZh: "在深邃背景中穿插深钴蓝（#0A1F7A）、暗紫（#3A2490）与墨绿（#03361A）功能专章。",
          noteEn: "Alternates obsidian panels with rich cobalt (#0A1F7A), royal violet (#3A2490), and forest-emerald (#03361A) AI chapters.",
          bounds: {
            desktop: { topPct: 38.29, heightPct: 41.71 },
            mobile: { topPct: 37.65, heightPct: 42.35 }
          }
        },
        {
          index: "05",
          nameZh: "启动邀请卡片与站点页脚",
          nameEn: "Launch Callout & Footer",
          layoutZh: "双栏加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "蓝底人像转换带下方收束多列暗色社区索引、移动应用标识与版权条文。",
          noteEn: "Cobalt launch banner paired with creator photos above a structured multi-column dark footer.",
          bounds: {
            desktop: { topPct: 80, heightPct: 20 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "circle-so-sec-01",
      index: "01",
      nameZh: "暗夜透明顶部导航",
      nameEn: "Dark Minimal Topbar",
      selector: "<header>",
      bbox: "1440 × 68px (y: 0px)",
      img: "/catalog/circle-so/sections/01-header.webp",
      noteZh: "68px 纯黑导航栏承托 Circle 标志与蓝色圆点、极简菜单及高反差操作按钮。",
      noteEn: "68px obsidian bar showcasing the Circle wordmark, signature cobalt dot, and crisp action controls."
    },
    {
      id: "circle-so-sec-02",
      index: "02",
      nameZh: "品牌定位主标题区",
      nameEn: "Hero Headline Block",
      selector: "<section>",
      bbox: "1440 × 536px (y: 68px)",
      img: "/catalog/circle-so/sections/02-div.webp",
      noteZh: "纯黑画布（#040404）承载高对比居中大标题与副标题，确立一站式创作者社区定位。",
      noteEn: "Pure black stage (#040404) presenting a high-contrast centered headline introducing the all-in-one community platform."
    },
    {
      id: "circle-so-sec-03",
      index: "03",
      nameZh: "社区主理人肖像横排",
      nameEn: "Creator Portrait Row",
      selector: "<article>",
      bbox: "1440 × 840px (y: 604px)",
      img: "/catalog/circle-so/sections/03-article.webp",
      noteZh: "竖版真实社区主理人肖像横排陈列，以电影感影调强化创作者人文气场。",
      noteEn: "Horizontal row of cinematic vertical creator portraits grounding the dark platform in real human communities."
    },
    {
      id: "circle-so-sec-04",
      index: "04",
      nameZh: "社区课程教练三大支柱",
      nameEn: "Core Platform Pillars",
      selector: "<article>",
      bbox: "1440 × 840px (y: 1589px)",
      img: "/catalog/circle-so/sections/04-article.webp",
      noteZh: "三栏结构清晰拆解社区互动、课程交付与教练辅导三大核心模块。",
      noteEn: "Three-pillar layout cleanly articulating Community discussions, structured Learning courses, and Coaching workflows."
    },
    {
      id: "circle-so-sec-05",
      index: "05",
      nameZh: "收款能力双栏卡片",
      nameEn: "Creator Payments Card",
      selector: "<article>",
      bbox: "1440 × 448px (y: 3650px)",
      img: "/catalog/circle-so/sections/05-article.webp",
      noteZh: "墨绿暗色面板搭配双栏卡片演示付费墙、订阅分层与交易规模指标。",
      noteEn: "Forest-emerald dark chapter pairing two-column payment UI previews with creator revenue highlights."
    },
    {
      id: "circle-so-sec-06",
      index: "06",
      nameZh: "直播与智能助手专章",
      nameEn: "Live & Circle AI Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4098px)",
      img: "/catalog/circle-so/sections/06-article.webp",
      noteZh: "深皇家紫专章呈现内置直播间与 Circle AI 智能助手的自动化社区运营能力。",
      noteEn: "Deep royal-violet chapter showcasing built-in live streams and Circle AI community automation tools."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑电影感主画布",
      roleEn: "Pure Black Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#040404",
      share: "62.8%"
    },
    {
      roleZh: "深炭黑面板与卡片底",
      roleEn: "Elevated Charcoal Surface",
      cssVar: "--brand-surface",
      hex: "#171717",
      share: "28.5%"
    },
    {
      roleZh: "深钴蓝章节背景色",
      roleEn: "Deep Cobalt Chapter Bg",
      cssVar: "--brand-cobalt",
      hex: "#0A1F7A",
      share: "2.5%"
    },
    {
      roleZh: "深皇家紫 AI 章节底",
      roleEn: "Deep Violet AI Chapter",
      cssVar: "--brand-violet",
      hex: "#3A2490",
      share: "2.5%"
    },
    {
      roleZh: "墨绿营收模块底板",
      roleEn: "Forest Emerald Chapter",
      cssVar: "--brand-emerald",
      hex: "#03361A",
      share: "2.5%"
    },
    {
      roleZh: "品牌钴蓝圆点高亮色",
      roleEn: "Signature Brand Cobalt",
      cssVar: "--brand-accent",
      hex: "#506CF0",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "72px",
      weight: "500",
      lineHeight: "64.8px (0.90)",
      tracking: "-2.88px (-0.04em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 72px; font-weight: 500; line-height: 0.9; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "32px",
      weight: "500",
      lineHeight: "32px (1.00)",
      tracking: "-1px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 32px; font-weight: 500; line-height: 1; letter-spacing: -0.03em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "-0.5px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #A3A3A3;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暗夜圆形播放行动钮",
      targetEn: "Circular Dark Play Button",
      radius: "9999px",
      border: "1px solid #333333",
      shadow: "none",
      extra: "height: 56px · background: #191A1E",
      cssSnippet: "height: 56px; padding: 0 20px; border-radius: 9999px; background: #191A1E; border: 1px solid #333333; color: #FFFFFF;"
    },
    {
      targetZh: "创作者肖像与功能卡",
      targetEn: "Portrait & Feature Card",
      radius: "16px",
      border: "1px solid #333333",
      shadow: "none",
      extra: "background: #171717",
      cssSnippet: "background: #171717; border: 1px solid #333333; border-radius: 16px; overflow: hidden;"
    },
    {
      targetZh: "透明吸顶品牌导航条",
      targetEn: "Transparent Dark Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 68px · background: #040404",
      cssSnippet: "height: 68px; background: rgba(4, 4, 4, 0.9); backdrop-filter: blur(12px);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白高对比胶囊主按钮",
      targetEn: "High-Contrast Pill Action",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#040404",
      hoverBg: "#E5E7EB",
      hoverBorder: "#E5E7EB",
      hoverColor: "#040404",
      transition: "160ms ease",
      cssSnippet: ".circle-cta { background: #FFFFFF; color: #040404; border-radius: 9999px; transition: background-color 160ms ease; }\n.circle-cta:hover { background: #E5E7EB; }"
    },
    {
      targetZh: "暗夜次级描边控制按钮",
      targetEn: "Dark Outlined Secondary",
      restBg: "#171717",
      restBorder: "#333333",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#525252",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".circle-btn-sec { background: #171717; border: 1px solid #333333; color: #FFFFFF; border-radius: 9999px; transition: all 160ms ease; }\n.circle-btn-sec:hover { background: #262626; border-color: #525252; }"
    }
  ]
};
