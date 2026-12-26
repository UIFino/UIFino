import type { CatalogScrapedData } from "@/core/design-md";

export const monarchMoneyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.monarchmoney.com/",
      desktopImg: "/catalog/monarch-money/pages/home-desktop.jpg",
      mobileImg: "/catalog/monarch-money/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖米纸顶部导航栏",
          nameEn: "Warm Paper Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "108px 通透顶栏承载橙色蝴蝶 Monarch 标志、极简理财导航与燃橙胶囊 CTA。",
          noteEn: "Airy 108px header pairing the orange Monarch butterfly mark with clean links and a pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.12 },
            mobile: { topPct: 0, heightPct: 0.75 }
          }
        },
        {
          index: "02",
          nameZh: "纪实生活摄影首屏主视觉",
          nameEn: "Editorial Lifestyle Hero",
          layoutZh: "满幅摄影屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "暖光家庭财务实拍承载 48px ABC Otto 优雅衬线标题，温暖克制极具信任感。",
          noteEn: "Warm lifestyle photography anchored by slender 48px ABC Otto serif display typography.",
          bounds: {
            desktop: { topPct: 1.12, heightPct: 11.88 },
            mobile: { topPct: 0.75, heightPct: 10.25 }
          }
        },
        {
          index: "03",
          nameZh: "全景仪表盘与预算追踪",
          nameEn: "Overview & Budget Modules",
          layoutZh: "暖纸图文带",
          layoutEn: "Editorial Split",
          noteZh: "#FDF8ED 奶黄暖纸与 #FFFFFF 纯白卡片交替展示家庭资产、现金流与共享账单界面。",
          noteEn: "Alternating #FDF8ED butter-cream and white chapters highlighting net worth, cash flow, and shared budgets.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 45.0 },
            mobile: { topPct: 11.0, heightPct: 44.0 }
          }
        },
        {
          index: "04",
          nameZh: "机构对接墙与口碑证言",
          nameEn: "Institution Grid & Reviews",
          layoutZh: "图标加评价",
          layoutEn: "Logos + Quotes",
          noteZh: "彩色圆徽标银行集成阵列搭配真实家庭用户评价与媒体背书。",
          noteEn: "Colorful circular bank-connection badges paired with verified reviews and press mentions.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 26.0 },
            mobile: { topPct: 55.0, heightPct: 27.0 }
          }
        },
        {
          index: "05",
          nameZh: "燃橙转化横幅与暖白页脚",
          nameEn: "Orange CTA & Warm Footer",
          layoutZh: "橙带加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "醒目 #F35B16 燃橙圆角横幅收束转化，下方回归整洁暖纸四列站点地图。",
          noteEn: "Vibrant #F35B16 burnt-orange closing banner resting above a calm warm-paper sitemap footer.",
          bounds: {
            desktop: { topPct: 84.0, heightPct: 16.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.monarchmoney.com/pricing",
      desktopImg: "/catalog/monarch-money/pages/pricing-desktop.webp",
      mobileImg: "/catalog/monarch-money/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸定价首屏与双方案卡",
          nameEn: "Pricing Hero & Core/Plus",
          layoutZh: "双栏方案卡",
          layoutEn: "2-Col Pricing",
          noteZh: "清晰对比 Core 与 Plus 年付/月付价格卡片，无隐藏费用。",
          noteEn: "Transparent side-by-side Core and Plus pricing cards with clear billing toggles.",
          bounds: {
            desktop: { topPct: 0, heightPct: 26.0 },
            mobile: { topPct: 0, heightPct: 22.0 }
          }
        },
        {
          index: "02",
          nameZh: "全功能细线对比矩阵",
          nameEn: "Feature Comparison Table",
          layoutZh: "细线对比表",
          layoutEn: "Compare Table",
          noteZh: "米白纸面细线整齐陈列预算、同步、协作与报表全量功能差异。",
          noteEn: "Hairline-ruled warm-paper matrix comparing budgeting, sync, collaboration, and reporting.",
          bounds: {
            desktop: { topPct: 26.0, heightPct: 48.0 },
            mobile: { topPct: 22.0, heightPct: 49.0 }
          }
        },
        {
          index: "03",
          nameZh: "口碑、问答与燃橙页脚",
          nameEn: "FAQ, Orange CTA & Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "细线问答衔接燃橙转化横幅与暖白多列页脚。",
          noteEn: "Clean FAQ list resolving into the signature orange banner and light sitemap footer.",
          bounds: {
            desktop: { topPct: 74.0, heightPct: 26.0 },
            mobile: { topPct: 71.0, heightPct: 29.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "What's New",
      path: "/whats-new",
      url: "https://www.monarchmoney.com/whats-new",
      desktopImg: "/catalog/monarch-money/pages/changelog-desktop.webp",
      mobileImg: "/catalog/monarch-money/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "更新日志首屏与筛选条",
          nameEn: "Release Intro & Filters",
          layoutZh: "居中日志头",
          layoutEn: "Log Header",
          noteZh: "简洁暖米纸页头介绍近期产品迭代亮点。",
          noteEn: "Warm editorial header introducing recent Monarch product releases.",
          bounds: {
            desktop: { topPct: 0, heightPct: 16.0 },
            mobile: { topPct: 0, heightPct: 12.0 }
          }
        },
        {
          index: "02",
          nameZh: "图文并茂版本卡片网格",
          nameEn: "Illustrated Release Cards",
          layoutZh: "多列日志卡",
          layoutEn: "Release Grid",
          noteZh: "橙白配色的版本插图卡片清晰回顾目标追踪、AI 洞察与报表更新。",
          noteEn: "Crisp release cards highlighting goal tracking, AI insights, and reporting upgrades.",
          bounds: {
            desktop: { topPct: 16.0, heightPct: 62.0 },
            mobile: { topPct: 12.0, heightPct: 66.0 }
          }
        },
        {
          index: "03",
          nameZh: "暖白多列站点页脚",
          nameEn: "Warm Paper Footer",
          layoutZh: "暖纸多列脚",
          layoutEn: "Light Footer",
          noteZh: "复用首页暖纸多列导航与应用下载页脚。",
          noteEn: "Reuses the home page's warm-paper sitemap and mobile app footer.",
          bounds: {
            desktop: { topPct: 78.0, heightPct: 22.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "monarch-money-sec-01",
      index: "01",
      nameZh: "暖米纸通透顶部导航栏",
      nameEn: "Warm Paper Top Navbar",
      selector: "<header>",
      bbox: "1440 × 108px (y: 0px)",
      img: "/catalog/monarch-money/sections/01-header.webp",
      noteZh: "108px 通透顶栏配橙色蝴蝶标志与胶囊 Sign in 按钮。",
      noteEn: "Open 108px header balancing the orange butterfly mark with refined pill controls."
    },
    {
      id: "monarch-money-sec-02",
      index: "02",
      nameZh: "暖光家庭财务摄影首屏",
      nameEn: "Warm Editorial Hero Photo",
      selector: "<div>",
      bbox: "1440 × 840px (y: 108px)",
      img: "/catalog/monarch-money/sections/02-div.webp",
      noteZh: "自然生活摄影搭配 ABC Otto 优雅衬线，传递轻松安心的理财体验。",
      noteEn: "Natural home photography paired with refined ABC Otto serif copy."
    },
    {
      id: "monarch-money-sec-03",
      index: "03",
      nameZh: "奶黄底家庭财务全景卡",
      nameEn: "Money Clarity Dashboard",
      selector: "<div>",
      bbox: "1440 × 840px (y: 959px)",
      img: "/catalog/monarch-money/sections/03-div.webp",
      noteZh: "#FDF8ED 奶黄画布承托清晰的桌面与移动端账单总览界。",
      noteEn: "Butter-cream canvas showcasing crisp multi-device net-worth dashboards."
    },
    {
      id: "monarch-money-sec-04",
      index: "04",
      nameZh: "全功能一体化预算模块",
      nameEn: "All-in-One Budgeting Strip",
      selector: "<div>",
      bbox: "1440 × 778px (y: 1923px)",
      img: "/catalog/monarch-money/sections/04-div.webp",
      noteZh: "浅米卡片分栏呈现在线追踪、开支分类与家庭协作能力。",
      noteEn: "Warm paper cards outlining real-time spending, goals, and shared views."
    },
    {
      id: "monarch-money-sec-05",
      index: "05",
      nameZh: "全账户聚合与交易明细卡",
      nameEn: "Accounts & Transactions UI",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2701px)",
      img: "/catalog/monarch-money/sections/05-div.webp",
      noteZh: "真实 UI 截图搭配柔和边框与清晰字体层次，简洁易读。",
      noteEn: "Authentic transaction UI previews framed cleanly with soft borders."
    },
    {
      id: "monarch-money-sec-06",
      index: "06",
      nameZh: "13,000+ 银行连接圆标墙",
      nameEn: "Bank Connection Badge Wall",
      selector: "<div>",
      bbox: "1440 × 455px (y: 5552px)",
      img: "/catalog/monarch-money/sections/06-div.webp",
      noteZh: "活泼规整的圆形金融机构徽标簇，展现强大连接生态。",
      noteEn: "Crisp cluster of circular financial-institution emblems illustrating broad sync coverage."
    }
  ],
  measuredColors: [
    {
      roleZh: "奶黄暖纸全局主画布",
      roleEn: "Butter Cream Canvas",
      cssVar: "--mn-canvas",
      hex: "#FDF8ED",
      share: "38.2%"
    },
    {
      roleZh: "纯净白产品界面卡片底",
      roleEn: "Pure White Surface",
      cssVar: "--mn-white",
      hex: "#FFFFFF",
      share: "32.5%"
    },
    {
      roleZh: "燕麦米纸次级分区底板",
      roleEn: "Oat Paper Surface",
      cssVar: "--mn-oat",
      hex: "#F3ECD7",
      share: "21.5%"
    },
    {
      roleZh: "招牌燃橙品牌主强调色",
      roleEn: "Monarch Burnt Orange",
      cssVar: "--mn-orange",
      hex: "#F35B16",
      share: "6.6%"
    },
    {
      roleZh: "象牙白高亮卡片背景",
      roleEn: "Warm Ivory Card",
      cssVar: "--mn-ivory",
      hex: "#FFFDF6",
      share: "0.7%"
    },
    {
      roleZh: "深炭棕高对比主文字色",
      roleEn: "Warm Espresso Ink",
      cssVar: "--mn-ink",
      hex: "#22201D",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ABC Otto",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "350",
      lineHeight: "57.6px (1.20)",
      tracking: "-1.44px (-0.03em)",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1.2; letter-spacing: -0.03em; color: #22201D;'
    },
    {
      level: "H2 Section",
      detectedFamily: "ABC Otto",
      freeAlternative: "Newsreader",
      size: "40px",
      weight: "350",
      lineHeight: "48px (1.20)",
      tracking: "-1.2px (-0.03em)",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 40px; font-weight: 400; line-height: 1.2; letter-spacing: -0.03em; color: #22201D;'
    },
    {
      level: "Body Copy",
      detectedFamily: "ABC Oracle",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5C564E;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: #5C564E;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全圆角暖白描边胶囊按钮（Sign in）",
      targetEn: "Warm Outline Pill CTA",
      radius: "9999px",
      border: "1px solid #E4E1DE",
      shadow: "0 1px 2px rgba(34,32,29,0.05)",
      extra: "height: 36px · padding: 0 16px",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #E4E1DE; color: #22201D; font-size: 14px;"
    },
    {
      targetZh: "燃橙转化横幅容器",
      targetEn: "Burnt Orange Banner Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "background: #F35B16 · white serif",
      cssSnippet: "border-radius: 16px; background: #F35B16; padding: 48px; color: #FFFFFF;"
    },
    {
      targetZh: "奶黄暖纸理财功能卡",
      targetEn: "Butter Cream Feature Card",
      radius: "16px",
      border: "1px solid #E5DEC9",
      shadow: "none",
      extra: "background: #FDF8ED · soft warmth",
      cssSnippet: "border-radius: 16px; background: #FDF8ED; border: 1px solid #E5DEC9; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "燃橙胶囊主按钮",
      targetEn: "Burnt Orange Pill CTA",
      restBg: "#C44108",
      restBorder: "#C44108",
      restColor: "#FFFFFF",
      hoverBg: "#A33404",
      hoverBorder: "#A33404",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".mn-btn { background: #C44108; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.mn-btn:hover { background: #A33404; }"
    },
    {
      targetZh: "白底细框胶囊次级按钮",
      targetEn: "Warm Paper Outline Pill",
      restBg: "#FFFFFF",
      restBorder: "#E4E1DE",
      restColor: "#22201D",
      hoverBg: "#F3ECD7",
      hoverBorder: "#22201D",
      hoverColor: "#22201D",
      transition: "150ms ease",
      cssSnippet: ".mn-ghost { background: #FFFFFF; border: 1px solid #E4E1DE; color: #22201D; border-radius: 9999px; transition: all 150ms ease; }\n.mn-ghost:hover { background: #F3ECD7; border-color: #22201D; }"
    }
  ]
};
