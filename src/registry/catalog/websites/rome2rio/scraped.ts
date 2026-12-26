import type { CatalogScrapedData } from "@/core/design-md";

export const rome2rioScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1320px",
  pages: [
    {
      id: "home",
      titleZh: "路线首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.rome2rio.com/",
      desktopImg: "/catalog/rome2rio/pages/home-desktop.webp",
      mobileImg: "/catalog/rome2rio/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "路线搜索首屏与拼图",
          nameEn: "Search Hero & Travel Collage",
          layoutZh: "左搜右图主屏",
          layoutEn: "Search + Collage",
          noteZh: "温暖 #FAFAF9 画布左侧呈现醒目无衬线标题与起终点搜索卡，右侧以圆角交通摄影拼贴呼应飞机、铁路与轮渡。",
          noteEn: "Airy #FAFAF9 stage pairing the origin/destination search bar and #DE007B CTA with rounded travel photography.",
          bounds: {
            desktop: { topPct: 0, heightPct: 19.38 },
            mobile: { topPct: 0, heightPct: 12.21 }
          }
        },
        {
          index: "02",
          nameZh: "全球出行合作标志带",
          nameEn: "Travel Partner Logo Bar",
          layoutZh: "单行合作徽标",
          layoutEn: "Partner Strip",
          noteZh: "清爽横向陈列 Booking.com、Tripadvisor、Omio 与 KAYAK 等核心票务与旅游伙伴标识。",
          noteEn: "Balanced horizontal strip displaying Booking.com, Tripadvisor, Omio, and KAYAK travel partners.",
          bounds: {
            desktop: { topPct: 19.38, heightPct: 2.0 },
            mobile: { topPct: 12.21, heightPct: 1.5 }
          }
        },
        {
          index: "03",
          nameZh: "移动端应用下载展示屏",
          nameEn: "Mobile App Download Band",
          layoutZh: "左文右机双栏",
          layoutEn: "App Split Band",
          noteZh: "左置简洁下载二维码与双商店按钮，右侧双手机模型清晰呈现跨国联运路线卡片界面。",
          noteEn: "QR download prompt and store badges paired with dual smartphones previewing multi-modal route cards.",
          bounds: {
            desktop: { topPct: 21.38, heightPct: 13.19 },
            mobile: { topPct: 13.71, heightPct: 11.3 }
          }
        },
        {
          index: "04",
          nameZh: "交通方式规模四列统计",
          nameEn: "How Rome2Rio Works Stats",
          layoutZh: "四列彩色指标",
          layoutEn: "4-Col KPI Row",
          noteZh: "以粉、青、橙、蓝图标并列展示航班、铁路、大巴与轮渡全球站点规模数字。",
          noteEn: "Four-column color-coded KPI counters covering global air, rail, bus, and ferry network operators.",
          bounds: {
            desktop: { topPct: 34.57, heightPct: 12.08 },
            mobile: { topPct: 25.01, heightPct: 9.63 }
          }
        },
        {
          index: "05",
          nameZh: "精选目的地摄影网格",
          nameEn: "Featured Trips Photo Grid",
          layoutZh: "四列风景卡片",
          layoutEn: "4-Col Trip Cards",
          noteZh: "圆角实拍风景卡片直达热门跨城线路，白字标题轻压底端暗渐变遮罩。",
          noteEn: "Rounded destination photo grid linking popular intercity itineraries with clean bottom overlays.",
          bounds: {
            desktop: { topPct: 46.65, heightPct: 15.94 },
            mobile: { topPct: 34.64, heightPct: 13.16 }
          }
        },
        {
          index: "06",
          nameZh: "最新旅行攻略三列栏",
          nameEn: "Latest Travel Articles",
          layoutZh: "三列攻略图文",
          layoutEn: "3-Col Articles",
          noteZh: "横向三等列卡片展示高铁漫游、欧洲城市通票等实用长文入口。",
          noteEn: "Clean three-column editorial cards highlighting rail guides and multi-stop trip inspiration.",
          bounds: {
            desktop: { topPct: 62.59, heightPct: 9.79 },
            mobile: { topPct: 47.8, heightPct: 8.81 }
          }
        },
        {
          index: "07",
          nameZh: "热门线路纯文字索引墙",
          nameEn: "Popular Trips Directory",
          layoutZh: "多列链接目录",
          layoutEn: "SEO Link Matrix",
          noteZh: "浅灰 #F7F7FA 画布分层排布洲际与城市热门线路文字链接，兼顾检索效率与 SEO 结构。",
          noteEn: "Soft #F7F7FA directory organizing high-intent routes across continents in crisp multi-column lists.",
          bounds: {
            desktop: { topPct: 72.38, heightPct: 18.75 },
            mobile: { topPct: 56.61, heightPct: 30.64 }
          }
        },
        {
          index: "08",
          nameZh: "深炭黑多列站脚区",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "黑底多列页脚",
          layoutEn: "Dark Footer",
          noteZh: "沉稳 #1A1A1B 炭黑底栏清晰整合语言/币种选择器、公司信息与移动下载徽章。",
          noteEn: "Clean #1A1A1B footer integrating currency/language selectors, company links, and store badges.",
          bounds: {
            desktop: { topPct: 91.13, heightPct: 8.87 },
            mobile: { topPct: 87.25, heightPct: 12.75 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rome2rio-sec-01",
      index: "01",
      nameZh: "多式联运搜索首屏",
      nameEn: "Multi-Modal Search Hero",
      selector: "<section>",
      bbox: "1440 × 776px (y: 0px)",
      img: "/catalog/rome2rio/sections/01-section.webp",
      noteZh: "左置紧凑搜索表单配洋红 #DE007B 主按钮，右置明快旅行摄影圆角拼图。",
      noteEn: "Clean route search widget accented by #DE007B magenta CTA beside rounded travel photography."
    },
    {
      id: "rome2rio-sec-02",
      index: "02",
      nameZh: "票务合作商徽标横条",
      nameEn: "Booking Partner Strip",
      selector: "<section>",
      bbox: "1440 × 80px (y: 776px)",
      img: "/catalog/rome2rio/sections/02-section.webp",
      noteZh: "清晰单行展示全球主流机酒与铁路票务合作平台标志。",
      noteEn: "Compact single-row showcase of global rail, flight, and accommodation booking partners."
    },
    {
      id: "rome2rio-sec-03",
      index: "03",
      nameZh: "旅行应用双机展示带",
      nameEn: "Travel App Showcase",
      selector: "<section>",
      bbox: "1440 × 528px (y: 856px)",
      img: "/catalog/rome2rio/sections/03-section.webp",
      noteZh: "左置下载引导与二维码，右置真机界面直觉展示多种交通方案比价。",
      noteEn: "Balanced split presenting store downloads alongside dual phones displaying live transit options."
    },
    {
      id: "rome2rio-sec-04",
      index: "04",
      nameZh: "全球路网数据四列",
      nameEn: "Global Transport Metrics",
      selector: "<section>",
      bbox: "1440 × 484px (y: 1384px)",
      img: "/catalog/rome2rio/sections/04-section.webp",
      noteZh: "采用清晰色彩编码呈现全球铁路、航空、巴士与轮渡运营商数量。",
      noteEn: "Color-coded four-column metrics quantifying global flights, trains, buses, and ferries."
    },
    {
      id: "rome2rio-sec-05",
      index: "05",
      nameZh: "精选跨城路线风景墙",
      nameEn: "Featured Trips Grid",
      selector: "<section>",
      bbox: "1440 × 638px (y: 1868px)",
      img: "/catalog/rome2rio/sections/05-section.webp",
      noteZh: "统一圆角高清目的地图集激发探索欲望，卡片间距清爽利落。",
      noteEn: "Vibrant rounded destination cards with consistent aspect ratios and crisp bottom labels."
    },
    {
      id: "rome2rio-sec-06",
      index: "06",
      nameZh: "旅行指南精选三列",
      nameEn: "Latest Travel Guides",
      selector: "<section>",
      bbox: "1440 × 392px (y: 2506px)",
      img: "/catalog/rome2rio/sections/06-section.webp",
      noteZh: "三等列无边框图文卡整合实用铁路与城市漫游攻略。",
      noteEn: "Clean borderless three-column articles connecting editorial stories to route planning."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖白主要画布底色",
      roleEn: "Warm Paper Canvas",
      cssVar: "--r2r-canvas",
      hex: "#FAFAF9",
      share: "46.3%"
    },
    {
      roleZh: "纯白卡片与表单表面",
      roleEn: "Pure White Surface",
      cssVar: "--r2r-surface",
      hex: "#FFFFFF",
      share: "31.6%"
    },
    {
      roleZh: "招牌洋红定位主色",
      roleEn: "Wayfinding Magenta Accent",
      cssVar: "--r2r-accent",
      hex: "#DE007B",
      share: "1.4%"
    },
    {
      roleZh: "深炭黑页脚与墨色",
      roleEn: "Charcoal Footer & Ink",
      cssVar: "--r2r-ink",
      hex: "#1A1A1B",
      share: "9.2%"
    },
    {
      roleZh: "柔和浅灰索引区底色",
      roleEn: "Soft Directory Surface",
      cssVar: "--r2r-dir",
      hex: "#F7F7FA",
      share: "12.7%"
    },
    {
      roleZh: "浅灰输入框与边框线",
      roleEn: "Neutral Input Border",
      cssVar: "--r2r-border",
      hex: "#E1E1E1",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Google Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "700",
      lineHeight: "56px (1.00)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 56px; font-weight: 700; line-height: 1.0; letter-spacing: -0.02em; color: #303030;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Google Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "52px (1.08)",
      tracking: "-0.015em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 48px; font-weight: 700; line-height: 1.08; color: #1A1A1B;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Google Sans",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "500",
      lineHeight: "24px (1.33)",
      tracking: "0px",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 18px; font-weight: 500; line-height: 1.33; color: #222222;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Google Sans",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #5D6981;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "洋红路线搜索主按钮",
      targetEn: "Magenta Search CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · #FFFFFF ink",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 8px; background: #DE007B; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "白底圆角起终点输入框",
      targetEn: "Route Input Field",
      radius: "8px",
      border: "1px solid #E1E1E1",
      shadow: "none",
      extra: "height: 44px · #FFFFFF fill",
      cssSnippet:
        "height: 44px; padding: 0 14px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E1E1E1;"
    },
    {
      targetZh: "圆角目的地摄影卡片",
      targetEn: "Destination Photo Card",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "overflow: hidden",
      cssSnippet: "border-radius: 12px; overflow: hidden; border: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "洋红路线搜索按钮",
      targetEn: "Primary Magenta CTA",
      restBg: "#DE007B",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#B80066",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".r2r-btn { background: #DE007B; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.r2r-btn:hover { background: #B80066; }"
    },
    {
      targetZh: "目的地摄影卡片",
      targetEn: "Destination Card Hover",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "transform 220ms ease",
      cssSnippet:
        ".r2r-trip-card { border-radius: 12px; transition: transform 220ms ease; }\n.r2r-trip-card:hover { transform: scale(1.02); }"
    }
  ]
};
