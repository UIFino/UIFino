import type { CatalogScrapedData } from "@/core/design-md";

export const dubScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://dub.co/",
      desktopImg: "/catalog/dub/pages/home-desktop.jpg",
      mobileImg: "/catalog/dub/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白细线通栏顶栏",
          nameEn: "Crisp White Global Navbar",
          layoutZh: "左标中链右钮",
          layoutEn: "3-Zone Clean Nav",
          noteZh: "实测高度 68px，左侧几何圆润 dub 字标，中央置五项轻量下拉导航，右侧配白底细框 Log in 与 #171717 炭黑 8px Sign up 按钮。",
          noteEn: "68px pure-white navbar pairing the geometric dub wordmark, 5 clean nav items, outlined Log in, and #171717 Sign up CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.55 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "微灰方格首屏与三色标签归因看板",
          nameEn: "Graph-Grid Hero & Tabbed Analytics Stage",
          layoutZh: "方格底加看板",
          layoutEn: "Grid Hero + UI",
          noteZh: "建筑感微弱方格白底居中 48px Satoshi 标题，下方以紫/绿/橙微图标切换卡包裹真实的 Partner Payouts 打款对账表格与黑色底部说明条。",
          noteEn: "Subtle graph-paper grid centering 48px Satoshi copy above pastel-chipped switcher tabs and a live Partner Payouts table.",
          bounds: {
            desktop: { topPct: 0.55, heightPct: 12.45 },
            mobile: { topPct: 0.46, heightPct: 11.54 }
          }
        },
        {
          index: "03",
          nameZh: "12 格细线客户墙与四大核心模块演示",
          nameEn: "12-Cell Hairline Logo Grid & Core Modules",
          layoutZh: "细线网加模块",
          layoutEn: "1px Grid + Demos",
          noteZh: "以 1px #E5E5E5 细框网格展示 Framer、Polymarket、Perplexity 等案例标章，依次展开短链管理、桑基转化漏斗、工具连接与分销佣金。",
          noteEn: "1px #E5E5E5 bordered logo matrix (Framer, Polymarket, Perplexity) above Short Links, Sankey Analytics, Integrations, and Partners.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 52.0 },
            mobile: { topPct: 12.0, heightPct: 54.0 }
          }
        },
        {
          index: "04",
          nameZh: "等宽实时数据墙、API 架构与客户故事格",
          nameEn: "Tabular Scale Counters, API & Case Bento",
          layoutZh: "等宽数加案例",
          layoutEn: "Mono Stats + Bento",
          noteZh: "橙色 Geist Mono 大数字实时跳动点击与归因营收规模，衔接 webhook 事件拓扑图、Twilio/Vercel/Raycast 客户证言卡与发版时间轴。",
          noteEn: "Orange Geist Mono tabular counters (282M+ clicks, $2.98B+ revenue) above API topology, Vercel/Raycast case cards, and changelog.",
          bounds: {
            desktop: { topPct: 65.0, heightPct: 26.0 },
            mobile: { topPct: 66.0, heightPct: 25.0 }
          }
        },
        {
          index: "05",
          nameZh: "暗黑点阵转化横幅与四列状态页脚",
          nameEn: "Dark Dot-Matrix CTA & 4-Column Footer",
          layoutZh: "暗黑条加页脚",
          layoutEn: "Dark CTA + Footer",
          noteZh: "以高反差 #171717 暗黑放射光晕横幅收束转化（附 G2 五星徽章），底部回归纯白四列目录、绿点运行状态与 SOC 2 认证章。",
          noteEn: "High-contrast #171717 radial-glow CTA banner with G2 badges above a clean white 4-column footer and SOC 2 mark.",
          bounds: {
            desktop: { topPct: 91.0, heightPct: 9.0 },
            mobile: { topPct: 91.0, heightPct: 9.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://dub.co/pricing",
      desktopImg: "/catalog/dub/pages/pricing-desktop.webp",
      mobileImg: "/catalog/dub/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白通栏顶栏",
          nameEn: "Clean White Global Header",
          layoutZh: "左标中链右钮",
          layoutEn: "3-Zone Clean Nav",
          noteZh: "实测高度 68px，跨子页维持零干扰纯白细线导航。",
          noteEn: "68px white global navigation bar consistent across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "阶梯订阅卡片、全量权益对照表与 FAQ",
          nameEn: "Plan Tier Cards, Comparison Table & FAQ",
          layoutZh: "套餐加对照表",
          layoutEn: "Tiers + Matrix",
          noteZh: "1px #E5E5E5 细框白卡清晰排列免费至企业各档配额，下方紧接分组细线能力对照矩阵与手风琴常见问题。",
          noteEn: "1px #E5E5E5 plan cards above a structured hairline feature comparison matrix and accordion FAQ.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 86.9 },
            mobile: { topPct: 1.0, heightPct: 86.0 }
          }
        },
        {
          index: "03",
          nameZh: "暗黑转化横幅与纯白四列页脚",
          nameEn: "Dark CTA Banner & White Sitemap Footer",
          layoutZh: "暗黑条加页脚",
          layoutEn: "Dark CTA + Footer",
          noteZh: "延续深炭黑转化横幅与纯白四列目录页脚。",
          noteEn: "Concludes with the dark radial CTA band and 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://dub.co/changelog",
      desktopImg: "/catalog/dub/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/dub/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白通栏顶栏",
          nameEn: "Clean White Global Header",
          layoutZh: "左标中链右钮",
          layoutEn: "3-Zone Clean Nav",
          noteZh: "实测高度 68px，保持全站统一的导航几何与按钮对比。",
          noteEn: "68px white global header maintaining consistent geometry.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.82 },
            mobile: { topPct: 0, heightPct: 0.88 }
          }
        },
        {
          index: "02",
          nameZh: "左日期轴右高清界面实拍的发版时间流",
          nameEn: "Date-Rail Product Release Timeline",
          layoutZh: "左轴右实景卡",
          layoutEn: "Date Rail + Cards",
          noteZh: "左侧固定发版日期与分类胶囊，右侧以 1px 细框圆角画框逐条展示新功能的真实后台图表与配置界面。",
          noteEn: "Left date gutter paired with 1px-bordered UI preview cards illustrating shipped analytics and partner features.",
          bounds: {
            desktop: { topPct: 0.82, heightPct: 89.18 },
            mobile: { topPct: 0.88, heightPct: 87.12 }
          }
        },
        {
          index: "03",
          nameZh: "暗黑转化横幅与纯白四列页脚",
          nameEn: "Dark CTA Banner & White Sitemap Footer",
          layoutZh: "暗黑条加页脚",
          layoutEn: "Dark CTA + Footer",
          noteZh: "底部统一收束于暗黑行动条与四列目录。",
          noteEn: "Closes with the dark CTA banner and 4-column footer.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://dub.co/docs",
      desktopImg: "/catalog/dub/pages/docs-desktop.webp",
      mobileImg: "/catalog/dub/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "带 Ctrl+K 搜索与双层频道签的文档顶栏",
          nameEn: "Dual-Row Docs Header with Ctrl+K Search",
          layoutZh: "搜索加频道签",
          layoutEn: "Search + Doc Tabs",
          noteZh: "实测高度 96px，上层集成居中搜索框与蓝色 Dashboard 胶囊，下层切换 Developer Docs / API Reference / Webhooks。",
          noteEn: "96px dual-row docs header pairing centered Ctrl+K search and blue Dashboard pill with API Reference tabs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.98 },
            mobile: { topPct: 0, heightPct: 1.8 }
          }
        },
        {
          index: "02",
          nameZh: "三栏开发文档台与集成及 SDK 矩阵",
          nameEn: "3-Column Docs Stage, Integrations & SDKs",
          layoutZh: "三栏加集成网",
          layoutEn: "3-Col + SDK Grid",
          noteZh: "左置分组目录树，中央配 Copy page 按钮及双列 1px 细框 Stripe/Shopify 集成卡与五语言 SDK 卡片，右置本页锚点。",
          noteEn: "Left tree nav, center Copy page button with 2-column Stripe/Shopify integration cards and 5-language SDK grid, plus right TOC.",
          bounds: {
            desktop: { topPct: 2.98, heightPct: 89.02 },
            mobile: { topPct: 1.8, heightPct: 90.2 }
          }
        },
        {
          index: "03",
          nameZh: "文档反馈胶囊与极简底栏",
          nameEn: "Docs Feedback Pills & Mintlify Footer",
          layoutZh: "反馈钮加底栏",
          layoutEn: "Feedback + Footer",
          noteZh: "提供 Yes/No 评价胶囊、下一页导引卡与单行社媒图标底栏。",
          noteEn: "Helpful feedback pills and next-page card above a minimal single-row social footer.",
          bounds: {
            desktop: { topPct: 92.0, heightPct: 8.0 },
            mobile: { topPct: 92.0, heightPct: 8.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dub-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 68px (y: 0px)",
      img: "/catalog/dub/sections/01-header.webp",
      nameZh: "68px 纯白极简三区导航栏",
      nameEn: "68px Crisp White 3-Zone Header",
      noteZh: "实测 68px 高度，左置圆润几何 dub 字标，居中五项轻量菜单，右侧配 1px 描边 Log in 与 #171717 实心 Sign up。",
      noteEn: "68px header balancing the geometric dub mark, 5 clean nav items, 1px outlined Log in, and solid #171717 Sign up."
    },
    {
      id: "dub-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 68px)",
      img: "/catalog/dub/sections/02-hero.webp",
      nameZh: "建筑微灰方格首屏与归因打款看板",
      nameEn: "Graph-Grid Hero & Partner Payouts Stage",
      noteZh: "48px Satoshi 标题居于微弱方格白底之上，下方三枚彩标切换卡托起高完成度 Partner Payouts 实时表格与悬浮深色说明条。",
      noteEn: "48px Satoshi headline over faint graph paper above 3 pastel-chipped tabs and a live Partner Payouts dashboard."
    },
    {
      id: "dub-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1040px)",
      img: "/catalog/dub/sections/03-section.webp",
      nameZh: "1px 细线 12 宫格标杆客户墙与产品宣言",
      nameEn: "1px Hairline 12-Logo Matrix & Manifesto",
      noteZh: "三行四列 1px #E5E5E5 细线方格整齐陈列 Framer、Polymarket、Superhuman、Perplexity（附 CASE STUDY 角标），衔接图文混排宣言。",
      noteEn: "3x4 1px #E5E5E5 logo cells (Framer, Polymarket, Superhuman, Perplexity with CASE STUDY badges) above inline-icon editorial copy."
    },
    {
      id: "dub-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2150px)",
      img: "/catalog/dub/sections/04-section.webp",
      nameZh: "短链管理实景卡片与客户证言模块",
      nameEn: "Short-Link UI Showcase & Customer Quote",
      noteZh: "橙色小徽标引导 It starts with a link 标题，下方在柔和灰框内展示带点击计数的真实短链列表与企业创始人具名推荐。",
      noteEn: "Orange category badge and 48px heading above a clean short-link list UI frame and verified founder testimonial."
    },
    {
      id: "dub-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 68px)",
      img: "/catalog/dub/sections/05-pricing-tiers.webp",
      nameZh: "1px 细框透明阶梯定价卡片矩阵",
      nameEn: "1px-Bordered Transparent Pricing Tiers",
      noteZh: "纯白卡片配 1px #E5E5E5 细描边与等宽配额数字，主推档位以 #171717 炭黑按钮形成清晰视觉重心。",
      noteEn: "Crisp white cards with 1px #E5E5E5 hairlines, tabular quota numerals, and #171717 primary action buttons."
    },
    {
      id: "dub-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 780px (y: 11502px)",
      img: "/catalog/dub/sections/06-footer.webp",
      nameZh: "暗黑放射光晕转化带与纯白四列合规页脚",
      nameEn: "Dark Radial-Glow CTA & 4-Col SOC2 Footer",
      noteZh: "上半段为深黑点阵 Supercharge your marketing efforts 横幅，下半段为纯白四列彩色微图标目录与 All systems operational 状态标。",
      noteEn: "Pairs the dark Supercharge your marketing efforts band with a white 4-column icon-badged sitemap and operational status pill."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白卡片与顶栏",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "48.6%"
    },
    {
      roleZh: "浅灰白页面主画布",
      roleEn: "Off-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "42.5%"
    },
    {
      roleZh: "1px 结构边框细灰",
      roleEn: "1px Hairline Border",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "4.4%"
    },
    {
      roleZh: "浅中灰次级悬停面",
      roleEn: "Subtle Hover Fill",
      cssVar: "--brand-elevated",
      hex: "#F5F5F5",
      share: "2.3%"
    },
    {
      roleZh: "炭黑主按钮与主墨色",
      roleEn: "Obsidian Primary & Ink",
      cssVar: "--brand-ink",
      hex: "#171717",
      share: "1.4%"
    },
    {
      roleZh: "归因统计琥珀橙高亮",
      roleEn: "Metric Orange Accent",
      cssVar: "--brand-metric",
      hex: "#EA580C",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "55.2px (1.15)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.15; letter-spacing: -0.02em; color: #171717;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.0; color: #171717;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525252;"
    },
    {
      level: "Code & Metric",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "24px",
      weight: "500",
      lineHeight: "32px (1.33)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 24px; font-weight: 500; font-variant-numeric: tabular-nums; color: #EA580C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "炭黑 8px 主行动钮（Start for free）",
      targetEn: "Obsidian 8px Primary CTA",
      radius: "8px",
      border: "1px solid #171717",
      shadow: "0 1px 2px rgba(0,0,0,0.08)",
      extra: "height: 40px · bg: #171717 · ink: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 8px; background: #171717; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "白底 1px 细框次级钮（Get a demo）",
      targetEn: "White 1px Bordered Secondary CTA",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "0 1px 2px rgba(0,0,0,0.04)",
      extra: "height: 40px · bg: #FFFFFF · ink: #171717",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 8px; background: #FFFFFF; color: #171717; border: 1px solid #E5E5E5;"
    },
    {
      targetZh: "白底功能切换胶囊标签（Affiliate / Analytics）",
      targetEn: "Feature Switcher Tab Chip",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "0 2px 6px rgba(0,0,0,0.04)",
      extra: "bg: #FFFFFF · 16px colored icon chip",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #E5E5E5; padding: 6px 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑主按钮（Start for free）",
      targetEn: "Obsidian Primary CTA",
      restBg: "#171717",
      restBorder: "#171717",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".dub-cta { background: #171717; color: #FFFFFF; border-radius: 8px; }\n.dub-cta:hover { background: #262626; }"
    },
    {
      targetZh: "白底细框次级钮（Get a demo）",
      targetEn: "White Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#171717",
      hoverBg: "#F5F5F5",
      hoverBorder: "#D4D4D4",
      hoverColor: "#171717",
      transition: "150ms ease",
      cssSnippet: ".dub-secondary { background: #FFFFFF; border: 1px solid #E5E5E5; color: #171717; }\n.dub-secondary:hover { background: #F5F5F5; border-color: #D4D4D4; }"
    }
  ]
};
