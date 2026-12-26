import type { CatalogScrapedData } from "@/core/design-md";

export const columnScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1112px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://column.com/",
      desktopImg: "/catalog/column/pages/home-desktop.jpg",
      mobileImg: "/catalog/column/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简银行蓝顶栏导航",
          nameEn: "Minimalist Bank Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 102px（含顶隙与导航栏），纯白底板左置沉稳 column 字标，中列 Product / Solutions / Developers / Docs 菜单，右侧放置极简登录与联系按钮。",
          noteEn: "102px header frame pairing the refined Column wordmark, clean developer navigation links, and restrained Contact/Log in actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.05 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "世界地图首屏与资金体量",
          nameEn: "Map Hero & Volume Metrics",
          layoutZh: "左文右地图",
          layoutEn: "Hero + Map",
          noteZh: "52px Suisse Int'l 深海靛蓝标题配极简清透蓝白世界航线地图与橙点标记，下方以客户徽标带承接千亿级月处理额。",
          noteEn: "52px deep-navy Suisse Int'l headline above an airy blue-and-white clearing map and coral route markers paired with enterprise bank clients.",
          bounds: {
            desktop: { topPct: 1.05, heightPct: 15.65 },
            mobile: { topPct: 0.72, heightPct: 13.34 }
          }
        },
        {
          index: "03",
          nameZh: "Brex 标杆案例与暖橙卡片",
          nameEn: "Brex Case Study & Coral Accent",
          layoutZh: "双栏暖橙带",
          layoutEn: "Case + Coral Card",
          noteZh: "左文阐述 Brex 底层清算合作，右侧以鲜明 #F2936B 珊瑚暖橙大块视觉与真实账本金额卡片拉开金融严谨与现代设计张力。",
          noteEn: "Highlights the Brex clearing partnership beside a bold #F2936B coral surface framing crisp ledger balances.",
          bounds: {
            desktop: { topPct: 16.7, heightPct: 8.89 },
            mobile: { topPct: 14.06, heightPct: 7.06 }
          }
        },
        {
          index: "04",
          nameZh: "开发者原生银行接口演示",
          nameEn: "Developer-Native API Playground",
          layoutZh: "左文右代码",
          layoutEn: "Copy + API Tabs",
          noteZh: "展示 ACH / Wire / Realtime Payments 胶囊切换与清晰 cURL 请求代码块，凸显国家级特许银行的极客工程水准。",
          noteEn: "Interactive ACH, Wire, and RTP pills paired with crisp monospace cURL snippets built for fintech engineering teams.",
          bounds: {
            desktop: { topPct: 25.59, heightPct: 8.24 },
            mobile: { topPct: 21.12, heightPct: 9.41 }
          }
        },
        {
          index: "05",
          nameZh: "深靛蓝美元积木架构暗段",
          nameEn: "Deep Navy USD Building Blocks",
          layoutZh: "暗段立体块",
          layoutEn: "Dark Stack Band",
          noteZh: "通栏切入 #111A4A / #0A0F24 深靛夜幕，以等轴测深灰玻璃堆叠块与 1px 极细网格逐层拆解核心账户、贷记与清算层。",
          noteEn: "Full-bleed deep-navy band using sleek isometric dark-glass layers and 1px hairline grids to depict accounts, lending, and clearing rails.",
          bounds: {
            desktop: { topPct: 33.83, heightPct: 33.36 },
            mobile: { topPct: 30.53, heightPct: 34.0 }
          }
        },
        {
          index: "06",
          nameZh: "科技金融生态与像素矩阵",
          nameEn: "Tech Companies & Pixel Matrix",
          layoutZh: "图文加矩阵",
          layoutEn: "Story + Matrix",
          noteZh: "回归洁白与浅灰画布，以醒目森林翠绿像素矩阵配合作客户与未来金融产品积木导语。",
          noteEn: "Light-mode editorial band pairing a crisp emerald geometric matrix with fintech platform building-block stories.",
          bounds: {
            desktop: { topPct: 67.19, heightPct: 21.62 },
            mobile: { topPct: 64.53, heightPct: 18.46 }
          }
        },
        {
          index: "07",
          nameZh: "立即构建转化与四列页脚",
          nameEn: "Closing CTA & 4-Column Footer",
          layoutZh: "转化加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "60px 紧字距 Start building today 大标配简洁行动入口，底部为洁净浅灰细线银行牌照说明与四列站点地图。",
          noteEn: "60px tightly tracked closing CTA headline anchored by a clean hairline footer with FDIC/charter disclosures.",
          bounds: {
            desktop: { topPct: 88.81, heightPct: 11.19 },
            mobile: { topPct: 82.99, heightPct: 17.01 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "column-sec-01",
      index: "01",
      nameZh: "极简银行蓝顶栏导航",
      nameEn: "Minimalist Bank Global Navbar",
      selector: "<header>",
      bbox: "1440 × 102px (y: 0px)",
      img: "/catalog/column/sections/01-header.webp",
      noteZh: "洁净纯白顶栏配沉稳深靛 column 徽标，克制无冗余角标，尽显持牌银行庄重感。",
      noteEn: "Clean white navbar framing the refined deep-navy Column wordmark with understated institutional restraint."
    },
    {
      id: "column-sec-02",
      index: "02",
      nameZh: "清透世界地图清算首屏",
      nameEn: "Global Dollar Clearing Map Hero",
      selector: '<section class="hero-map">',
      bbox: "1440 × 840px (y: 102px)",
      img: "/catalog/column/sections/02-div.webp",
      noteZh: "清冷浅蓝灰世界地图衬托深靛标题 Move, hold, and lend the dollar at scale，视觉克制大气。",
      noteEn: "Airy blue-white clearing map anchoring the crisp 52px Suisse Int'l headline."
    },
    {
      id: "column-sec-03",
      index: "03",
      nameZh: "Brex 案例与暖橙视觉卡",
      nameEn: "Brex Case Study & Coral Panel",
      selector: '<section class="case-coral">',
      bbox: "1440 × 840px (y: 1623px)",
      img: "/catalog/column/sections/03-section.webp",
      noteZh: "大块 #F2936B 珊瑚暖橙在素净灰白画布中精准提亮焦点，衬托银行级清算证言。",
      noteEn: "Bold #F2936B coral block punctuating the restrained cool-gray institutional canvas."
    },
    {
      id: "column-sec-04",
      index: "04",
      nameZh: "开发者银行 API 演示台",
      nameEn: "Developer Banking API Switcher",
      selector: '<section class="api-demo">',
      bbox: "1440 × 800px (y: 2487px)",
      img: "/catalog/column/sections/04-div.webp",
      noteZh: "ACH / Wire 浅灰胶囊与清晰 API 响应界面并列，凸显开发原生金融基础设施属性。",
      noteEn: "Clean payment-rail tabs paired with structured API documentation snippets."
    },
    {
      id: "column-sec-05",
      index: "05",
      nameZh: "深靛蓝美元积木架构舞台",
      nameEn: "Deep Navy USD Stack Architecture",
      selector: '<section class="usd-dark">',
      bbox: "1440 × 840px (y: 3287px)",
      img: "/catalog/column/sections/05-section.webp",
      noteZh: "极简等轴测堆叠模块在深靛暗幕中精准传达多层金融核心账本结构。",
      noteEn: "Isometric dark-glass layers articulating modular core banking infrastructure on deep navy."
    },
    {
      id: "column-sec-06",
      index: "06",
      nameZh: "科技公司生态与翠绿像素阵",
      nameEn: "Tech Ecosystem & Emerald Matrix",
      selector: '<section class="tech-matrix">',
      bbox: "1440 × 840px (y: 6529px)",
      img: "/catalog/column/sections/06-div.webp",
      noteZh: "白底上点缀 #167E6C 森林绿几何矩阵，形成极具建筑秩序的节奏收束。",
      noteEn: "Architectural emerald geometric grid balancing clean editorial copy on crisp white."
    }
  ],
  measuredColors: [
    {
      roleZh: "冷浅灰基础底板",
      roleEn: "Cool Platinum Surface",
      cssVar: "--column-surface",
      hex: "#F6F6F8",
      share: "46.2%"
    },
    {
      roleZh: "纯净白主内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--column-canvas",
      hex: "#FFFFFF",
      share: "38.3%"
    },
    {
      roleZh: "珊瑚暖橙视觉点缀",
      roleEn: "Coral Terracotta Highlight",
      cssVar: "--column-coral",
      hex: "#F2936B",
      share: "7.8%"
    },
    {
      roleZh: "深海靛蓝主品牌色",
      roleEn: "Deep Charter Navy",
      cssVar: "--column-navy",
      hex: "#111A4A",
      share: "3.2%"
    },
    {
      roleZh: "炭灰黑主正文墨色",
      roleEn: "Charcoal Body Ink",
      cssVar: "--column-ink",
      hex: "#12161E",
      share: "2.5%"
    },
    {
      roleZh: "森林翠绿生态徽记色",
      roleEn: "Forest Emerald Accent",
      cssVar: "--column-emerald",
      hex: "#167E6C",
      share: "2.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SuisseIntl",
      freeAlternative: "Inter",
      size: "52px",
      weight: "600",
      lineHeight: "57.2px (1.10)",
      tracking: "-1.56px (-0.030em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 52px; font-weight: 600; line-height: 1.1; letter-spacing: -0.03em; color: #111A4A;'
    },
    {
      level: "H2 Section",
      detectedFamily: "SuisseIntl",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "60px (1.00)",
      tracking: "-0.6px (-0.010em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1; letter-spacing: -0.01em; color: #111A4A;'
    },
    {
      level: "Body Copy",
      detectedFamily: "SuisseIntl",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #575A64;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "SFMono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.5; color: #FFFFFF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "支付通道切换胶囊（ACH / Wire）",
      targetEn: "Payment Rail Tab Chip",
      radius: "8px",
      border: "1px solid #E3E4E8",
      shadow: "none",
      extra: "height: 34px · background: #F6F6F8",
      cssSnippet: "height: 34px; padding: 0 12px; border-radius: 8px; background: #F6F6F8; border: 1px solid #E3E4E8; color: #12161E; font-size: 13px;"
    },
    {
      targetZh: "深海靛蓝主操作按钮",
      targetEn: "Charter Navy Primary Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 6px; background: #111A4A; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "银行清算数据与案例卡片",
      targetEn: "Clearing Metric & Case Card",
      radius: "8px",
      border: "1px solid #E3E4E8",
      shadow: "none",
      extra: "background: #FFFFFF · Swiss flat grid",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #E3E4E8; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深海靛蓝主操作按钮",
      targetEn: "Primary Navy Button",
      restBg: "#111A4A",
      restBorder: "#111A4A",
      restColor: "#FFFFFF",
      hoverBg: "#1B2866",
      hoverBorder: "#1B2866",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".column-btn { background: #111A4A; color: #FFFFFF; border-radius: 6px; transition: background-color 160ms ease; }\n.column-btn:hover { background: #1B2866; }"
    },
    {
      targetZh: "浅灰支付通道切换胶囊",
      targetEn: "Payment Rail Tab Chip",
      restBg: "#F6F6F8",
      restBorder: "#E3E4E8",
      restColor: "#12161E",
      hoverBg: "#ECEEF2",
      hoverBorder: "#111A4A",
      hoverColor: "#111A4A",
      transition: "160ms ease",
      cssSnippet: ".column-tab { background: #F6F6F8; border: 1px solid #E3E4E8; color: #12161E; border-radius: 8px; transition: all 160ms ease; }\n.column-tab:hover { background: #ECEEF2; border-color: #111A4A; color: #111A4A; }"
    }
  ]
};
